import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const r=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,preserveDrawingBuffer:true})
const s=new T.Scene(),cam=new T.OrthographicCamera(-4.5,4.5,3,-3,.1,80)
cam.position.set(4,5,16);cam.lookAt(0,0,0)
s.background=new T.Color('#ffe2cc')
s.add(new T.HemisphereLight(0xfffaff,0xffc4bc,1.8))
for(const [x,y,z,i] of [[-5,8,5,2],[4,4,-4,2.4]]){
const l=new T.DirectionalLight(0xfffaff,i);l.position.set(x,y,z);s.add(l)}
const ink=0x292650,purple=0x7251ee,white=0xfff9ee,orange=0xff521b
function group(parent=s){let g=new T.Group;parent.add(g);return g}
function box(g,w,h,d,c,x=0,y=0,z=0,b=.1){
let m=new T.Mesh(new RoundedBoxGeometry(w,h,d,4,b),new T.MeshStandardMaterial({color:c,roughness:.34}))
m.position.set(x,y,z);g.add(m);return m}
function label(g,t,x,y,z,w,h,c){
let a=document.createElement('canvas');a.width=512;a.height=256
let ctx=a.getContext('2d');ctx.fillStyle=c;ctx.font='900 194px Arial';ctx.textAlign='center';ctx.fillText(t,256,198,490)
let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(a),transparent:true}))
m.position.set(x,y,z);g.add(m)}
function paper(ver){
let g=group()
box(g,2.45,3.1,.25,white)
box(g,2.41,3.06,.2,0xf2b091,0,-.065,-.11)
label(g,ver,0,.78,.14,1.96,.99,'#30295a')
for(let i=0;i<3;i++){
box(g,.24,.24,.11,i===2?orange:purple,-.83,.04-i*.43,.14)
box(g,i===2?.99:1.34,.135,.1,0xb2acce,i===2?-.01:.16,.04-i*.43,.14)}
return g}
let pages=['.md','v1','v2','v3','✓','✓','✓'].map(paper)
let bin=group()
for(let z of [-.76,.76])box(bin,3.38,1.8,.26,orange,0,0,z,.14)
for(let x of [-1.55,1.55])box(bin,.25,1.78,1.54,0xda3914,x)
box(bin,3,.2,1.5,orange,0,-.8)
box(bin,1.46,.57,.12,white,0,0,.92)
label(bin,'GitHub',0,0,1,1.18,.44,'#272043')
let star=group()
box(star,2.32,2.32,1,purple,0,0,0,.32)
let shape=new T.Shape()
for(let i=0;i<8;i++){
let a=i*Math.PI/4,v=i%2?.31:.81
shape[i?'lineTo':'moveTo'](v*Math.cos(a),v*Math.sin(a))}
shape.closePath()
let gem=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.07,bevelThickness:.06,bevelSize:.055,bevelSegments:6}),new T.MeshStandardMaterial({color:white}))
gem.position.z=.53;star.add(gem)
let key=group()
box(key,2.6,1,.68,ink,0,0,0,.2);label(key,'$ run',0,0,.35,2,.7,'white')
// One conversation becomes a reusable file, then an attachment in a new chat.
function chatTitle(g,text,color='#30295a'){
  const c=document.createElement('canvas')
  c.width=600;c.height=150
  const ctx=c.getContext('2d')
  ctx.font='800 118px "Apple SD Gothic Neo",sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
  ctx.fillText(text,300,77,590)
  const texture=new T.CanvasTexture(c)
  texture.colorSpace=T.SRGBColorSpace
  const title=new T.Mesh(new T.PlaneGeometry(2.14,.535),new T.MeshBasicMaterial({map:texture,transparent:true}))
  title.position.y=1.9
  g.add(title)
}
function speech(parent,side,y,h=.89){
  const g=group(parent),color=side===1?orange:purple
  g.position.set(.13*side,y,0)
  box(g,2.04,h,.45,color,0,0,0,.21)
  const tip=new T.Shape()
  tip.moveTo(-.17,0);tip.lineTo(.17,0);tip.lineTo(.15*side,-.29);tip.closePath()
  const tail=new T.Mesh(new T.ExtrudeGeometry(tip,{depth:.17,bevelSize:.042,bevelThickness:.052,bevelSegments:5}),g.children[0].material)
  tail.position.set(side*.57,-h/2+.09,-.085)
  g.add(tail)
  return g
}
const previous=group(),next=group(),note=paper('.md'),attachment=paper('.md')
chatTitle(previous,'이전 대화');chatTitle(next,'새 대화')
const messages=[1,-1,1].map((side,i)=>{
  const b=speech(previous,side,.94-i*1.14)
  box(b,1.36,.108,.085,white,0,.13,.227)
  box(b,.88,.108,.085,white,-.24,-.12,.227)
  return b
})
const snippets=messages.map((b,i)=>{
  const g=group()
  box(g,1,.133,.105,i===1?purple:orange)
  note.children[3+i*2].material.color.setHex(i===1?purple:orange)
  return g
})
const request=speech(next,1,.72,1.32),reply=speech(next,-1,-.88,1.09)
for(let i=0;i<2;i++)box(request,i?.54:.73,.118,.09,white,i?.36:.45,.14-.29*i,.23)
const replyBars=[0,1,2].map(i=>box(reply,i===2?.62:.89,.102,.085,white,0,.24-.24*i,.23))
const done=group(reply)
done.position.set(.61,.03,.28)
box(done,.32,.111,.1,white,-.15,-.075,0).rotation.z=-.8
box(done,.565,.115,.1,white,.08,.027,0).rotation.z=.94
const arrows=[-1,1].map(()=>{
  const g=group()
  box(g,.62,.096,.104,purple,-.04)
  for(const d of [-1,1])box(g,.37,.105,.11,purple,.15,d*.113).rotation.z=-d*.72
  return g
})
const mdProps=[previous,next,note,attachment,...snippets,...arrows]
function mdShot(t,show){
  const ease=(a,b)=>{
    const v=T.MathUtils.clamp((t-a)/(b-a),0,1)
    return v*v*(3-2*v)
  }
  const end=1-ease(7.18,7.98)
  const slide=ease(3.68,4.62)*end
  const wave=Math.sin(t*Math.PI/4)
  const left=-1.85-1.3*slide,center=1.61*(1-slide),right=3.15
  function place(g,x,y,k,turn=.245,tilt=0){
    show(g,x,y,Math.max(.001,k),tilt,turn)
    g.rotation.y=turn
    g.shadow.material.opacity=.55
    g.visible=g.shadow.visible=k>.001
  }
  const pop=v=>Math.max(.001,v*(1+.25*Math.sin(v*Math.PI)))
  const size=1.04-.12*slide
  place(previous,left,-.22+.035*wave,size,.39,.028)
  messages.forEach((b,i)=>{
    const q=i===0?1:ease(.13+.43*i,.56+.43*i)*end
    b.visible=q>0
    b.scale.setScalar(pop(q))
  })
  const k=1.03-.17*slide
  place(note,center,.04+.075*wave,k,.16+.115*wave,-.045+.05*slide)
  snippets.forEach((g,i)=>{
    const start=1.48+.69*i
    const flight=ease(start,start+.68)
    const written=ease(start+.42,start+.8)*end
    const bullet=note.children[3+i*2],bar=note.children[4+i*2]
    bullet.visible=bar.visible=written>0
    bullet.scale.setScalar(pop(written))
    bar.scale.x=Math.max(.001,written)
    bar.position.x=-.51+bar.geometry.parameters.width*written/2
    const jump=Math.sin(Math.PI*flight)
    place(g,left+(center-left)*flight,(.83-i*1.16)*(1-flight)+(.04-.43*i)*flight+.29*jump,jump,.245,.13*jump)
    g.position.z=.52*jump
    g.shadow.visible=false
  })
  place(next,right,.24,.92*pop(ease(4.06,4.65)*end),.105,-.028)
  const fly=ease(4.58,5.76)
  const rise=Math.sin(Math.PI*fly)
  place(attachment,center+(right-.23-center)*fly,.06+.93*fly+1.1*rise-.67*(1-end),
    (.318+.36*(1-fly)) *ease(4.47,4.93)*end,.13+.32*rise,-.19*rise)
  attachment.position.z=.38+.45*rise
  attachment.shadow.visible=false
  const answer=ease(5.76,6.17)*end
  reply.visible=answer>0
  reply.scale.setScalar(pop(answer))
  replyBars.forEach((bar,i)=>{
    const r=ease(5.99+.13*i,6.23+.13*i)
    bar.visible=r>0;bar.scale.x=Math.max(.001,r)
    bar.position.x=-.73+bar.geometry.parameters.width*r/2
  })
  const check=ease(6.44,6.79)
  done.visible=check>0;done.scale.setScalar(pop(check))
  arrows.forEach((g,i)=>{
    const v=ease(i?5.13:3.54,i?5.54:3.95)*end
    place(g,i?1.54:(left+center)/2,i?.14:-.12,.88*v)
    g.shadow.visible=false
  })
}
// The master copy stays on the left. Only its duplicate travels to the bin.
const master=paper('.md'),remote=paper('.md'),history=group(),transfer=group()
const beads=[],links=[]
for(let i=0;i<3;i++){
  const bead=new T.Mesh(new T.SphereGeometry(.225,44,28),
    new T.MeshStandardMaterial({color:purple,roughness:.26}))
  bead.position.x=(i-1)*1.12
  history.add(bead)
  beads.push(bead)
  if(i)links.push(box(history,1.12,.104,.104,0xa38afa,0,0,0,.05))
}
box(history,1.17,.57,.15,white,0,-.58,0,.12)
label(history,'Git',0,-.58,.081,.76,.43,'#30295a')
box(transfer,1.24,.16,.18,purple,-.09,0,0,.075)
for(const side of [-1,1]){
  const wing=box(transfer,.72,.17,.18,purple,.31,side*.21,0,.08)
  wing.rotation.z=-side*.76
}
function gitShot(t,show){
  const ease=(start,end)=>{
    const q=T.MathUtils.clamp((t-start)/(end-start),0,1)
    return q*q*(3-2*q)
  }
  const reset=1-ease(7.15,7.95)
  const wave=Math.sin(t*Math.PI/4)
  const x=-2.15,y=.57+.045*wave
  show(master,x,y,.96,.075,.14)
  show(history,x,-1.58,1,0,.245)
  history.rotation.set(-.12,.245,0)
  history.shadow.position.y=-2.54
  history.shadow.material.opacity=.48
  const steps=[.15,1.32,2.49]
  steps.forEach((start,i)=>{
    const bullet=master.children[3+i*2],bar=master.children[4+i*2]
    const writing=ease(start,start+.62)*reset
    bullet.scale.setScalar(Math.min(1,writing*4))
    bar.scale.x=Math.max(.001,writing)
    bar.position.x=-.51+bar.geometry.parameters.width*writing/2
    bullet.visible=bar.visible=writing>0
    const add=ease(start+.57,start+.91)*reset
    beads[i].visible=add>0
    beads[i].scale.setScalar(add*(1+.24*Math.sin(Math.PI*add)))
    if(i){
      const length=ease(start+.4,start+.8)*reset
      links[i-1].visible=length>0
      links[i-1].scale.x=length
      links[i-1].position.x=(i-2)*1.12+length*.56
    }
  })
  const flight=ease(3.96,5.64)
  const lift=Math.sin(Math.PI*flight)
  const settle=Math.sin(Math.PI*ease(5.48,5.98))
  show(bin,2.19,-.94-.06*settle,1,0,.045)
  bin.rotation.y=.045
  const send=ease(3.58,4.04)*reset
  if(send){
    show(transfer,-.24,-.34,.78*send,0,.245)
    transfer.rotation.set(-.12,.245,0)
    transfer.shadow.visible=false
  }
  const copy=ease(3.84,4.34)*(1-ease(7.05,7.85))
  if(copy){
    show(remote,x+4.34*flight,y*(1-flight)+.18*flight+1.01*lift-.84*(1-reset),
      copy*(.71+.11*lift),.075-.28*lift-.075*flight,.045)
    remote.rotation.y=.045+.58*lift
    remote.position.z=.44*lift
    remote.shadow.material.opacity=lift*.36
  }
}
// Group reusable instructions, register the manual, then apply it to new requests.
const rules=group(),inbox=group(),manual=paper('SKILL.md'),skillBadge=star.clone()
s.add(skillBadge)
const badgeTitle=group()
chatTitle(badgeTitle,'응대 스킬')
const dots=[],answers=[],checks=[],cards=[]
const accents=[orange,purple,orange]
for(let i=0;i<3;i++){
  const row=group(rules)
  row.position.y=1.12-i*1.12
  box(row,2.34,.83,.3,white,0,0,0,.14)
  box(row,.17,.48,.08,accents[i],-.95,0,.15,.04)
  const title=group(row)
  chatTitle(title,['존댓말','두 문장','추측 금지'][i])
  title.scale.setScalar(.85)
  title.position.set(.15,-1.615,.165)
  cards.push(row)
  const bead=group()
  box(bead,.38,.22,.17,accents[i],0,0,0,.08)
  dots.push(bead)
  manual.children[3+i*2].material.color.setHex(accents[i])
  const b=speech(inbox,-1,1.27-i*1.26,.87)
  const text=group(b)
  chatTitle(text,'문의 '+['A','B','C'][i],'#fffdf7')
  text.scale.setScalar(.81)
  text.position.set(-.29,-1.54,.24)
  const check=group(b)
  check.position.set(.57,.01,.28)
  box(check,.29,.11,.1,white,-.13,-.07,0).rotation.z=-.8
  box(check,.51,.11,.1,white,.08,.017,0).rotation.z=.95
  answers.push(b)
  checks.push(check)
}
const guides=arrows.map(a=>{const g=a.clone();s.add(g);return g})
const skillProps=[rules,inbox,manual,skillBadge,badgeTitle,...dots,...guides]
function skillShot(t,show){
  const ease=(a,b)=>{
    const q=T.MathUtils.clamp((t-a)/(b-a),0,1)
    return q*q*(3-2*q)
  }
  const pop=v=>v*(1+.21*Math.sin(v*Math.PI))
  const hold=1-ease(7.18,7.98)
  const spread=ease(3.35,4.48)*hold
  const flip=ease(3.4,4.46)*hold
  const x=-1.97-1.14*spread,mid=1.63*(1-spread)
  const float=.06*Math.sin(t*Math.PI/4)
  function pose(g,x,y,k,yaw=.245,tilt=0,shadow=true){
    show(g,x,y,Math.max(k,.001),tilt)
    g.rotation.y=yaw
    g.visible=k>.001
    g.shadow.visible=g.visible && shadow
    g.shadow.material.opacity=.55
  }
  pose(rules,x,-.2+float,1.06-.16*spread,.37,.02)
  pose(manual,mid,.07+float,1-.98*flip,.17+flip*1.52,-.03)
  manual.visible=manual.shadow.visible=flip<.92
  pose(skillBadge,mid,.19+float,pop(flip)*.89,-1.24+1.72*flip,-.085)
  pose(badgeTitle,mid,-1.45-1.89*flip,flip,.245,0,false)
  pose(inbox,3.24,.31,.94,.1,-.015)
  inbox.shadow.material.opacity=.6*ease(4.3,5)*hold
  let pulse=0
  for(let i=0;i<3;i++){
    const enter=i?ease(i*.3,i*.3+.42)*hold:1
    cards[i].visible=enter>0
    cards[i].scale.setScalar(pop(enter))
    const start=1+i*.73
    const fly=ease(start,start+.81)
    const lift=Math.sin(Math.PI*fly)
    pose(dots[i],x+1.04+(mid-x-1.04)*fly,(.99-i*1.19)*(1-fly)+(.08-i*.43)*fly+.24*lift,1.3*lift,.245,0,false)
    dots[i].position.z=.52*lift
    const fill=ease(start+.54,start+.91)*hold
    const bullet=manual.children[3+i*2],bar=manual.children[4+i*2]
    bullet.visible=bar.visible=fill>0
    bullet.scale.setScalar(pop(fill))
    bar.scale.x=Math.max(.001,fill)
    bar.position.x=-.51+bar.geometry.parameters.width*fill/2
    const time=4.37+.68*i
    const incoming=ease(time,time+.4)*hold
    answers[i].visible=incoming>0
    answers[i].scale.setScalar(pop(incoming))
    const tick=ease(time+.36,time+.66)
    checks[i].visible=tick>0
    checks[i].scale.setScalar(pop(tick))
    pulse+=Math.sin(Math.PI*ease(time+.09,time+.56))
  }
  skillBadge.scale.multiplyScalar(1+.052*pulse)
  pose(guides[0],(x+mid)/2,-.04,.82*ease(3.22,3.64)*hold,.245,0,false)
  pose(guides[1],1.56,.14,(.88+.12*pulse)*ease(4.2,4.62)*hold,.245,0,false)
}
// Combine a reusable manual and current information, then fan out to three assignments.
const workTiles=['기획서','블로그 글','홈페이지'].map((name,i)=>{
  const g=group()
  box(g,2.46,1.98,.23,white,0,0,0,.15)
  box(g,2.4,1.93,.17,0xf4ab84,0,-.06,-.09)
  const title=group(g)
  chatTitle(title,name)
  title.position.set(0,-1.32,.14)
  if(i===0){
    for(let k=0;k<4;k++){
      const h=[.39,.67,.52,.98][k]
      box(g,.32,h,.15,k===3?orange:purple,-.72+k*.48,-.69+h/2,.16,.06)
    }
  }else if(i===1){
    box(g,.66,.71,.13,orange,-.61,-.16,.15)
    for(let k=0;k<3;k++)box(g,.98,.12,.12,k===0?purple:0xaca7ce,.43,.09-.25*k,.15)
    box(g,1.83,.11,.09,0xaca7ce,0,-.71,.15)
  }else{
    box(g,1.97,1.08,.14,purple,0,-.23,.15)
    for(let k=0;k<3;k++)box(g,.12,.12,.08,k?white:orange,-.77+.19*k,.13,.24)
    box(g,.8,.44,.09,white,-.39,-.34,.24)
    box(g,.53,.13,.09,white,.46,-.22,.24)
    box(g,.5,.16,.09,orange,.44,-.48,.24)
  }
  return g
})
const workLabels=['ChatGPT','Claude','Codex'].map(name=>{
  const g=group()
  chatTitle(g,name)
  g.children[0].position.y=0
  return g
})
const workArrows=workTiles.map(()=>{const g=arrows[0].clone();s.add(g);return g})
const skillTag=group()
chatTitle(skillTag,'스킬')
skillTag.children[0].position.y=0
function workShot(t,show){
  const ease=(a,b)=>{
    const v=T.MathUtils.clamp((t-a)/(b-a),0,1)
    return v*v*(3-2*v)
  }
  function place(o,x,y,k,yaw=.245,roll=0,shadow=false){
    if(k<.005)return
    show(o,x,y,k,roll)
    o.rotation.y=yaw
    o.shadow.visible=shadow
    o.shadow.material.opacity=.56
  }
  const reset=ease(6.98,7.6),lift=ease(2.5,3.59)*(1-reset)
  const hover=.055*Math.sin(Math.PI*t/2)
  place(bin,0,-1.15+3.13*lift,1.04-.27*lift,.13,0,true)
  for(let i=0;i<2;i++){
    const q=ease(.94+i*.46,2.08+i*.46)*(1-ease(7.49,8))
    const sign=i?1:-1,x=sign*(1.95-1.39*q)
    const y=1.12+x*.075+hover+.39*Math.sin(q*Math.PI)-2.19*q
    const k=(i?.78:.84)*(1-.59*q)
    place(i?star:pages[0],x,y,k*(1-ease(2.38,2.58)+ease(7.48,7.64)),.245+sign*.21*(1-q),-sign*.105*(1-q))
    if(i)place(skillTag,x,y+1.25,.92*(1-ease(.8,1.32)+ease(7.68,8)))
  }
  workTiles.forEach((g,i)=>{
    const q=ease(3.54+.53*i,4.37+.53*i)*(1-ease(6.65+.08*i,7.15+.08*i))
    const u=ease(4.06+.53*i,4.98+.53*i)*(1-ease(6.6+.08*i,7.1+.08*i))
    const x=(i-1)*2.88
    place(workArrows[i],x*.71,.84+x*.053,q*.86,.245,-Math.PI/2+(i-1)*.99)
    place(workLabels[i],x,.19+x*.075,1.06*q)
    place(g,x,-.35+x*.075-u*1.03+hover,u*(1+.17*Math.sin(Math.PI*u)),.245-(1-u)*1.17+(1-i)*.1,(1-i)*.045,true)
  })
}
let objects=[...workArrows,...workLabels,...workTiles,skillTag,...skillProps,...pages,star,bin,key,...mdProps,master,remote,history,transfer]
for(let o of objects){
let a=document.createElement('canvas');a.width=a.height=128
let c=a.getContext('2d'),grad=c.createRadialGradient(64,64,0,64,64,64)
grad.addColorStop(0,'#89352566');grad.addColorStop(1,'#89352500')
c.fillStyle=grad;c.fillRect(0,0,128,128)
o.shadow=new T.Mesh(new T.PlaneGeometry(4.9,2.7),new T.MeshBasicMaterial({map:new T.CanvasTexture(a),transparent:true,depthWrite:false}))
o.shadow.rotation.x=-Math.PI/2;s.add(o.shadow)}
window.draw=t=>{
const local=t<24?t/2:t-12
let n=Math.floor(local/4)%6,a=local*Math.PI/2,u=(1-Math.cos(a))/2,f=Math.sin(a)
for(let o of objects)o.visible=o.shadow.visible=false
function show(o,x,y,k=1,tilt=0,turn=0){
o.visible=o.shadow.visible=true;o.position.set(x,y,0);o.rotation.set(-.1,turn+.12*f,tilt);o.scale.setScalar(k)
o.shadow.position.set(x,-2.25,0);o.shadow.scale.setScalar(k)}
let [doc,v1,v2,v3]=pages
switch(n){
case 0:mdShot(t%36,show);break
case 1:gitShot(t-8,show);break
case 2:skillShot(t-16,show);break
case 3:show(star,0,1.47,.64,.08,.3);for(let i=0;i<3;i++){let p=(1-Math.cos(a-i*.68))/2;show(pages[i+4],(i-1)*2.38,-1+.36*p,.69,.08*(1-p),p*.52)}break
case 4:case 5:workShot(t-28,show);break}
r.render(s,cam)}
