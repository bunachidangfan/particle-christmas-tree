import page from './page.js'
const by=id=>document.getElementById(id)
const canvas=by('scene')
canvas.createImage=()=>new Image()
canvas.requestAnimationFrame=requestAnimationFrame.bind(window)
canvas.cancelAnimationFrame=cancelAnimationFrame.bind(window)
const query = new URLSearchParams(location.search)
const mobile = matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent)
if (mobile || !navigator.mediaDevices?.getUserMedia) by('audio-mode').querySelector('[value="mic"]').remove()
page.requestMic = () => navigator.mediaDevices.getUserMedia({audio:true})
page.setData=(patch)=>{
  Object.assign(page.data,patch)
  const d=page.data
  document.querySelector('.screen').style.setProperty('--top-inset',d.topInset+'px')
  document.querySelector('.screen').classList.toggle('purple-theme',d.style==='purple')
  by('bloom').value=d.bloom
  by('muted').checked=d.muted
  by('intro-mute').textContent=d.muted?'已静音 · 点击开启声音':'开场铃音已开启 · 点击静音'
  by('intro-mute').setAttribute('aria-pressed',String(d.muted))
  by('spin').checked=d.spin
  by('snow').checked=d.snow
  by('quality').value=d.quality
  by('audio-mode').value=d.audioMode
  by('choose-song').hidden=d.audioMode!=='file'
  by('audio-status').textContent=d.audioStatus
  by('message').classList.toggle('loading',!d.error&&!d.ready)
  if ('caption' in patch) by('caption').textContent=d.caption
  by('caption').style.opacity=d.captionOpacity
  by('message').textContent=d.error || (!d.ready?'正在准备动画…':'')
  by('icon').className='icon icon-'+d.icon
  by('label').textContent=d.buttonLabel
  const seek=by('progress')
  seek.value=d.progress
  seek.disabled=!d.ready||!d.opened
  seek.style.setProperty('--played', (100*d.progress/d.progressSteps)+'%')
  by('play').disabled=!d.ready
  const opener=by('open-card'), controls=by('controls'), toggle=by('lights-toggle'), drawer=by('lights-drawer')
  const hideOpener=d.opened&&!d.opening
  const promoteFocus=hideOpener&&!opener.hidden&&document.activeElement===opener
  opener.disabled=!d.ready
  opener.classList.toggle('opening',d.opening)
  opener.hidden=hideOpener
  controls.hidden=false
  controls.classList.toggle('active',d.opened)
  controls.classList.toggle('launching',d.opening)
  toggle.disabled=!d.opened
  toggle.setAttribute('aria-expanded',String(d.drawerOpen))
  drawer.setAttribute('aria-hidden',String(!d.drawerOpen))
  document.querySelector('.gesture-hint').style.visibility=d.drawerOpen?'hidden':'visible'
  drawer.inert=!d.drawerOpen
  drawer.classList.toggle('expanded',d.drawerOpen)
  drawer.classList.toggle('dragging',d.drawerDragging)
  drawer.style.setProperty('--drawer-offset',d.drawerOffset+'px')
  drawer.style.setProperty('--drawer-opacity',d.drawerOpacity)
  by('selection-plate').style.transform='translateX('+(d.styleIndex*100)+'%)'
  if(promoteFocus)by('play').focus({preventScroll:true})
  for(const key of ['festive','purple','cyber']){
    const btn=by(key), selected=d.style===key
    btn.classList.toggle('selected',selected)
    btn.setAttribute('aria-pressed',String(selected))
    btn.disabled=!d.ready||!d.drawerOpen
  }
}
by('open-card').onclick=()=>{
  page.openCard()
  if (query.get('audio')==='mic' && !mobile && by('audio-mode').querySelector('[value="mic"]')) page.selectAudio('mic')
}
by('bloom').oninput=e=>page.setOption('bloom',e.target.valueAsNumber)
by('intro-mute').onclick=()=>page.setOption('muted',!page.data.muted)
for(const key of ['spin','snow','muted']) by(key).onchange=e=>page.setOption(key,e.target.checked)
by('quality').onchange=e=>page.setOption('quality',e.target.value)
const picker=by('music-file')
function pickFile() {picker.value=''; picker.click()}
by('choose-song').onclick=pickFile
by('audio-mode').onchange=e=>{
  if(e.target.value==='file') {e.target.value=page.data.audioMode;pickFile()}
  else page.selectAudio(e.target.value)
}
picker.onchange=()=>{const file=picker.files[0];if(file)page.selectAudio('file',()=>file.arrayBuffer())}
by('play').onclick=()=>page.togglePlayback()
const contacts = new Map()
function local(e) {
  const r=canvas.getBoundingClientRect()
  return {x:e.clientX-r.left,y:e.clientY-r.top}
}
canvas.onpointerdown=e=>{
  if(e.button!==0 || !page.renderer)return
  contacts.set(e.pointerId,local(e))
  canvas.setPointerCapture(e.pointerId)
  page.sceneStart({touches:[...contacts.values()]})
}
canvas.onpointermove=e=>{
  if(!page.renderer)return
  const p=local(e)
  if(contacts.has(e.pointerId)){
    contacts.set(e.pointerId,p)
    page.sceneMove({touches:[...contacts.values()]})
    canvas.classList.toggle('dragging',Boolean(page.gesture?.drag))
  }else if(e.pointerType==='mouse'){
    const r=page.renderer
    const [x,y]=r.worldPoint(p.x,p.y)
    r.cursorPoint[0]=x; r.cursorPoint[1]=y
    r.cursorTarget=r.canOrbit?1:0
    page.hoverUntil=Date.now()+850
    if(page.frame==null)page.render()
  }
}
canvas.onpointerleave=()=>{if(page.renderer){page.renderer.cursorTarget=0;page.hoverUntil=Date.now()+850;page.render()}}
function endContact(e){
  if(!contacts.delete(e.pointerId))return
  if(e.type==='pointerup')page.sceneEnd({touches:[...contacts.values()],changedTouches:[local(e)]})
  else page.cancelGesture()
  canvas.classList.remove('dragging')
  if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)
}
canvas.onpointerup=endContact
canvas.onpointercancel=endContact
canvas.onlostpointercapture=endContact
const render = page.render.bind(page)
page.render = () => {
  render()
  canvas.classList.toggle('orbit-enabled', Boolean(page.renderer?.canOrbit))
}
const lights=by('lights-toggle')
lights.onclick=()=>page.toggleDrawer()
let drawerPointer
lights.addEventListener('pointerdown',event=>{
  if(event.button!==0||lights.disabled)return
  drawerPointer=event.pointerId
  lights.setPointerCapture(drawerPointer)
  page.startDrawer({touches:[event]})
})
window.addEventListener('pointermove',event=>{
  if(event.pointerId===drawerPointer)page.moveDrawer({touches:[event]})
})
function endDrawer(event){
  if(event.pointerId!==drawerPointer)return
  drawerPointer=undefined
  page.endDrawer()
}
window.addEventListener('pointerup',endDrawer)
window.addEventListener('pointercancel',endDrawer)
lights.addEventListener('lostpointercapture',endDrawer)
const seek=by('progress')
const edit=()=>({detail:{value:seek.valueAsNumber}})
seek.addEventListener('input',()=>page.previewSeek(edit()))
seek.addEventListener('change',()=>page.finishSeek(edit()))
let seekPointer
function previewPointer(event) {
  const {left,width}=seek.getBoundingClientRect()
  const fraction=Math.min(1,Math.max(0,(event.clientX-left-6)/(width-12)))
  page.previewSeek({detail:{value:Math.round(fraction*page.data.progressSteps)}})
}
seek.addEventListener('pointerdown',event=>{
  if(seek.disabled||event.button!==0||seekPointer!==undefined)return
  event.preventDefault()
  seekPointer=event.pointerId
  seek.focus({preventScroll:true})
  seek.setPointerCapture(seekPointer)
  previewPointer(event)
})
seek.addEventListener('pointermove',event=>{
  if(event.pointerId===seekPointer)previewPointer(event)
})
function endSeek(event) {
  if(event.pointerId!==seekPointer)return
  if(event.type==='pointerup')previewPointer(event)
  seekPointer=undefined
  if(page.seekPreview!=null)page.finishSeek(edit())
}
seek.addEventListener('pointerup',endSeek)
seek.addEventListener('pointercancel',endSeek)
seek.addEventListener('lostpointercapture',endSeek)
for(const key of ['festive','purple','cyber']) {
  by(key).onclick=()=>{
    page.chooseStyle({currentTarget:{dataset:{style:key}}})
    const url=new URL(location.href)
    url.searchParams.set('style',key==='festive'?'classic':key)
    history.replaceState(null,'',url)
  }
}
window.addEventListener('resize',()=>page.onResize())
document.addEventListener('visibilitychange',()=>document.hidden?page.onHide():page.onShow())
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function applyMotion() {
  page.reduced = motion.matches
  page.setData({snow: !motion.matches, spin: !motion.matches})
  if (motion.matches && page.renderer) page.renderer.flashFrames = 0
  page.render()
}
motion.addEventListener('change',applyMotion)
canvas.addEventListener('webglcontextlost', event => {
  event.preventDefault()
  page.resumeAfterLoss = page.playback.state === 'playing'
  page.onHide()
  if (page.renderer) page.renderer.disposed = true
  page.renderer = null
  page.setData({ready:false,error:'图形连接中断，正在等待恢复…'})
})
canvas.addEventListener('webglcontextrestored', () => {
  page.hidden = document.hidden
  page.onReady()
  if (page.resumeAfterLoss && !document.hidden && page.data.ready && page.playback.state==='paused') page.togglePlayback()
  page.resumeAfterLoss = false
})
page.onLoad(Object.fromEntries(query))
applyMotion()
page.onShow()
requestAnimationFrame(()=>requestAnimationFrame(()=>page.onReady()))
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('input,select,textarea,[contenteditable]'))return
  if(e.code==='Space'){
    if(e.target.closest?.('button') && e.target.closest('button').id!=='play')return
    e.preventDefault()
    if(!e.repeat) (page.data.opened ? page.togglePlayback() : by('open-card').click())
  }else if(page.data.opened && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    page.seekBy(e.key==='ArrowLeft'?-2:2)
  }
})
if(query.has('debug'))window.previewState=()=>({
  ...page.data, theme:page.themeAt(Date.now()),
  time:page.playback.time,
  orbit:page.orbitAngle, zoom:page.renderer?.zoom, gifts:page.renderer?.gifts.slots.filter(box=>box.active).length,
  bands:page.rhythm.level.slice(), low:Boolean(page.renderer?.low), dpr:page.renderer?.pixelRatio,
  assets:page.renderer?.cards.every((card)=>card.image.loaded&&(!card.peek||card.peek.loaded)),
  gl:page.renderer?.gl.getError()
})
  
