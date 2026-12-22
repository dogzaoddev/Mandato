from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=b.new_page(viewport={'width':1280,'height':800})
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:3000')
    ev=p.evaluate
    ev("localStorage.skip40=1")
    p.fill('#president','Ana')
    p.get_by_text('Receber relatório').click()
    p.get_by_text('Assumir o cargo').click()
    ev("stopClock();go(0);window.path50=document.querySelector('#land50 path')")
    ev("for(let j=0;j<12;j++)scaleMap(j%2?1/1.1:1.1)")
    p.wait_for_timeout(200)
    assert ev("path50===document.querySelector('#land50 path')")
    p.mouse.move(312,302)
    p.mouse.down()
    p.mouse.move(407,312,steps=7)
    p.mouse.up()
    assert ev('x>80&&!modal.open')
    ev('clockMap43()')
    p.wait_for_function("document.querySelector('#world').animationsPaused()")
    ev('modal.close()')
    p.wait_for_function("!document.querySelector('#world').animationsPaused()")
    for width,height in [(900,650),(390,844),(844,390),(320,640),(1920,1080)]:
        p.set_viewport_size({'width':width,'height':height})
        p.wait_for_timeout(100)
        assert ev("document.body.scrollWidth<=innerWidth&&document.body.scrollHeight<=innerHeight")
        assert ev("""Array.from(document.querySelectorAll('.top select,.bottom .mapNav,.bottom .actions,#worldNews')).every(el=>el.offsetWidth&&el.scrollWidth<=el.clientWidth+1)"""),width
        if width==390:
            ev("go(4)")
            assert ev("document.querySelector('#world').animationsPaused()")
            ev("go(0)")
            assert ev("!document.querySelector('#world').animationsPaused()")
    ev("""for(let i=0;i<150;i++)deliver({author:6,topic:'Saúde',text:'Teste '+i,when:date(s.m)});go(8)""")
    ev("""window.kept50=document.querySelectorAll('.publication')[20];deliver({author:6,topic:'Saúde',text:'Recente',when:date(s.m)});pulse(1,true)""")
    assert ev("kept50.isConnected&&document.querySelectorAll('.publication').length===150")
    assert 'Recente' in p.locator('.publication').first.inner_text()
    assert not errors,errors
    b.close()
