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
assert p.evaluate('!world().wars.length&&!world().intense')
p.evaluate("""s.decisions={'seguro agricola':-1}
s.log.push(['jan 2027','Internet nas escolas • Aprovada','ok'])
s.inbox=[['Ruas','Internet nas escolas','Conectar escolas públicas à rede de fibra óptica.'],...localEvents.slice(0,4),...localEvents.slice(0,4)]
s.laws.push({title:'Piso dos professores nº 8',status:'Em vigor',body:'abc',v:Array(9).fill(0)})
persist()""")
p.reload();click('Joana')
assert p.evaluate("s.inbox.length===3&&skipAgenda('Internet nas escolas')&&skipAgenda('Piso dos professores')")
p.evaluate("go(2);eventView(0)")
dialog('Aprovar');dialog('Continuar')
p.evaluate("""window.cashBefore=s.cash;window.countsBefore=s.a.slice()
s.inbox.push(structuredClone(localEvents[0]));resolveEvent(s.inbox.length-1,1)
for(let i=0;i<40;i++){priorityEvent();street()}
""")
assert p.evaluate("s.cash===cashBefore&&JSON.stringify(s.a)===JSON.stringify(countsBefore)&&!pendingAgenda('Transporte escolar')&&!pendingAgenda('Internet nas escolas')")
p.evaluate("s.reg=3;go(1)")
for _ in range(2):
 click('Criar lei');p.fill('#idea','Criar hospitais regionais');click('Gerar minuta');click('Impor lei')
 if _==0:click('Não publicar')
assert p.locator("dialog h2").inner_text()=='Medida já registrada'
assert p.evaluate("s.laws.length===2")
p.evaluate("modal.close();persist()")
p.context.set_offline(True);p.reload();click('Joana')
assert p.evaluate("skipAgenda('Transporte escolar')&&skipAgenda('Internet nas escolas')")
p.evaluate("""const bill={title:'Teste nº 1',status:'Na Câmara',body:'Bibliotecas no litoral',v:[-2,0,0,0,0,0,0,0,0],required:0}
s.laws.push(bill,{...bill,title:'Teste nº 2'});persist()""")
p.reload();click('Joana')
assert p.evaluate("s.laws.at(-1).status==='Arquivada por duplicidade'&&s.laws.at(-2).status==='Na Câmara'")
p.evaluate("""const rng=Math.random;Math.random=()=>0.2
world().seconds=599;advanceFronts()
if(world().wars.length)throw Error('early')
world().seconds=600;advanceFronts()
if(world().wars.length!==1)throw Error('missing')
for(let k=0;k<10;k++)advanceFronts()
if(world().wars.some(c=>c.stage))throw Error('no peace')
Math.random=rng
""")
p.evaluate("""window.seen=new Set();window.started=0;let lastPeace=null
for(let m=0;m<120;m++){
 for(const [src,t] of s.inbox)if(permanentProposal(src,t)){
  if(seen.has(t)||['Internet nas escolas','Piso dos professores','Transporte escolar','Seguro agrícola'].includes(t))throw Error('repeat '+t)
  seen.add(t);markDecision(src,t,true)
 }
 s.inbox=[];const before=world().wars.some(c=>c.stage)
 month()
 const active=world().wars.filter(c=>c.stage)
 if(active.length>1)throw Error('overlap')
 if(before&&!active.length)lastPeace=s.m
 if(!before&&active.length){
  if(lastPeace!=null&&s.m-lastPeace<4)throw Error('too early')
  started++
 }
}
go(22)""")
print(p.evaluate('({started,approved:seen.size})'))
click('Conflitos · Tranquilo');dialog('Intenso')
assert p.evaluate('world().intense')
assert not errors,errors
print('agenda ok')
b.close()
