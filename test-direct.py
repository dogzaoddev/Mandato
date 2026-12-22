from playwright.sync_api import sync_playwright
import uuid
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':360,'height':760})
 p.set_default_timeout(8000)
 p.goto('http://localhost:3000/atualizar.html?gemini')
 p.locator('#secret57').wait_for()
 assert p.locator('#secret57').is_disabled()
 p.get_by_text('Entrar na Conta Mandato').click()
 p.locator('dialog').get_by_text('Criar conta').click()
 p.fill('#user40','test'+uuid.uuid4().hex[:10])
 p.fill('#pw40',uuid.uuid4().hex)
 p.locator('#auth42 button').click()
 p.locator('#secret57:enabled').wait_for()
 p.screenshot(path='/tmp/gemini57.png')
 b.close()
