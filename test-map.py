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
p.evaluate('s.inbox=[catalog[0],catalog[2],catalog[4],catalog[1]];s.progress[5]=6;go(0)')
p.wait_for_timeout(800)
p.screenshot(path='/tmp/maplive.png')
assert p.locator('animateMotion').count()>=2
p.locator('.signal[aria-label^=Argentina]').click()
click('Proposta da Argentina')
click('Aprovar')
click('Continuar')
click('Pausar')
assert p.locator('animateMotion').count()==0
click('Animar')
p.set_viewport_size({'width':1280,'height':800})
assert p.locator('animateMotion').count()>=2
p.emulate_media(reduced_motion='reduce')
p.wait_for_timeout(250)
assert p.locator('animateMotion').count()==0
print('ok')
b.close()
