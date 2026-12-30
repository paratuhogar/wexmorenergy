'use strict'
const $ = selector => document.querySelector(selector)
const form = $('#lead')
const webInbox = form.hasAttribute('action')
const fields = form.elements
const params = new URLSearchParams(location.search)
const body = document.body.dataset
const nav = $('nav')
const toggle = $('.toggle')
function menu(open) {
  nav.classList.toggle('open',open)
  toggle.setAttribute('aria-expanded',String(open))
}
toggle.onclick = () => menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{
  if (!e.target.closest('.langs')) $('.langs').open=false
  if (!e.target.closest('.toggle,.models summary')) menu(false)
})
document.addEventListener('keydown',e=>{
  if (e.key!=='Escape') return
  if (nav.classList.contains('open')) toggle.focus()
  if ($('.langs').open) $('.langs summary').focus()
  menu(false)
  $('.langs').open=false
})
// A fresh interval starts only after the logo is back in view.
const shine = $('.shine')
if (shine && 'IntersectionObserver' in window && CSS.supports('mask-image','url(wexmor.svg)')) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  let inView = false, timer
  function scheduleShine(){
    clearInterval(timer)
    shine.classList.remove('repeat')
    if (inView && motion.matches && !document.hidden)
      timer = setInterval(()=>shine.classList.add('repeat'), 25000)
  }
  new IntersectionObserver(([entry])=>{
    inView = entry.intersectionRatio >= .9
    scheduleShine()
  },{threshold:.9}).observe(shine)
  shine.addEventListener('animationend',()=>shine.classList.remove('repeat'))
  motion.addEventListener?.('change',scheduleShine)
  document.addEventListener('visibilitychange',scheduleShine)
}
function remember(name,value) {
  try {
    if (value) sessionStorage.setItem('wex-'+name,value)
    return value || sessionStorage.getItem('wex-'+name) || ''
  } catch {return value || ''}
}
const campaign={}
if(['utm_source','utm_campaign','utm_medium'].some(k=>params.has(k))){
  try {for(const field of ['utm_source','utm_medium','utm_campaign']) sessionStorage.removeItem('wex-'+field)} catch {}
}
for (const name of ['utm_source','utm_medium','utm_campaign']) {
  const v=params.get(name)||''
  campaign[name]=remember(name,/^[a-zA-Z][a-zA-Z0-9_-]{0,49}$/.test(v)?v:'')
}
const all = selector => [...document.querySelectorAll(selector)]
const lang = document.documentElement.lang
const prefix = body.prefix
const dropdown = $('.models')
document.addEventListener('click',e=>{
  if (!e.target.closest('.models summary')) dropdown.open=false
})
document.addEventListener('keydown',e=>{
  if (e.key==='Escape') dropdown.open=false
})
function activeSection(){
  const section=location.hash
  for(const a of all('nav a[href^="#"], .compact')){
    if(a.hash===section) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
activeSection()
addEventListener('hashchange',activeSection)
if (!$('#configurador') && ['#configurador','#equipment-title','#catalog-search','#container-cart'].includes(location.hash))
  location.replace(prefix+'/catalogo/'+location.search+'#configurador')

for(const link of all('.network a[data-iso]')){
  const group=link.closest('.atlas') ? '.market-links' : '.atlas'
  const peer=$(group+' a[data-iso="'+link.dataset.iso+'"]')
  for(const event of ['mouseenter','mouseleave','focus','blur'])
    link.addEventListener(event,()=>peer.classList.toggle('lit',link.matches(':hover,:focus-visible')))
}
const blocking=new Set()
const floating=$('.floating')
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) {
    if(entry.isIntersecting) blocking.add(entry.target)
    else blocking.delete(entry.target)
  }
  floating.hidden=blocking.size>0
},{rootMargin:'0px 0px -1px 0px'})
for (const el of all('.quote,footer')) observer.observe(el)

const photos=new IntersectionObserver(entries=>{
  for(const {target,intersectionRatio} of entries)if(intersectionRatio>=0.3){
    target.src=target.dataset.full
    photos.unobserve(target)
  }
},{threshold:0.3})
for(const img of all('img[data-full]'))photos.observe(img)
const cards=all('[data-product]')
let current=0
all('.slideControls button').forEach((button,index)=>button.onclick=()=>{
  current=(current+(index?1:-1)+cards.length)%cards.length
  const card=cards[current]
  const pic=card.querySelector('picture').cloneNode(true)
  pic.querySelector('img').loading='eager'
  pic.querySelector('img').src=pic.querySelector('img').dataset.full
  if(!current){
    pic.className=''
    pic.querySelector('img').src='/assets/2-840.webp'
  }
  $('.scene').replaceChildren(pic)
  $('.hook').textContent=card.dataset.rate
  const link=$('.slideControls a')
  link.href=card.querySelector('a').href
  link.textContent=card.dataset.power+' kW · '+card.dataset.product+' ↗'
  quickContact()
})
if($('#recorrido')){
  const frames=all('.frame')
  const [back,play,next]=all('.tour-controls button')
  let position=0,timer
  function stop(){
    clearInterval(timer)
    timer=null
    play.textContent='▶'
    play.setAttribute('aria-pressed','false')
  }
  function go(step){
    frames[position].hidden=true
    position=(position+step+frames.length)%frames.length
    frames[position].hidden=false
    back.disabled=position===0
    next.disabled=position===frames.length-1
    if(next.disabled) stop()
  }
  back.onclick=()=>{stop();go(-1)}
  next.onclick=()=>{stop();go(1)}
  play.onclick=()=>{
    if(timer) return stop()
    if(next.disabled) go(1)
    timer=setInterval(()=>go(1),3200)
    play.textContent='Ⅱ'
    play.setAttribute('aria-pressed','true')
  }
  go(0)
  document.addEventListener('visibilitychange',stop)
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe($('#recorrido'))
}

function quickContact(){
  const sku=cards[current]?.dataset.product||body.model
  const country=fields.country.value && fields.country.value!=='otro'?fields.country.selectedOptions[0].text:''
  for(const a of all('a.direct,a.floating')){
    const url=new URL('https://wa.me/15613122929')
    url.searchParams.set('text',[form.dataset.intro,sku,country].filter(Boolean).join(' · '))
    a.href=url
  }
}
function destination(){
  quickContact()
  const other=fields.country.value==='otro'
  $('#route-note').hidden=!fields.country.selectedOptions[0]?.closest('[data-expansion]')
  $('#other').hidden=!other
  fields.other.required=other
  fields.other.disabled=!other
  for(const a of all('.cards a:not(.select):not([download]),.models a,.slideControls a,.language a')){
    const url=new URL(a.href)
    if(!other && fields.country.value) url.searchParams.set('pais',fields.country.value)
    else url.searchParams.delete('pais')
    if(a.hreflang){
      url.hash=location.hash
      if($('#brand-filter') && $('#brand-filter').value)url.searchParams.set('marca',$('#brand-filter').value)
    }
    a.href=url
  }
}
const requestedCountry=body.market||params.get('pais')
if(requestedCountry && [...fields.country.options].some(o=>o.value===requestedCountry)) fields.country.value=requestedCountry
fields.country.onchange=destination
destination()
addEventListener('hashchange',destination)
for(const link of all('.network [aria-current]'))link.onclick=()=>{fields.country.value=body.market;destination()}

const [success,failure,confirmSend,invalid,sending]=form.dataset.status.split('|')
const statusBox=form.querySelector('[role=status]')
function show(message){statusBox.textContent=message;statusBox.focus()}
function track(event){
  if(!webInbox||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return
  const data={...campaign,event,country:fields.country.value,model:body.model}
  fetch('/api/events',{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'application/json'},keepalive:true}).catch(()=>{})
}
track('view')
document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(a?.href.startsWith('https://wa.me/')) track('whatsapp')
  if(a?.href.startsWith('mailto:')) track('email')
  if(a?.hasAttribute('download')||a?.pathname.endsWith('.pdf')) track('pdf')
})

const info=$('.calculator').dataset
const extras=$('#extras')
const labels=JSON.parse(extras.dataset.labels)
const lines=all('[data-sku]')
const rates=new Map(lines.map(row=>[row.dataset.sku,Number(row.dataset.price)]))
const units=Object.create(null)
const fob=()=>$('input[name=fob]:checked')
const cash=value=>value.toString().replace(/\B(?=(\d{3})+(?!\d))/g,{es:'.',en:',',ht:' ',fr:' '}[lang])+' USD'
let key=''
function resetStatus(){
  fields.contact.setCustomValidity('')
  key=''
  statusBox.textContent=''
}
form.oninput=resetStatus
function totals(){
  let total=0, count=0, pending=false
  for(const [id,n] of Object.entries(units)){
    count+=n
    if(rates.has(id))total+=rates.get(id)*n
    else pending=true
  }
  return {total,count,pending}
}
function render(){
  const {total,count,pending}=totals()
  for(const line of lines)line.querySelector('output').textContent=cash((units[line.dataset.sku]||0)*line.dataset.price)
  for(const row of [...extras.children]) if(!units[row.dataset.id])row.remove()
  for(const [id,name] of Object.entries(labels)){
    if(!units[id]||extras.querySelector('[data-id="'+id+'"]'))continue
    const row=document.createElement('div')
    row.className='line'
    row.dataset.id=id
    const label=document.createElement('b')
    label.textContent=name
    const counter=$('.line .counter').cloneNode(true)
    counter.dataset.id=id
    for(const child of counter.children)child.setAttribute('aria-label',(child.textContent||info.unit)+' '+name)
    const cost=document.createElement('small')
    cost.textContent=info.pending
    row.append(label,counter,cost)
    extras.append(row)
  }
  for(const counter of all('.counter')){
    const input=counter.querySelector('input')
    const value=units[counter.dataset.id]||0
    if(input!==document.activeElement || input.value!=='') input.value=value
    counter.querySelector('button').disabled=!value
  }
  if($('#count'))$('#count').textContent=count
  $('#amount').textContent=pending&&!total?info.pending:cash(total)
  $('#subtotal-note').hidden=!pending||!total
  $('#empty').hidden=true
  $('#reset-quote').hidden=!count
  if(!count){
    form.hidden=true
    $('#request').setAttribute('aria-expanded','false')
  }
  remember('quote-v1',JSON.stringify({units,fob:fob().value}))
}
function change(id,n){
  const previous=units[id]||0
  if(Number.isSafeInteger(n)&&n>=0&&(rates.has(id)||Object.hasOwn(labels,id))){
    units[id]=n
    const {count,total}=totals()
    if(!Number.isSafeInteger(total)||!Number.isSafeInteger(count))units[id]=previous
    if(!units[id])delete units[id]
  }
  resetStatus()
  render()
}
function restore(){
  let data={}
  try{data=JSON.parse(remember('quote-v1'))||{}}catch{}
  for(const id of Object.keys(units))delete units[id]
  if(data.fob==='US'||data.fob==='PA')$('input[value="'+data.fob+'"]').checked=true
  for(const [id,n] of Object.entries(data.units||{}))change(id,n)
  render()
}
restore()
addEventListener('pageshow',e=>{if(e.persisted)restore()})
document.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-delta]')
  if(!btn)return
  const id=btn.closest('.counter').dataset.id
  change(id,(units[id]||0)+Number(btn.dataset.delta))
})
document.addEventListener('input',e=>{
  const counter=e.target.closest('.counter')
  if(!counter)return
  const value=e.target.value
  change(counter.dataset.id,/^\d*$/.test(value)?Number(value):NaN)
})
document.addEventListener('focusout',e=>{
  const counter=e.target.closest('.counter')
  if(counter)e.target.value=units[counter.dataset.id]||0
})
for(const radio of all('[name=fob]')) radio.onchange=()=>{resetStatus();render()}
for(const link of all('[data-select]'))link.onclick=()=>{
  const id=link.dataset.select
  if(!units[id])change(id,1)
}
if($('.hero-quote'))$('.hero-quote').onclick=()=>cards[current].querySelector('.select').onclick()
$('#reset-quote').onclick=()=>{
  if(confirm($('#reset-quote').textContent+'?')){
    for(const id of Object.keys(units))delete units[id]
    form.reset()
    destination()
    resetStatus()
    render()
  }
}
$('#request').onclick=()=>{
  if(!totals().count){
    $('#empty').hidden=false
    $('.line input').focus()
    return
  }
  form.hidden=false
  $('#request').setAttribute('aria-expanded','true')
  fields.company.focus({preventScroll:true})
  form.scrollIntoView({block:'nearest'})
}
form.onsubmit=async e=>{
  e.preventDefault()
  if(form.hidden||!totals().count)return
  const channel=e.submitter?.value||'whatsapp'
  const data=Object.fromEntries(new FormData(form))
  const contact=data.contact.trim()
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^\+?\d{7,15}$/.test(contact.replace(/[\s().-]/g,''))){
    fields.contact.setCustomValidity(invalid)
    fields.contact.reportValidity()
    return
  }
  for(const el of [...form.elements].filter(el=>el.required&&!el.disabled)){
    if(!el.value.trim()){el.value='';el.reportValidity();return}
  }
  if(channel!=='web'){
    const parts=[form.dataset.intro+' · Wexmor Energy']
    for(const el of [fields.company,fields.country,fields.contact]){
      const value=el===fields.country?(data.country==='otro'?data.other:el.selectedOptions[0].text):el.value
      parts.push(el.labels[0].firstChild.textContent+' — '+value.trim())
    }
    for(const line of lines){
      const q=units[line.dataset.sku]
      if(q)parts.push('MUST '+line.dataset.name+' × '+q+' = '+line.querySelector('output').textContent)
    }
    for(const [id,name] of Object.entries(labels))if(units[id])parts.push(name+' × '+units[id]+' · '+info.pending)
    parts.push(fob().value==='PA'?$('#delivery').textContent.split(')')[0]+')':'FOB Miami',
      'Total '+$('#amount').textContent+($('#subtotal-note').hidden?'':' · '+info.partial),$('.quote-intro .terms').textContent)
    const text=encodeURIComponent(parts.join('\n'))
    track(channel)
    if(channel==='whatsapp')window.open('https://wa.me/15613122929?text='+text,'_blank','noopener,noreferrer')
    else {
      const link=document.createElement('a')
      link.href='mailto:sales@wexmorenergy.com?subject='+encodeURIComponent('Wexmor Energy · '+form.dataset.intro)+'&body='+text
      link.click()
    }
    show(confirmSend)
    return
  }
  if(!webInbox||form.ariaBusy==='true')return
  if(!data.consent){fields.consent.required=true;fields.consent.reportValidity();fields.consent.required=false;return}
  data.units=units
  data.fob=fob().value
  key ||= crypto.randomUUID?.() || [...crypto.getRandomValues(new Uint8Array(18))].map(n=>n.toString(16).padStart(2,'0')).join('')
  form.ariaBusy='true'
  statusBox.textContent=sending
  const controls=[...form.elements].filter(el=>!el.disabled)
  controls.forEach(el=>el.disabled=true)
  try{
    const result=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({...data,...campaign,key,lang:document.documentElement.lang}),signal:AbortSignal.timeout(9000)})
    if(!result.ok)throw Error()
    const {id}=await result.json()
    if(!id)throw Error()
    show(success+' · '+id)
    form.reset()
    key=''
  }catch{show(failure)}
  finally{
    controls.forEach(el=>el.disabled=false)
    form.ariaBusy='false'
    destination()
  }
}
if($('#configurador')){
  const products=all('#product-grid article')
  const search=$('#catalog-search'), brand=$('#brand-filter')
  const filters=all('[data-category]')
  function normalizeSearch(text) {
      return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
          .replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s+(k?wh?|v|ah)\b/g,'$1$2')
          .replace(/[-–/]+/g,' ')
          .replace(/\b(\d+(?:\.\d+)?)k(wh?)\b/g, (_,n,unit)=>Math.round(Number(n)*1e6)/1000+unit)
          .trim();
  }
  const terms={panels:'panel solar panneau panno',batteries:'batería battery',stations:'estación station',inverters:'inversor inverter'}
  const index=products.map(card=>{
    const text=normalizeSearch([card.dataset.brand,card.querySelector('h2').textContent,
      ...[...card.querySelectorAll('li')].map(li=>li.textContent),terms[card.dataset.type]].join(' '))
    return {card,words:text.split(/\s+/),compact:text.replace(/\s/g,'')}
  })
  let category='all'
  function filter(){
    const tokens=normalizeSearch(search.value).split(/\s+/)
    let count=0
    for(const {card,words,compact} of index){
      const matches=tokens.every(term=>/^\d+(?:\.\d+)?(?:k?wh?|v|ah)$/.test(term)?words.includes(term):compact.includes(term))
      card.hidden=!!((brand.value && brand.value!==card.dataset.brand)||(category!=='all' && category!==card.dataset.type)||!matches)
      if(!card.hidden)count++
    }
    for(const button of filters)button.setAttribute('aria-pressed',String(button.dataset.category===category))
    $('#matches').textContent=count+' / '+products.length
    remember('filters-'+location.pathname,JSON.stringify({source:location.search,q:search.value,brand:brand.value,category}))
    destination()
    for(const link of all('.language a')){
      const url=new URL(link.href)
      for(const [name,value] of [['marca',brand.value],['q',search.value],['categoria',category]]){
        if(value)url.searchParams.set(name,value)
        else url.searchParams.delete(name)
      }
      link.href=url
    }
  }
  for(const button of filters)button.onclick=()=>{category=button.dataset.category;filter()}
  if(!brand.hidden && [...brand.options].some(o=>o.value===params.get('marca')))brand.value=params.get('marca')
  search.value=params.get('q')||''
  if(filters.some(b=>b.dataset.category===params.get('categoria')))category=params.get('categoria')
  try{
    const saved=JSON.parse(remember('filters-'+location.pathname))
    if(saved?.source===location.search){
      search.value=saved.q
      brand.value=saved.brand
      category=saved.category
    }
  }catch{}
  search.oninput=brand.onchange=filter
  $('#clear-filters').onclick=()=>{search.value=brand.value='';category='all';filter()}
  filter()
}
