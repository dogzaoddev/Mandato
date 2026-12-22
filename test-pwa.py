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
p.screenshot(path='/tmp/intro.png')
create('Ana');p.screenshot(path='/tmp/posse.png',full_page=True)
click("01");click("Aprovar");
if p.locator("dialog").get_by_text("Não publicar").count():click("Não publicar")
click("Continuar")
p.locator('nav').get_by_text('Celular',exact=True).click();click('Configurações');click("Nova partida");create("Luis");click('Assumir');p.reload()
assert p.locator('.slot').count()==2
click('Ana');assert p.evaluate("s.name==='Ana'&&s.inbox.length===2")
p.evaluate("localStorage.setItem(key,JSON.stringify(initial()))")
p.context.set_offline(True);p.reload()
click('Partida anterior')
assert p.evaluate("s.inbox.length===3")
print('ok')
b.close()
