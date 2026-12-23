import {artAsset} from './assetpack.js?v=04';
import * as T from './three.js';
import {SoftwareRenderer} from './software.js?v=04';
import {STYLES,CORRIDOR,tex as texture,wallTexture as wallFabric,floorTexture as floorFabric,reliefTexture,skyTexture,carpetTexture,fluteTexture} from './architecture.js?v=04';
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
export const W=12.5,D=11.6,C=4.8,HEIGHT=5.5,HALF=W*2,END=C/2+D;
export const rooms=HALLS.map((h,i)=>({...h,i,x:-HALF+W/2+W*(i%4),z:i<4?-(C/2+D/2):(C/2+D/2),x0:-HALF+W*(i%4),x1:-HALF+W*(i%4+1),z0:i<4?-C/2-D:C/2,z1:i<4?-C/2:C/2+D}));
const rgb=hex=>'#'+hex.toString(16).padStart(6,'0');
const radial=texture((g,w,h)=>{let r=g.createRadialGradient(w/2,h/2,1,w/2,h/2,w/2);r.addColorStop(0,'rgba(255,215,146,.64)');r.addColorStop(.4,'rgba(255,208,139,.27)');r.addColorStop(1,'rgba(255,208,139,0)');g.fillStyle=r;g.fillRect(0,0,w,h)},128,128);
const tmp=new T.Vector3();
export class Museum {
 constructor(root,arts,cb){this.root=root;this.arts=arts;this.cb=cb;this.scene=new T.Scene();this.scene.userData.walls=[];this.scene.background=new T.Color(0x171719);this.scene.fog=new T.FogExp2(0x080c10,.061);this.camera=new T.PerspectiveCamera(63,1,.10,60);this.camera.rotation.order='YXZ';this.camera.position.set(rooms[0].x,1.77,0);this.yaw=0;this.pitch=0;try{this.renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})}catch{this.renderer=new SoftwareRenderer()};this.renderer.setPixelRatio(this.renderer.isSoftware?.78:Math.min(window.devicePixelRatio,1.65));this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.NoToneMapping;root.appendChild(this.renderer.domElement);this.canvas=this.renderer.domElement;this.obstacles=[];this.targets=[];this.artObjects=new Map();this.locations=new Map();this.keys=new Set();this.active=false;this.paused=true;this.dir={x:0,y:0};this.ray=new T.Raycaster();this.last=performance.now();this.clock=0;this.room=-1;this.hover=null;this.moveDistance=0;this.onMove=null;this.urgent=false;this.preflight=true;this.animations=[];this.lightBulbs=[];this.wallKeys=new Set();this.hintLamp=null;this.hintHall=-1;this.timeProgress=0;this.tour=null;this.build();this.bind();this.resize();this.loop=this.loop.bind(this);requestAnimationFrame(this.loop)}
 box(w,h,d,x,y,z,mat,collision=false){let m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);(this.parent||this.scene).add(m);if(collision)this.obstacles.push([x-w/2,x+w/2,z-d/2,z+d/2]);return m}
 mat(c,rough=1){return new T.MeshStandardMaterial({color:c,roughness:rough})}
 build(){
 this.hemi=new T.HemisphereLight(0xffe6c6,0x263344,.28);this.scene.add(this.hemi);this.sun=new T.DirectionalLight(0xffdcb4,.18);this.sun.position.set(1,8,2);this.scene.add(this.sun);this.lantern=new T.PointLight(0xffdfb8,15,12,2);this.scene.add(this.lantern);
 this.wood=this.mat(0x38271e);this.gold=this.mat(0xa7884a,.55);this.dark=this.mat(0x17130f);this.ivory=this.mat(0xd0c2a4);this.rooms=rooms;this.sky=new T.MeshBasicMaterial({map:skyTexture(),fog:false});this.sky.map.colorSpace=T.SRGBColorSpace;
 const matFor=(st)=>({wall:new T.MeshStandardMaterial({map:wallFabric(st),roughness:.92}),panel:this.mat(new T.Color(st.panel)),trim:this.mat(st.trim,.66),accent:this.mat(st.accent,.7),ceiling:this.mat(st.ceiling),metal:this.mat(st.metal,.49),floor:new T.MeshStandardMaterial({map:floorFabric(st.floor),roughness:.74}),relief:new T.MeshStandardMaterial({map:reliefTexture(st),roughness:.72}),flute:new T.MeshStandardMaterial({map:fluteTexture(st),roughness:.68})});
 this.materials=STYLES.map(matFor);this.frameMaterials=[0x76513b,0x443425,0x98733d,0xaf996e,0x68513c,0x6a5543,0x826b3b,0x282b2a].map(c=>this.mat(c,.75));this.corr=matFor(CORRIDOR);
 this.floorPlane(HALF*2,C,0,0,this.corr.floor);
 // Recessed skylights: dark starlight, mullions and moulded borders.
 this.box(HALF*2,.18,1.0,0,HEIGHT-.04,-C/2+.5,this.corr.ceiling);this.box(HALF*2,.18,1.0,0,HEIGHT-.04,C/2-.5,this.corr.ceiling);
 for(let i=0;i<8;i++){let x=-HALF+3.125+i*6.25;let p=this.plane(5.3,2.77,x,HEIGHT+.016,0,0,this.sky);p.rotation.x=Math.PI/2;
  for(let dx of [-2.7,-1.35,0,1.35,2.7])this.box(.095,.16,2.9,x+dx,HEIGHT-.12,0,this.corr.trim);
  for(let dz of [-1.4,0,1.4])this.box(5.5,.16,.09,x,HEIGHT-.12,dz,this.corr.trim);
  for(let dx of [-2.88,2.88])this.box(.35,.25,C,x+dx,HEIGHT-.14,0,this.corr.ceiling);
  if(i%2===0)this.chandelier(x,0,this.corr,4,4.52);
 }
 // Continuous red runner framed by parquet, without collision.
 let cm=new T.MeshStandardMaterial({map:carpetTexture(),roughness:.98});
 for(let i=0;i<16;i++){let runner=this.plane(2.0,(HALF*2-.5)/16,(-HALF+.25)+(i+.5)*(HALF*2-.5)/16,.025,0,0,cm);runner.rotation.set(-Math.PI/2,0,Math.PI/2);runner.userData.floor=true;}
 // Corridor end windows with deep window surrounds and one slightly open sash.
 for(let sign of [-1,1]){this.box(.20,HEIGHT,C,sign*HALF,HEIGHT/2,0,this.corr.wall,true);this.windowEnd(sign)}
 for(let r of rooms){
 const st=STYLES[r.i],m=this.materials[r.i],modern=r.i>=5;
 this.floorPlane(W,D,r.x,r.z,m.floor);this.box(W,.15,D,r.x,HEIGHT+.02,r.z,m.ceiling);
 // Each gallery has its own ceiling composition and luminaire silhouette.
 this.buildHall=r.i;this.ceilingDesign(r,m,st);
 const seg=(axis,fixed,start,end,door,face,corridor=false)=>{
 const part=(a,b)=>{this.wall(axis,fixed,a,b,face,HEIGHT,m,st,true);if(corridor)this.wall(axis,fixed,a,b,-face,HEIGHT,this.corr,CORRIDOR,false)};
 if(door){part(start,door[0]);part(door[1],end);this.lintel(axis,fixed,door[0],door[1],m.trim);this.doorTrim(axis,fixed,door[0],door[1],face,m,st);if(corridor)this.doorTrim(axis,fixed,door[0],door[1],-face,this.corr,CORRIDOR)}
 else part(start,end)
 };
 let top=r.i<4,col=r.i%4;
 seg('x',r.z0,r.x0,r.x1,top?null:[r.x-1.65,r.x+1.65],1,!top);
 seg('x',r.z1,r.x0,r.x1,top?[r.x-1.65,r.x+1.65]:null,-1,top);
 seg('z',r.x0,r.z0,r.z1,col>0?[r.z-1.35,r.z+1.35]:null,1);
 seg('z',r.x1,r.z0,r.z1,col<3?[r.z-1.35,r.z+1.35]:null,-1);
 this.roomSign(r);
 if([0,2,3].includes(r.i)){let zz=r.i<4?r.z1-.52:r.z0+.52;for(let dx of [-2.03,2.03])this.column(r.x+dx,zz,m,st);}
 const artworks=this.arts.filter(a=>a.hall===r.i);
 let outerZ=top?r.z0:r.z1,innerZ=top?r.z1:r.z0,innerFace=top?-1:1,outerFace=-innerFace;
 let runs=[{axis:'x',fixed:outerZ,from:r.x0+.62,to:r.x1-.62,face:outerFace},
 {axis:'x',fixed:innerZ,from:r.x0+.55,to:r.x-2.02,face:innerFace},
 {axis:'x',fixed:innerZ,from:r.x+2.02,to:r.x1-.55,face:innerFace},
 {axis:'z',fixed:r.x0,from:r.z0+.55,to:r.z-1.72,face:1},
 {axis:'z',fixed:r.x1,from:r.z0+.55,to:r.z-1.72,face:-1},
 {axis:'z',fixed:r.x0,from:r.z+1.72,to:r.z1-.55,face:1},
 {axis:'z',fixed:r.x1,from:r.z+1.72,to:r.z1-.55,face:-1}];
 // Single row across all seven wall runs. Large canvases keep their relative scale,
 // with a minimum display size so miniature panels remain readable on mobile.
 const buckets=runs.map(q=>({...q,list:[],used:0}));
 const work=artworks.map(a=>{let h=Math.max(.87,Math.min(3.43,a.h/100*1.82));let w=h*a.aspect;if(w>5.9){h*=5.9/w;w=5.9}return {a,w,h}}).sort((a,b)=>b.w-a.w);
 for(let a of work){let eligible=buckets.filter(b=>b.to-b.from>=a.w+.44);if(!eligible.length)eligible=buckets;let b=eligible.reduce((best,q)=>{let load=(q.used+a.w+.42)/(q.to-q.from);let old=(best.used+a.w+.42)/(best.to-best.from);return load<old?q:best});b.list.push(a);b.used+=a.w+.42;}
 for(let b of buckets){let len=b.to-b.from;if(!b.list.length)continue;let widths=b.list.reduce((sum,a)=>sum+a.w,0),gap=Math.min(.52,Math.max(.23,(len-widths)/(b.list.length+1))),scale=Math.min(1,(len-gap*(b.list.length+1))/widths);let total=widths*scale+gap*(b.list.length-1),pos=b.from+(len-total)/2;
  for(let q of b.list){let w=q.w*scale,h=q.h*scale;pos+=w/2;this.paint(q.a,b.axis,b.fixed,pos,b.face,w,h,modern,m);pos+=w/2+gap;}
 }
 this.furnish(r,m,st);this.stand(r,m);this.securityCamera(r,m);
 }
 this.buildHall=-1;this.corridorProps();
 }
 floorPlane(w,d,x,z,m){let nx=Math.ceil(w/2.5),nz=Math.ceil(d/2.5);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){let p=this.plane(w/nx,d/nz,x-w/2+(i+.5)*w/nx,0,z-d/2+(j+.5)*d/nz,0,m);p.rotation.x=-Math.PI/2;p.userData.floor=true;}}
 column(x,z,m,st){let make=(rt,rb,h,y,mat)=>{let mesh=new T.Mesh(new T.CylinderGeometry(rt,rb,h,12),mat);mesh.position.set(x,y,z);this.scene.add(mesh);return mesh};this.box(.64,.19,.64,x,.095,z,m.accent);this.box(.53,.13,.53,x,.255,z,m.trim);make(.24,.27,.12,.38,m.trim);make(.185,.23,3.98,2.43,m.flute);make(.27,.18,.18,4.51,m.metal);make(.31,.27,.13,4.66,m.trim);this.box(.66,.17,.66,x,4.81,z,m.accent);this.box(.76,.11,.76,x,4.95,z,m.trim);this.obstacles.push([x-.25,x+.25,z-.25,z+.25]);}
 lightBox(w,h,d,x,y,z,mat){this.box(w,h,d,x,y,z,mat);let b=this.box(w*.73,.035,d*.75,x,y-h/2-.02,z,new T.MeshBasicMaterial({color:0xffe3b1}));b.userData.hall=this.buildHall??-1;this.lightBulbs.push(b);return b}
 chandelier(x,z,m,n,y){this.box(.14,HEIGHT-y,.14,x,(HEIGHT+y)/2,z,m.metal);this.box(.54,.13,.54,x,HEIGHT-.19,z,m.trim);this.box(.36,.17,.36,x,y,z,m.metal);let r=n>5?.85:.58;for(let i=0;i<n;i++){let a=2*Math.PI*i/n,xx=x+Math.sin(a)*r,zz=z+Math.cos(a)*r;let arm=this.box(.075,.075,r, (x+xx)/2,y-.13,(z+zz)/2,m.metal);arm.rotation.y=a;this.box(.07,.28,.07,xx,y-.04,zz,m.metal);this.box(.25,.07,.25,xx,y+.10,zz,m.metal);let b=this.box(.115,.23,.115,xx,y+.25,zz,new T.MeshBasicMaterial({color:0xffdc9a}));b.userData.hall=this.buildHall??-1;this.lightBulbs.push(b);this.box(.15,.11,.15,xx,y-.21,zz,this.ivory)}}
 wall(axis,fixed,start,end,face,ht,m,st,solid=true){if(end-start<.04)return;let len=end-start,mid=(start+end)/2,bx=axis==='x'?mid:fixed,bz=axis==='x'?fixed:mid,ang=axis==='x'?(face>0?0:Math.PI):(face>0?Math.PI/2:-Math.PI/2);
 let wallKey=[axis,fixed.toFixed(3),start.toFixed(3),end.toFixed(3)].join(':');if(solid&&!this.wallKeys.has(wallKey)){this.wallKeys.add(wallKey);let o=this.box(axis==='x'?len:.13,ht,axis==='x'?.13:len,bx,ht/2,bz,m.wall,true);o.userData.structural=true;this.scene.userData.walls.push(this.obstacles[this.obstacles.length-1]);}
 const panel=(w,h,p,y,off,mat)=>this.plane(w,h,axis==='x'?p:fixed+face*off,y,axis==='x'?fixed+face*off:p,ang,mat);
 const molding=(y,h,d,mat,p=mid,l=len)=>this.box(axis==='x'?l:d,h,axis==='x'?d:l,axis==='x'?p:fixed+face*.08,y,axis==='x'?fixed+face*.08:p,mat);
 let pieces=Math.ceil(len/2.6);for(let i=0;i<pieces;i++){let p=panel(len/pieces,ht,start+(i+.5)*len/pieces,ht/2,.095,m.wall);p.userData.wallSurface=true;}panel(len,.74,mid,.39,.107,new T.MeshStandardMaterial({color:st.panel,roughness:.72}));molding(.095,.19,.16,m.trim);molding(.77,.095,.13,m.trim);molding(HEIGHT-.19,.28,.25,m.trim);molding(HEIGHT-.43,.08,.19,m.accent);
 // Frieze and ornamental band above the artwork row.
 if(len>.8){panel(len-.06,.32,mid,4.88,.113,m.relief);molding(4.66,.08,.16,m.trim);molding(5.08,.065,.16,m.trim)}
 // Sculptural pilasters with fluted shaft, capitals and stepped plinths.
 for(let p of [start+.19,end-.19]){if(len<.78)break;let historic=st.kind!=='plaster';
  molding(.18,.24,.31,m.accent,p,.34);molding(.42,.24,.27,m.trim,p,.31);molding(2.62,4.12,.21,historic?m.flute:m.trim,p,.17);
  molding(4.65,.17,.30,m.trim,p,.32);molding(4.78,.11,.39,m.trim,p,.41);
  if(historic){panel(.18,3.88,p,2.64,.20,m.flute);panel(.29,.30,p,4.80,.24,m.relief)}
 }
 // Dado panel borders spaced independently from the paintings.
 for(let x=start+.53;x<end-.3;x+=1.24){let l=Math.min(.97,end-x-.12);if(l<.25)continue;molding(.26,.035,.16,m.trim,x+l/2,l);molding(.62,.035,.16,m.trim,x+l/2,l);for(let p of [x,x+l])molding(.44,.40,.12,m.trim,p,.035)}
 }
 lintel(axis,fixed,start,end,mat){let key=['lintel',axis,fixed.toFixed(3),start.toFixed(3),end.toFixed(3)].join(':');if(this.wallKeys.has(key))return;this.wallKeys.add(key);let len=end-start,mid=(start+end)/2;this.box(axis==='x'?len:.15,HEIGHT-3.48,axis==='x'?.15:len,axis==='x'?mid:fixed,(HEIGHT+3.48)/2,axis==='x'?fixed:mid,mat)}
 doorTrim(axis,fixed,start,end,face,m,st){const x=p=>axis==='x'?p:fixed+face*.19,z=p=>axis==='x'?fixed+face*.19:p,bar=(w,h,p,y)=>this.box(axis==='x'?w:.30,h,axis==='x'?.30:w,x(p),y,z(p),m.trim);for(let p of [start-.11,end+.11]){bar(.22,3.4,p,1.70);bar(.39,.21,p,.2);bar(.42,.25,p,3.28)}bar(end-start+.64,.18,(start+end)/2,3.53);bar(end-start+.78,.10,(start+end)/2,3.74);
 // Pediment over the opening: stepped and richly moulded on historical rooms.
 if(st.kind!=='plaster'){let mid=(start+end)/2;bar(end-start+.36,.10,mid,3.91);let ang=axis==='x'?(face>0?0:Math.PI):(face>0?Math.PI/2:-Math.PI/2);this.plane(end-start+.12,.30,axis==='x'?mid:fixed+face*.36,3.91,axis==='x'?fixed+face*.36:mid,ang,m.relief)}
 }
 windowEnd(sign){let x=sign*(HALF-.12),ang=sign>0?-Math.PI/2:Math.PI/2;this.plane(3.1,3.7,x,3.07,0,ang,this.sky);for(let z of [-1.63,0,1.63])this.box(.19,3.88,.13,x-sign*.09,3.07,z,this.corr.trim);for(let y of [1.12,2.34,3.58,4.99])this.box(.19,.13,3.45,x-sign*.09,y,0,this.corr.trim);this.box(.43,.17,3.66,x-sign*.14,1.03,0,this.corr.trim);
 let sash=new T.Group();sash.position.set(x-sign*.19,2.36,-1.57);sash.userData.dynamic=true;this.scene.add(sash);let make=(w,h,d,x,y,z)=>{let b=new T.Mesh(new T.BoxGeometry(w,h,d),this.corr.trim);b.position.set(x,y,z);sash.add(b)};for(let zz of [0,1.57])make(.07,2.38,.10,0,.02,zz);for(let yy of [-1.14,0,1.14])make(.07,.10,1.57,0,yy,.785);this.animations.push({obj:sash,base:sign*.24,sign});
 }
 furnish(r,m,st){let leather=this.mat(st.bench,.8),base=m.accent;let x=r.x+(r.i%2?1.65:-1.65),z=r.z+(r.i%3===0?.85:-.85);let long=r.i===2?2.65:r.i===0?2.25:r.i===3?1.8:1.55,rot=r.i===1||r.i===5;let bw=rot?.76:long,bd=rot?long:.76;
 this.box(bw,.22,bd,x,.49,z,leather,true);this.box(bw*.92,.12,bd*.85,x,.34,z,base);for(let xx of [-1,1])for(let zz of [-1,1])this.box(.14,.28,.14,x+xx*bw*.4,.14,z+zz*bd*.36,m.trim);if(r.i<5){let back=this.box(rot?.12:bw,.36,rot?bd:.12,x+(rot?-.32:0),.78,z+(rot?0:.32),leather);if(r.i===3||r.i===2){for(let xx of [-1,1])this.box(.14,.28,bd*.8,x+xx*bw*.45,.68,z,m.trim)}}
 // One discreet gallery attendant's chair beside the doorway.
 if(r.i===3){let gx=r.x+2.7,gz=r.z-1.6;let body=this.box(1.58,.29,.88,gx,.90,gz,this.dark,true);this.box(1.13,.14,.53,gx+.23,1.10,gz-.50,this.dark);this.box(1.45,.07,.29,gx,1.04,gz+.51,this.ivory);for(let i=0;i<13;i++)this.box(.034,.04,.16,gx-.63+i*.102,1.09,gz+.49,this.dark);for(let [dx,dz] of [[-.59,.29],[.59,.29],[.22,-.72]])this.box(.08,.72,.08,gx+dx,.37,gz+dz,this.dark);}
 if(r.i===6||r.i===7){let xx=r.x+2.5,zz=r.z+1.4;let seat=new T.Mesh(new T.CylinderGeometry(.42,.40,.42,16),leather);seat.position.set(xx,.27,zz);this.scene.add(seat);this.obstacles.push([xx-.41,xx+.41,zz-.41,zz+.41])}
 let cx=r.x+(r.i%2===0?2.7:-2.7),cz=r.z+(r.i<4?2.1:-2.1);
 this.box(.49,.12,.49,cx,.45,cz,leather,true);for(let dx of [-.19,.19])for(let dz of [-.19,.19])this.box(.063,.43,.063,cx+dx,.215,cz+dz,m.accent);let s=r.i<4?1:-1;this.box(.46,.51,.075,cx,.82,cz+s*.205,m.accent);this.box(.34,.32,.05,cx,.83,cz+s*.16,leather);
 }
 stand(r,m){let x=r.x+(r.i%2===0?1.7:-1.7),z=r.z+(r.i<4?1.35:-1.35),ang=r.i<4?Math.PI:0;let panel=new T.Group();panel.position.set(x,1.37,z);panel.rotation.y=ang;this.scene.add(panel);let add=(w,h,d,x,y,z,mat)=>{let o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);panel.add(o);return o};
 add(1.05,1.72,.12,0,0,0,m.metal);add(1.06,.12,.55,0,-1.30,0,m.accent);for(let xx of [-.43,.43])add(.08,.57,.10,xx,-1.06,0,m.metal);
 let t=texture((g,w,h)=>{g.fillStyle='#f0e5ca';g.fillRect(0,0,w,h);g.fillStyle='#302a20';g.textAlign='center';g.font='44px Georgia';g.fillText('✦',w/2,68);g.font='bold 34px Georgia';let words=r.short.split(' '),line='',y=126;for(let v of words){if(g.measureText(line+' '+v).width>w-54&&line){g.fillText(line,w/2,y);y+=43;line=v}else line+=(line?' ':'')+v}g.fillText(line,w/2,y);g.font='25px Arial';g.fillText(r.years,w/2,y+50);g.fillStyle='#82704c';g.fillRect(55,y+72,w-110,2);g.fillStyle='#342e25';g.font='25px Georgia';g.textAlign='left';let text=r.desc.split(' '),l='',yy=y+118;for(let v of text){if(g.measureText(l+' '+v).width>w-72&&l){g.fillText(l,36,yy);yy+=34;l=v}else l+=(l?' ':'')+v}g.fillText(l,36,yy);g.textAlign='center';g.font='23px Arial';g.fillText('Коснитесь для чтения  →',w/2,h-62);},512,840);
 let f=new T.Mesh(new T.PlaneGeometry(.96,1.60),new T.MeshBasicMaterial({map:t}));f.position.z=.067;panel.add(f);f.userData={kind:'hall',hall:r.i};this.targets.push(f);
 this.obstacles.push([x-.57,x+.57,z-.26,z+.26])
 }
 ceilingDesign(r,m,st){
 const x=r.x,z=r.z,y=HEIGHT,beam=(w,d,xx,zz,h=.12)=>this.box(w,h,d,xx,y-h/2-.04,zz,m.trim);
 const cyl=(rt,rb,h,xx,yy,zz,mat,n=14)=>{let o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,n),mat);o.position.set(xx,yy,zz);this.scene.add(o);return o};
 const bulb=(xx,yy,zz,rad=.15,co=0xffddb4)=>{let o=cyl(rad,rad,.13,xx,yy,zz,new T.MeshBasicMaterial({color:co}));o.userData.hall=r.i;this.lightBulbs.push(o);return o};
 const ring=(xx,zz,yy,rad,n,style)=>{this.box(.08,y-yy,.08,xx,(y+yy)/2,zz,m.metal);cyl(.32,.23,.14,xx,yy,zz,m.metal);for(let i=0;i<n;i++){let a=i*2*Math.PI/n,cx=xx+Math.sin(a)*rad,cz=zz+Math.cos(a)*rad;let arm=this.box(.055,.075,rad,cx-(cx-xx)/2,yy-.17,cz-(cz-zz)/2,m.metal);arm.rotation.y=a;cyl(.19,.10,.10,cx,yy-.02,cz,m.metal);bulb(cx,yy+.13,cz,style==='rococo'?.095:.13);if(style==='baroque'){cyl(.055,.12,.19,cx,yy-.29,cz,this.ivory);let inner=cyl(.075,.035,.15,cx,yy-.43,cz,m.metal);}if(style==='rococo')cyl(.09,.025,.22,cx,yy-.18,cz,this.ivory)}};
 if(r.i===0){for(let dx=-5;dx<=5;dx+=2.5)beam(.23,D-.1,x+dx,z,.22);for(let dz=-4.5;dz<=4.6;dz+=2.25)beam(W-.1,.22,x,z+dz,.22);for(let dx of [-3.75,-1.25,1.25,3.75])for(let dz of [-3.38,-1.13,1.13,3.38]){this.box(1.88,.07,1.63,x+dx,y-.12,z+dz,m.accent);cyl(.18,.18,.1,x+dx,y-.21,z+dz,m.metal)}ring(x,z,4.35,.72,6,'renaissance')}
 if(r.i===1){for(let dx=-5.4;dx<=5.4;dx+=2.7)beam(.34,D-.12,x+dx,z,.36);for(let dz of [-3.6,0,3.6]){this.box(.055,.64,.055,x,4.9,z+dz,m.metal);cyl(.16,.33,.32,x,4.38,z+dz,m.metal,6);bulb(x,4.20,z+dz,.16);cyl(.30,.16,.12,x,4.06,z+dz,m.metal,6)}}
 if(r.i===2){for(let radius of [1.35,2.1,2.8])cyl(radius,radius,.045,x,y-.11-(2.8-radius)*.03,z,m.trim,32);ring(x,z,4.1,1.12,10,'baroque');ring(x,z,4.55,.65,6,'baroque');for(let dx of [-3.8,3.8])ring(x+dx,z,4.6,.57,5,'baroque')}
 if(r.i===3){for(let dx of [-3.2,0,3.2]){cyl(1.30,1.30,.05,x+dx,y-.09,z,m.trim,28);cyl(.96,.96,.06,x+dx,y-.14,z,m.ceiling,28);ring(x+dx,z,4.54,.56,6,'rococo')};for(let dx of [-5.2,5.2])beam(.13,D-.3,x+dx,z,.065)}
 if(r.i===4){for(let dz of [-3.8,0,3.8])beam(W-.2,.24,x,z+dz,.15);for(let dx of [-3,3]){this.box(.075,.75,.075,x+dx,4.99,z,m.metal);cyl(.52,.73,.19,x+dx,4.46,z,m.metal);bulb(x+dx,4.31,z,.46);cyl(.43,.58,.12,x+dx,4.23,z,m.trim)}}
 if(r.i===5){for(let dx of [-3,3])for(let dz of [-2.7,2.7]){this.box(2.25,.12,1.45,x+dx,y-.13,z+dz,m.trim);let b=this.lightBox(2.03,.10,1.24,x+dx,y-.20,z+dz,m.ceiling);b.userData.hall=r.i;}for(let zz of [-4.7,4.7]){this.box(W-1,.07,.07,x,y-.17,z+zz,m.metal);for(let dx of [-4,-1.3,1.3,4])this.lightBox(.16,.17,.22,x+dx,y-.28,z+zz,m.metal)}}
 if(r.i===6){for(let dx of [-3.3,0,3.3]){this.box(.045,.6,.045,x+dx,4.98,z,m.metal);cyl(.24,.56,.27,x+dx,4.48,z,m.metal,12);for(let i=0;i<8;i++){let a=i*Math.PI/4,bx=x+dx+Math.sin(a)*.37,bz=z+Math.cos(a)*.37;let b=this.box(.15,.23,.10,bx,4.43,bz,new T.MeshBasicMaterial({color:i%2?0xa9b89d:0xe9c887}));b.rotation.y=a;b.userData.hall=r.i;this.lightBulbs.push(b)}bulb(x+dx,4.28,z,.23)}}
 if(r.i===7){for(let dz of [-4.6,-1.5,1.5,4.6]){this.box(W-1,.055,.10,x,y-.13,z+dz,this.dark);for(let dx of [-4.4,-2.2,0,2.2,4.4])this.lightBox(.13,.21,.23,x+dx,y-.27,z+dz,this.dark)}}
 }
 securityCamera(r,m){let x=r.x0+.45,z=r.i<4?r.z0+.48:r.z1-.48;this.box(.05,.4,.05,x,5.05,z,m.metal);let cam=this.box(.30,.14,.21,x+.08,4.83,z,this.dark);cam.rotation.y=r.i<4?-.5:.5;this.box(.08,.08,.08,x+.18,4.83,z+.025,this.ivory)}
 corridorProps(){let x=HALF-1.5,z=1.48;this.box(.64,.95,.42,x,.48,z,this.corr.accent,true);this.box(.75,.06,.53,x,.98,z,this.corr.trim);for(let i=0;i<3;i++){let b=this.box(.17,.028,.29,x-.23+i*.23,1.025,z,this.ivory);b.rotation.y=.12*(i-1)}
 let potX=-HALF+1.65,potZ=-1.42;let p=new T.Mesh(new T.CylinderGeometry(.28,.18,.42,12),this.wood);p.position.set(potX,.21,potZ);this.scene.add(p);this.obstacles.push([potX-.28,potX+.28,potZ-.28,potZ+.28]);this.box(.045,1.58,.05,potX,1.04,potZ,this.wood);for(let i=0;i<18;i++){let ang=i*2.39,rr=.22+(i%3)*.10,leaf=this.box(.18,.045,.36,potX+Math.cos(ang)*rr,.8+i*.055,potZ+Math.sin(ang)*rr,this.mat(i%2?0x34472d:0x43583a));leaf.rotation.set(.35,ang,.55)}}
 startTour(done){this.tour={start:performance.now(),done};this.active=true;this.paused=true;this.camera.position.set(rooms[0].x-3,1.82,0);this.yaw=-Math.PI/2;}
 stopTour(){if(!this.tour)return;let f=this.tour.done;this.tour=null;this.paused=true;f?.()}
 tourFrame(now){let t=(now-this.tour.start)/1000,r=rooms[0];let points=[[0,r.x-3,0,-Math.PI/2,0],[2.5,r.x,0,0,-.12],[5,r.x,r.z1-1.25,0,.05],[8,r.x,r.z-1.25,-.92,.08],[11,r.x,r.z-1.25,.78,.12],[13,r.x,r.z1-2,0,0]];if(t>=13){this.stopTour();return}let i=0;while(i<points.length-2&&t>points[i+1][0])i++;let a=points[i],b=points[i+1],k=(t-a[0])/(b[0]-a[0]);k=k*k*(3-2*k);this.camera.position.set(a[1]+(b[1]-a[1])*k,1.77,a[2]+(b[2]-a[2])*k);this.yaw=a[3]+(b[3]-a[3])*k;this.pitch=a[4]+(b[4]-a[4])*k;this.camera.rotation.set(this.pitch,this.yaw,0,'YXZ')}
 updateAtmosphere(now,dt){
 for(let a of this.animations)a.obj.rotation.y=a.base+Math.sin(now*.00083)*.11*a.sign;
 let red=this.urgent;this.scene.userData.urgent=red;this.hemi.color.set(red?0xff443b:0xffe6c6);this.hemi.groundColor.set(red?0x551618:0x263344);this.sun.color.set(red?0xff5047:0xffdcb4);
 this.lantern.position.copy(this.camera.position);this.lantern.position.y+=.55;this.lantern.color.set(red?0xff4b3b:0xffddaa);
 for(let i=0;i<this.lightBulbs.length;i++){let b=this.lightBulbs[i],flicker=b.userData.hall===this.hintHall&&this.hintHall>=0&&Math.sin(now*.005+i*.03)>.65;b.material.color.set(red?0xba2522:flicker?0x6b4737:0xffdfaa)}
 for(let [id,a] of this.artObjects){let flicker=id===this.hintLamp&&Math.sin(now*.007)>.58;a.glow.material.opacity=flicker?.09:.60;a.bulb.material.color.set(red?0xc64d43:flicker?0x68472f:0xffdfaa);let d=a.image.getWorldPosition(tmp).distanceTo(this.camera.position);a.image.material.color.setScalar(Math.max(.30,1-d*.021))}
 if(!this.lastSky||now-this.lastSky>800){this.lastSky=now;let c=this.sky.map.image,g=c.getContext('2d'),w=c.width,h=c.height,t=this.timeProgress||0,twilight=Math.max(0,1-t*6,(t-.82)/.18),dawn=t>.82;let gradient=g.createLinearGradient(0,0,0,h);let mix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';gradient.addColorStop(0,mix([11,21,43],dawn?[81,118,156]:[35,35,72],twilight));gradient.addColorStop(1,mix([34,48,75],dawn?[235,163,121]:[163,79,69],twilight));g.fillStyle=gradient;g.fillRect(0,0,w,h);for(let i=0;i<100;i++){let sx=(i*173.47+61)%w,sy=(i*59.13+19)%h;g.fillStyle='rgba(236,230,210,'+(.78*(1-twilight))+')';g.beginPath();g.arc(sx,sy,i%17===0?1.3:.55,0,Math.PI*2);g.fill()}for(let i=0;i<6;i++){let sx=(i*123+now*.003)% (w+130)-65,sy=54+i*27;let gr=g.createRadialGradient(sx,sy,1,sx,sy,68);gr.addColorStop(0,'rgba(100,110,134,.12)');gr.addColorStop(1,'rgba(100,110,134,0)');g.fillStyle=gr;g.fillRect(sx-68,sy-68,136,136)}this.sky.map.needsUpdate=true;}
 }
 textTexture(title,sub='',light=true){return texture((g,w,h)=>{g.fillStyle=light?'#eee6d0':'#292820';g.fillRect(0,0,w,h);g.strokeStyle=light?'#bcaa87':'#bb9a5d';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8);g.fillStyle=light?'#282923':'#eee0be';g.textAlign='center';g.textBaseline='middle';g.font='bold 35px Georgia';let words=title.split(' '),lines=[],l='';for(let word of words){if(g.measureText(l+' '+word).width>w-38&&l){lines.push(l);l=word}else l+=(l?' ':'')+word}if(l)lines.push(l);lines=lines.slice(0,3);let total=lines.length*35+(sub?32:0),y=(h-total)/2+18;for(let v of lines){g.fillText(v,w/2,y,w-32);y+=35}if(sub){g.font='25px Arial';g.fillText(sub,w/2,y+2,w-24)}},512,192)}
 plane(w,h,x,y,z,angle,mat){let m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=angle;this.scene.add(m);return m}
 roomSign(r){let top=r.i<4,z=top?r.z1:r.z0,face=top?-1:1,ang=top?Math.PI:0;
 let sign=this.plane(2.62,.65,r.x,4.13,z-face*.18,ang+Math.PI,new T.MeshBasicMaterial({map:this.textTexture(r.short,r.years,false)}));sign.userData={kind:'hall',hall:r.i};this.targets.push(sign);
 let inner=this.plane(2.5,.57,r.x,4.10,z+face*.18,ang,new T.MeshBasicMaterial({map:this.textTexture(r.short,r.years,false)}));inner.userData={kind:'hall',hall:r.i};this.targets.push(inner);
 }
 paint(a,axis,fixed,pos,face,w,h,modern,m){
 let angle=axis==='x'?(face>0?0:Math.PI):(face>0?Math.PI/2:-Math.PI/2);let x=axis==='x'?pos:fixed+face*.26,z=axis==='x'?fixed+face*.26:pos;let cy=Math.max(1.95,h/2+.64);
 let group=new T.Group();group.userData.artGroup=true;group.position.set(x,cy,z);group.rotation.y=angle;this.scene.add(group);
 let thick=modern?.055:Math.min(.14,Math.max(.052,w*.042));
 const add=(ww,hh,dd,xx,yy,zz,mat)=>{let m=new T.Mesh(new T.BoxGeometry(ww,hh,dd),mat);m.position.set(xx,yy,zz);group.add(m);return m};
 let frame=this.frameMaterials?.[a.hall]||m.metal;let back=add(w+thick*2,h+thick*2,.065,0,0,.015,this.dark);back.userData={kind:'art',id:a.id};this.targets.push(back);for(let o of [add(w+thick*2,thick,.09,0,h/2+thick/2,.055,frame),add(w+thick*2,thick,.09,0,-h/2-thick/2,.055,frame),add(thick,h,.09,-w/2-thick/2,0,.055,frame),add(thick,h,.09,w/2+thick/2,0,.055,frame)]){o.userData={kind:'art',id:a.id};this.targets.push(o)}
 let tm=new T.MeshBasicMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let image=new T.Mesh(new T.PlaneGeometry(w,h),tm);image.position.z=.111;group.add(image);image.userData={kind:'art',id:a.id};this.targets.push(image);
 const tex=new T.TextureLoader().load(artAsset('thumbs/'+a.id+'.jpg'),()=>{tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;if(a.id==='437821'){tex.repeat.set(.88,.76);tex.offset.set(.06,.12);}if(!this.artObjects.get(a.id)?.anomaly){tm.map=tex;tm.needsUpdate=true}},undefined,()=>{new T.TextureLoader().load(artAsset('assets/'+a.id+'.jpg'),t=>{t.colorSpace=T.SRGBColorSpace;tm.map=t;tm.needsUpdate=true})});
 let labelW=Math.min(.85,Math.max(.49,w*.72)),labelH=.25;let label=new T.Mesh(new T.PlaneGeometry(labelW,labelH),new T.MeshBasicMaterial({map:this.textTexture(a.artist,a.title,true)}));label.position.set(0,Math.max(-cy+.36,-h/2-thick-.18),.133);group.add(label);label.userData={kind:'art',id:a.id};this.targets.push(label);
 let lampW=Math.min(.68,Math.max(.31,w*.40)),lampY=h/2+thick+.24;add(.045,.15,.40,0,lampY+.075,.19,m.metal);add(lampW,.095,.22,0,lampY,.36,m.metal);let bulb=add(lampW*.84,.024,.15,0,lampY-.061,.37,new T.MeshBasicMaterial({color:0xffdf9a}));
 let glow=new T.Mesh(new T.PlaneGeometry(Math.max(1.4,w+1.65),Math.max(2.2,h+1.55)),new T.MeshBasicMaterial({map:radial,transparent:true,opacity:.73,depthWrite:false,blending:T.AdditiveBlending}));glow.position.set(0,.18,.012);group.add(glow);if(w>3.0||h>2.65){let dist=.85;for(let side of [-1,1]){let bx=x+(axis==='x'?side*w*.43:face*dist),bz=z+(axis==='x'?face*dist:side*w*.43);this.box(.08,.72,.08,bx,.36,bz,m.metal);this.box(.23,.05,.23,bx,.025,bz,m.metal)}let bx=x+(axis==='z'?face*dist:0),bz=z+(axis==='x'?face*dist:0);this.box(axis==='x'?w*.86:.035,.035,axis==='x'?.035:w*.86,bx,.67,bz,m.metal)}let reflect=this.plane(Math.min(2.4,w+1),1.6,x+(axis==='z'?face*1.1:0),.035,z+(axis==='x'?face*1.1:0),0,new T.MeshBasicMaterial({map:radial,transparent:true,opacity:.12,depthWrite:false,blending:T.AdditiveBlending}));reflect.rotation.x=-Math.PI/2;reflect.userData.floor=true;
 this.artObjects.set(a.id,{image,original:tex,bulb,glow,anomaly:false});this.locations.set(a.id,{x,z,w,h,axis,face,hall:a.hall});
 }
 resize(){let w=this.root.clientWidth||innerWidth,h=this.root.clientHeight||innerHeight;this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix()}
 approach(id,distance=4){let l=this.locations.get(id);if(!l)return;let x=l.x,z=l.z;if(l.axis==='x'){z+=l.face*distance;this.yaw=l.face>0?0:Math.PI}else{x+=l.face*distance;this.yaw=l.face>0?Math.PI/2:-Math.PI/2}if(!this.collides(x,z)){this.camera.position.set(x,1.77,z);this.pitch=0;this.camera.rotation.set(0,this.yaw,0,'YXZ');this.moveDistance=0}}
 reset(hall=0){let r=rooms[hall];this.camera.position.set(r.x,1.77,r.i<4?r.z1-3:r.z0+3);this.yaw=r.i<4?0:Math.PI;this.pitch=0;this.camera.rotation.set(0,this.yaw,0,'YXZ');this.moveDistance=0;}
 setAnomaly(id,canvas){let a=this.artObjects.get(id);if(!a)return;if(canvas){let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;if(a.anomaly&&a.image.material.map!==a.original)a.image.material.map?.dispose();a.image.material.map=t;a.image.material.needsUpdate=true;a.anomaly=true}else{if(a.anomaly&&a.image.material.map!==a.original)a.image.material.map?.dispose();a.image.material.map=a.original;a.image.material.needsUpdate=true;a.anomaly=false;a.glow.material.opacity=.73;}}
 clear(){for(let id of this.artObjects.keys())this.setAnomaly(id,null)}
 bind(){window.addEventListener('resize',()=>this.resize());document.addEventListener('keydown',e=>{if(!this.active||this.paused)return;if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyE','ShiftLeft','ShiftRight'].includes(e.code)){e.preventDefault();this.keys.add(e.code);if(e.code==='KeyE'&&this.hover)this.cb.onInteract(this.hover)}});document.addEventListener('keyup',e=>this.keys.delete(e.code));window.addEventListener('blur',()=>this.keys.clear());
 let drag=null;this.canvas.addEventListener('pointerdown',e=>{if(!this.active||this.paused)return;drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false};this.canvas.setPointerCapture?.(e.pointerId)});this.canvas.addEventListener('pointermove',e=>{if(!this.active||this.paused)return;if(document.pointerLockElement===this.canvas){this.look(e.movementX,e.movementY);return}if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>5)drag.moved=true;if(drag.moved)this.look(dx,dy)});this.canvas.addEventListener('pointerup',e=>{if(!this.active||this.paused||!drag)return;let m=drag.moved;drag=null;if(m)return;let target=this.pick(document.pointerLockElement===this.canvas?null:{x:e.clientX,y:e.clientY});if(target)this.cb.onInteract(target);else if(e.pointerType==='mouse'&&this.cb.mode()==='pc'){try{this.canvas.requestPointerLock?.()}catch{}}});this.canvas.addEventListener('pointercancel',()=>drag=null);this.canvas.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{this.cb.onLock?.(document.pointerLockElement===this.canvas)});
 }
 look(dx,dy){let sens=this.cb.sensitivity()*.003;this.yaw-=dx*sens;this.pitch=Math.max(-1.28,Math.min(1.28,this.pitch-dy*sens));this.camera.rotation.set(this.pitch,this.yaw,0,'YXZ')}
 pick(pos){if(!this.active||this.paused)return null;let p=new T.Vector2(0,0);if(pos){let r=this.canvas.getBoundingClientRect();p.set((pos.x-r.left)/r.width*2-1,-((pos.y-r.top)/r.height)*2+1)}this.scene.updateMatrixWorld(true);this.camera.updateMatrixWorld(true);this.ray.setFromCamera(p,this.camera);let hit=this.ray.intersectObjects(this.targets,false).find(h=>h.distance<6.8 && this.visibleTarget(h));return hit?hit.object.userData:null}
 visibleTarget(h){let p=this.camera.position,q=h.point,dist=Math.hypot(q.x-p.x,q.z-p.z);if(dist<.48)return true;for(let t=.18;t<dist-.37;t+=.24){let x=p.x+(q.x-p.x)*t/dist,z=p.z+(q.z-p.z)*t/dist;if(this.obstacles.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]))return false}return true}
 collides(x,z){const rad=.25;if(x< -HALF+.25||x>HALF-.25||z<-END+.25||z>END-.25)return true;return this.obstacles.some(b=>x+rad>b[0]&&x-rad<b[1]&&z+rad>b[2]&&z-rad<b[3])}
 loop(now){let dt=Math.min(.30,(now-this.last)/1000);this.last=now;requestAnimationFrame(this.loop);if(!this.active)return;
 if(this.tour)this.tourFrame(now);
 if(!this.paused&&!this.tour){let a=0,b=0;if(this.keys.has('KeyW')||this.keys.has('ArrowUp'))b+=1;if(this.keys.has('KeyS')||this.keys.has('ArrowDown'))b-=1;if(this.keys.has('KeyA')||this.keys.has('ArrowLeft'))a-=1;if(this.keys.has('KeyD')||this.keys.has('ArrowRight'))a+=1;a+=this.dir.x;b+=this.dir.y;let len=Math.hypot(a,b);if(len>1){a/=len;b/=len}let speed=this.keys.has('ShiftLeft')||this.keys.has('ShiftRight')||Math.hypot(this.dir.x,this.dir.y)>.92?7.4:5.1;let dx=(a*Math.cos(this.yaw)-b*Math.sin(this.yaw))*speed*dt,dz=(-a*Math.sin(this.yaw)-b*Math.cos(this.yaw))*speed*dt;
 let p=this.camera.position,moved=false;let steps=Math.max(3,Math.ceil(Math.hypot(dx,dz)/.14));for(let i=0;i<steps;i++){if(!this.collides(p.x+dx/steps,p.z)){p.x+=dx/steps;moved ||= Math.abs(dx)>.001}if(!this.collides(p.x,p.z+dz/steps)){p.z+=dz/steps;moved ||= Math.abs(dz)>.001}}if(moved){this.moveDistance+=Math.hypot(dx,dz);this.clock+=Math.hypot(dx,dz);p.y=1.77+Math.sin(this.moveDistance*4.4)*.036;if(this.clock>1.45){this.clock=0;let surf=Math.abs(p.z)<C/2?Math.abs(p.z)<1?"carpet":"wood":STYLES[this.room]?.floor==="marble"||STYLES[this.room]?.floor==="terrazzo"?"tile":"wood";this.cb.onStep(surf)}this.onMove?.()}else p.y+=(1.77-p.y)*.13;
 let room=rooms.find(r=>p.x>r.x0&&p.x<r.x1&&p.z>r.z0&&p.z<r.z1)?.i??-1;if(room!==this.room){this.room=room;this.cb.onRoom(room)}
 if(now-(this.lastPick||0)>100){this.lastPick=now;let target=this.pick(null);if(JSON.stringify(target)!==JSON.stringify(this.hover)){this.hover=target;this.cb.onHover(target)}}
 }
 this.updateAtmosphere(now,dt);
 this.renderer.render(this.scene,this.camera)
 }
}
