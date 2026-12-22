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
p.evaluate('localStorage.skip40=1')
create('Joana')
click('Assumir')
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
p.set_default_timeout(5000)
def dialog(t):p.locator('dialog button').filter(has_text=t).first.click()
ev=p.evaluate
ev('s.remaining=600;council44().seconds=1;tick()')
p.wait_for_timeout(550)
p.screenshot(path='../convite44.png')
assert ev('s.m===0')
i=ev('council44().sites.findIndex(f=>f.asked)')
assert i>=0
p.locator('#alert44 button').first.click()
assert ev('directors44['+str(i)+']') in p.inner_text('#history38')
p.fill('#msg38','Tem como reduzir o incentivo?')
p.press('#msg38','Enter')
assert 'Contraproposta' in p.inner_text('.offer44')
assert ev('site44('+str(i)+').stage==="open"')
assert not errors,errors
print('ok')
b.close()
