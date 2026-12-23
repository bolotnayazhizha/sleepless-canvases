import {artAsset} from './assetpack.js';
import * as T from './three.js';
import {SoftwareRenderer} from './software.js';
export const HALLS=[
 {name:'Итальянское Возрождение',short:'Возрождение',years:'XV–XVI века',color:0x735142,trim:0x8c633d,desc:'Гармония, перспектива и изучение человека. Итальянские мастера соединяли античное наследие, наблюдение за природой и христианские сюжеты.',ref:'https://www.metmuseum.org/toah/hd/itar/hd_itar.htm'},
 {name:'Северное Возрождение',short:'Северное Возрождение',years:'XV–XVI века',color:0x405045,trim:0x806848,desc:'В североевропейской живописи особенно важны тщательность деталей, сложная символика и открытые возможности масляной техники.',ref:'https://www.metmuseum.org/toah/hd/nord/hd_nord.htm'},
 {name:'Барокко и голландский XVII век',short:'Барокко',years:'XVII век',color:0x63302d,trim:0x8a6e39,desc:'Контрасты света, движение и театральность соседствуют с вниманием к повседневности, интерьеру и частному портрету в Голландии.',ref:'https://www.metmuseum.org/toah/hd/dutch/hd_dutch.htm'},
 {name:'Рококо и Просвещение',short:'Рококо и классицизм',years:'XVIII — начало XIX века',color:0x5c6971,trim:0xb39c70,desc:'Рококо культивировало лёгкость и камерность; неоклассицизм обращался к античным образцам, моральным выборам и строгой композиции.',ref:'https://www.metmuseum.org/toah/hd/neoc/hd_neoc.htm'},
 {name:'Романтизм и реализм',short:'Романтизм и реализм',years:'XIX век',color:0x495540,trim:0x837056,desc:'Романтики исследовали человеческое переживание и стихию природы. Реалисты стремились показать современную жизнь, в том числе повседневный труд.',ref:'https://www.metmuseum.org/toah/hd/rlsm/hd_rlsm.htm'},
 {name:'Импрессионизм',short:'Импрессионизм',years:'Вторая половина XIX века',color:0x858073,trim:0xb8a889,desc:'Художники обращались к современной жизни, изменчивому свету, свежим цветовым отношениям и работе на открытом воздухе.',ref:'https://www.metmuseum.org/toah/hd/imml/hd_imml.htm'},
 {name:'Постимпрессионизм',short:'Постимпрессионизм',years:'Конец XIX века',color:0x776749,trim:0x876b40,desc:'Мастера развивали разные системы цвета, формы и композиции, не ограничиваясь фиксацией мгновенного зрительного впечатления.',ref:'https://www.metmuseum.org/toah/hd/poim/hd_poim.htm'},
 {name:'Рубеж веков и модернизм',short:'Модернизм',years:'Конец XIX — начало XX века',color:0x62686c,trim:0x806c54,desc:'Символизм, модерн и ранний авангард открыли новые способы изображения внутреннего мира, цвета и формы.',ref:'https://www.metmuseum.org/toah/hd/monet/hd_monet.htm'}
];
export const W=14,D=13,C=4.8,HEIGHT=4.9;
export const rooms=HALLS.map((h,i)=>({...h,i,x:-21+14*(i%4),z:i<4?-(C/2+D/2):(C/2+D/2),x0:-28+14*(i%4),x1:-14+14*(i%4),z0:i<4?-C/2-D:C/2,z1:i<4?-C/2:C/2+D}));
const rgb=(hex)=>'#'+hex.toString(16).padStart(6,'0');
const c=document.createElement('canvas'),ctx=c.getContext('2d');
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function texture(draw,w=512,h=512){let c=canvas(w,h);draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function floorTexture(style){let t=texture((g,w,h)=>{g.fillStyle=style?'#564a3e':'#56412e';g.fillRect(0,0,w,h);for(let y=-64;y<h+64;y+=32){for(let x=-160;x<w+160;x+=128){let a=(Math.floor(x/128)+Math.floor(y/32))%2;g.save();g.translate(x+((Math.floor(y/32)%4)*32),y);g.fillStyle=['#7b583b','#67472f','#654731','#78563b','#5b3e2d'][Math.abs(Math.floor(x/128)+Math.floor(y/32)*11)%5];g.fillRect(0,0,126,30);g.strokeStyle='rgba(20,12,8,.35)';g.strokeRect(0,0,126,30);for(let z=0;z<5;z++){g.strokeStyle='rgba(20,10,5,.06)';g.beginPath();g.moveTo(2,5+z*4.2);g.bezierCurveTo(45,8+z*4,80,2+z*4,125,6+z*4);g.stroke()}g.restore()}}},512,512);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3.2,3.2);return t}
function wallTexture(color){let t=texture((g,w,h)=>{g.fillStyle=rgb(color);g.fillRect(0,0,w,h);for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){g.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+(Math.random()*.045)+')';g.fillRect(x,y,2,2)}},128,128);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
const radial=texture((g,w,h)=>{let r=g.createRadialGradient(w/2,h/2,1,w/2,h/2,w/2);r.addColorStop(0,'rgba(255,215,146,.37)');r.addColorStop(.4,'rgba(255,208,139,.18)');r.addColorStop(1,'rgba(255,208,139,0)');g.fillStyle=r;g.fillRect(0,0,w,h)},128,128);
const tmp=new T.Vector3();
export class Museum {
 constructor(root,arts,cb){this.root=root;this.arts=arts;this.cb=cb;this.scene=new T.Scene();this.scene.background=new T.Color(0x171719);this.scene.fog=new T.FogExp2(0x16171b,.023);this.camera=new T.PerspectiveCamera(67,1,.04,75);this.camera.rotation.order='YXZ';this.camera.position.set(-21,1.65,-4);this.yaw=0;this.pitch=0;try{this.renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})}catch{this.renderer=new SoftwareRenderer()};this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65));this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.NoToneMapping;root.appendChild(this.renderer.domElement);this.canvas=this.renderer.domElement;this.obstacles=[];this.targets=[];this.artObjects=new Map();this.locations=new Map();this.keys=new Set();this.active=false;this.paused=true;this.dir={x:0,y:0};this.ray=new T.Raycaster();this.last=performance.now();this.clock=0;this.room=-1;this.hover=null;this.moveDistance=0;this.onMove=null;this.build();this.bind();this.resize();this.loop=this.loop.bind(this);requestAnimationFrame(this.loop)}
 box(w,h,d,x,y,z,mat,collision=false){let m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);this.scene.add(m);if(collision)this.obstacles.push([x-w/2,x+w/2,z-d/2,z+d/2]);return m}
 mat(c,rough=1){return new T.MeshStandardMaterial({color:c,roughness:rough})}
 build(){
 this.scene.add(new T.HemisphereLight(0xffe6c6,0x20283a,.82));let d=new T.DirectionalLight(0xffe6bc,.26);d.position.set(1,8,2);this.scene.add(d);
 this.wood=this.mat(0x3c291f);this.gold=this.mat(0xa7884a,.54);this.dark=this.mat(0x15110d);this.ivory=this.mat(0xd0c2a4);
 this.floor=new T.MeshStandardMaterial({map:floorTexture(false),roughness:.7});this.ceiling=this.mat(0x504539);
 this.rooms=rooms;this.box(56,.12,C,0,-.06,0,this.floor);this.box(56,.12,C,0,HEIGHT,0,this.ceiling);this.wall( -28,0,-28,0,0,HEIGHT, this.mat(0x3d3d37)); // zero skip
 this.box(.2,HEIGHT,C,-28,HEIGHT/2,0,this.mat(0x554d42),true);this.box(.2,HEIGHT,C,28,HEIGHT/2,0,this.mat(0x554d42),true);
 // Corridor ceiling lanterns and night windows at end.
 for(let i=0;i<8;i++){let x=-24.5+i*7;this.box(.48,.16,.48,x,HEIGHT-.2,0,this.gold);this.box(.36,.09,.36,x,HEIGHT-.33,0,new T.MeshBasicMaterial({color:0xffe2a1}));}
 for(let r of rooms){
 const modern=r.i>=5;const wm=new T.MeshStandardMaterial({map:wallTexture(r.color),roughness:1});const trim=this.mat(r.trim,.73);let floor=modern?new T.MeshStandardMaterial({map:floorTexture(true),roughness:.68}):this.floor;
 this.box(W,.12,D,r.x,-.06,r.z,floor);this.box(W,.12,D,r.x,HEIGHT, r.z,this.ceiling);
 // Historic museum ceiling coffers, discreet moulding in modern galleries.
 let ceilingTrim=this.mat(modern?0x57534a:0x796142);
 for(let dx of [-5,-2.5,0,2.5,5]) this.box(.13,.16,D-.3,r.x+dx,HEIGHT-.17,r.z,ceilingTrim);
 for(let dz of [-5,-2.5,0,2.5,5]) this.box(W-.3,.16,.13,r.x,HEIGHT-.17,r.z+dz,ceilingTrim);
 // Tall transom-like windows, high enough not to conflict with the hanging.
 let nz=r.i<4?r.z0:r.z1,nf=r.i<4?1:-1,nang=nf>0?0:Math.PI;
 for(let dx of [-4.7,4.7]){
  let sky=texture((g,w,h)=>{let grd=g.createLinearGradient(0,0,0,h);grd.addColorStop(0,'#0b1425');grd.addColorStop(1,'#24364d');g.fillStyle=grd;g.fillRect(0,0,w,h);for(let n=0;n<11;n++){g.fillStyle='rgba(190,205,225,.7)';g.fillRect((n*43+11)%w,(n*31+8)%h,1.5,1.5)}},128,64);
  let b=this.plane(1.43,.57,r.x+dx,4.13,nz+nf*.095,nang,new T.MeshBasicMaterial({map:sky}));
  this.box(1.58,.075,.12,r.x+dx,4.46,nz+nf*.11,trim);this.box(1.58,.075,.12,r.x+dx,3.8,nz+nf*.11,trim);
  for(let dx2 of [-.76,0,.76])this.box(.055,.68,.10,r.x+dx+dx2,4.13,nz+nf*.12,trim)
 }

 // Each room has one central corridor entrance, two side entrances except end walls.
 const seg=(axis,fixed,start,end,door,face)=>{if(door){this.wall(axis,fixed,start,door[0],face,HEIGHT,wm,trim);this.wall(axis,fixed,door[1],end,face,HEIGHT,wm,trim);this.lintel(axis,fixed,door[0],door[1],trim);this.doorTrim(axis,fixed,door[0],door[1],face,trim)}else this.wall(axis,fixed,start,end,face,HEIGHT,wm,trim)};
 let top=r.i<4, col=r.i%4;
 // Shared vertical walls are built once with faces on both sides via the same material; no collision issue.
 seg('x',r.z0,r.x0,r.x1,top?null:[r.x-1.6,r.x+1.6],1);
 seg('x',r.z1,r.x0,r.x1,top?[r.x-1.6,r.x+1.6]:null,-1);
 seg('z',r.x0,r.z0,r.z1,col>0?[r.z-1.35,r.z+1.35]:null,1);
 seg('z',r.x1,r.z0,r.z1,col<3?[r.z-1.35,r.z+1.35]:null,-1);
 this.roomSign(r);
 const artworks=this.arts.filter(a=>a.hall===r.i);
 // Wall runs: rear wall and both sides of corridor / connecting openings, spatially weighted.
 let outerZ=top?r.z0:r.z1,innerZ=top?r.z1:r.z0,innerFace=top?-1:1,outerFace=-innerFace;
 let runs=[{axis:'x',fixed:outerZ,from:r.x0+.75,to:r.x1-.75,face:outerFace},
 {axis:'x',fixed:innerZ,from:r.x0+.7,to:r.x-2,face:innerFace},
 {axis:'x',fixed:innerZ,from:r.x+2,to:r.x1-.7,face:innerFace},
 {axis:'z',fixed:r.x0,from:r.z0+.8,to:r.z-1.7,face:1},
 {axis:'z',fixed:r.x1,from:r.z0+.8,to:r.z-1.7,face:-1},
 {axis:'z',fixed:r.x0,from:r.z+1.7,to:r.z1-.8,face:1},
 {axis:'z',fixed:r.x1,from:r.z+1.7,to:r.z1-.8,face:-1}];
 // Greedy distribution across runs, avoiding overlaps, reserve room for huge works.
 const buckets=runs.map(q=>({...q,list:[],used:0}));
 for(let a of artworks){let ah=Math.max(.31, Math.min(3.5,a.h/100*.98)),aw=ah*a.aspect;if(aw>6){ah*=6/aw;aw=6}a.worldW=aw;a.worldH=ah;let b=buckets.filter(q=>q.to-q.from-q.used>aw+.55).sort((a,b)=>(b.to-b.from-b.used)-(a.to-a.from-a.used))[0]||buckets.sort((a,b)=>a.used-b.used)[0];b.list.push(a);b.used+=aw+.65;}
 for(let b of buckets){let len=b.to-b.from,scale=Math.min(1,len/Math.max(1,b.used)),total=b.list.reduce((s,a)=>s+(a.worldW+.65)*scale,0),pos=b.from+(len-total)/2;for(let a of b.list){let aw=a.worldW*scale,ah=a.worldH*scale;pos+=aw/2;this.paint(a,b.axis,b.fixed,pos,b.face,aw,ah,modern);pos+=aw/2+.65*scale;}}
 // Each room wall includes a base panel and cornice; one central bench, where space permits.
 let bench=this.mat(modern?0x4d4641:0x392c24);let leather=this.mat(modern?0x544e44:0x645044);this.box(2.6,.24,.68,r.x,.42,r.z+1.1,leather,true);this.box(2.2,.35,.48,r.x,.2,r.z+1.1,bench);
 }
 // Two windows in corridor end walls: night sky with mullions, simulated with blue pane material.
 let noct=new T.MeshBasicMaterial({color:0x172b46}),glass=this.mat(0x28374f);
 for(let end of [-1,1]){let xx=end*27.87;this.box(.035,2.4,2.25,xx,2.78,0,noct);this.box(.06,2.5,.1,xx-end*.02,2.78,0,this.wood);this.box(.06,.1,2.3,xx-end*.02,2.78,0,this.wood);this.box(.09,.17,2.6,xx-end*.05,1.49,0,this.ivory)}
 }
 wall(axis,fixed,start,end,face,ht,mat,trim=this.wood){if(typeof axis!=='string'||end-start<.02)return;let len=end-start,mid=(start+end)/2;let bx=axis==='x'?mid:fixed,bz=axis==='x'?fixed:mid;
 this.box(axis==='x'?len:.13,ht,axis==='x'?.13:len,bx,ht/2,bz,mat,true);
 let off=face*.083;
 this.plane(len,ht,axis==='x'?mid:fixed+off,ht/2,axis==='x'?fixed+off:mid,axis==='x'?(face>0?0:Math.PI):(face>0?Math.PI/2:-Math.PI/2),mat);
 const molding=(y,h,d,m)=>this.box(axis==='x'?len:d,h,axis==='x'?d:len,axis==='x'?mid:fixed+off,y,axis==='x'?fixed+off:mid,m);
 molding(.12,.24,.13,trim);molding(.68,.065,.09,trim);molding(HEIGHT-.17,.17,.22,trim);molding(HEIGHT-.34,.075,.16,trim);
 // Recessed panel line above lower dado; slim pilasters at ends with capitals.
 for(let p of [start+.15,end-.15]){if(len<.6)break;this.box(axis==='x'?.19:.14,HEIGHT-.55,axis==='x'?.14:.19,axis==='x'?p:fixed+off, (HEIGHT-.55)/2,axis==='x'?fixed+off:p,trim);this.box(axis==='x'?.29:.2,.2,axis==='x'?.2:.29,axis==='x'?p:fixed+off,HEIGHT-.55,axis==='x'?fixed+off:p,trim);}
 }
 lintel(axis,fixed,start,end,mat){let len=end-start,mid=(start+end)/2;this.box(axis==='x'?len:.15,HEIGHT-3.1,axis==='x'?.15:len,axis==='x'?mid:fixed,(HEIGHT+3.1)/2,axis==='x'?fixed:mid,mat)}
 doorTrim(axis,fixed,start,end,face,mat){for(let p of [start-.07,end+.07])this.box(axis==='x'?.23:.22,3.15,axis==='x'?.22:.23,axis==='x'?p:fixed,1.575,axis==='x'?fixed:p,mat);this.box(axis==='x'?end-start+.42:.24,.23,axis==='x'?.24:end-start+.42,axis==='x'?(start+end)/2:fixed,3.18,axis==='x'?fixed:(start+end)/2,mat)}
 textTexture(title,sub='',light=true){return texture((g,w,h)=>{g.fillStyle=light?'#e7e0ca':'#27231c';g.fillRect(0,0,w,h);g.strokeStyle=light?'#b8ab8f':'#a98e57';g.lineWidth=7;g.strokeRect(5,5,w-10,h-10);g.fillStyle=light?'#282923':'#e6d9bb';g.textAlign='center';g.textBaseline='middle';g.font='bold 34px Georgia';let words=title.split(' '),lines=[],l='';for(let word of words){if(g.measureText(l+' '+word).width>w-40&&l){lines.push(l);l=word}else l+=(l?' ':'')+word}if(l)lines.push(l);lines.slice(0,3).forEach((v,i)=>g.fillText(v,w/2,38+i*36,w-30));g.font='24px Arial';g.fillText(sub,w/2,h-23,w-25)},512,192)}
 plane(w,h,x,y,z,angle,mat){let m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=angle;this.scene.add(m);return m}
 roomSign(r){let top=r.i<4,z=top?r.z1:r.z0,face=top?-1:1,ang=top?Math.PI:0;
 let sign=this.plane(1.7,.64,r.x-2.9,1.58,z+face*.082,ang,new T.MeshBasicMaterial({map:this.textTexture(r.short,r.years,true)}));sign.userData={kind:'hall',hall:r.i};this.targets.push(sign);
 // Corridor-facing plate so entry is unmistakable.
 let m=this.plane(2.3,.65,r.x,3.67,z-face*.087,ang+Math.PI,new T.MeshBasicMaterial({map:this.textTexture(r.short,r.years,false)}));m.userData={kind:'hall',hall:r.i};this.targets.push(m);}
 paint(a,axis,fixed,pos,face,w,h,modern){
 let angle=axis==='x'?(face>0?0:Math.PI):(face>0?Math.PI/2:-Math.PI/2);let x=axis==='x'?pos:fixed+face*.1,z=axis==='x'?fixed+face*.1:pos;let cy=Math.max(1.67,h/2+.38);
 let group=new T.Group();group.position.set(x,cy,z);group.rotation.y=angle;this.scene.add(group);
 let thick=modern?.035:Math.min(.11,Math.max(.038,w*.045));
 const add=(ww,hh,dd,xx,yy,zz,mat)=>{let m=new T.Mesh(new T.BoxGeometry(ww,hh,dd),mat);m.position.set(xx,yy,zz);group.add(m);return m};
 let frame=modern?this.wood:this.gold;add(w+thick*2,h+thick*2,.065,0,0,.015,this.dark);add(w+thick*2,thick,.09,0,h/2+thick/2,.055,frame);add(w+thick*2,thick,.09,0,-h/2-thick/2,.055,frame);add(thick,h,.09,-w/2-thick/2,0,.055,frame);add(thick,h,.09,w/2+thick/2,0,.055,frame);
 let tm=new T.MeshBasicMaterial({color:0xffffff});let image=new T.Mesh(new T.PlaneGeometry(w,h),tm);image.position.z=.069;group.add(image);image.userData={kind:'art',id:a.id};this.targets.push(image);
 const tex=new T.TextureLoader().load(artAsset('thumbs/'+a.id+'.jpg'),()=>{tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;if(!this.artObjects.get(a.id)?.anomaly){tm.map=tex;tm.needsUpdate=true}},undefined,()=>{new T.TextureLoader().load(artAsset('assets/'+a.id+'.jpg'),t=>{t.colorSpace=T.SRGBColorSpace;tm.map=t;tm.needsUpdate=true})});
 let labelW=Math.min(.59,Math.max(.28,w*.65)),labelH=.18;let label=new T.Mesh(new T.PlaneGeometry(labelW,labelH),new T.MeshBasicMaterial({map:this.textTexture(a.artist,a.title,true)}));label.position.set(0,-h/2-thick-.16,.045);group.add(label);label.userData={kind:'art',id:a.id};this.targets.push(label);
 let lampW=Math.min(.7,Math.max(.28,w*.58)),lampY=h/2+thick+.16;add(lampW,.06,.22,0,lampY,.16,this.gold);let bulb=add(lampW*.9,.018,.13,0,lampY-.039,.18,new T.MeshBasicMaterial({color:0xffdf9a}));
 let glow=new T.Mesh(new T.PlaneGeometry(Math.max(1.4,w+1.65),Math.max(2.2,h+1.55)),new T.MeshBasicMaterial({map:radial,transparent:true,opacity:.73,depthWrite:false,blending:T.AdditiveBlending}));glow.position.set(0,.18,.012);group.add(glow);
 this.artObjects.set(a.id,{image,original:tex,bulb,glow,anomaly:false});this.locations.set(a.id,{x,z,w,h,axis,face,hall:a.hall});
 }
 resize(){let w=this.root.clientWidth||innerWidth,h=this.root.clientHeight||innerHeight;this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix()}
 approach(id,distance=4){let l=this.locations.get(id);if(!l)return;let x=l.x,z=l.z;if(l.axis==='x'){z+=l.face*distance;this.yaw=l.face>0?0:Math.PI}else{x+=l.face*distance;this.yaw=l.face>0?Math.PI/2:-Math.PI/2}if(!this.collides(x,z)){this.camera.position.set(x,1.65,z);this.pitch=0;this.camera.rotation.set(0,this.yaw,0,'YXZ');this.moveDistance=0}}
 reset(hall=0){let r=rooms[hall];this.camera.position.set(r.x,1.65,r.i<4?r.z1-3:r.z0+3);this.yaw=r.i<4?0:Math.PI;this.pitch=0;this.camera.rotation.set(0,this.yaw,0,'YXZ');this.moveDistance=0;}
 setAnomaly(id,canvas){let a=this.artObjects.get(id);if(!a)return;if(canvas){let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;if(a.anomaly&&a.image.material.map!==a.original)a.image.material.map?.dispose();a.image.material.map=t;a.image.material.needsUpdate=true;a.anomaly=true}else{if(a.anomaly&&a.image.material.map!==a.original)a.image.material.map?.dispose();a.image.material.map=a.original;a.image.material.needsUpdate=true;a.anomaly=false;a.glow.material.opacity=.73;}}
 clear(){for(let id of this.artObjects.keys())this.setAnomaly(id,null)}
 bind(){window.addEventListener('resize',()=>this.resize());document.addEventListener('keydown',e=>{if(!this.active||this.paused)return;if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyE'].includes(e.code)){e.preventDefault();this.keys.add(e.code);if(e.code==='KeyE'&&this.hover)this.cb.onInteract(this.hover)}});document.addEventListener('keyup',e=>this.keys.delete(e.code));window.addEventListener('blur',()=>this.keys.clear());
 let drag=null;this.canvas.addEventListener('pointerdown',e=>{if(!this.active||this.paused)return;drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false};this.canvas.setPointerCapture?.(e.pointerId)});this.canvas.addEventListener('pointermove',e=>{if(!this.active||this.paused)return;if(document.pointerLockElement===this.canvas){this.look(e.movementX,e.movementY);return}if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>5)drag.moved=true;if(drag.moved)this.look(dx,dy)});this.canvas.addEventListener('pointerup',e=>{if(!this.active||this.paused||!drag)return;let m=drag.moved;drag=null;if(m)return;let target=this.pick(document.pointerLockElement===this.canvas?null:{x:e.clientX,y:e.clientY});if(target)this.cb.onInteract(target);else if(e.pointerType==='mouse'&&this.cb.mode()==='pc'){try{this.canvas.requestPointerLock?.()}catch{}}});this.canvas.addEventListener('pointercancel',()=>drag=null);this.canvas.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{this.cb.onLock?.(document.pointerLockElement===this.canvas)});
 }
 look(dx,dy){let sens=this.cb.sensitivity()*.003;this.yaw-=dx*sens;this.pitch=Math.max(-1.28,Math.min(1.28,this.pitch-dy*sens));this.camera.rotation.set(this.pitch,this.yaw,0,'YXZ')}
 pick(pos){if(!this.active||this.paused)return null;let p=new T.Vector2(0,0);if(pos){let r=this.canvas.getBoundingClientRect();p.set((pos.x-r.left)/r.width*2-1,-((pos.y-r.top)/r.height)*2+1)}this.scene.updateMatrixWorld(true);this.camera.updateMatrixWorld(true);this.ray.setFromCamera(p,this.camera);let hit=this.ray.intersectObjects(this.targets,false).find(h=>h.distance<4.2);return hit?hit.object.userData:null}
 collides(x,z){const rad=.23;if(x< -27.7||x>27.7||z<-15.2||z>15.2)return true;return this.obstacles.some(b=>x+rad>b[0]&&x-rad<b[1]&&z+rad>b[2]&&z-rad<b[3])}
 loop(now){let dt=Math.min(.065,(now-this.last)/1000);this.last=now;requestAnimationFrame(this.loop);if(!this.active)return;
 if(!this.paused){let a=0,b=0;if(this.keys.has('KeyW')||this.keys.has('ArrowUp'))b+=1;if(this.keys.has('KeyS')||this.keys.has('ArrowDown'))b-=1;if(this.keys.has('KeyA')||this.keys.has('ArrowLeft'))a-=1;if(this.keys.has('KeyD')||this.keys.has('ArrowRight'))a+=1;a+=this.dir.x;b+=this.dir.y;let len=Math.hypot(a,b);if(len>1){a/=len;b/=len}let dx=(a*Math.cos(this.yaw)-b*Math.sin(this.yaw))*2.85*dt,dz=(-a*Math.sin(this.yaw)-b*Math.cos(this.yaw))*2.85*dt;
 let p=this.camera.position,moved=false;if(!this.collides(p.x+dx,p.z)){p.x+=dx;moved ||= Math.abs(dx)>.001}if(!this.collides(p.x,p.z+dz)){p.z+=dz;moved ||= Math.abs(dz)>.001}if(moved){this.moveDistance+=Math.hypot(dx,dz);this.clock+=Math.hypot(dx,dz);p.y=1.65+Math.sin(this.moveDistance*9)*.026;if(this.clock>.85){this.clock=0;this.cb.onStep()}this.onMove?.()}else p.y+=(1.65-p.y)*.13;
 let room=rooms.find(r=>p.x>r.x0&&p.x<r.x1&&p.z>r.z0&&p.z<r.z1)?.i??-1;if(room!==this.room){this.room=room;this.cb.onRoom(room)}
 let target=this.pick(null);if(JSON.stringify(target)!==JSON.stringify(this.hover)){this.hover=target;this.cb.onHover(target)}
 }
 for(let a of this.artObjects.values())if(a.anomaly){a.glow.material.opacity=.7+(Math.sin(now*.0018)>.99?.16:0)}
 this.renderer.render(this.scene,this.camera)
 }
}
