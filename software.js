import * as T from './three.js';
// Canvas fallback: actual world-space meshes, view projection, near-plane clipping,
// depth order and texture interpolation. No GPU context is required.
const V=(x,y,z)=>new T.Vector3(x,y,z);
const faceDefs=[
 {n:[1,0,0],v:[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],s:.77},
 {n:[-1,0,0],v:[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],s:.83},
 {n:[0,1,0],v:[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],s:.87},
 {n:[0,-1,0],v:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],s:.65},
 {n:[0,0,1],v:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],s:.92},
 {n:[0,0,-1],v:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],s:.85}
];
const avgCache=new WeakMap();
function average(image){if(!image||!image.width)return [130,123,105];if(avgCache.has(image))return avgCache.get(image);let c=document.createElement('canvas');c.width=c.height=1;let g=c.getContext('2d',{willReadFrequently:true});try{g.drawImage(image,0,0,1,1);let p=g.getImageData(0,0,1,1).data;let col=[p[0],p[1],p[2]];avgCache.set(image,col);return col}catch{return [130,123,105]}}
function clip(poly,n=.075){let result=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],ina=a.z>=n,inb=b.z>=n;if(ina)result.push(a);if(ina!==inb){let t=(n-a.z)/(b.z-a.z);result.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:n,u:a.u+(b.u-a.u)*t,v:a.v+(b.v-a.v)*t})}}return result}
function rgb(c,s){return 'rgb('+c.map(x=>Math.max(0,Math.min(255,Math.round(x*s)))).join(',')+')'}
function path(g,p){g.beginPath();g.moveTo(p[0].x,p[0].y);for(let i=1;i<p.length;i++)g.lineTo(p[i].x,p[i].y);g.closePath()}
function triangle(g,img,p0,p1,p2){
 let u0=p0.u*img.width,v0=p0.v*img.height,u1=p1.u*img.width,v1=p1.v*img.height,u2=p2.u*img.width,v2=p2.v*img.height;
 let det=u0*(v1-v2)+u1*(v2-v0)+u2*(v0-v1);if(Math.abs(det)<.01)return;
 let a=(p0.x*(v1-v2)+p1.x*(v2-v0)+p2.x*(v0-v1))/det,b=(p0.y*(v1-v2)+p1.y*(v2-v0)+p2.y*(v0-v1))/det;
 let c=(p0.x*(u2-u1)+p1.x*(u0-u2)+p2.x*(u1-u0))/det,d=(p0.y*(u2-u1)+p1.y*(u0-u2)+p2.y*(u1-u0))/det;
 let e=(p0.x*(u1*v2-u2*v1)+p1.x*(u2*v0-u0*v2)+p2.x*(u0*v1-u1*v0))/det,f=(p0.y*(u1*v2-u2*v1)+p1.y*(u2*v0-u0*v2)+p2.y*(u0*v1-u1*v0))/det;
 g.save();path(g,[p0,p1,p2]);g.clip();g.transform(a,b,c,d,e,f);try{g.drawImage(img,0,0)}catch{}g.restore()
}
export class SoftwareRenderer{
 constructor(){this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d',{alpha:false});this.ratio=1;this.width=800;this.height=600;this.faces=null;this.last=0;this.isSoftware=true}
 setPixelRatio(r){this.ratio=Math.min(1,r);this.setSize(this.width,this.height)}
 setSize(w,h){this.width=w;this.height=h;this.domElement.width=Math.max(1,Math.floor(w*this.ratio));this.domElement.height=Math.max(1,Math.floor(h*this.ratio))}
 collect(scene){scene.updateMatrixWorld(true);let faces=[];scene.traverse(o=>{if(!o.isMesh||!o.visible)return;let p=o.geometry.parameters||{},matrix=o.matrixWorld,normalMatrix=new T.Matrix3().getNormalMatrix(matrix);let make=(coords,n,shade,textured)=>{let points=coords.map(v=>V(...v).applyMatrix4(matrix));let center=V(0,0,0);points.forEach(v=>center.add(v));center.multiplyScalar(1/4);let norm=V(...n).applyMatrix3(normalMatrix).normalize();faces.push({points,center,norm,o,shade,textured})};
 if(o.geometry.type==='BoxGeometry'){let x=p.width/2,y=p.height/2,z=p.depth/2;for(let f of faceDefs)make(f.v.map(v=>[x*v[0],y*v[1],z*v[2]]),f.n,f.s,false)}
 else if(o.geometry.type==='PlaneGeometry'){let x=p.width/2,y=p.height/2;make([[-x,-y,0],[x,-y,0],[x,y,0],[-x,y,0]],[0,0,1],1,true)}
 });this.faces=faces}
 render(scene,camera){let now=performance.now();if(now-this.last<33)return;this.last=now;if(!this.faces)this.collect(scene);camera.updateMatrixWorld(true);let g=this.ctx,w=this.domElement.width,h=this.domElement.height,focal=h/(2*Math.tan(camera.fov*Math.PI/360));g.fillStyle='#17171a';g.fillRect(0,0,w,h);let matrix=camera.matrixWorldInverse,cp=camera.position,polys=[];
 for(let face of this.faces){let cv=face.center;if(cv.distanceToSquared(cp)>24*24)continue;let v=V(cp.x-cv.x,cp.y-cv.y,cp.z-cv.z);if(v.dot(face.norm)<=0)continue;let pp=face.points.map((v,i)=>{let p=v.clone().applyMatrix4(matrix);return {x:p.x,y:p.y,z:-p.z,u:i===0||i===3?0:1,v:i<2?1:0}});if(pp.every(v=>v.z<.075))continue;let q=clip(pp);if(q.length<3)continue;
 let a=q.map(p=>({x:w/2+p.x*focal/p.z,y:h/2-p.y*focal/p.z,z:p.z,u:p.u,v:p.v}));if(a.every(v=>v.x<0)||a.every(v=>v.x>w)||a.every(v=>v.y<0)||a.every(v=>v.y>h))continue;
 let z=q.reduce((s,p)=>s+p.z,0)/q.length;polys.push({face,p:a,z})
 }
 polys.sort((a,b)=>b.z-a.z);
 for(let {face,p,z} of polys){let mat=face.o.material,im=mat.map?.image,base=im&&im.width?average(im):[mat.color.r,mat.color.g,mat.color.b].map(x=>255*Math.pow(x,1/2.2));let shade=face.shade*Math.max(.47,1-z*.016);path(g,p);if(!mat.transparent){g.fillStyle=rgb(base,shade);g.fill()}if(face.textured&&im&&im.width){g.save();if(mat.transparent)g.globalAlpha=mat.opacity??.7;for(let i=1;i<p.length-1;i++)triangle(g,im,p[0],p[i],p[i+1]);g.restore();if(!mat.transparent&&!face.o.userData.kind&&mat.isMeshStandardMaterial){path(g,p);g.fillStyle='rgba(6,5,4,.28)';g.fill()}else if(!mat.transparent&&z>6){path(g,p);g.fillStyle='rgba(15,14,12,'+Math.min(.35,(z-6)*.017)+')';g.fill()}}
 else if(face.o.geometry.type==='BoxGeometry'&&face.norm.y>.9&&face.o.geometry.parameters.height<.3&&face.o.geometry.parameters.width>3){
 // Herringbone-like ruled parquet. Project clipped world-space segments.
 let pp=face.points;let minX=Math.min(...pp.map(p=>p.x)),maxX=Math.max(...pp.map(p=>p.x)),minZ=Math.min(...pp.map(p=>p.z)),maxZ=Math.max(...pp.map(p=>p.z)),y=pp[0].y+.002;
 g.save();path(g,p);g.clip();g.strokeStyle='rgba(19,12,8,.35)';g.lineWidth=.8;
 let seg=(x1,z1,x2,z2)=>{let a=V(x1,y,z1).applyMatrix4(matrix),b=V(x2,y,z2).applyMatrix4(matrix);let aa={x:a.x,y:a.y,z:-a.z,u:0,v:0},bb={x:b.x,y:b.y,z:-b.z,u:0,v:0};if(aa.z<.075&&bb.z<.075)return;if(aa.z<.075){let t=(.075-aa.z)/(bb.z-aa.z);aa={x:aa.x+(bb.x-aa.x)*t,y:aa.y+(bb.y-aa.y)*t,z:.075}}if(bb.z<.075){let t=(.075-bb.z)/(aa.z-bb.z);bb={x:bb.x+(aa.x-bb.x)*t,y:bb.y+(aa.y-bb.y)*t,z:.075}}g.beginPath();g.moveTo(w/2+aa.x*focal/aa.z,h/2-aa.y*focal/aa.z);g.lineTo(w/2+bb.x*focal/bb.z,h/2-bb.y*focal/bb.z);g.stroke()};
 for(let z=minZ;z<maxZ;z+=.36)seg(minX,z,maxX,z);
 for(let z=minZ;z<maxZ;z+=.36)for(let x=minX+((Math.floor((z-minZ)/.36)%3)*.52);x<maxX;x+=1.56)seg(x,z,x,Math.min(maxZ,z+.36));
 g.restore()
 }}
 }
}
