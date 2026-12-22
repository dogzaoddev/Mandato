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
click('Leis'); click('Criar lei')
p.fill('#idea','Quero ampliar o ensino integral nas escolas públicas por 2 anos')
click('Gerar minuta')
assert p.input_value('#duration')=='24'
for name,body in [('Parágrafo','A execução será gradual'),('Parágrafo','São prioridades'),('Inciso','as escolas rurais'),('Inciso','as áreas de baixa renda'),('Artigo','A União prestará assistência técnica aos municípios')]:
 dialog('+ '+name)
 p.locator('.part39 textarea').last.fill(body)
assert p.locator('.part39 b').all_text_contents()==['Art. 1º','§ 1º','§ 2º','I –','II –','Art. 2º']
p.locator('.part39 button').first.click()
assert p.locator('.part39 b').nth(1).inner_text()=='Parágrafo único.'
p.fill('#duration','6')
p.locator('.read39 summary').click()
p.locator('#preview39').screenshot(path='/workspace/minuta39.png')
p.select_option('#route39','1')
assert 'Este Decreto entra' in p.inner_text('#preview39')
p.evaluate('s.a[4]=100')
dialog('Enviar à Câmara')
p.evaluate('month();persist();go(1)')
assert p.evaluate("s.laws[0].body.endsWith('6 meses.')&&s.laws[0].status==='Em vigor'")
p.context.set_offline(True);p.reload();click('Joana');dialog('Não publicar');click('Leis')
p.locator('aside summary').first.click()
assert 'Joana' in p.inner_text('aside .law39')
p.evaluate('for(let j=0;j<6;j++)month()')
assert p.evaluate("s.laws[0].status==='Prazo encerrado'")
assert not errors,errors
print('ok')
b.close()
