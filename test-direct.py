from playwright.sync_api import sync_playwright
import uuid
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(has_touch=True,is_mobile=True,viewport={'width':360,'height':760})
 p.set_default_timeout(8000)
 p.goto('http://localhost:3000/atualizar.html?gemini')
 p.locator('#secret57').wait_for()
 field=p.locator('#secret57')
 field.tap()
 assert field.evaluate('(e)=>e===document.activeElement')
 field.fill('AQ.'+'a'*45)
 p.get_by_text('Entrar na Conta Mandato').click()
 p.locator('dialog').get_by_text('Criar conta').click()
 p.fill('#user40','test'+uuid.uuid4().hex[:10])
 p.fill('#pw40',uuid.uuid4().hex)
 p.locator('#auth42 button').click()
 p.locator('#secret57:enabled').wait_for()
 p.get_by_text('Testar e ativar Gemini').wait_for()
 assert field.input_value()=='AQ.'+'a'*45
 field.tap()
 p.screenshot(path='/tmp/gemini57.png')
 b.close()
