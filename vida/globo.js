// Globo em projeção ortográfica, desenhado em canvas. Usa os mesmos contornos do mapa plano.
const Globo61=(()=>{
 let ligado=false,lon=-55,lat=-12,z=1,ctx,c,w=0,h=0,dpr=1,quadro=0,formas=null,vagar=0,cores={}
 const G=Math.PI/180
 const mundo=(mx,my)=>[mx/16-80,10-my/16]
 function preparar(){
  formas=terras94().map(([id,d])=>({id,i:pais94(id),path:new Path2D(d),aneis:d.split('M').filter(Boolean).map(r=>(r.match(/-?[\d.]+,-?[\d.]+/g)||[]).map(p=>{const [a,b]=mundo(...p.split(',').map(Number));return [Math.sin(b*G),Math.cos(b*G),a*G]}))}))
 }
 const raio=()=>Math.min(w,h*.86)*.45*z
 const centro=()=>[w/2,h*.46]
 function ponto(sb,cb,l,sl,cl,l0,r,x0,y0){
  const d=l-l0,cd=Math.cos(d),frente=sl*sb+cl*cb*cd
  let px=cb*Math.sin(d),py=cl*sb-sl*cb*cd
  if(frente<0){const n=Math.hypot(px,py)||1;px/=n;py/=n}
  return [x0+px*r,y0-py*r,frente>0]
 }
 function projetar(mx,my){
  const [a,b]=mundo(mx,my),[x0,y0]=centro(),p=ponto(Math.sin(b*G),Math.cos(b*G),a*G,Math.sin(lat*G),Math.cos(lat*G),lon*G,raio(),x0,y0)
  return p
 }
 function medir(){
  c=$('#globo61');w=caixa61.clientWidth;h=caixa61.clientHeight;dpr=Math.min(2,devicePixelRatio||1)
  c.width=w*dpr;c.height=h*dpr;ctx=c.getContext('2d');pedir()
 }
 function desenhar(){
  quadro=0
  if(!ligado||!ctx)return
  const [x0,y0]=centro(),r=raio(),sl=Math.sin(lat*G),cl=Math.cos(lat*G),l0=lon*G
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
  const brilho=ctx.createRadialGradient(x0,y0,r*.96,x0,y0,r*1.14)
  brilho.addColorStop(0,'#7fd4ff88');brilho.addColorStop(1,'#7fd4ff00')
  ctx.fillStyle=brilho;ctx.beginPath();ctx.arc(x0,y0,r*1.14,0,7);ctx.fill()
  const mar=ctx.createRadialGradient(x0-r*.35,y0-r*.4,r*.1,x0,y0,r)
  mar.addColorStop(0,'#3f93ad');mar.addColorStop(1,'#0f4660')
  ctx.fillStyle=mar;ctx.beginPath();ctx.arc(x0,y0,r,0,7);ctx.fill();ctx.save();ctx.clip()
  ctx.strokeStyle='#ffffff14';ctx.lineWidth=1
  for(let a=-180;a<180;a+=30){ctx.beginPath();let v=false;for(let b=-80;b<=80;b+=8){const p=ponto(Math.sin(b*G),Math.cos(b*G),a*G,sl,cl,l0,r,x0,y0);if(p[2]){v?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);v=true}else v=false}ctx.stroke()}
  ctx.lineWidth=.7;ctx.strokeStyle='#355f63'
  for(const f of formas){
   ctx.beginPath();let tem=false
   for(const anel of f.aneis){
    const ps=anel.map(q=>ponto(q[0],q[1],q[2],sl,cl,l0,r,x0,y0))
    if(!ps.some(p=>p[2]))continue
    tem=true;ps.forEach((p,n)=>n?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()
   }
   if(!tem)continue
   ctx.fillStyle=cores[f.id];ctx.fill();ctx.stroke()
  }
  const luz=ctx.createRadialGradient(x0-r*.45,y0-r*.5,r*.2,x0,y0,r*1.02)
  luz.addColorStop(0,'#ffffff22');luz.addColorStop(.55,'#00000000');luz.addColorStop(1,'#00121fb0')
  ctx.fillStyle=luz;ctx.fillRect(x0-r,y0-r,r*2,r*2);ctx.restore()
  posicionar61()
 }
 const pedir=()=>{if(!quadro)quadro=requestAnimationFrame(desenhar)}
 function colorir(){for(const f of formas)cores[f.id]=f.id==='BRA'?'#a9d8b5':f.i>=0?corPais61(f.i):'#b9b8aa'}
 return {
  get ligado(){return ligado},projetar,medir,
  escala:()=>z*.5,
  // Pontos da tela por unidade do mapa, no centro do globo.
  porPonto:()=>raio()*G/16,
  girar(dx,dy){const g=57.3/raio();lon-=dx*g;lat=Math.max(-75,Math.min(75,lat+dy*g));lon=((lon+540)%360)-180;pedir();vagar=0},
  zoom(f){
   z=Math.max(.75,Math.min(3.4,z*f));vagar=0;pedir()
   clearTimeout(zoomTimer50);zoomTimer50=setTimeout(()=>{if(!ligado)return;if(z>3){const mx=(lon+80)*16,my=(10-lat)*16;this.fechar();area=0;zoom=.8;x=(420-mx)*zoom;y=(420-my)*zoom;map()}else pintarPontos61()},150)
  },
  abrir(mx=420,my=420){
   if(!formas)preparar()
   if(layer===13||layer===14||layer>=3&&layer<=5)layer=0
   ligado=true;[lon,lat]=mundo(mx,my);lat=Math.max(-60,Math.min(60,lat));z=1
   $('#globo61').hidden=false;$('#world').style.display='none';$('#atlas').classList.add('espaco61')
   colorir();medir();map()
  },
  fechar(){
   if(!ligado)return
   ligado=false;$('#globo61').hidden=true;$('#world').style.display='';$('#atlas').classList.remove('espaco61')
  },
  alternar(){if(ligado){this.fechar();area=0;x=y=0;zoom=1;map()}else this.abrir(centers[area][0]-x/zoom,centers[area][1]-y/zoom)},
  olhar(mx,my){[lon,lat]=mundo(mx,my);lat=Math.max(-70,Math.min(70,lat));pedir();pintarPontos61()},
  tocar(px,py){
   const [x0,y0]=centro(),r=raio(),a=(px-x0)/r,b=(y0-py)/r,q=a*a+b*b
   if(q>1)return
   const cz=Math.sqrt(1-q),sl=Math.sin(lat*G),cl=Math.cos(lat*G)
   const la=Math.asin(b*cl+cz*sl)/G,lo=lon+Math.atan2(a,cz*cl-b*sl)/G,mx=(((lo+540)%360)-180+80)*16,my=(10-la)*16
   // O teste acontece no espaço do mapa, sem a escala da tela.
   ctx.save();ctx.setTransform(1,0,0,1,0,0)
   const f=formas.findLast(f=>f.id!=='BRA'&&ctx.isPointInPath(f.path,mx,my))
   ctx.restore()
   if(f)tocarPais94(f.id);else if(!formas.some(f=>f.id==='BRA'&&ctx.isPointInPath(f.path,mx,my)))perto94(px,py)
  },
  atualizar(){if(ligado){colorir();pedir()}},
  // Gira devagar quando ninguém mexe.
  passo(){if(ligado&&moving()&&!modal.open&&visible50()&&!reagiram61().length&&++vagar>8){lon+=.5;pedir()}}
 }
})()
