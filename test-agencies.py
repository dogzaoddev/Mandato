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
p.locator('nav').get_by_text('Celular',exact=True).click();click('Agências')
assert p.locator('.agCard51').count()==8
p.screenshot(path='/tmp/agencias.png')
p.get_by_role('button',name='Abrir ABIN').click();p.locator('.seg52').get_by_text('Agência',exact=True).click();click('Criar agência');click('Confirmar criação')
assert p.evaluate('s.running.includes(6)&&s.budget[6]===3')
p.evaluate('for(let m=0;m<4;m++)month();render()')
click('Relatório estratégico');click('Autorizar missão')
assert p.evaluate('s.forecastUntil===s.m+2')
p.context.set_offline(True);p.reload();click('Joana')
p.locator('nav').get_by_text("Celular",exact=True).click();click('Agências')
p.get_by_role('button',name='Abrir ABIN').click();p.locator('.seg52').get_by_text('Agência',exact=True).click()
assert p.get_by_text('Previsão da ABIN').count()==1
p.locator('.back52').click();p.get_by_role('button',name='Abrir AEB').click();p.locator('.seg52').get_by_text('Agência',exact=True).click();click('Criar agência');p.select_option('#allocation',index=12);click('Confirmar criação')
p.evaluate('month();month();render()')
click('Lançar satélite');click('Autorizar missão')
p.locator('.close52').click();click('Mapa')
assert p.locator('.rocket').count()==1
p.evaluate("s.progress=projects.map(p=>p[2]);s.budget=projects.map(p=>p[3]);s.cash=200;go(10)")
assert p.locator('.agCard51').count()==8
print('ok')
b.close()
