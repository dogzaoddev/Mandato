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
create('Joana')
click('Assumir')
p.evaluate("persist()")
p.goto('http://localhost:3000/atualizar.html')
p.wait_for_url('**/?v=47',timeout=16000)
click('Joana')
assert p.locator('.citycar').count()==2
a=p.locator('.citycar').first.bounding_box()
p.wait_for_timeout(800)
assert p.locator('.citycar').first.bounding_box()!=a
p.screenshot(path='/tmp/v47.png')
click('Polícia ·')
assert p.locator('h2').first.inner_text()=='Segurança e prisões'
p.context.set_offline(True)
p.reload()
click('Joana')
assert p.locator('.citycar').count()==2
print('ok')
b.close()
