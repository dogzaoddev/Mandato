"""Mandato. Run behind HTTPS. Only public/ is served."""
import gemini
import hashlib, secrets, sqlite3, time, json, re, os, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
root=Path(__file__).resolve().parent
dbfile=Path(os.getenv('MANDATO_DB',root.parent/'mandato.sqlite'))
os.umask(0o077)
with sqlite3.connect(dbfile) as db:
 db.executescript("""
 CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY,salt BLOB,verifier BLOB);
 CREATE TABLE IF NOT EXISTS sessions(token BLOB PRIMARY KEY,user TEXT,expires INTEGER);
 CREATE TABLE IF NOT EXISTS saves(user TEXT,id TEXT,rev INTEGER,body TEXT,PRIMARY KEY(user,id));
 """)
authlock=threading.Lock()
attempts={}
def digest(t):
 return hashlib.sha256(t.encode()).digest()
class Game(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):
  super().__init__(*a,directory=str(root/'public'),**kw)
 def list_directory(self,path):
  self.send_error(404)
 def reply(self,n,**data):
  raw=json.dumps(data).encode()
  self.send_response(n)
  self.send_header('Content-Type','application/json')
  self.send_header('Cache-Control','no-store')
  self.send_header('Content-Length',str(len(raw)))
  self.end_headers()
  self.wfile.write(raw)
 def do_POST(self):
  if self.path!='/api/save' or self.headers.get('Content-Type')!='application/json':
   return self.reply(400)
  try:
   n=int(self.headers.get('Content-Length',0))
   if not 0<n<6000000:return self.reply(413)
   d=json.loads(self.rfile.read(n))
   op=d['op']
   with sqlite3.connect(dbfile,timeout=8) as db:
    now=int(time.time())
    if op in ('login','register'):
     name,pw=d['user'],d['password']
     if not re.fullmatch('[a-z0-9_.-]{3,32}',name) or not 10<=len(pw)<=128:return self.reply(400)
     with authlock:
      key=(self.client_address[0],now//60)
      attempts[key]=attempts.get(key,0)+1
      if attempts[key]>24:return self.reply(429)
      row=db.execute('SELECT salt,verifier FROM users WHERE name=?',(name,)).fetchone()
      salt=row[0] if row else secrets.token_bytes(16)
      value=hashlib.scrypt(pw.encode(),salt=salt,n=2**15,r=8,p=2,maxmem=67108864)
      if op=='register':
       if row:return self.reply(409)
       db.execute('INSERT INTO users VALUES(?,?,?)',(name,salt,value))
      elif not row or not secrets.compare_digest(row[1],value):return self.reply(401)
      token=secrets.token_urlsafe(32)
      db.execute('DELETE FROM sessions WHERE expires<=?',(now,))
      db.execute('INSERT INTO sessions VALUES(?,?,?)',(digest(token),name,now+2592000))
      db.commit()
      return self.reply(200,token=token)
    token=digest(self.headers.get('X-Mandato',''))
    row=db.execute('SELECT user FROM sessions WHERE token=? AND expires>?',(token,now)).fetchone()
    if not row:return self.reply(401)
    user=row[0]
    if op=='aiStatus':return self.reply(200,configured=gemini.status(user),personal=user in gemini.personal)
    if op=='aiKey':
     if 'key' not in d:return self.reply(400)
     return self.reply(gemini.configure(user,d['key']))
    if op=='aiChat':
     code,answer=gemini.chat(user,d.get('context'))
     return self.reply(code,**answer)
    if op=='logout':
     db.execute('DELETE FROM sessions WHERE token=?',(token,))
     return self.reply(200)
    if op=='list':
     items=[]
     for k,rev,body in db.execute('SELECT id,rev,body FROM saves WHERE user=?',(user,)):
      obj=json.loads(body)
      items.append(dict(id=k,rev=rev,name=obj['name'],m=obj['m']))
     return self.reply(200,items=items)
    k=d['id']
    if not re.fullmatch('[a-zA-Z0-9_.-]{1,100}',k):return self.reply(400)
    db.execute('BEGIN IMMEDIATE')
    row=db.execute('SELECT rev,body FROM saves WHERE user=? AND id=?',(user,k)).fetchone()
    rev=row[0] if row else 0
    if op=='get':return self.reply(200,rev=rev,save=json.loads(row[1]) if row else None)
    if d['rev']!=rev:return self.reply(409)
    if op=='put':
     obj=d['save']
     if not isinstance(obj['name'],str) or not isinstance(obj['m'],int) or not isinstance(obj['laws'],list):return self.reply(400)
     if not rev and db.execute('SELECT count(*) FROM saves WHERE user=?',(user,)).fetchone()[0]>=30:return self.reply(413)
     db.execute('INSERT OR REPLACE INTO saves VALUES(?,?,?,?)',(user,k,rev+1,json.dumps(obj,ensure_ascii=False)))
     db.commit()
     return self.reply(200,rev=rev+1)
    return self.reply(400)
  except (ValueError,TypeError,KeyError,RecursionError):return self.reply(400)
  except sqlite3.Error:return self.reply(503)
if __name__=='__main__':
 ThreadingHTTPServer(('0.0.0.0',int(os.getenv('PORT',3000))),Game).serve_forever()
