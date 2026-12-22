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
p.set_default_timeout(5000)
def dialog(t):p.locator('dialog button').filter(has_text=t).first.click()
ev=p.evaluate
ev('stopClock();s.cash=500;document.querySelector(".film40")?.remove()')
def openapp(j):
 ev("phoneHome()")
 p.locator("dialog[open] .app51").nth(j).click()
def hit(name):
 p.locator('#device52 button:visible').filter(has_text=name).first.click()
for j in [4,3,9,8,10,13,7,11,12,15,6,1,2,5,14,0]:
 openapp(j)
 print(j,errors,flush=True)
 if j:
  assert ev('!!device52&&device52.host.open&&!!document.querySelector("#device52 aside")')
  p.screenshot(path='/tmp/tela52-'+str(j)+'.png')
  if j==4:
   p.select_option('.geo52 select','12')
   assert ev('device52.state===12')
   hit('Comando');assert 'Prontidão'.lower() in p.inner_text('aside').lower()
   hit('Arsenal');hit('Produção militar')
   assert p.locator('#device52 .productionRow').count()==7
   p.locator('.back52').click()
   assert ev("device52.mode===2&&device52.state===12")
  if j==5:
   hit('Disponíveis')
   assert p.locator('.agCard51').count()>0
   hit('Todas')
   for k in [2,4,5,6]:
    p.locator('.agCard51').nth(k).click()
    assert ev('tab===10&&filter>0')
    p.locator('.back52').click()
  if j==7:
   p.select_option('.geo52 select','12')
   assert p.locator('aside article h3').first.inner_text()==ev('provinces[12]')
  if j==15:
   hit('Emprego')
   p.locator('.geo52 path').nth(12).dispatch_event('click')
   assert ev('device52.state===12&&device52.mode===1')
   hit('Ver estado')
   assert ev('modal.open&&modal.innerText.includes(provinces[12])')
   ev('modal.close()')
  if j==3:
   hit('MODs');p.locator('dialog[open] button').filter(has_text='Ativar dinheiro').first.click()
   assert ev('unlimited()&&tab===32')
  if j==9:
   hit('Missões');hit('Exploração espacial');assert ev('tab===27')
  if j==8:
   p.select_option('select[aria-label="País monitorado"]','0')
   hit('Consultar dossiê');assert ev('counterpart===0&&tab===31')
  if j==13:
   p.select_option('select[aria-label="Parceiro"]','1')
   hit('Negociar');assert ev('modal.open');ev('modal.close()')
  assert not errors,errors
 else:assert p.locator('.waList').count()
ev('modal.close()')
for width,height in [(1280,800),(320,640),(844,390)]:
 p.set_viewport_size({'width':width,'height':height})
 openapp(4)
 assert ev('device52.aside.scrollWidth<=device52.aside.clientWidth+1')
 p.screenshot(path='/tmp/army52-'+str(width)+'.png')
 p.locator('.close52').click()
 assert ev('!device52&&tab===2')
print('Device OK')
b.close()
