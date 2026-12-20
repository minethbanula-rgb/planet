
const $=s=>document.querySelector(s),dlg=$('dialog'),D=86400000,localDay=(d=new Date())=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/D,range=n=>Array.from({length:n},(_,i)=>i),day=n=>new Date(n*D),fmt=(n,o)=>day(n).toLocaleDateString('en-GB',{timeZone:'UTC',...o}),iso=n=>day(n).toISOString().slice(0,10),mo=n=>fmt(n,{month:'short'}),num=n=>iso(n).slice(-2),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),btn=(s,a,c='')=>'<button type=button class="'+c+'" onclick="'+a+'">'+s+'</button>',tabs=(items,i,f)=>'<div class=group>'+items.map((x,j)=>btn(x,f+'('+j+')',j===i?'on':'')).join('')+'</div>',colors=['#496088','#466421','#DE5017','#EFB24B','#97B96D','#6CA3C8','#9250AE','#C34670','#167A78','#394CAD','#DD766F','#B5A2E0','#7ACCC0','#A67F54','#607085','#CE9ABE','#BDCE52','#538EF5','#794D62','#639443'],key='mineth.demo.4'
let today=localDay()
let projects=['Portfolio','Chakra','BHANU','Mineth Archive','Fitness','Schema 360','Avaroniq'].map((name,i)=>({name,icon:i%5,type:i?'Long-term':'One-time',state:i>4?1:0,sleep:today,last:today-[0,3,12,8,1,24,33][i],ms:[['Sketch','Design','Test','Launch'],['Brief','Pitch'],['Demo','Mix','Master','Release'],['Shoot','Edit'],['Start','3 km','4 km','5 km'],[],[]][i].map((name,j)=>{let a=today+[[-3,0,4,7],[-5,2],[-4,-1,3,7],[-2,4],[-5,-2,2,6]][i][j];return{name,a,b:a+(i===1||i===3?2:1),done:j===0&&[0,1,4].includes(i),tasks:[{text:[['Choose case studies','Finish Yathra page','Check mobile layout','Publish site'],['Define the offer','Send client proposal'],['Record vocals','Mix the intro','Check final levels','Upload track'],['Photograph shop signs','Select five frames'],['Evening walk','Run along the lake','Run 4 km','Run 5 km']][i][j],date:a,done:j===0&&[0,1,4].includes(i)}]}})})),solo=[],page=0,mode=0,statusFilter=0,focusDay=today,start=today-(innerWidth<740?1:5),w=60,timer

let blocked=false,upgraded=false
const backupId='upgrade-1.9.1'
function readData(raw){
 const data=JSON.parse(raw)
 if(!Array.isArray(data.projects)||!data.projects.every(p=>p&&typeof p.name==='string'&&['Long-term','One-time'].includes(p.type)&&Array.isArray(p.ms)&&p.ms.every(m=>m&&typeof m.name==='string'&&Number.isInteger(m.a)&&Number.isInteger(m.b)&&(!m.tasks||Array.isArray(m.tasks)&&m.tasks.every(t=>t&&typeof t.text==='string'&&Number.isInteger(t.date)))))||!Array.isArray(data.solo??[]))throw Error('Invalid save')
 return data
}
function restoreSnapshot(reason){
 const raw=window.planetBackup.load(reason)
 if(!raw)return alert('No backup is available for this version.')
 try{
  const old=readData(raw)
  const live=localStorage.getItem(key)
  if(!confirm('Restore '+old.projects.length+' projects from this backup? '+(blocked?'This will replace the unreadable save.':'Your current projects will be saved as an undo copy.')))return
  if(live&&!blocked&&!window.planetBackup.save(live,'undo'))throw Error()
  localStorage.setItem(key,raw)
  location.reload()
 }catch{alert('Restore stopped. Your current projects have been kept.')}
}
try{
 const raw=localStorage.getItem(key)
 if(raw){
  const data=readData(raw)
  if(window.planetBackup&&data.savedBy!=="1.9.1"){
   const existing=window.planetBackup.load(backupId)
   if(existing===false)throw Error()
   if(existing===null){
    if(!window.planetBackup.save(raw,backupId))throw Error()
    upgraded=true
   }
  }else if(data.version!==18&&!localStorage.getItem(key+'.before18'))localStorage.setItem(key+'.before18',raw)
  projects=data.projects;solo=data.solo||[]
 }else if(window.planetBackup&&window.planetBackup.load(backupId)!==null)throw Error()
}catch{blocked=true;projects=[];solo=[]}
for(const p of projects){
 p.ms=p.ms.flatMap(({tasks=[],...m})=>[m,...tasks.map(t=>({name:t.text,a:t.date,b:t.date,done:t.done}))])
}
solo=solo.map(t=>t.name?t:{name:t.text,a:t.date,b:t.date,done:t.done})
projects[-1]={name:'Personal',ms:solo,state:0,theme:5,last:null}
function persist(){
 try{
  if(blocked)throw Error()
  localStorage.setItem(key,JSON.stringify({version:18,savedBy:"1.9.1",projects,solo}))
  document.getElementById('storageWarning')?.remove()
 }catch{
  if(!document.getElementById('storageWarning'))document.body.insertAdjacentHTML('afterbegin','<div id="storageWarning" role="alert">Saving paused. Check storage permissions or use About to restore your backup.</div>')
 }
}
projects.forEach((_,i)=>arrange(i));arrange(-1)
persist()

const family=['Slate blue','Moss','Persimmon','Marigold','Sage','Sky blue','Orchid','Raspberry','Lagoon','Indigo','Salmon','Lavender','Mint','Clay','Graphite','Peony','Lime','Azure','Plum','Leaf']
projects.forEach((p,i)=>{if(!Number.isInteger(p.theme)||!colors[p.theme])p.theme=i%colors.length})
const worlds=[
 ['Saturn','<circle cx="16" cy="16" r="10"/><ellipse cx="16" cy="16" rx="16" ry="4" transform="rotate(-30 16 16)"/>'],
 ['Luna','<path fill="currentColor" stroke="none" d="M23 3A14 14 0 1 0 29 22A13 13 0 0 1 23 3Z"/><path d="M23 8v8m-4-4h8"/>'],
 ['Jupiter','<circle cx="16" cy="16" r="13"/><path d="M5 10q9-3 22 0M3 15q13-3 26 0M4 20q7-2 11-1m11 1h2M7 25q9-2 18 0"/><ellipse cx="20" cy="19" rx="4" ry="2"/>'],
 ['Sol','<circle cx="16" cy="16" r="8" fill="currentColor"/>'+range(12).map(i=>'<path transform="rotate('+i*30+' 16 16)" d="M16 1v3"/>').join('')],
 ['Terra','<circle cx="16" cy="16" r="13"/><path fill="currentColor" d="M6 9l10-5-3 6 3 3-6 2 1 4-5-2-2-4zm20 2-5 1-4 6 4 2-1 6 6-3 3-7z"/>'],
 ['Meteor','<circle cx="11" cy="21" r="8"/><circle cx="9" cy="20" r="2" fill="currentColor"/><path d="M6 15 18 3m-3 11L27 2m-9 16 9-9m-9 16 11-11"/>'],
 ['Uranus','<circle cx="16" cy="16" r="10"/><ellipse cx="16" cy="16" rx="5" ry="15" transform="rotate(-26 16 16)"/><circle cx="26" cy="5" r="2" fill="currentColor"/>'],
 ['Mercury','<circle cx="16" cy="16" r="13"/><circle cx="11" cy="12" r="4"/><circle cx="21" cy="20" r="3"/><circle cx="11" cy="22" r="1" fill="currentColor"/><circle cx="22" cy="10" r="1" fill="currentColor"/>'],
 ['Eclipse','<circle cx="16" cy="16" r="13"/><path fill="currentColor" d="M16 3a13 13 0 0 0 0 26Z"/><path d="M20 8v16m4-13v10"/>'],
 ['Neptune','<circle cx="16" cy="16" r="13"/>'+[11,16,21].map(y=>'<path d="M5 '+y+'q5-4 11 0t11 0"/>').join('')]
]
function symbol(id){
 return '<svg class="world" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+worlds[id][1]+'</svg>'
}
function badge(p){
 const inner=p.customIcon?'<span class=mask style="-webkit-mask-image:url('+p.customIcon+');mask-image:url('+p.customIcon+')"></span>':symbol(p.world)
 return '<span class=globe style="--paint:'+colors[p.theme]+'">'+inner+'</span>'
}
const ICON_SIZE=128
function hashSeed(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function makeIcon(prompt){
 const rnd=mulberry32(hashSeed((prompt||'planet').trim().toLowerCase())),cx=ICON_SIZE/2,cy=ICON_SIZE/2
 const c=document.createElement('canvas');c.width=c.height=ICON_SIZE
 const ctx=c.getContext('2d');ctx.fillStyle='#000';ctx.strokeStyle='#000'
 const style=Math.floor(rnd()*3)
 if(style===0){
  const n=5+Math.floor(rnd()*4),base=rnd()*Math.PI*2
  for(let k=0;k<n;k++){
   const ang=base+k*(Math.PI*2/n),len=ICON_SIZE*(.22+rnd()*.28),width=ICON_SIZE*(.035+rnd()*.05)
   ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);ctx.fillRect(-width/2,-len,width,len);ctx.restore()
  }
  ctx.beginPath();ctx.arc(cx,cy,ICON_SIZE*.06,0,7);ctx.fill()
 }else if(style===1){
  const cols=5,half=Math.ceil(cols/2),cell=ICON_SIZE*.8/cols,offset=(ICON_SIZE-cell*cols)/2,r=ICON_SIZE*.05
  for(let gy=0;gy<cols;gy++)for(let gx=0;gx<half;gx++){
   if(rnd()<.45)continue
   const x1=offset+gx*cell,x2=offset+(cols-1-gx)*cell,y=offset+gy*cell
   roundRect(ctx,x1,y,cell*.86,cell*.86,r);ctx.fill()
   if(gx!==cols-1-gx){roundRect(ctx,x2,y,cell*.86,cell*.86,r);ctx.fill()}
  }
 }else{
  const rings=2+Math.floor(rnd()*3)
  for(let k=0;k<rings;k++){
   const r=ICON_SIZE*(.14+k*.11),gapStart=rnd()*Math.PI*2,gapSize=.6+rnd()*.9
   ctx.lineWidth=ICON_SIZE*.045;ctx.lineCap='round'
   ctx.beginPath();ctx.arc(cx,cy,r,gapStart+gapSize,gapStart+Math.PI*2);ctx.stroke()
  }
  ctx.beginPath();ctx.arc(cx,cy,ICON_SIZE*.05,0,7);ctx.fill()
 }
 return c.toDataURL('image/png')
}
function monochrome(ctx){
 const id=ctx.getImageData(0,0,ICON_SIZE,ICON_SIZE),d=id.data
 let sum=0,n=0
 for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;sum+=.299*d[i]+.587*d[i+1]+.114*d[i+2];n++}
 const threshold=n?sum/n:128
 for(let i=0;i<d.length;i+=4){
  const lum=.299*d[i]+.587*d[i+1]+.114*d[i+2],on=d[i+3]>=8&&lum<threshold
  d[i]=d[i+1]=d[i+2]=0;d[i+3]=on?255:0
 }
 ctx.putImageData(id,0,0)
}
function fitSquare(img){
 const c=document.createElement('canvas');c.width=c.height=ICON_SIZE
 const ctx=c.getContext('2d'),s=Math.min(img.width,img.height)
 ctx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,ICON_SIZE,ICON_SIZE)
 monochrome(ctx)
 return c.toDataURL('image/png')
}
function setIconPreview(url){
 $('#iconPreview').innerHTML=url?'<span class=globe style="--paint:#777"><span class=mask style="-webkit-mask-image:url('+url+');mask-image:url('+url+')"></span></span>':'<span class=tiny>No custom icon yet</span>'
 $('input[name=customIcon]').value=url||''
 const rm=$('#removeIcon');if(rm)rm.hidden=!url
}
function genIcon(){setIconPreview(makeIcon($('#iconPrompt').value))}
function uploadIcon(e){
 const file=e.target.files[0];if(!file)return
 const reader=new FileReader()
 reader.onload=()=>{const img=new Image();img.onload=()=>setIconPreview(fitSquare(img));img.src=reader.result}
 reader.readAsDataURL(file)
}
function clearIcon(){setIconPreview('')}
function unused(){
 const counts=worlds.map((_,i)=>projects.filter(p=>p.world===i).length)
 return counts.indexOf(Math.min(...counts))
}
function picker(p){
 const id=p?.world??unused(),tone=p?.theme??nextTone()
 return '<fieldset class=choices><legend>Planet</legend>'+worlds.map(([name],i)=>'<label title="'+name+'"><input type=radio aria-label="'+name+'" name=world value="'+i+'" '+(i===id?'checked':'')+'>'+symbol(i)+'</label>').join('')+'</fieldset><fieldset class="choices hues"><legend>Colour</legend>'+colors.map((c,i)=>'<label title="'+family[i]+'"><input type=radio aria-label="'+family[i]+'" name=theme value="'+i+'" '+(i===tone?'checked':'')+'><span style="background:'+c+'"></span></label>').join('')+'</fieldset>'+iconEditor(p)
}
function iconEditor(p){
 return '<label>Custom icon<div class=iconRow><span id=iconPreview class=iconPreview>'+(p?.customIcon?'<span class=globe style="--paint:#777"><span class=mask style="-webkit-mask-image:url('+p.customIcon+');mask-image:url('+p.customIcon+')"></span></span>':'<span class=tiny>No custom icon yet</span>')+'</span><div class=iconActions><div class=pair><input id=iconPrompt type=text placeholder="Describe an icon" maxlength=60><button type=button onclick="genIcon()">Generate</button></div><div class=pair><button type=button onclick="document.getElementById(\'iconFile\').click()">Upload image</button><input id=iconFile type=file accept="image/*" hidden onchange="uploadIcon(event)"><button id=removeIcon type=button class=danger onclick="clearIcon()" '+(p?.customIcon?'':'hidden')+'>Remove</button></div></div></div><input type=hidden name=customIcon value="'+esc(p?.customIcon||'')+'"></label><small class=tiny>Replaces the planet icon above. Generated icons are drawn on this device from the text; nothing is sent anywhere.</small>'
}
function preference(k,fallback){try{return localStorage.getItem(k)??fallback}catch{return fallback}}
function remember(k,v){try{localStorage.setItem(k,v)}catch{}}
let compact=preference('planet.month','icons')==='icons'
document.documentElement.classList.toggle('night',preference('planet.theme','light')==='dark')
function toggleDark(){
 const dark=document.documentElement.classList.toggle('night')
 remember('planet.theme',dark?'dark':'light')
 $('.theme').innerHTML=themeMark()
}
function themeMark(){return symbol(document.documentElement.classList.contains('night')?3:1)}
function switchView(){compact=!compact;remember('planet.month',compact?'icons':'details');month()}
projects[-1].world=9
projects.forEach(p=>{if(!worlds[p.world])p.world=unused()})
persist()
function fitMonth(){
 if(!$('.monthGrid.icons'))return;fitBanner()
 const cell=$('.dateCell'),space=cell.clientHeight-33
 const available=cell.clientWidth-4
 const rows=Math.max(1,Math.floor((space+3)/31))
 for(const day of document.querySelectorAll('.dateCell')){
  const tasks=Array.from(day.querySelectorAll('.taskChip'))
  const size=Math.min(30,Math.max(22,Math.floor(available/Math.max(1,Math.ceil(tasks.length/rows)))-3))
  const limit=Math.max(1,Math.floor(available/(size+3)))*rows
  day.style.setProperty("--token",size+"px")
  day.querySelector('.extra')?.remove()
  tasks.forEach((t,j)=>{t.hidden=tasks.length>limit&&j>=limit-1})
  if(tasks.length>limit)day.querySelector('.tokens').insertAdjacentHTML('beforeend',btn('+'+(tasks.length-limit+1),'daily('+day.dataset.drop+')','extra'))
 }
}
function fitBanner(){
 const list=$('.fits .focuslist')
 if(!list)return
 const visible=Math.min(4,Math.floor((list.clientWidth-55)/130))
 const tasks=list.querySelectorAll('.taskChip')
 list.querySelector('.others')?.remove()
 const limit=Math.max(0,visible)
 tasks.forEach((t,k)=>t.hidden=k>=limit)
 if(tasks.length>limit)list.insertAdjacentHTML('beforeend',btn('+'+(tasks.length-limit),'daily(focusDay)','others'))
}

function nextTone(){
 const counts=colors.map((_,i)=>projects.filter(p=>p.theme===i&&p.state===0).length)
 return counts.indexOf(Math.min(...counts))
}
function shade(p,j){
 const theme=p.theme
 const base=colors[theme]||colors[0]
 const dark=[0,1,6,7,8,9,14,18].includes(theme)
 const tilt=[0,1,2,3,2,1][j%6]
 const completed=dark?[0,-.06,-.12,-.18]:[0,.055,.11,.165]
 const upcoming=dark?[.78,.71,.64,.57]:[.72,.65,.58,.51]
 const amount=p.ms[j].done?completed[tilt]:p.ms.findIndex(x=>!x.done)===j?(dark ? .48 : .28):upcoming[tilt]
 return '#'+base.slice(1).match(/../g).map(pair=>{
  let v=parseInt(pair,16)
  return Math.round(v+((amount<0?0:255)-v)*Math.abs(amount)).toString(16).padStart(2,'0')
 }).join('')
}
const active=()=>projects.map((p,i)=>i).filter(i=>projects[i].state===0),age=p=>p.last==null?'No activity':today===p.last?'Today':today-p.last===1?'Yesterday':(today-p.last)+' days ago',color=(p,j)=>shade(p,j),label=(m,j)=>String(j+1).padStart(2,'0')+' '+esc(m.name),nameBtn=i=>i<0?'Personal':btn(badge(projects[i])+'<span>'+esc(projects[i].name)+'</span>','detail('+i+')','project'+(overdue(projects[i])?' overdue':'')),empty='<div class=empty>Nothing here yet. Use + to add something.</div>'
function save(msg){persist();dlg.close();render();if(msg){let el=$('#notice');el.textContent=msg;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2500)}}
let opened=-1;function go(n){opened=-1;page=n;statusFilter=0;render()}
function change(n){mode=n;render()}
function shift(n){if(!n){start=today-(innerWidth<740?1:5);focusDay=today}else if(mode){start+=7*n;focusDay=start+5}else{let d=day(focusDay);focusDay=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)/D;start=focusDay}render()}
function heading(){let a=mode?start:focusDay,b=mode?a+Math.max(1,Math.round($('.track')?.clientWidth/w)||14)-1:a;return (mode?mo(a)+(mo(a)===mo(b)?'':' — '+mo(b)):fmt(a,{month:'long'}))+'<small>'+iso(a).slice(0,4)+(day(b).getUTCFullYear()!==day(a).getUTCFullYear()?' / '+iso(b).slice(2,4):'')+'</small>'}
function render(){unhint();$('main').classList.remove('fits');
let names=['Projects','','Calendar'],controls=page===2?'<div class=tools>'+tabs(['Month','Timeline'],mode,'change')+[-1,0,1].map(n=>btn(n?'<svg aria-label="'+(n<0?'Previous':'Next')+'" viewBox="0 0 16 16"><path d="'+(n<0?'M10 2L4 8L10 14':'M6 2L12 8L6 14')+'" stroke="currentColor" fill="none" stroke-width="1.5"/></svg>':'Today','shift('+n+')')).join('')+'</div>':tabs(['Active','Hibernating','Completed'].map((x,i)=>x+' '+projects.filter(p=>p.state===i).length),statusFilter,'filterBy')
$('main').innerHTML='<header><button type="button" class="brand flex" onclick="aboutPlanet()" aria-label="About Planet" title="About Planet"><svg width="24" height="24" viewBox="0 0 24 24">'+range(6).map(n=>'<path stroke="black" transform="rotate('+n*30+' 12 12)" d="M12 0V24"/>').join('')+'</svg> Planet</button><nav>'+names.map((x,i)=>!x?'':btn(x,'go('+i+')',page===i?'current':'')).join('')+'</nav><div class="flex headerActions"><button class=theme title="Toggle dark mode" aria-label="Toggle dark mode" onclick="toggleDark()">'+themeMark()+'</button><button class=circle aria-label="Add" onclick="add()">+</button></div></header><div class=bar><h1>'+(page===2?heading():names[page])+'</h1>'+controls+'</div><section></section>'
if(page===2)mode?timeline():month();else if(opened>=0)projectView(opened);else cards()
 if((page===2&&mode)||(!page&&opened<0)){
  const ids=page===2?active():projects.map((_,i)=>i).filter(i=>projects[i].state===statusFilter)
  const items=document.querySelectorAll(page===2?'.timeline .project':'.card')
  let source
  items.forEach((el,k)=>{
   el.draggable=true
   el.ondragstart=e=>{unhint();source=ids[k];e.dataTransfer.setData('text/plain',projects[source].name);e.dataTransfer.effectAllowed='move'}
   el.ondragover=e=>{if(source!=null){e.preventDefault();el.classList.add('reorder')}}
   el.ondragleave=()=>el.classList.remove('reorder')
   el.ondragend=()=>{source=null;items.forEach(x=>x.classList.remove('reorder'))}
   el.ondrop=e=>{
    if(source==null)return
    e.preventDefault()
    const [project]=projects.splice(source,1)
    projects.splice(ids[k],0,project)
    save('Projects reordered')
   }
  })
 }

}
function filterBy(n){statusFilter=n;render()}
function timeline(){unhint();

let ids=active()
if(solo.length)ids.push(-1)
const row=x=>'<div class=row>'+x+'</div>'

$('section').innerHTML='<div class=timeline><div><div class="row head">Projects</div>'+ids.map(i=>row('<div>'+nameBtn(i)+'<small class=summary>'+tally(projects[i])+' done</small><small class=mobile>'+age(projects[i])+'</small></div>')).join('')+'</div><div class=activity><div class="row head">Last activity</div>'+ids.map(i=>row('<span title="Last recorded progress" style="color:'+(!projects[i].last?'#777':today-projects[i].last>=15?'#b74040':today-projects[i].last>=8?'#ad541f':today-projects[i].last>=4?'#8b6418':'inherit')+'">'+age(projects[i])+'</span>')).join('')+'</div><div class=track></div></div>'+(!ids.length?empty:'')
let t=$('.track'),count=Math.min(14,Math.max(1,Math.floor(t.clientWidth/55)));w=t.clientWidth/count;let base=start-42,len=count+84,style='style="width:'+w*len+'px"'
t.innerHTML='<div class="strip row head" '+style+'>'+range(len).map(k=>{let n=base+k;return '<button tabindex="'+(k>=42&&k<42+count?0:-1)+'" class=date style="width:'+w+'px" onclick="daily('+n+')"><span>'+(num(n)==='01'||n===start?mo(n):'&nbsp;')+'</span><b class="'+(n===today?'on':'')+'">'+num(n)+'</b></button>'}).join('')+'</div>'+ids.map(i=>{let p=projects[i];return '<div class="strip row" '+style+'>'+p.ms.map((m,j)=>m.b<base||m.a>=base+len?'':'<button class="block '+(m.done?'checked':'')+'" '+attrs(i,j)+' style="left:'+((m.a-base)*w)+'px;width:'+((m.b-m.a+1)*w)+'px;border-radius:'+(p.ms[j-1]?.b===m.a-1?'0':'8px')+' '+(p.ms[j+1]?.a===m.b+1?'0 0':'8px 8px')+' '+(p.ms[j-1]?.b===m.a-1?'0':'8px')+';background:'+color(p,j)+'" onpointerdown="drag(event,'+i+','+j+')" onclick="if(!moved)editM('+i+','+j+')"><span style="position:relative;left:'+((Math.max(0,start-m.a)-Math.max(0,m.b-start-count+1))*w/2)+'px">'+ordinal(j)+'</span><i></i></button>').join('')+'</div>'}).join('')

ids.forEach((i,k)=>{
 const ends=[],p=projects[i],strip=t.children[k+1]
 for(const b of strip.children){
  const m=p.ms[+b.dataset.m.split(',')[1]]
  let lane=ends.findIndex(end=>end<m.a)
  if(lane<0)lane=ends.length
  ends[lane]=m.b;b.dataset.lane=lane
 }
 const count=Math.max(1,ends.length)
 for(const col of t.parentElement.children)col.children[k+1].style.height=(78+44*(count-1))+'px'
 for(const b of strip.children)b.style.top=39+44*Number(b.dataset.lane)+'px'
})
t.scrollLeft=w*42;$('h1').innerHTML=heading()

let delay;t.onscroll=()=>{clearTimeout(delay);delay=setTimeout(()=>{if(!t.isConnected)return;let delta=Math.round(t.scrollLeft/w)-42;if(delta){start=base+42+delta;focusDay=start+Math.min(5,count-1);timeline()}},180)}
}
let moved=false
function drag(e,i,j){let m=projects[i].ms[j],b=e.currentTarget,resize=e.target.tagName==='I',dx=0;moved=false;b.setPointerCapture(e.pointerId);b.onpointermove=v=>{dx=Math.round((v.clientX-e.clientX)/w);if(resize)dx=Math.max(dx,m.a-m.b);moved=!!dx;if(resize)b.style.width=(m.b-m.a+1+dx)*w+'px';else b.style.translate=dx*w+'px'}

b.onpointerup=()=>{b.onpointermove=null;if(dx){if(!resize)m.a+=dx;m.b+=dx;arrange(i);save('Schedule updated');moved=false}}
b.onpointercancel=()=>{moved=false;render()}}
function arrange(i){projects[i].ms.sort((a,b)=>a.a-b.a||(a.rank||0)-(b.rank||0))}
function events(n){
 const out=[]
 for(const i of [...active(),-1])projects[i].ms.forEach((m,j)=>{if(m.a<=n&&m.b>=n)out.push({m,i,j})})
 return out.sort((a,b)=>(a.m.rank||0)-(b.m.rank||0))
}
function pick(n){focusDay=n;start=n-2;render()}
function taskChip({i,j,m},n,mini=false){
 const p=projects[i]
 return '<div class="taskChip '+(m.done?'checked':'')+'" '+attrs(i,j)+' data-day="'+n+'" style="'+(mini?'--paint:'+colors[p.theme]:'background-color:'+color(p,j))+'" onpointerdown="moveChip(event,'+i+','+j+','+n+')"><input class=round type=checkbox aria-label="Complete '+esc(m.name)+'" '+(m.done?'checked':'')+' onchange="finish('+i+','+j+')"><button aria-label="'+esc(p.name+' · '+m.name)+'" onclick="editM('+i+','+j+')">'+(mini?symbol(p.world):'<small>'+ordinal(j)+' · '+esc(p.name)+'</small>'+esc(m.name))+'</button></div>'
}
function moveChip(e,i,j,n){
 if(e.button!==0||e.target.closest('input'))return
 const chip=e.currentTarget,handle=e.target,task=projects[i].ms[j]
 let ghost,zone,over,below
 handle.setPointerCapture(e.pointerId)
 function clear(){zone?.classList.remove('drop');over?.classList.remove('before','after')}
 function reset(){clear();ghost?.remove();chip.classList.remove('lift');handle.onpointermove=handle.onpointercancel=handle.onpointerup=null}
 handle.onpointermove=v=>{
  if(!ghost&&Math.hypot(v.clientX-e.clientX,v.clientY-e.clientY)<6)return
  if(!ghost){
   unhint();ghost=chip.cloneNode(true);ghost.classList.add('ghost');document.body.append(ghost);chip.classList.add('lift')
  }
  ghost.style.left=v.clientX+12+'px';ghost.style.top=v.clientY+10+'px'
  if(v.clientY<55||v.clientY>innerHeight-55)window.scrollBy(0,v.clientY<55?-24:24)
  clear()
  const el=document.elementFromPoint(v.clientX,v.clientY)
  zone=el?.closest('[data-drop]');over=el?.closest('.taskChip')
  zone?.classList.add('drop')
  if(over&&over!==chip){
   const r=over.getBoundingClientRect()
   below=(zone?.classList.contains('focuslist')||zone?.closest('.icons'))?v.clientX>r.left+r.width/2:v.clientY>r.top+r.height/2
   over.classList.add(below?'after':'before')
  }
 }
 handle.onpointercancel=reset
 handle.onpointerup=()=>{
  reset()
  if(!ghost)return
  const stop=v=>{v.preventDefault();v.stopImmediatePropagation()}
  window.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>window.removeEventListener('click',stop,true),0)
  if(!zone||over===chip)return
  const target=Number(zone.dataset.drop),shift=target-n
  task.a+=shift;task.b+=shift
  const list=events(target).map(x=>x.m).filter(m=>m!==task)
  let pos=list.length
  if(over){const [a,b]=over.dataset.m.split(',').map(Number);pos=list.indexOf(projects[a].ms[b])+Number(below)}
  list.splice(pos,0,task);list.forEach((m,k)=>m.rank=k)
  arrange(i);focusDay=target;save('Schedule updated')
 }
}
function month(){
 document.querySelector('main').classList.toggle('fits',compact)

 let first=focusDay-Number(num(focusDay))+1,a=first-(day(first).getUTCDay()+6)%7,end=day(first)
 end.setUTCMonth(end.getUTCMonth()+1)
 const total=Math.ceil((+end/D-a)/7),tasks=events(focusDay),done=tasks.filter(x=>x.m.done).length
 const banner='<div class=focusbar><button class=focusdate onclick="daily(focusDay)"><span class=pie style="--angle:'+(tasks.length?360*done/tasks.length:0)+'deg">'+num(focusDay)+'</span><span>'+(focusDay===today?'Today':fmt(focusDay,{month:'short',weekday:'short'}))+'<small>'+done+' of '+tasks.length+' tasks done</small></span></button><div class=focuslist data-drop="'+focusDay+'">'+(tasks.map(x=>taskChip(x,focusDay)).join('')||'<small>No tasks planned for this day</small>')+'</div>'+btn('+ Add task','taskForm(focusDay)','primary')+'</div>'
 let grid='<div class=calwrap><div class=weekdays>'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(s=>'<div>'+s+'</div>').join('')+'</div><div class="monthGrid '+(compact?'icons':'')+'" style="--weeks:'+total+'">'
 grid+=range(total*7).map(k=>{
 const n=a+k
 return '<div data-drop="'+n+'" class="dateCell '+(n===focusDay?'selected':'')+'" onclick="if(event.target===this||event.target.classList.contains(&quot;tokens&quot;))pick('+n+')"><button class="number '+(n===today?'on':mo(n)!==mo(first)?'muted':'')+'" aria-label="'+iso(n)+'" onclick="pick('+n+')">'+Number(num(n))+'</button><button class=quickday aria-label="Add task on '+iso(n)+'" onclick="taskForm('+n+')">+</button><div class=tokens>'+events(n).map(x=>taskChip(x,n,compact)).join('')+'</div></div>'
 }).join('')
 $('section').innerHTML=banner+'<div class=caltools><span>Drag to reschedule · Click to edit</span><div class=group>'+btn('Icons','if(!compact)switchView()',compact?'on':'')+btn('Details','if(compact)switchView()',compact?'':'on')+'</div></div>'+grid+'</div></div>'
 fitMonth()
}




























const ordinal=j=>String(j+1).padStart(2,'0')
const late=(p,m)=>p.state===0&&!m.done&&Number.isFinite(m.b)&&m.b<today
const overdue=p=>p.ms.some(m=>late(p,m))
function tally(p){return p.ms.filter(m=>m.done).length+' of '+p.ms.length}
function attrs(i,j){
 const p=projects[i],m=p.ms[j]
 const dark=m.done&&[0,1,6,7,8,9,14,18].includes(p.theme)
 const current=p.ms.findIndex(x=>!x.done)===j
 return (late(p,m)?'data-late="yes" ':'')+(current?'aria-current="step" ':'')+(dark?'data-dark="yes" ':'')+'data-m="'+i+','+j+'" aria-label="'+esc(p.name)+' · '+label(m,j)+(m.done?' completed':late(p,m)?' overdue':'')+'" onmouseenter="hint(this)" onmouseleave="unhint()" onfocus="hint(this)" onblur="unhint()"'
}
function rail(i){
 const p=projects[i],n=p.ms.length,idx=p.ms.findIndex(x=>!x.done)
 if(!n)return ''
 return '<div class="rail" style="--count:'+n+';--position:'+((idx+.5)*100/n)+'%" data-live="'+(idx>=0)+'">'+p.ms.map((m,j)=>'<button '+attrs(i,j)+' class="tile '+(m.done?'checked':'')+'" style="--tint:'+color(p,j)+'" onclick="editM('+i+','+j+')"><span>'+ordinal(j)+'</span></button>').join('')+'</div>'
}
function unhint(){document.getElementById('hint')?.remove()}
function hint(el){if(dlg.open)return;
 unhint()
 let [i,j]=el.dataset.m.split(',').map(Number),p=projects[i],m=p.ms[j],box=document.createElement('aside')
 box.id='hint';box.setAttribute('role','tooltip')
 const date=n=>fmt(n,{day:'numeric',month:'short'})
 box.innerHTML='<small>'+esc(p.name)+' · '+ordinal(j)+' / '+p.ms.length+'</small><strong>'+esc(m.name)+'</strong><small>'+date(m.a)+(m.a===m.b?'':' – '+date(m.b))+(m.done?' · Completed':late(p,m)?' · Overdue':el.hasAttribute('aria-current')?' · Current':'')+'</small>'
 document.body.append(box)
 let r=(el.querySelector("span")||el).getBoundingClientRect(),h=box.offsetHeight
 box.style.left=Math.max(10,Math.min(innerWidth-box.offsetWidth-12,r.left+r.width/2-box.offsetWidth/2))+'px'
 box.style.top=Math.max(8,r.top>h+15?r.top-h-20:Math.min(innerHeight-h-8,r.bottom+20))+'px'
}
window.addEventListener('scroll',unhint,true)
window.addEventListener('pointerdown',unhint,true)
window.addEventListener('keydown',e=>{if(e.key==='Escape')unhint()})

function cards(){
 let items=projects.map((p,i)=>{
 if(p.state!==statusFilter)return ''
 const next=p.ms.findIndex(m=>!m.done), title=next<0?'Add task':esc(p.ms[next].name)
 return '<article class="card '+(overdue(p)?'overdue':'')+'"><button class=cover onclick="detail('+i+')" aria-label="Open '+esc(p.name)+'">'+badge(p)+'<span class=kind>'+p.type+'</span><strong>'+esc(p.name)+'</strong></button><button class=more aria-label="Actions for '+esc(p.name)+'" onclick="menu(event,'+i+')">•••</button><div class=stats>'+tally(p)+' tasks done'+(overdue(p)?'<small class=lateLabel>Overdue</small>':'')+'</div>'+rail(i)+'<div class=facts><div><small>'+(p.state===2?'Tasks':'Next task')+'</small><span class=truncate>'+(p.state===2?p.ms.length:next<0&&p.ms.length?'All done':next<0?'Unscheduled':title)+'</span></div><div><small>Last activity</small><span>'+age(p)+'</span></div></div></article>'
 }).join('')
 $('section').innerHTML='<div class=cards>'+items+(statusFilter===0?btn('<span>＋</span>New project','editP()','newcard'):'')+'</div>'+(!items&&statusFilter?'<div class=empty>No '+(statusFilter===1?'hibernating':'completed')+' projects yet.</div>':'')
}
function detail(i){page=0;opened=i;statusFilter=projects[i].state;render();$('section').classList.add('arrive');window.scrollTo(0,0)}
function back(){opened=-1;render()}
function projectView(i){
 const p=projects[i]
 $('.bar').innerHTML='<div class=projectTitle>'+btn('Projects','back()','crumb')+' / '+p.type+'<div class=flex>'+badge(p)+'<h1>'+esc(p.name)+'</h1></div></div><div class=tools>'+(p.state?btn('Reactivate','state('+i+',0)','primary'):btn('Log progress','progress('+i+')'))+btn('•••','menu(event,'+i+')')+'</div>'
 $('section').innerHTML='<div class=notes><div class="pair sub"><h2>Tasks <small class=metric>'+tally(p)+' done</small></h2><small>Last activity · '+age(p)+'</small></div>'+rail(i)+p.ms.map((m,j)=>'<div class=note><span class=seq>'+ordinal(j)+'</span><input class=round type=checkbox aria-label="Complete '+esc(m.name)+'" '+(m.done?'checked':'')+' onchange="finish('+i+','+j+')"><input class="noteText '+(m.done?'done':'')+'" aria-label="Task '+(j+1)+'" maxlength=72 value="'+esc(m.name)+'" oninput="renameItem(this,'+i+','+j+')" onchange="this.value=projects['+i+'].ms['+j+'].name" onkeydown="editKey(event,this)"><button type=button aria-label="Edit task for '+esc(m.name)+'" title="Edit task" class=options onclick="editM('+i+','+j+')">'+fmt(m.a,{day:'numeric',month:'short'})+' ···</button></div>').join('')+(p.state?'':'<form class=note id=quick><button aria-label="Add task" class=plus>+</button><input class=noteText id=draft placeholder="Add a task" aria-label="New task" maxlength=72 autocomplete=off></form>')+'</div>'
 if(!p.state){
 const draft=$('#draft')

 let item=null
 draft.oninput=()=>{
  let name=draft.value.trim()
  if(!name){if(item){p.ms.splice(p.ms.indexOf(item),1);item=null;persist()}return}
  if(!item){item={a:today,b:today,done:false,name};p.ms.push(item)}
  item.name=name;p.last=today;persist()
 }
 function commit(refocus){
  if(!draft.isConnected||!item)return
  arrange(i);render();if(refocus)$('#draft')?.focus()
 }
 draft.onblur=()=>setTimeout(()=>{if(!dlg.open&&document.activeElement!==draft)commit(false)},160)
 draft.onkeydown=e=>{if(e.key==='Escape'){draft.value='';draft.oninput();draft.blur()}}
 $('#quick').onsubmit=e=>{e.preventDefault();if(item)commit(true);else draft.focus()}
 }




}
function editKey(e,input){
 if(e.isComposing)return
 if(e.key==='Enter'){e.preventDefault();input.blur();$('#draft')?.focus()}
 if(e.key==='Escape'){input.value=input.defaultValue;input.blur()}
}
function renameItem(input,i,j){
 const m=projects[i].ms[j]
 if(input.value.trim()){m.name=input.value.trim();projects[i].last=today;persist()}

}
function modal(title,html,submit){unhint();dlg.innerHTML='<div class=pair><h2>'+esc(title)+'</h2>'+btn('×','dlg.close()','circle')+'</div>'+html;if(submit)dlg.querySelector('form').onsubmit=e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.target)))};dlg.showModal()}
const field=(title,name,v='',type='text')=>'<label>'+title+'<input required '+(type==='text'?'maxlength=72 pattern=".*\\S.*"':'')+' name="'+name+'" type='+type+' value="'+esc(v)+'"></label>',submit=s=>'<button class=primary>'+s+'</button>',select=(title,name,arr,v)=>'<label>'+title+'<select name="'+name+'">'+arr.map(([id,s])=>'<option value="'+id+'" '+(v==id?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>'
function add(){if(!page)return opened<0?editP():projects[opened].state?editP(opened):taskForm(today,opened);taskForm(mode?today:focusDay)}
function editP(i=-1){let p=i<0?null:projects[i];modal(p?'Edit project':'New project','<form>'+field('Project name','name',p?.name||'')+select('Type','type',['Long-term','One-time'].map(s=>[s,s]),p?.type)+picker(p)+submit('Save project')+'</form>',v=>{v.theme=Number(v.theme);v.world=Number(v.world);const icon=v.customIcon;delete v.customIcon;if(p){if(icon)p.customIcon=icon;else delete p.customIcon;Object.assign(p,v)}else{i=projects.push({...v,ms:[],state:0,last:null,...(icon?{customIcon:icon}:{})})-1}save();detail(i)})}
function progress(i){projects[i].last=today;save('Progress logged')}
function menu(e,i){e.stopPropagation();$('.menu')?.remove();let a=document.createElement('div'),r=e.currentTarget.getBoundingClientRect();a.className='menu';a.style.left=Math.min(innerWidth-183,r.right-20)+'px';a.style.top=Math.min(innerHeight-210,r.bottom)+'px';a.innerHTML=btn('Edit project','editP('+i+')')+(projects[i].state?btn('Reactivate','state('+i+',0)'):btn('Hibernate','state('+i+',1)')+btn('Complete','state('+i+',2)'))+btn('Delete','removeP('+i+')','danger');document.body.append(a)}
document.addEventListener('click',()=>$('.menu')?.remove());document.addEventListener('keydown',e=>{if(e.key==='Escape')$('.menu')?.remove()})
function state(i,s){let p=projects[i];if(s===1)p.sleep=today;if(p.state===1&&p.last!=null&&s===0)p.last+=today-p.sleep;if(s===2)p.last=today;p.state=s;opened=-1;save(['Project reactivated','Project hibernating','Project completed'][s])}
function removeP(i){modal('Delete '+projects[i].name+'?','<p>This removes its tasks permanently.</p><div class=pair>'+btn('Cancel','dlg.close()')+btn('Delete project','opened=-1;projects.splice('+i+',1);save()','danger')+'</div>')}
function finish(i,j){let p=projects[i],m=p.ms[j];m.done=!m.done;if(m.done)p.last=today;save();document.querySelectorAll('.round')[j]?.classList.add('pop')}

function editM(i,j){taskForm(projects[i].ms[j].a,i,j)}
function taskForm(n,i=-1,j=-1){
 const old=projects[i].ms[j],options=[...new Set([i,...active(),-1])].map(k=>[k,projects[k].name])
 modal(old?'Edit task':'New task','<form>'+field('Task','name',old?.name||'')+select('Project','project',options,i)+'<div class=pair>'+field('Starts','a',iso(n),'date')+field('Ends','b',iso(old?.b??n),'date')+'</div><label><input type=checkbox name=complete '+(old?.done?'checked':'')+'> Completed</label><small id=error></small>'+submit('Save task')+'</form>'+(old?btn('Delete task','deleteM('+i+','+j+')','danger'):''),v=>{
  const a=Date.parse(v.a)/D,b=Date.parse(v.b)/D,k=Number(v.project)
  if(b<a){$('#error').textContent='Choose an end date on or after the start.';return}
  const task={...old,name:v.name.trim(),a,b,done:!!v.complete}
  if(old&&i===k)projects[k].ms[j]=task
  else{if(old)projects[i].ms.splice(j,1);projects[k].ms.push(task)}
  projects[k].last=today;arrange(k)
  if(page===2){focusDay=a;if(mode)start=a-2}
  save('Task saved')
 })
 const f=dlg.querySelector('form'),{a,b}=f.elements
 let span=(old?.b??n)-n
 a.onchange=()=>{if(a.value)b.value=iso(a.valueAsNumber/D+span)}
 b.onchange=()=>{if(b.value)span=Math.max(0,(b.valueAsNumber-a.valueAsNumber)/D)}
}
function deleteM(i,j){modal('Delete task?',btn('Cancel','dlg.close()')+btn('Delete','projects['+i+'].ms.splice('+j+',1);save()','danger'))}
function daily(n){
 modal(fmt(n,{weekday:'long',month:'short',day:'numeric'}),events(n).map(({m,i,j})=>'<div class=line><input class=round type=checkbox '+(m.done?'checked':'')+' onchange="finish('+i+','+j+');daily('+n+')">'+btn(esc(projects[i].name)+' · '+esc(m.name),'editM('+i+','+j+')')+'</div>').join('')+btn('+ Add task','taskForm('+n+')','primary'))
}






if(upgraded&&!blocked&&!$('#storageWarning')){
 const notice=$('#notice')
 notice.textContent='Planet updated · '+projects.length+' projects loaded · Backup saved'
 notice.hidden=false;timer=setTimeout(()=>notice.hidden=true,6000)
}
let rt;window.onresize=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(page===2&&mode)render();else if(page===2)fitMonth()},160)}
render()

setInterval(()=>{
 const nextDay=localDay()
 if(nextDay!==today&&!dlg.open&&!document.activeElement.matches('input,textarea,select')){
  today=nextDay
  render()
 }
},30000)

function aboutPlanet(){
 modal('About Planet',`
 <div class="aboutPlanet">
   <img src="planet.svg" alt="" width="84" height="84">
   <h3>Planet</h3>
   <div class="previewTag">Developer Preview · 1.9.2</div>
   <p>I built Planet to keep my work, creative projects and personal goals moving, one task at a time.</p>
   <strong>Made by Mineth Banula</strong>
   <div class="previewInfo">This is an early build. If anything feels confusing or breaks, please DM me with what you tried and what happened.</div>
   <small>Projects are saved locally on this device.</small>
   ${window.planetBackup?.load(backupId)?'<p><button type=button onclick="restoreSnapshot(backupId)">Restore pre-update backup</button></p>':''}
   ${window.planetBackup?.load('undo')?'<button type=button onclick="restoreSnapshot(&quot;undo&quot;)">Undo last restore</button>':''}
 </div>`)
 dlg.setAttribute('aria-label','About Planet')
 dlg.addEventListener('close',()=>dlg.removeAttribute('aria-label'),{once:true})
}
