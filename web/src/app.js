import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import D from './data.json';

const $=s=>document.querySelector(s), store={get(k){try{return JSON.parse(localStorage.getItem('cx.k2.'+k))}catch{return null}},set(k,v){try{localStorage.setItem('cx.k2.'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ease=t=>t*t*t*(t*(6*t-15)+10), lerp=(a,b,t)=>a+(b-a)*t;
let L=store.get('lang')??(/^zh/i.test(navigator.language)?0:1);
const X={over:['总览','Overview'],asm:['装配','Assembly'],swap:['换头原理','How it swaps'],bom:['物料清单','Parts list'],tool:['工具头','Toolhead'],hot:['热端（每个热端做一套）','Hotend (one set each)'],dock:['停靠坞','Dock'],
 play:['播放','Play'],pause:['暂停','Pause'],reset:['重置视角','Reset view'],rot:['自动旋转','Auto-rotate'],ghost:['已装零件透明','Fade fitted parts'],explode:['展开','Explode'],step:['步骤','Step'],order:['安装顺序','Fitting order'],prev:['上一步','Previous'],next:['下一步','Next'],go:['整组装入','Fit the sub-assembly'],
 m:['由模型推导','Derived from the model'],q:['待确认','To be confirmed'],a:['作者说明','From the author'],hint:['拖动旋转 · 滚轮缩放 · 右键平移 · 点零件查看','Drag to rotate · Scroll to zoom · Right-drag to pan · Click a part'],home:['首页','Home'],src:['源文件','Source files']};
const t=k=>X[k][L];

// ---------- 场景
const cv=$('#c'), R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}); R.setPixelRatio(Math.min(devicePixelRatio,2)); R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=.92;
const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(28,1,5,3000), oc=new OrbitControls(cam,cv); oc.enableDamping=true; oc.dampingFactor=.12;
const pm=new THREE.PMREMGenerator(R); sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture; sc.environmentIntensity=.75;
const key=new THREE.DirectionalLight(0xffffff,1.9); key.position.set(-120,200,260); sc.add(key); const rim=new THREE.DirectionalLight(0x9fd0ff,1.3); rim.position.set(160,80,-240); sc.add(rim);
const root=new THREE.Group(); root.position.set(4.13,8,-1016); sc.add(root);
const COL={alu:['#c3c9d1',.45,.42],steel:['#b4bac2',.6,.3],black:['#4a4e56',.4,.45],mag:['#dfe3e8',.6,.2],arm:['#3d82d6',.25,.42],lever:['#f08a24',.15,.45],tongue:['#e04444',.15,.45],cover:['#d8b23c',.3,.42],plastic:['#66758a',0,.6],duct:['#8291a5',0,.62],motor:['#454b56',.3,.45],fan:['#3e444f',0,.5],hot:['#d9d3c7',.35,.42],ceramic:['#f6f3ea',0,.25],brass:['#cf9f3c',.6,.35],dock:['#1fa392',.2,.45],ball:['#8a4fe0',.25,.3],gear:['#8b9099',.6,.35],ext:['#8d949c',.45,.5],fil0:['#ff6a13',0,.4],fil1:['#12a8e0',0,.4]};
const mc={}; function mat(k,st=''){return mc[k+st]??=(()=>{const [c,m,r]=COL[k],o=new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r});
 if(st==='ghost'){o.color.set('#a9bdd6');o.transparent=true;o.opacity=.13;o.depthWrite=false;o.metalness=0}
 if(st==='dim'){o.color.lerp(new THREE.Color('#5d6c80'),.72);o.metalness*=.4}
 if(st==='hi'){o.color.lerp(new THREE.Color('#ff6a2b'),.6);o.emissive.set('#ff5a1a');o.emissiveIntensity=.28}return o})()}
function b64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function geom(p){const q=new Uint16Array(b64(p.v)),n=q.length,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=p.lo[i%3]+q[i]*p.sc[i%3];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setIndex(new THREE.BufferAttribute(p.b?new Uint32Array(b64(p.i)):new Uint16Array(b64(p.i)),1));g.computeVertexNormals();return g}
function merge(gs){const P=[],N=[];for(const g0 of gs){const g=g0.toNonIndexed();P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g}
const cylZ=(r,z0,z1,x,y)=>{const g=new THREE.CylinderGeometry(r,r,z1-z0,40);g.rotateX(Math.PI/2);g.translate(x,y,(z0+z1)/2);return g};
const px=7.46,py=-9.63,tip=new THREE.SphereGeometry(2.5,32,16);tip.translate(px,py,1007.5);
const GEN={D2:()=>merge([cylZ(2.5,1007.5,1035,px,py),tip]),D3:()=>merge([cylZ(1.5,1032,1038,px,py),cylZ(2.75,1038,1041,px,py)])};
const tool=new THREE.Group(),hot=new THREE.Group(),dock=new THREE.Group(); root.add(tool,hot,dock);
const PV=[4.37,17.48],ARM=['15','36','19','29','3','5','7','31','23','24','25','32','68'],TON=['17','51','52','53','54','66','67'];
const arm=new THREE.Group();arm.position.set(PV[0],PV[1],0);const lev=new THREE.Group(),ton=new THREE.Group();tool.add(arm,lev,ton);
const P={};
for(const[k,p]of Object.entries(D.parts)){const g=GEN[k]?GEN[k]():geom(p),m=new THREE.Mesh(g,mat(p.m));g.computeBoundingBox();m.userData={k,home:new THREE.Vector3()};
 const par=ARM.includes(k)?arm:TON.includes(k)?ton:k==='18'?lev:{tool,hot,dock}[p.s]; if(par===arm)m.userData.home.set(-PV[0],-PV[1],0); m.position.copy(m.userData.home);par.add(m);
 P[k]={...p,k,mesh:m,box:g.boundingBox,c:g.boundingBox.getCenter(new THREE.Vector3())};delete P[k].v;delete P[k].i}
D.parts=null;
// 换头演示用副本
const PITCH=60,extra=new THREE.Group();root.add(extra);const hot1=new THREE.Group(),dock1=new THREE.Group();dock1.position.x=PITCH;extra.add(hot1,dock1);
for(const p of Object.values(P)){if(p.s==='hot')hot1.add(new THREE.Mesh(p.mesh.geometry,p.mesh.material));if(p.s==='dock')dock1.add(new THREE.Mesh(p.mesh.geometry,p.mesh.material))}
const fil=(g,c)=>{const y=new THREE.CylinderGeometry(.875,.875,140,20);y.translate(-4.13,12,1016.5);const m=new THREE.Mesh(y,mat(c));m.userData.fil=1;g.add(m);return m};const f0=fil(hot,'fil0'),f1=fil(hot1,'fil1');
const ext=new THREE.Mesh(new THREE.BoxGeometry(200,20,20),mat('ext'));ext.position.set(PITCH/2-4,-8.53,1051);extra.add(ext);

// ---------- 状态
const S={m:'asm',step:0,p:0,play:false,ghost:true,rot:false,ex:0,sw:'latch',st:0,n:store.get('n')??8,sel:null,chk:new Set(store.get('chk')??[])};
let need=true,tw=null; const dirty=()=>{need=true};
const setPos=(p,x,y,z)=>{const h=p.mesh.userData.home;p.mesh.position.set(h.x+x,h.y+y,h.z+z)};
const all=Object.values(P);
function home(){tool.position.set(0,0,0);hot.position.set(0,0,0);dock.position.set(0,0,0);arm.rotation.z=0;lev.position.set(0,0,0);ton.position.set(0,0,0);for(const p of all){setPos(p,0,0,0);p.mesh.visible=true;p.mesh.material=mat(p.m)}extra.visible=false;f0.visible=false}
function opState(st,p){const r={};st.ops.forEach((o,i)=>{if(o.go){for(const k in r)if(r[k].g===o.go)r[k].tg=ease(clamp(p-i));return}for(const k of o.p)r[k]={i,d:o.d,g:o.g,ti:ease(clamp(p-i)),tg:0}});return r}
const curOp=()=>Math.min(D.steps[S.step].ops.length-1,Math.floor(S.p+1e-6));
function opParts(st,i){const o=st.ops[i];return o.go?st.ops.slice(0,i).filter(x=>x.g===o.go).flatMap(x=>x.p):o.p}
function renderAsm(){home();const st=D.steps[S.step],done=new Set;for(let i=0;i<S.step;i++)if(D.steps[i].s===st.s)D.steps[i].ops.forEach(o=>o.p?.forEach(k=>done.add(k)));
 if(st.s==='dock')all.forEach(p=>p.s==='hot'&&done.add(p.k));
 const os=opState(st,S.p),cur=new Set(S.p<st.ops.length?opParts(st,curOp()):[]);
 for(const p of all){const o=os[p.k];if(o){const b=o.g?st.bench[o.g]:[0,0,0],u=1-o.ti,v=1-o.tg;setPos(p,b[0]*v+o.d[0]*u,b[1]*v+o.d[1]*u,b[2]*v+o.d[2]*u);p.mesh.material=mat(p.m,S.sel===p.k||(cur.has(p.k)&&S.p>0)?'hi':'')}
  else if(done.has(p.k))p.mesh.material=mat(p.m,S.ghost?'ghost':'dim');else p.mesh.visible=false}}
function renderOver(){home();for(const p of all){if(p.s==='dock'){p.mesh.visible=false;continue}const e=D.expl[p.k]??[0,0,0];setPos(p,e[0]*S.ex,e[1]*S.ex,e[2]*S.ex);if(S.sel===p.k)p.mesh.material=mat(p.m,'hi')}}
function renderBom(){home();const sel=S.sel&&all.filter(p=>p.bom===+S.sel);for(const p of all){if(p.s==='dock'&&!(sel?.some(x=>x.s==='dock')))p.mesh.visible=false;if(sel?.length)p.mesh.material=mat(p.m,sel.includes(p)?'hi':'ghost')}}
const K=D.kin,kin=(d,c)=>{const x=clamp(d,0,K.at(-1)[0])/.1,i=Math.min(K.length-2,Math.floor(x));return lerp(K[i][c],K[i+1][c],x-i)};
const push=(ox,oz)=>{const dz=Math.max(0,1007.5-(1021.2+oz));return Math.max(0,7.46+(dz<6.5?Math.sqrt(42.25-dz*dz):-99)-10.79-ox)};
const link=d=>{arm.rotation.z=kin(d,1)*Math.PI/180;lev.position.x=kin(d,2);ton.position.y=kin(d,3);return d};
const MECH=new Set([...ARM.filter(k=>k!=='36'&&k!=='7'),...TON,'18','16','21','22','38','42','43','2','8','30','39','40','41','44','45','46','47','92','D2']);
const KF=[[0,3.2,-52],[60,3.2,0],[70,3.2,0],[110,0,0],[125,0,0],[180,0,-52],[190,0,-52],[250,PITCH,-52],[260,PITCH,-52],[320,PITCH,0],[333,PITCH,0],[373,PITCH+3.2,0],[386,PITCH+3.2,0],[446,PITCH+3.2,-52]],KE=446;
const PH=[[65,['1 入坞：带 T0 插入停靠坞','1 Dock: insert T0']],[117,['2 横移 3.2 mm：挂住 T0，同时解锁','2 Slide 3.2 mm: hang T0 and unlock it']],[185,['3 退出：T0 留在坞上','3 Back out: T0 stays on the dock']],[255,['4 平移到 T1','4 Move to T1']],[326,['5 插入：圆柱销顶开摆臂','5 Insert: the dock pin opens the arm']],[380,['6 横移：锁住 T1','6 Slide: lock onto T1']],[999,['7 带 T1 退出','7 Leave with T1']]];
let sw={d:0,x:0,ph:['','']};
function renderSwap(){home();f0.visible=true;if(S.sw==='latch'){const t=S.st*3,r=(a,b)=>ease(clamp((t-a)/(b-a))),x=3.2*(1-r(0,1)),z=16*r(1.25,2.4);for(const p of all)p.mesh.visible=MECH.has(p.k);dock.position.set(-x,0,z);P['92'].mesh.position.z=z;const d=link(push(x,-z));
  sw={d,x:3.2-x,ph:z>5?['球头已脱出，热端留在坞上','The ball stud is free. The hotend stays on the dock']:d>2.2?['已解锁：两根销让开球头，齿轮松开耗材','Unlocked: the two pins clear the ball stud and the gears release the filament']:d>.05?['圆柱销推开轴承，带动拨杆和卡舌','The dock pin pushes the bearing, moving the slider and tongue']:['锁紧：卡舌里的两根销扣住球头','Locked: two pins in the tongue hold the ball stud']};return}
 extra.visible=true;const f=S.st*KE;let i=0;while(i<KF.length-2&&f>KF[i+1][0])i++;const a=KF[i],b=KF[i+1],u=ease(clamp((f-a[0])/(b[0]-a[0]))),x=lerp(a[1],b[1],u),z=lerp(a[2],b[2],u);tool.position.set(x,0,z);const q=Math.abs(x)<Math.abs(x-PITCH)?x:x-PITCH,d=link(push(q,z));
 f<110?hot.position.set(x,0,z):hot.position.set(0,0,0);f>=333?hot1.position.set(x,0,z):hot1.position.set(PITCH,0,0);sw={d,x:null,ph:PH.find(p=>f<=p[0])[1]}}
const draw=()=>({asm:renderAsm,over:renderOver,swap:renderSwap,bom:renderBom}[S.m]());

// ---------- 相机
function fit(box,az,el,now,pad=1.12){const s=box.getBoundingSphere(new THREE.Sphere()),d=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)),v=cam.fov*Math.PI/360,h=Math.atan(Math.tan(v)*cam.aspect);
 let r=0;const e=new THREE.Matrix4().lookAt(d,new THREE.Vector3(),new THREE.Vector3(0,1,0)),ax=new THREE.Vector3().setFromMatrixColumn(e,0),ay=new THREE.Vector3().setFromMatrixColumn(e,1);
 for(let i=0;i<8;i++){const c=new THREE.Vector3(i&1?box.max.x:box.min.x,i&2?box.max.y:box.min.y,i&4?box.max.z:box.min.z).sub(s.center);r=Math.max(r,Math.abs(c.dot(ax))/Math.tan(h)+c.dot(d),Math.abs(c.dot(ay))/(Math.tan(v)*.86)+c.dot(d))}
 const tgt=s.center.clone().addScaledVector(ay,-r*Math.tan(v)*.07),pos=tgt.clone().addScaledVector(d,r*pad);if(now||matchMedia('(prefers-reduced-motion:reduce)').matches){cam.position.copy(pos);oc.target.copy(tgt);oc.update();tw=null}else tw={t:0,p0:cam.position.clone(),q0:oc.target.clone(),p1:pos,q1:tgt};dirty()}
function partsBox(ks){const b=new THREE.Box3();root.updateMatrixWorld(true);for(const k of ks)b.union(P[k].box.clone().applyMatrix4(P[k].mesh.matrixWorld));return b}
const VIEW={base:[-.5,.35],carriage:[2.3,.3],latch:[-.45,.45],motor:[-.75,.35],gears:[-.6,.35],arm:[-.35,.3],cooling:[1.1,.2],'h-insert':[-.6,.3],'h-locate':[2.6,.25],'h-sensor':[-.7,.4],'h-front':[-.95,.25],'h-fan':[1.1,.25],dock:[2.5,.25]};
function frame(now){draw();root.updateMatrixWorld(true);if(S.m==='asm'){const st=D.steps[S.step],p=S.p;S.p=0;draw();const ks=st.ops.flatMap(o=>o.p??[]),b=partsBox(ks);S.p=st.ops.length;draw();b.union(partsBox(ks));S.p=p;draw();fit(b,...VIEW[st.id],now)}
 else if(S.m==='over'){const e=S.ex;const b=partsBox(all.filter(p=>p.s!=='dock').map(p=>p.k));fit(b,e>.3?1.1:-.65,.28,now,e>.3?.9:1.12)}
 else if(S.m==='bom')fit(partsBox(all.filter(p=>p.s!=='dock').map(p=>p.k)),-.65,.25,now);
 else if(S.sw==='latch')fit(new THREE.Box3(new THREE.Vector3(-20,-14,-18),new THREE.Vector3(24,36,14)),2.75,.42,now,1);
 else fit(new THREE.Box3(new THREE.Vector3(-32,-62,-84),new THREE.Vector3(94,62,46)),2.5,.5,now,.95)}

// ---------- 标签
const tags=$('#tags'),lines=$('#lines');let lab=[];
function buildLab(){tags.innerHTML='';lines.innerHTML='';lab=[];const add=(k,txt,cur)=>{const e=document.createElement('div');e.className='tag'+(cur?' cur':'');e.textContent=txt;tags.append(e);const l=document.createElementNS('http://www.w3.org/2000/svg','line');lines.append(l);lab.push({k,e,l})};
 if(S.m==='asm'){const st=D.steps[S.step];if(S.p<st.ops.length){const o=st.ops[curOp()];if(!o.go){const by={};o.p.forEach(k=>(by[P[k].n[L]]??=[]).push(k));for(const n in by)add(by[n][0],n+(by[n].length>1?' ×'+by[n].length:''),1)}}}
 if(S.m==='swap'&&S.sw==='latch')for(const[k,z,e]of[['D2','坞圆柱销','Dock pin'],['23','摆臂轴承','Arm bearing'],['15','摆臂','Idler arm'],['18','拨杆','Slider'],['17','卡舌','Tongue'],['92','球头','Ball stud']])add(k,[z,e][L]);
 if(S.sel&&P[S.sel]&&(S.m==='over'||S.m==='asm'))add(S.sel,P[S.sel].n[L],1)}
const v3=new THREE.Vector3();
function placeLab(){const w=cv.clientWidth,h=cv.clientHeight,A=[];for(const l of lab){v3.copy(P[l.k].c).applyMatrix4(P[l.k].mesh.matrixWorld).project(cam);const x=(v3.x+1)/2*w,y=(1-v3.y)/2*h;A.push({l,x,y})}
 const mid=A.reduce((s,a)=>s+a.x,0)/(A.length||1);for(const s of[-1,1]){let g=A.filter(a=>(A.length>1&&a.x<mid?-1:1)===s).sort((a,b)=>a.y-b.y),last=-99;for(const a of g){const tw=a.l.e.offsetWidth;let X=clamp(a.x+s*46-(s<0?tw:0),6,w-tw-6),Y=clamp(a.y-34,50,h-110);Y=Math.max(Y,last+32);last=Y;a.l.e.style.transform=`translate(${X}px,${Y}px)`;const n=a.l.l;n.setAttribute('x1',a.x);n.setAttribute('y1',a.y);n.setAttribute('x2',clamp(a.x,X,X+tw));n.setAttribute('y2',a.y<Y?Y:Y+27)}}}

// ---------- 界面
const E=id=>document.getElementById(id);
function top(){E('nav').innerHTML=['asm','swap','over','bom'].map(m=>`<button data-m="${m}" ${S.m===m?'aria-current="page"':''}>${t(m)}</button>`).join('');E('lang').textContent=L?'中文':'EN';E('src').textContent=t('src');E('hint').textContent=t('hint');document.documentElement.lang=L?'en':'zh-CN';document.title='K2 + A1/H2 · '+['3D 装配指南','3D assembly guide'][L]}
function list(){let h='',g='';D.steps.forEach((s,i)=>{if(s.s!==g){g=s.s;h+=`<h2>${t(g)}</h2>`}h+=`<button data-s="${i}" aria-label="${i+1} ${esc(s.t[L])}" ${i===S.step?'aria-current="step"':''}><i>${i+1}</i><span>${esc(s.t[L].replace(/^(热端：|Hotend: )/,'').replace(/^./,c=>c.toUpperCase()))}</span></button>`});E('list').innerHTML=h;const c=E('list').querySelector('[aria-current]');if(c&&innerWidth<821)c.scrollIntoView({inline:'center',block:'nearest'})}
const opName=(st,i)=>{const o=st.ops[i];if(o.go)return[t('go'),''];const by={};o.p.forEach(k=>by[P[k].n[L]]=(by[P[k].n[L]]??0)+1);return[Object.keys(by).join(L?', ':'、'),o.p.length>1?'×'+o.p.length:'']};
const foot=()=>`<p class="foot">${['模型：温柔的海哥。BOM 与 tz2.0 适配：杨桃。拆解与网页：霜叶。','Models by 温柔的海哥. BOM and tz2.0 adaptation by 杨桃. Teardown and web guide by 霜叶.'][L]}</p>`;
function info(){let h='';if(S.m==='asm'){const s=D.steps[S.step];h=`<div class="k">${t('step')} ${S.step+1} / ${D.steps.length}</div><h1>${esc(s.t[L])}</h1><p>${esc(s.b[L])}</p>`+s.n.map(n=>`<div class="note ${n[0]}"><b>${t(n[0])}</b>${esc(n[1+L])}</div>`).join('')+`<h3>${t('order')}</h3><ol class="ops">${s.ops.map((o,i)=>{const[a,b]=opName(s,i);return`<li><button data-o="${i}"><em>${i+1}</em><span>${esc(a)}</span><s>${b}</s></button></li>`}).join('')}</ol><div class="pn"><button data-d="-1" ${S.step?'':'disabled'}>${t('prev')}</button><button class="pri" data-d="1" ${S.step<D.steps.length-1?'':'disabled'}>${t('next')}</button></div>`+foot()}
 if(S.m==='over'){const p=S.sel&&P[S.sel];h=`<h1>${['K2 + A1/H2 工具头','K2 + A1/H2 toolhead'][L]}</h1><p>${['拖动下方滑块展开零件。点任意零件，查看名称和安装步骤。','Drag the slider to spread the parts. Click any part to see its name and fitting step.'][L]}</p>`;if(p){const i=D.steps.findIndex(s=>s.ops.some(o=>o.p?.includes(p.k)));h+=`<div class="note"><b>${['选中零件','Selected part'][L]}</b>${esc(p.n[L])}${p.bom?` · BOM ${p.bom}`:''}</div><button data-go="${i}">${['查看安装步骤 ','See fitting step '][L]}${i+1}</button>`}
  h+=`<div class="note q"><b>${t('q')}</b>${['装配顺序由 STEP 模型推导，并检查过装入路径，但还没有实机验证。标“待确认”的地方，动手前请先问作者。','The fitting order is derived from the STEP model with insertion paths checked for collisions. It has not been validated on a real machine. Ask the authors about items marked “to be confirmed” before building.'][L]}</div>`+foot()}
 if(S.m==='swap'){h=`<h1>${t('swap')}</h1><div class="seg"><button data-w="latch" aria-pressed="${S.sw==='latch'}">${['锁紧机构','Latch'][L]}</button><button data-w="full" aria-pressed="${S.sw==='full'}">${['换头 T0 → T1','Swap T0 → T1'][L]}</button></div><p id="ph"></p><div class="gauge"><div><span>${['摆臂转角','Arm angle'][L]}</span><b id="g1"></b></div><div><span>${['拨杆横移','Slider travel'][L]}</span><b id="g2"></b></div><div><span>${['卡舌后退','Tongue travel'][L]}</span><b id="g3"></b></div><div class="state" id="g0"><span>${['球头','Ball stud'][L]}</span><b></b></div></div>`+`<p>${S.sw==='latch'?['已隐去底板和热端外壳，从背面看。拖动滑块，停在任意位置观察。','Seen from behind with the base plate and hotend body hidden. Drag the slider and stop anywhere.'][L]:['橙色耗材是 T0，蓝色是 T1。60 mm 坞距和型材仅作示意。','Orange filament is T0 and blue is T1. The 60 mm dock pitch and extrusion are for illustration only.'][L]}</p><div class="note"><b>${t('m')}</b>${['数值按 STEP 几何计算，不含弹簧力、磁力和加工公差，尚未实机验证。','Values come from STEP geometry. They exclude spring force, magnet force and tolerances, and have not been validated on a real machine.'][L]}</div>`+foot()}
 if(S.m==='bom'){const q=b=>b.a*S.n+b.b;let c=-1;h=`<h1>${t('bom')}</h1><div class="num"><span>${['热端数量','Hotends'][L]}</span><button data-n="-1" aria-label="-">−</button><b>${S.n}</b><button data-n="1" aria-label="+">+</button><button data-csv style="width:auto;font-size:14px;margin-left:auto;padding:0 13px">${['导出 CSV','Export CSV'][L]}</button></div><p>${['点零件名可在模型中定位，勾选表示已备齐。数量来自杨桃的初版 BOM。','Click a name to find it in the model. Tick what you already have. Quantities come from the first-draft BOM by 杨桃.'][L]}</p><div class="bom">`;
  for(const b of D.bom){if(b.c!==c){c=b.c;h+=`<h3>${D.cat[c][L]}</h3>`}const has=all.some(p=>p.bom===b.s);h+=`<div class="row ${S.chk.has(b.s)?'ok':''} ${+S.sel===b.s?'sel':''}"><input type="checkbox" data-c="${b.s}" aria-label="${esc(b.n[L])}" ${S.chk.has(b.s)?'checked':''}><div>${has?`<button data-b="${b.s}">${esc(b.n[L])}</button>`:esc(b.n[L])}${b.u[L]?`<small>${esc(b.u[L])}</small>`:''}${b.q?`<small class="w">${t('q')}：${esc(b.q[L])}</small>`.replace('：',L?': ':'：'):''}</div><b>${q(b)}</b></div>`}h+='</div>'+foot()}
 E('info').innerHTML=h;live()}
function bar(){const b=E('bar');if(S.m==='bom'){b.hidden=true;b.style.display='none';return}b.style.display='';const pl=`<button class="pri" id="pl">${t(S.play?'pause':'play')}</button>`;const st=D.steps[S.step];
 b.innerHTML=S.m==='over'?`<span>${t('explode')}</span><input type="range" id="rg" min="0" max="1" step="any" value="${S.ex}" aria-label="${t('explode')}">`:pl+`<input type="range" id="rg" min="0" max="${S.m==='asm'?st.ops.length:1}" step="any" value="${S.m==='asm'?S.p:S.st}" aria-label="${t('order')}"><span id="cnt"></span>`;
 E('tools').innerHTML=(S.m==='asm'?`<button data-t="ghost" aria-pressed="${S.ghost}">${t('ghost')}</button>`:S.m==='over'?`<button data-t="rot" aria-pressed="${S.rot}">${t('rot')}</button>`:'')+`<button data-t="reset">${t('reset')}</button>`}
let lastOp=-9;
function live(){const pl=E('pl');if(pl)pl.textContent=t(S.play?'pause':'play');const rg=E('rg');if(rg&&document.activeElement!==rg||S.play&&rg)rg.value=S.m==='asm'?S.p:S.m==='swap'?S.st:S.ex;
 if(S.m==='asm'){const st=D.steps[S.step],n=st.ops.length,fin=S.p>=n,c=curOp();E('cnt').textContent=(fin?n:c+1)+' / '+n;const k=fin?-1:c;if(k!==lastOp){lastOp=k;buildLab()}E('info').querySelectorAll('[data-o]').forEach((b,i)=>{b.className=fin||i<c?'done':i===c?'cur':''})}
 if(S.m==='swap'){draw();E('cnt').textContent=Math.round(S.st*100)+'%';E('ph').textContent=sw.ph[L];E('g1').textContent=kin(sw.d,1).toFixed(1)+'°';E('g2').textContent=kin(sw.d,2).toFixed(1)+' mm';E('g3').textContent=kin(sw.d,3).toFixed(1)+' mm';const o=kin(sw.d,3)>1.55;E('g0').className='state'+(o?' open':'');E('g0').lastElementChild.textContent=o?['已释放','Released'][L]:['扣住','Held'][L]}dirty()}
function ui(){document.body.dataset.m=S.m;top();list();bar();lastOp=-9;info();buildLab();size()}
function hash(){const h='#'+(S.m==='asm'?'step-'+(S.step+1):S.m==='swap'?'swap-'+S.sw:S.m);if(location.hash!==h)history.replaceState(null,'',h)}
function go(m,o={}){S.m=m;S.sel=null;S.play=false;Object.assign(S,o);if(m==='asm'){S.step=clamp(S.step,0,D.steps.length-1);S.p=0;store.set('step',S.step)}if(m==='swap')S.st=0;oc.autoRotate=m==='over'&&S.rot;ui();E('info').scrollTop=0;frame();hash()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.m)go(d.m);else if(d.s)go('asm',{step:+d.s});else if(d.d)go('asm',{step:S.step+ +d.d});else if(d.go)go('asm',{step:+d.go});else if(d.w)go('swap',{sw:d.w});
 else if(d.o){S.play=false;S.p=+d.o;S.stop=+d.o+1;S.play=true;live()}
 else if(b.id==='pl'){S.stop=null;if(S.m==='asm'&&S.p>=D.steps[S.step].ops.length)S.p=0;if(S.m==='swap'&&S.st>=1)S.st=0;S.play=!S.play;live()}
 else if(d.t==='reset')frame();else if(d.t){S[d.t]=!S[d.t];oc.autoRotate=S.m==='over'&&S.rot;bar();draw();live()}
 else if(b.id==='lang'){L=1-L;store.set('lang',L);const p=S.p;ui();S.p=p;live();draw();dirty()}
 else if(d.n){S.n=clamp(S.n+ +d.n,1,8);store.set('n',S.n);const y=E('info').scrollTop;info();E('info').scrollTop=y}
 else if(d.b){S.sel=S.sel===d.b?null:d.b;const y=E('info').scrollTop;info();E('info').scrollTop=y;draw();dirty()}
 else if('csv'in d){const q=v=>'"'+String(v).replace(/"/g,'""')+'"',c=[['No.',['名称','Item'][L],['用途','Use'][L],['数量','Qty'][L],['待确认','To confirm'][L]],...D.bom.map(b=>[b.s,b.n[L],b.u[L],b.a*S.n+b.b,b.q?.[L]??''])].map(r=>r.map(q).join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+c],{type:'text/csv'}));a.download=`K2-A1-BOM-${S.n}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}});
document.addEventListener('change',e=>{const c=e.target.dataset?.c;if(c){S.chk[e.target.checked?'add':'delete'](+c);store.set('chk',[...S.chk]);e.target.closest('.row').classList.toggle('ok',e.target.checked)}});
document.addEventListener('input',e=>{if(e.target.id==='rg'){const v=+e.target.value;S.play=false;if(S.m==='asm')S.p=v;else if(S.m==='swap')S.st=v;else S.ex=v;draw();live()}});
document.addEventListener('change',e=>{if(e.target.id==='rg'&&S.m==='over')frame()});
document.addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName)||S.m!=='asm')return;if(e.key==='ArrowRight'&&S.step<D.steps.length-1)go('asm',{step:S.step+1});if(e.key==='ArrowLeft'&&S.step)go('asm',{step:S.step-1})});
let dn=null;const ray=new THREE.Raycaster();cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];tw=null});cv.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6||S.m==='swap')return;const r=cv.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 const h=ray.intersectObjects(all.filter(p=>p.mesh.visible&&(p.mesh.material.opacity===1||S.m==='bom')).map(p=>p.mesh),false)[0],k=h?.object.userData.k??null;S.sel=S.m==='bom'?(k&&P[k].bom?String(P[k].bom):null):k;if(S.m!=='asm')info();if(S.m==='bom')E('info').querySelector('.sel')?.scrollIntoView({block:'center'});draw();buildLab();dirty()});
addEventListener('hashchange',()=>route());
function route(){const h=location.hash.slice(1),s=/^step-(\d+)$/.exec(h);if(s)go('asm',{step:s[1]-1});else if(/^swap-/.test(h))go('swap',{sw:h==='swap-full'?'full':'latch'});else if(h==='over'||h==='bom')go(h);else go('asm',{step:store.get('step')??0})}
function size(){const v=E('view'),w=v.clientWidth,h=v.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty()}
new ResizeObserver(()=>{const a=cam.aspect;size();if(Math.abs(cam.aspect-a)>.02)frame(true)}).observe(E('view'));oc.addEventListener('change',dirty);
let pt=0;function tick(n){requestAnimationFrame(tick);const dt=Math.min(.05,(n-pt)/1e3);pt=n;if(document.hidden)return;
 if(S.play){if(S.m==='asm'){const m=D.steps[S.step].ops.length,lim=S.stop??m;S.p=Math.min(lim,S.p+dt*.85);if(S.p>=lim){S.play=false;S.stop=null}}else if(S.m==='swap'){S.st=Math.min(1,S.st+dt/(S.sw==='latch'?6:15));if(S.st>=1)S.play=false}draw();live()}
 if(tw){tw.t=Math.min(1,tw.t+dt/.7);const u=ease(tw.t);cam.position.lerpVectors(tw.p0,tw.p1,u);oc.target.lerpVectors(tw.q0,tw.q1,u);if(tw.t>=1)tw=null;dirty()}
 oc.update();if(need||oc.autoRotate){need=false;R.render(sc,cam);placeLab()}}
size();route();frame(true);requestAnimationFrame(tick);E('load')?.remove();window.__ready=true;
