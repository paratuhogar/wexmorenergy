'use strict'
const $ = selector => document.querySelector(selector)
const form = $('#container-lead-form')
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
  if (!e.target.closest('.toggle')) menu(false)
})
document.addEventListener('keydown',e=>{
  if (e.key!=='Escape') return
  if (nav.classList.contains('open')) toggle.focus()
  if ($('.langs').open) $('.langs summary').focus()
  menu(false)
  $('.langs').open=false
})
const oldSections = ['configurador','equipment-title','container-examples-title','catalog-search','container-cart']
function legacyLinks(){
  if (oldSections.includes(location.hash.slice(1)) && !$('#configurador'))
    location.replace('/catalogo/'+location.search+location.hash)
}
legacyLinks()
window.addEventListener('hashchange',legacyLinks)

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

const cards = [...document.querySelectorAll('[data-product]')]
let current=0
function rotate(delta) {
  current=(current+delta+cards.length)%cards.length
  const card=cards[current]
  const pic=card.querySelector('picture').cloneNode(true)
  pic.querySelector('source').sizes='(max-width:780px) 100vw, 55vw'
  pic.querySelector('img').loading='eager'
  $('.scene').replaceChildren(pic)
  const link=$('.slideControls a')
  link.href=card.querySelector('a').href
  link.innerHTML='<b>'+card.dataset.power+' kW</b> · '+card.dataset.product+' ↗'
}
document.querySelectorAll('.slideControls button').forEach((button,i)=>button.onclick=()=>rotate(i?1:-1))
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
function choose(field,value){
  if (value && [...field.options].some(o=>o.value===value)) field.value=value
}
choose(fields.country,params.get('pais') || body.market || remember('country'))
choose(fields.products,body.model||params.get('modelo'))
function syncModel(){
  const sku=fields.products.value
  const index=cards.findIndex(card=>card.dataset.product===sku)
  if(index>=0 && index!==current) rotate(index-current)
  for(const link of document.querySelectorAll('.langs a')){
    const url=new URL(link.href)
    if(sku.startsWith('HBP')) url.searchParams.set('modelo',sku)
    else url.searchParams.delete('modelo')
    link.href=url
  }
}
syncModel()
function syncMarket(){
  const destination=fields.country.value
  if(destination) remember('country',destination)
  else try {sessionStorage.removeItem('wex-country')} catch {}
  for(const a of document.querySelectorAll('.cards a:not(.select), .slideControls a, .langs a')){
    const url=new URL(a.href)
    if(destination) url.searchParams.set('pais',destination)
    else url.searchParams.delete('pais')
    a.href=url
  }
}
function setDestination(){
  const other=fields.country.value==='otro'
  $('#route-note').hidden=!fields.country.selectedOptions[0]?.closest('[data-expansion]')
  $('#other').hidden=!other
  fields.other.required=other
  fields.other.disabled=!other
  const country=other?fields.other.value.trim():fields.country.selectedIndex?fields.country.selectedOptions[0].text:''
  const sku=fields.products.selectedIndex?fields.products.selectedOptions[0].text:''
  for(const a of document.querySelectorAll('a.direct')) {
    const url=new URL(a.href)
    url.searchParams.set('text',[form.dataset.intro,sku,country].filter(Boolean).join(' · '))
    a.href=url
  }
}
fields.country.onchange=()=>{syncMarket();setDestination()}
fields.other.oninput=setDestination
fields.products.onchange=()=>{syncModel();setDestination()}
syncMarket()
setDestination()
function selectModel(card){
  fields.products.value=card.dataset.product
  syncModel()
  fields.products.dispatchEvent(new Event('input',{bubbles:true}))
  setDestination()
}
cards.forEach(card=>card.querySelector('.select').onclick=()=>selectModel(card))
if (cards.length){
  $('.hero-quote').onclick=()=>selectModel(cards[current])
  for (const a of document.querySelectorAll('.bar .compact, .tour-quote')) {
    a.onclick=()=>{
      if(!fields.products.value) selectModel(cards[current])
      if(a.matches('.tour-quote')) {
        const target=$('#cotizador')
        target.tabIndex=-1
        target.focus({preventScroll:true})
        target.scrollIntoView()
      }
    }
  }
}
const [success,failure,confirmSend,invalid,sending]=form.dataset.status.split('|')
const statusBox=form.querySelector('[role=status]')
function show(message){
  statusBox.textContent=message
  statusBox.focus()
}
function track(event,selected) {
  if (!webInbox || navigator.doNotTrack==='1' || navigator.globalPrivacyControl) return
  const data={...campaign,event,country:fields.country.value,model:selected?.startsWith("HBP")?selected:fields.products.value}
  fetch('/api/events',{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'application/json'},keepalive:true}).catch(()=>{})
}
track('view')
document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(a?.href.startsWith('https://wa.me/')) track('whatsapp')
  if(a?.href.startsWith('mailto:')) track('email')
  if(a?.hasAttribute('download')||a?.pathname.endsWith('.pdf')) track('pdf')
})
let key=''
form.oninput=()=>{
  fields.contact.setCustomValidity('')
  key=''
  statusBox.textContent=''
}
form.onsubmit=async e=>{
  e.preventDefault()
  const channel=e.submitter?.value||(webInbox?'web':'whatsapp')
  const data=Object.fromEntries(new FormData(form))
  const contact=data.contact.trim()
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^\+?\d{7,15}$/.test(contact.replace(/[\s().-]/g,''))){
    fields.contact.setCustomValidity(invalid)
    fields.contact.reportValidity()
    return
  }
  for(const el of [...form.elements].filter(el=>el.required && !el.disabled)){
    if(!el.value.trim()){el.value='';el.reportValidity();return}
  }
  if(channel!=='web'){
    const lines=[form.dataset.intro]
    for(const el of form.querySelectorAll('input:not([type=checkbox]),select,textarea')){
      if(el.disabled||!el.value.trim()||(el.name==='country'&&el.value==='otro'))continue
      lines.push(el.labels[0].firstChild.textContent+' — '+(el.name==='payment'?el.value:el.selectedOptions?.[0].text||el.value))
    }
    const text=encodeURIComponent(lines.join('\n'))
    track(channel)
    if(channel==='whatsapp') window.open('https://wa.me/15613122929?text='+text,'_blank','noopener,noreferrer')
    else location.href='mailto:sales@wexmorenergy.com?subject='+encodeURIComponent('Wexmor · '+data.products)+'&body='+text
    show(confirmSend)
    return
  }
  if(form.ariaBusy==='true')return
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
    choose(fields.country,data.country)
    choose(fields.products,data.products)
    key=''
  }catch{show(failure)}
  finally{
    controls.forEach(el=>el.disabled=false)
    form.ariaBusy='false'
    setDestination()
  }
}

for(const link of document.querySelectorAll('.network a[data-iso]')){
  if(link.hasAttribute('aria-current')) link.onclick=()=>{
    fields.country.value=body.market
    fields.country.dispatchEvent(new Event('input',{bubbles:true}))
    syncMarket()
    setDestination()
  }
  const group=link.closest('.atlas') ? '.market-links' : '.atlas'
  const peer=document.querySelector(group+' a[data-iso="'+link.dataset.iso+'"]')
  for(const event of ['mouseenter','mouseleave','focus','blur']){
    link.addEventListener(event,()=>peer.classList.toggle('lit',link.matches(':hover,:focus-visible')))
  }
}

const tourButton = $('.tour-open')
if (tourButton) {
  const route = $('#recorrido')
  const stage = $('.tour-stage')
  const error = $('#tour-error')
  let assets, startTour

  async function loadTour() {
    const [module, response] = await Promise.all([
      import('./recorrido.js?v=7'), fetch('/assets/recorrido.html?v=5')
    ])
    if (!response.ok) throw Error('Tour unavailable')
    const template = document.createElement('template')
    template.innerHTML = await response.text()
    await Promise.all([...template.content.querySelectorAll('image')].map(node => {
      const photo = new Image()
      photo.src = node.getAttribute('href')
      return photo.decode()
    }))
    return parent => module.mount(parent, template.content.cloneNode(true))
  }
  function getTour() {
    return assets ||= loadTour().catch(e => {assets = null; throw e})
  }
  async function onApproach() {
    const area = route.getBoundingClientRect()
    if (area.bottom <= 0 || area.top > innerHeight + 160 || (!scrollY && area.top > innerHeight * .65)) return
    window.removeEventListener('scroll', onApproach)
    window.removeEventListener('resize', onApproach)
    try {
      const mount = await getTour()
      mount(stage)
    } catch {
      route.hidden = true
    }
  }
  window.addEventListener('scroll', onApproach, {passive:true})
  window.addEventListener('resize', onApproach)
  onApproach()
  tourButton.onclick = async () => {
    if (tourButton.hasAttribute('aria-busy')) return
    error.hidden = true
    tourButton.setAttribute('aria-busy','true')
    try {
      if (!startTour) {
        const mount = await getTour()
        startTour = mount($('#tour'))
      }
      tourButton.focus({preventScroll:true})
      startTour()
    } catch (e) {
      error.hidden = false
      console.error(e)
    } finally {
      tourButton.removeAttribute('aria-busy')
    }
  }
}
