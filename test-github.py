from playwright.sync_api import sync_playwright
from pathlib import Path
import json
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':844})
 p.set_default_timeout(14000)
 p.goto('http://localhost:3000')
 p.evaluate('navigator.serviceWorker.ready')
 p.fill('#president','Teste')
 p.get_by_text('Receber relatório').click()
 p.get_by_text('Assumir o cargo').click()
 p.evaluate('s.cash=127;persist()')
 headers={'access-control-allow-origin':'*'}
 p.route('**/atualizar.html*',lambda r:r.fulfill(status=401,body='login'))
 p.route('https://api.github.com/**',lambda r:r.fulfill(headers=headers,json={'id':1506350574,'sha':'a'*40}))
 def asset(r):
  name=r.request.url.split('/')[-1]
  data=(Path('public')/name).read_bytes()
  if name=='index.html':data=data.replace(b'?v=50',b'?v=51')
  r.fulfill(headers=headers,body=data)
 p.route('https://raw.githubusercontent.com/**',asset)
 p.route('https://raw.githubusercontent.com/**/welcome.js',lambda r:r.abort())
 p.evaluate('updateApp42()')
 assert p.evaluate("caches.open('mandato-gh-51').then(c=>c.match('./index.html')).then(r=>!r)")
 p.unroute('https://raw.githubusercontent.com/**/welcome.js')
 p.evaluate('void updateApp42()')
 p.wait_for_url('**/?v=51')
 p.wait_for_function("s.name==='Teste'&&s.cash===127")
 assert p.evaluate("document.querySelector('script[src^=\"welcome.js\"]').src.endsWith('v=51')")
 p.context.set_offline(True)
 p.reload()
 p.get_by_text('Teste',exact=False).first.wait_for()
 print('GitHub fallback OK')
 b.close()
