const language = document.documentElement.lang
const labels = {
 es:['Cotizar','Solicitar cotización','Cerrar recorrido','Pausar','Repetir','Continuar','Reproducir','Panamá','Nicaragua','Costa Rica','Haití','Venezuela','Ecuador'],
 fr:['Devis','Demander un devis','Fermer la présentation','Pause','Revoir','Reprendre','Lire','Panama','Nicaragua','Costa Rica','Haïti','Venezuela','Équateur'],
 ht:['Mande pri','Mande yon pri','Fèmen prezantasyon an','Poz','Gade ankò','Kontinye','Kòmanse','Panama','Nikaragwa','Kosta Rika','Ayiti','Venezyela','Ekwatè']
}[language]
const chapters = {
 es:[
 [0, "Equipos", "Venta mayorista · MUST", "Elige la potencia", "Compara las estaciones MUST de 2, 3 y 6 kW según las necesidades de tus clientes.", "Estaciones MUST de 2, 3 y 6 kW. Imágenes de las series HBP1800 OLV, HBP3000 LV y HBP3300 TLV."],
 [5, "Embalaje", "Serie HBP · 2, 3 y 6 kW", "Embalaje de<br>los equipos", "Cada estación va en su propia caja. Indica cuántas unidades quieres de cada modelo.", "Los tres equipos se embalan en cajas MUST."],
 [9, "Carga", "Pedidos por volumen", "Carga del<br>contenedor", "Las cajas se agrupan en el contenedor. Consultamos la disponibilidad y el precio según el volumen de tu pedido.", "Las cajas de MUST entran en el contenedor de Wexmor Energy."],
 [15, "Embarque", "Opciones de entrega", "Opciones de<br>embarque", "El contenedor pasa del camión al barco. Con tu ciudad o puerto de destino evaluamos la ruta y los costes.", "Ejemplo de transporte de un contenedor por carretera y mar."],
 [19.5, "Mercados", "Oficina comercial · Panamá", "Elige tu mercado", "Toca un país para seleccionarlo en la cotización. En Panamá encontrarás nuestra oficina comercial.", "Mapa de la oficina comercial en Panamá y los cinco mercados objetivo."],
 [24.5, "Cotizar", "Wexmor Energy · MUST", "Pide tu<br>cotización", "Indica el país, el modelo y la cantidad. Te confirmamos disponibilidad, precio y condiciones de entrega.", "Estaciones MUST de 2, 3 y 6 kW. Solicita una cotización en wexmorenergy.com."]
],
 fr:[
 [0, "Modèles", "Vente en gros · MUST", "Choisissez la<br>puissance", "Comparez les stations MUST de 2, 3 et 6 kW selon les besoins de vos clients.", "Stations MUST de 2, 3 et 6 kW."],
 [5, "Emballage", "Série HBP · 2, 3 et 6 kW", "Emballage des<br>stations", "Chaque station est emballée séparément. Indiquez la quantité souhaitée par modèle.", "Les trois modèles sont emballés dans des cartons MUST."],
 [9, "Chargement", "Commandes en gros", "Chargement du<br>conteneur", "Les cartons sont regroupés dans le conteneur. Nous vérifions la disponibilité et le tarif selon le volume.", "Les cartons entrent dans le conteneur Wexmor Energy."],
 [15, "Transport", "Livraison", "Options<br>d’expédition", "Le conteneur passe du camion au navire. La ville ou le port de destination nous permet d’évaluer le trajet et les frais.", "Transport du conteneur par route et par mer."],
 [19.5, "Marchés", "Bureau commercial · Panama", "Votre marché", "Choisissez un pays sur la carte pour le devis. Notre bureau commercial se trouve au Panama.", "Bureau au Panama et cinq marchés cibles."],
 [24.5, "Devis", "Wexmor Energy · MUST", "Demandez<br>un devis", "Indiquez le pays, le modèle et la quantité. Nous vous confirmons la disponibilité, le prix et les conditions de livraison.", "Stations MUST de 2, 3 et 6 kW."]
 ],
 ht:[
 [0, "Modèl", "Lavant an gwo · MUST", "Chwazi pisans lan", "Konpare estasyon MUST 2, 3 ak 6 kW yo selon bezwen kliyan ou yo.", "Estasyon MUST 2, 3 ak 6 kW."],
 [5, "Anbalaj", "Seri HBP · 2, 3 ak 6 kW", "Anbalaj aparèy yo", "Chak estasyon gen bwat pa li. Di nou konbyen inite ou bezwen pou chak modèl.", "Yo mete twa aparèy yo nan bwat MUST."],
 [9, "Chajman", "Kòmand an gwo", "Chaje kontenè a", "Yo mete bwat yo nan kontenè a. Nou verifye sa ki disponib ak pri a selon kantite ou mande a.", "Bwat yo antre nan kontenè Wexmor Energy a."],
 [15, "Transpò", "Livrezon", "Transpò pa bato", "Yo transfere kontenè a soti sou kamyon an pou mete l sou bato a. Bay vil la oswa pò a pou n evalye wout la ak depans yo.", "Transpò kontenè a sou kamyon ak sou bato."],
 [19.5, "Mache", "Biwo komèsyal · Panama", "Chwazi mache ou", "Peze sou yon peyi pou chwazi l nan demann pri a. Biwo komèsyal nou an nan Panama.", "Biwo Panama a ak senk mache nou vize yo."],
 [24.5, "Pri", "Wexmor Energy · MUST", "Mande pri an gwo", "Bay peyi a, modèl la ak kantite a. N ap konfime sa ki disponib, pri a ak kondisyon livrezon yo.", "Estasyon MUST 2, 3 ak 6 kW."]
 ]
}[language]
const {sin,cos,PI}=Math
const duration=29
const reduce=matchMedia('(prefers-reduced-motion: reduce)')

export function mount(parent, markup) {
 const inline = parent.classList.contains('tour-stage')
 const route = parent.closest('#recorrido')
 const host = document.createElement('div')
 const root = host.attachShadow({mode:'open'})
 root.append(markup)
 if(inline)host.className="inline"
 const el=id=>root.getElementById(id),all=q=>[...root.querySelectorAll(q)]
 const scroll = root.querySelector('.tour-scroll')
 el('close').ariaLabel=labels[2]
 if(inline)root.querySelector('header').remove()
 else el('close').onclick=()=>parent.close()
 all('.cta').forEach(a=>a.textContent=labels[a.closest('#contact')?1:0]+' ↗')
 all('.market').forEach((a,i)=>{
  a.setAttribute('aria-label',labels[i+7])
  a.querySelector('text').textContent=labels[i+7]
 })
 root.addEventListener('click',event=>{
  const a=event.target.closest('a')
  if(!a || !a.getAttribute('href').startsWith('#'))return
  event.preventDefault()
  const target=document.querySelector(a.getAttribute('href'))
  if(a.dataset.country){
   const field=document.querySelector('#container-lead-form [name=country]')
   field.value=a.dataset.country
   for(const name of ['input','change'])field.dispatchEvent(new Event(name,{bubbles:true}))
  }
  if(!inline)parent.close()
  target.tabIndex=-1
  target.focus({preventScroll:true})
  target.scrollIntoView()
 })
 const still=[2,6.6,11.3,18.5,23,27]
 const nav=chapters.map((c,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<b>0'+(i+1)+'</b>'+c[1]
  b.onclick=()=>{
   if(inline){
    const position=(i+.5)/chapters.length
    const bounds=route.getBoundingClientRect()
    window.scrollBy(0,bounds.top+position*(bounds.height-parent.parentElement.offsetHeight))
    return
   }
   const moment=frame && !reduce.matches?c[0]:still[i]
   seek(moment)
  }
  root.querySelector('footer').append(b)
  return b
 })
 const cartons=Array.from({length:3},()=>{
  const group=document.createElementNS('http://www.w3.org/2000/svg','g')
  group.innerHTML='<rect x="-4" y="-3" width="108" height="108" fill="#170f0a" opacity=".42"/><use href="#boxSide"/><use href="#boxEnd"/><use href="#boxTop"/>'
  el('units').append(group)
  return group.children
 })
 const linings=all("#lining path")
 const devices=all('.device'),plinths=all('.plinth'),ratings=all('.rating'),markets=all('.market')
 function smooth(x,a,b){
  const t=Math.max(0,Math.min(1,(x-a)/(b-a)))
  return t*t*(3-2*t)
 }
 function fade(g,n){
  g.style.opacity=n
  g.style.visibility=n?'visible':'hidden'
 }
 function move(id,dx,dy,opacity=1){
  const g=el(id)
  g.setAttribute('transform','translate('+dx+' '+dy+')')
  fade(g,opacity)
 }
 const mix=(a,b,t)=>a+(b-a)*t
 function container(x,packing,zoom){
  const ramp=(a,b)=>smooth(x,a,b)
  const turn=ramp(.68,.91),raise=ramp(.75,.89),settle=ramp(.9,1)
  const angle=.905*(1-turn),pitch=.28*(1-turn),scale=1+.12*(1-turn)
  const ux=scale*cos(angle),uy=scale*sin(angle)*sin(pitch)
  const vx=-scale*sin(angle),vy=scale*cos(angle)*sin(pitch),h=scale*cos(pitch)
  const X=29+221*turn,Y=92+145*ramp(.63,.78)-141*raise+122*settle
  const origin=(u,v,y)=>[X+ux*u+vx*v,Y+uy*u+vy*v+h*y]
  function plane(g,u,v,y,a,b,c,d){
   const [left,top]=origin(u,v,y)
   g.setAttribute('transform','matrix('+[a,b,c,d,left,top].join(' ')+')')
  }
  function side(g,u,v,y){plane(g,u,v,y,ux,uy,0,h)}
  function end(g,u,v,y){plane(g,u,v,y,-vx,-vy,0,h)}
  function top(g,u,v,y){plane(g,u,v,y,ux,uy,vx,vy)}
  side(el('stand'),0,0,136)
  el('stand').style.opacity=1-ramp(.62,.71)
  side(el('interior'),0,-142,0)
  top(el('base'),0,-142,136)
  top(el('roof'),0,-142,0)
  side(el('cargo'),0,0,0)
  end(el('rim'),440,0,0)
  const track=440+920*ramp(.56,.68)
  top(el('tray'),track,-137,136)
  side(el('rail'),track,-5,136)
  side(el('post'),440,-142,0)
  const open=ramp(.014,.148)-ramp(.546,.667)
  const far=el('farDoor'),before=el(open<.35?'rim':'post')
  if(far.nextElementSibling!==before)before.before(far)
  for(const sign of [1,-1]){
   const theta=4.47*open,du=sin(theta),dv=sign*cos(theta)
   plane(el(sign===1?'farDoor':'nearDoor'),440,sign===1?-142:0,2,du*ux+dv*vx,du*uy+dv*vy,0,h)
  }

  const body=smooth(packing,3.48,4.36)
  for(const id of ['stand','interior','base','tray','rail','farDoor','post','roof','cargo','rim','nearDoor']){
   fade(el(id),body*(id==='stand'?1-ramp(.62,.71):1))
  }
  cartons.forEach(([shadow,front,label,lid],i)=>{
   const u=535+i*134-473*ramp(.146+.014*i,.50+.014*i)
   const box=front.parentNode
   box.style.filter=u<388?'brightness('+(1-.4*smooth(388-u,0,115))+')':''
   const p=packing-.26*i
   const rise=smooth(p,.20,1.28),seal=smooth(p,1.97,2.74)
   const angle=1.33*(1-seal)
   const size=mix(1.60,1.12,zoom)
   const [x0,y0]=origin(u,-21,42)
   const left=mix(139+i*271-112,x0,zoom)
   const topY=mix(232+305*(1-rise),y0,zoom)
   const a=ux*size/scale,b=uy*size/scale,c=vx*size/scale,d=vy*size/scale,e=h*size/scale
   function face(g,x,y,A,B,C,D){
    g.setAttribute('transform','matrix('+[A,B,C,D,x,y].join(' ')+')')
   }
   const lining=linings[i]
   lining.setAttribute('d', 'M'+left+' '+topY+'l'+[-100*c,-100*d]+' '+[100*a,100*b]+' '+[100*c,100*d]+'Z')
   fade(lining,rise*(1-seal))
   fade(box,rise)
   face(shadow,left,topY+94*e,-c,-d,a,b)
   face(front,left,topY,a,b,0,e)
   face(label,left+100*a,topY+100*b,-c,-d,0,e)
   face(lid,left-100*c,topY-100*d,a,b,c*cos(angle),d*cos(angle)-e*sin(angle))
   fade(lid,smooth(p,1.84,2.08))
  })
 }
 let current=-1
 function paint(t){
  const ramp=(a,b)=>smooth(t,a,b)
  const index=chapters.findLastIndex(c=>t>=c[0])
  if(current!==index){
   const ch=chapters[index]
   el('step').textContent=ch[2]
   el('title').innerHTML=ch[3]
   el('desc').textContent=ch[4]
   el('scene').setAttribute('aria-label',ch[5])
   root.querySelector('section').classList.toggle('end',index===5)
   el('contact').style.display=index===5?'block':'none'
   nav.forEach((b,j)=>j===index?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
   if(inline)route.querySelector('.tour-count').textContent='0'+(index+1)+' / 06'
   current=index
  }
  nav.forEach((b,j)=>{
   const a=chapters[j][0],end=chapters[j+1]?.[0]??duration
   b.style.setProperty('--progress',Math.max(0,Math.min(1,(t-a)/(end-a))))
  })
  const p=t-5
  const show=ramp(24.1,24.9)
  const productAlpha=1-ramp(7.62,7.90)+show
  fade(el('products'),productAlpha)
  if(productAlpha>0)devices.forEach((g,i)=>{
   const drop=p-.26*i,pack=smooth(drop,.05,.75),down=smooth(drop,.8,1.87)
   const into=1-smooth(drop,1.86,2.05)
   const enter=t>20?smooth(t,24.1+.08*i,24.87+.08*i):inline?smooth(t,.18*i,1.6+.2*i):smooth(t,0,.9+i*.1)
   const scale=mix(1,[.71,.56,.45][i],pack*(1-show))
   g.setAttribute('transform','translate(0 '+(350+(-135*pack+166*down)*(1-show)+(inline&&t<5?65:20)*(1-enter))+') scale('+scale+')')
   fade(g,t>20?enter:inline && t<5 ? .55+.45*enter : into)
   fade(plinths[i],t>20?enter:1-pack)
   fade(ratings[i],t>20?enter:1-smooth(drop,0,.42))
  })
  const visible=t>5.18&&t<20.8
  fade(el("lining"),visible?1:0)
  fade(el('transport'),visible?1:0)
  if(visible){
   const x=Math.min(1,Math.max(0,(t-9.38)/5.6))
   const lift=ramp(15.12,16.24)-ramp(17.2,18.38),sail=ramp(18.88,20.6)
   container(x,p,ramp(8.36,9.46))
   move('loading',-850*sail,-140*lift,1-sail)
   move('hoist',0,-122*(1-smooth(x,.9,1))-140*lift-270*ramp(18.38,19),smooth(x,.80,.90)*(1-sail))
   move('truck',830*(1-smooth(x,.78,.91))-830*ramp(15.85,16.97),0)
   move('boat',900*(1-ramp(16.80,17.66))-900*sail,0,1-sail)
   move('road',0,0,smooth(x,.68,.8)*(1-ramp(16.28,17.38)))
  }
  const atlas=ramp(19.45,20.45)-ramp(24,24.52)
  el("atlas").toggleAttribute("inert",atlas<.5)
  el("atlas").style.pointerEvents=atlas<.5?"none":"auto"
  move('atlas',36*(1-atlas),0,atlas)
  markets.forEach((m,i)=>{
   const alpha=atlas*ramp(19.78+i*.29,20.28+i*.29)
   fade(m,alpha)
   m.setAttribute('tabindex',alpha>.6?'0':'-1')
  })
 }
 parent.replaceChildren(host)
 if(inline){
  const pin=parent.parentElement
  // Each chapter occupies the same scrolling distance, with its key frame in the middle.
  let queued=false, previous=-1
  function update(){
   queued=false
   const bounds=route.getBoundingClientRect()
   const progress=Math.max(0,Math.min(1,-bounds.top/(bounds.height-pin.offsetHeight)))
   const value=progress*chapters.length
   const i=Math.min(chapters.length-1,Math.floor(value))
   const u=value-i
   const from=chapters[i][0]
   const to=chapters[i+1]?.[0]??duration
   const t=reduce.matches?still[i]:u<.5?mix(from,still[i],2*u):mix(still[i],to,2*u-1)
   if(t===previous)return
   previous=t
   paint(t)
  }
  function schedule(){
   if(!queued){queued=true;requestAnimationFrame(update)}
  }
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  reduce.addEventListener('change',schedule)
  update()
  return
 }
 const play=el('play')
 let time=0,frame=0,last=0
 function status(){
  const label=labels[frame?3:time===duration?4:time?5:6]
  play.title=label
  play.setAttribute('aria-label',label)
  play.textContent=frame?'Ⅱ':time===duration?'↻':'▶'
 }
 function stop(){cancelAnimationFrame(frame);frame=0;status()}
 function tick(now){
  time=Math.min(duration,time+Math.max(0,Math.min(now-last,100))/1000)
  last=now
  paint(time)
  if(time>=duration)stop()
  else frame=requestAnimationFrame(tick)
 }
 function start(){
  if(time>=duration)time=0
  last=performance.now()
  frame=requestAnimationFrame(tick)
  status()
 }
 function seek(t){
  const wasPlaying=!!frame
  stop()
  time=t
  paint(time)
  if(wasPlaying&&!reduce.matches)start()
  else status()
 }
 play.onclick=()=>frame?stop():start()
 let lastScroll=0
 scroll.addEventListener('scroll',()=>{
  if(!parent.open || scroll.scrollTop===lastScroll)return
  lastScroll=scroll.scrollTop
  const fraction=Math.min(1,Math.max(0,scroll.scrollTop/(scroll.scrollHeight-scroll.clientHeight)))
  stop()
  seek(reduce.matches?still[Math.min(5,Math.floor(fraction*6))]:duration*fraction)
 },{passive:true})
 parent.addEventListener('close',()=>{if(!parent.open)stop()})
 reduce.addEventListener('change',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return function open(){
  parent.showModal()
  lastScroll=scroll.scrollTop=0
  stop()
  seek(reduce.matches?still[0]:0)
  if(!reduce.matches)start()
 }
}
