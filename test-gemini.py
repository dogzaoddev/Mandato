from playwright.sync_api import sync_playwright
w=sync_playwright().start()
b=w.chromium.launch_persistent_context('',executable_path='/usr/bin/chromium',args=['--no-sandbox'])
p=b.new_page();p.set_viewport_size({'width':390,'height':844})
p.on('pageerror',lambda e:print('error',e))
p.set_default_timeout(3000)
c=p.context.new_cdp_session(p)
c.send('Page.enable')
p.goto('http://localhost:3000')
p.wait_for_timeout(600)
print(c.send('Page.getInstallabilityErrors'),c.send('Page.getAppManifest')['errors'],p.evaluate('!!navigator.serviceWorker.controller'))
def click(t):p.locator('button:visible').filter(has_text=t).first.click()
def create(name):
 p.fill('#president',name);click("Receber")
 assert p.locator('.priority').count()==3
p.clock.install()
create('Joana')
click('Assumir')
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
from unittest.mock import patch,MagicMock
import sys
sys.path.insert(0,'public/..')
import gemini
with patch.object(gemini,'api_key',return_value='dummy'),patch.object(gemini.urllib.request,'urlopen') as remote:
 remote.return_value.__enter__.return_value.read.return_value=b'{"candidates":[{"content":{"parts":[{"text":"Teste"}]}}]}'
 with patch.dict(gemini.os.environ):
  gemini.os.environ.pop('GEMINI_MODEL',None)
  assert gemini.chat('demo','oi')==(200,{'answer':'Teste'})
  assert remote.call_args.args[0].full_url.endswith('/models/gemini-3.1-flash-lite:generateContent')
  gemini.os.environ['GEMINI_MODEL']='custom-model'
  assert gemini.chat('demo','oi')[0]==200
  assert remote.call_args.args[0].full_url.endswith('/models/custom-model:generateContent')
assert p.request.post('http://localhost:3000/api/save',data={'op':'aiChat','context':'oi'}).status==401
ev=p.evaluate
ev("localStorage.setItem('mandato.user','teste');chat37(-5)")
def mock(route):
 op=route.request.post_data_json['op']
 route.fulfill(json={'configured':True} if op=='aiStatus' else {'answer':'Resposta simulada do modelo.'})
p.route('**/api/save',mock)
ev("settings54()")
click('Ativar neste aparelho')
ev('chat37(-5)')
p.fill('#msg38','Boa tarde!')
p.press('#msg38','Enter')
p.get_by_text('Resposta simulada do modelo.',exact=False).first.wait_for()
assert ev("[0,-5,-10].every(i=>{const c=JSON.parse(context55(i,expansion().threads[-5]));return c.papel&&!c.respostaLocal&&c.mensagens.length>1})")
p.unroute('**/api/save')
p.fill('#msg38','Olá')
p.press('#msg38','Enter')
p.wait_for_function("expansion().threads[-5].at(-1).source54==='Local'")
with patch.object(gemini,'api_key',return_value=''),patch.object(gemini,'chat',return_value=(200,{})):
 assert gemini.configure('one','AQ.'+'a_B-'*12)==200
 assert gemini.configure('one','a'*36)==200 and gemini.status('one') and not gemini.status('two')
 assert gemini.configure('one',None)==200 and not gemini.status('one')
def personal(route):
 d=route.request.post_data_json
 if d['op']=='aiKey':
  assert d['key']=='a'*36
  personal.ready=True
 route.fulfill(json={'configured':personal.ready,'personal':personal.ready})
personal.ready=False
p.route('**/api/save',personal)
ev("localStorage.removeItem('mandato.gemini.teste');settings54()")
p.fill('#key56 input','a'*36)
click('Testar e ativar')
p.get_by_text('Chave pessoal validada.',exact=False).first.wait_for()
assert ev('enabled54()') and 'a'*36 not in ev('JSON.stringify(localStorage)')
assert not errors,errors
print('Gemini OK')
b.close()
