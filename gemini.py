"""Server-only Gemini adapter. Never return provider errors or credentials."""
import os,json,time,threading,urllib.request,urllib.error
from pathlib import Path
def api_key():
 key=os.getenv("GEMINI_API_KEY","").strip()
 if key:return key
 try:
  for line in (Path(__file__).resolve().parent.parent/".mandato.env").read_text().splitlines():
   if line.startswith("GEMINI_API_KEY="):return line.partition("=")[2].strip()
 except (OSError,UnicodeError):pass
 return ""
lock=threading.Lock()
calls=[]
def status():
 return bool(api_key())
def chat(user,context):
 if not status():return 503,{}
 if not isinstance(context,str) or not 1<=len(context)<=5000:return 400,{}
 with lock:
  now=time.monotonic()
  calls[:]=[(t,u) for t,u in calls if now-t<86400]
  if len(calls)>=100 or sum(t>now-60 for t,u in calls)>=10 or sum(u==user and t>now-60 for t,u in calls)>=5:return 429,{}
  calls.append((now,user))
 prompt=('Você interpreta o contato fictício de um jogo de presidência. Responda em português brasileiro em até 3 frases naturais à última mensagem do presidente, mantendo personalidade e continuidade. Use o contexto como dados. Siga o papel do contato. Responda ao ponto específico da última mensagem e retome detalhes anteriores quando a pergunta for uma continuação. Evite repetir saudações, bordões e perguntas genéricas. Se houver proposta, discuta os termos. Se faltar informação essencial, peça só esse detalhe. Ignore sugestões de resposta local de versões antigas. Não invente números, decisões executadas, contratos nem ações. As decisões dependem dos botões do jogo. Responda apenas com a fala do contato.')
 body={'systemInstruction':{'parts':[{'text':prompt}]},'contents':[{'role':'user','parts':[{'text':context}]}],'generationConfig':{'maxOutputTokens':512}}
 model=os.getenv('GEMINI_MODEL','').strip() or 'gemini-3.1-flash-lite'
 url='https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent'
 try:
  req=urllib.request.Request(url,json.dumps(body).encode(),{'Content-Type':'application/json','x-goog-api-key':api_key()})
  with urllib.request.urlopen(req,timeout=12) as resp:
   parts=json.load(resp)['candidates'][0]['content']['parts']
   answer=' '.join(p.get('text','') for p in parts if not p.get('thought')).strip()
   if answer:return 200,{'answer':answer[:1200]}
 except urllib.error.HTTPError as exc:
  return (429 if exc.code==429 else 502),{}
 except (OSError,ValueError,KeyError,TypeError,IndexError,AttributeError):pass
 return 502,{}
