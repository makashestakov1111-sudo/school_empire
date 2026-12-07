// School Empire original 3D campus; SVG remains available if WebGL fails.
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const host=document.getElementById('world3d'), fallback=document.getElementById('scene');
const scene=new T.Scene();scene.background=new T.Color('#a5d9fa');scene.fog=new T.Fog('#a5d9fa',23,46);
const camera=new T.PerspectiveCamera(39,1,.1,80);let angle=.70,targetAngle=.70;
const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.setClearColor(0xa5d9fa);host.append(renderer.domElement);
const amb=new T.HemisphereLight(0xfff7df,0x597c9b,2.1);scene.add(amb);const sun=new T.DirectionalLight(0xfff0d2,2.6);sun.position.set(-7,13,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.5,far:35});sun.shadow.normalBias=.035;scene.add(sun);
const mats=new Map(),geos=new Map();const mat=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.78}));return mats.get(c)};
function mesh(g,c,x,y,z,parent=scene){const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function box(w,h,d,c,x,y,z,p=scene){const k=[w,h,d].join(',');if(!geos.has(k))geos.set(k,new T.BoxGeometry(w,h,d));return mesh(geos.get(k),c,x,y,z,p)}
const sphere=new T.SphereGeometry(1,10,8),cyl=new T.CylinderGeometry(.11,.15,1,7),cone=new T.ConeGeometry(1,1,5);
const ground=box(30,.15,30,'#88bd69',0,-.52,0);box(12,.65,9.7,'#8a8064',0,-.16,0);box(12,.14,9.7,'#b7d68c',0,.23,0);
box(11.5,.04,1.05,'#e5d7b8',0,.32,0);box(1.05,.04,9.2,'#e5d7b8',0,.32,0);
for(let i=-5;i<=5;i++){box(.045,.018,1,'#c7b99f',i,.35,0)}
function tree(x,z){const g=new T.Group();scene.add(g);g.position.set(x,.35,z);box(.18,.65,.18,'#8e6847',0,.32,0,g);const crown=mesh(cone,'#3e9959',0,1.1,0,g);crown.scale.set(.55,1.25,.55);const top=mesh(cone,'#68bd6b',0,1.48,0,g);top.scale.set(.42,.85,.42)}
for(const [x,z] of [[-5.5,-4.3],[5.5,-4.3],[-5.5,4.2],[5.5,4.2],[-5.4,0],[5.4,0],[-1.2,-4.4],[1.2,4.4]])tree(x,z);
const colors=['#ffcf83','#f08c62','#72b7e5','#af94e2','#66cdbb','#e6b35a','#61c9f0','#c5a1dd'];
const slots=[[-1.7,-2.5],[1.7,-2.5],[-4,-2.5],[4,-2.5],[-1.7,2.5],[1.7,2.5],[-4,2.5],[4,2.5]];
let levels=[],structures=[],people=[],pulses=[];
function windowBlock(x,y,z,p,front=true){if(front){box(.36,.34,.06,'#537da1',x,y,z,p);box(.04,.34,.07,'#eaf6ff',x,y,z+.04,p)}else{box(.06,.34,.36,'#537da1',x,y,z,p)}}
function makeBuilding(i,l){const [x,z]=slots[i],g=new T.Group();g.position.set(x,.35,z);scene.add(g);
if(!l){box(2.05,.09,1.75,'#d7e5b3',0,.045,0,g);box(1.4,.025,.08,'#f9f4d0',0,.11,0,g);box(.08,.025,1.4,'#f9f4d0',0,.11,0,g);return g}
const floors=Math.min(5,1+Math.floor((l-1)/5)),h=floors*.63,w=2,d=1.65;
box(w+.18,.13,d+.18,'#e4d7ba',0,.065,0,g);box(w,h,d,'#f7e7cc',0,h/2+.13,0,g);
for(let f=0;f<floors;f++){const y=.51+f*.63;for(const x of [-.65,0,.65]){if(f===0&&x===0)continue;windowBlock(x,y,d/2+.04,g)}for(const z of [-.45,.45])windowBlock(w/2+.04,y,z,g,false);box(w+.03,.07,d+.03,colors[i],0,.15+f*.63,0,g)}
box(.42,.55,.09,'#395b74',0,.42,d/2+.05,g);box(w+.25,.19,d+.25,colors[i],0,h+.25,0,g);
box(w+.05,.06,d+.05,'#fff1d2',0,h+.38,0,g);
if(i===0||i===7){const roof=mesh(new T.ConeGeometry(.9,.65,4),colors[i],0,h+.66,0,g);roof.rotation.y=Math.PI/4;box(.07,.6,.07,'#e4ecf1',0,h+1.0,0,g);box(.52,.27,.055,'#ffb847',.27,h+1.16,0,g)}
else if(i===2){box(1.25,.08,.08,'#fff',0,h+.43,0,g);box(.08,.08,1.1,'#fff',0,h+.43,0,g)}
else if(i===6){box(1.65,.06,1.25,'#30b8eb',0,h+.42,0,g);for(let z=-.4;z<=.4;z+=.4)box(1.5,.035,.025,'#eaffff',0,h+.46,z,g)}
else{box(.55,.28,.45,colors[i],.45,h+.5,-.35,g)}
return g}
function person(i){const g=new T.Group();scene.add(g);const c=['#ff7b51','#3c88e7','#f1c74c','#9869c6','#4bad89'][i%5];const body=box(.19,.28,.15,c,0,.36,0,g);const head=mesh(sphere,'#e5b58c',0,.57,0,g);head.scale.setScalar(.105);const hair=mesh(sphere,'#60483e',0,.635,-.015,g);hair.scale.set(.108,.065,.108);const legs=[box(.065,.19,.075,'#455979',-.06,.13,0,g),box(.065,.19,.075,'#455979',.06,.13,0,g)];return {g,legs}}
function sync(next){if(!Array.isArray(next))return;next=next.slice(0,8);for(let i=0;i<8;i++){if(levels[i]===next[i])continue;if(structures[i])scene.remove(structures[i]);structures[i]=makeBuilding(i,next[i]);if(levels.length&&next[i]>levels[i])pulses.push({g:structures[i],start:performance.now()})}levels=next.slice();const count=Math.min(24,Math.max(3,Math.floor(next.reduce((a,b)=>a+b,0)/2)+3));while(people.length<count)people.push(person(people.length));while(people.length>count)scene.remove(people.pop().g)}
window.addEventListener('school:levels',e=>sync(e.detail));sync(window.schoolLevels||[1,0,0,0,0,0,0,0]);
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
host.hidden=false;fallback.style.display='none';resize();new ResizeObserver(resize).observe(host);
let dragging=false,startX=0;host.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;host.setPointerCapture(e.pointerId)});host.addEventListener('pointermove',e=>{if(dragging){targetAngle+=(startX-e.clientX)*.009;startX=e.clientX}});host.addEventListener('pointerup',()=>dragging=false);host.addEventListener('pointercancel',()=>dragging=false);
let prev=0;function frame(ms){requestAnimationFrame(frame);if(document.hidden||window.schoolConnected!==true||ms-prev<30)return;prev=ms;const t=ms/1000;angle+=(targetAngle-angle)*.12;camera.position.set(Math.sin(angle)*13.8,11.3,Math.cos(angle)*13.8);camera.lookAt(0,.35,0);people.forEach(({g,legs},i)=>{const a=t*(.35+i%3*.045)+i*2.39;const x=Math.cos(a)*4.7,z=Math.sin(a)*.38+(i%2?0.35:-.35);g.position.set(x,.37+Math.abs(Math.sin(t*7+i))*.035,z);g.rotation.y=Math.sin(a)>0?-Math.PI/2:Math.PI/2;legs[0].rotation.x=Math.sin(t*8+i)*.55;legs[1].rotation.x=-legs[0].rotation.x});pulses=pulses.filter(({g,start})=>{const f=(ms-start)/650;const v=f<1?1+Math.sin(Math.max(0,f)*Math.PI)*.17:1;g.scale.set(v,v,v);return f<1});renderer.render(scene,camera)}requestAnimationFrame(frame);
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.hidden=true;fallback.style.display='block'});
