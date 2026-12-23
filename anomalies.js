// Individually placed visual anomalies. Coordinates are normalized to the original reproduction.
// All alterations are fictional; originals remain unchanged in the archive.
const placements={
'459016':['phone',.59,.77,.13], '435641':['city',.18,.37,.31], '435642':['phone',.52,.83,.15], '435640':['city',.14,.55,.24], '437826':['plane',.75,.13,.27], '437372':['phone',.48,.76,.14], '437007':['clock',.81,.22,.20], '436966':['city',.72,.20,.29], '435802':['stripes',.70,.57,.30], '437821':['plane',.69,.13,.22], '437891':['plane',.81,.13,.23], '437610':['glasses',.41,.25,.25], '437851':['glasses',.37,.37,.27],
'435809':['snow',.22,.69,.52], '437055':['glasses',.59,.31,.32], '436657':['glasses',.47,.36,.25], '436282':['plane',.27,.14,.22], '436037':['plane',.62,.24,.25], '434165':['clock',.65,.18,.20], '459054':['glasses',.51,.36,.29], '436100':['city',.25,.25,.23], '336228':['clock',.54,.20,.20], '336229':['clock',.68,.22,.23],
'437394':['phone',.78,.78,.22], '437881':['clock',.81,.20,.25], '439933':['phone',.19,.67,.22], '437397':['glasses',.52,.38,.30], '437392':['glasses',.54,.38,.30], '437393':['clock',.23,.27,.25], '437877':['clock',.80,.24,.22], '437880':['clock',.72,.25,.25], '437879':['glasses',.54,.35,.30], '436678':['clock',.78,.25,.22], '436628':['glasses',.51,.42,.29], '437535':['plane',.26,.12,.19], '437529':['phone',.80,.76,.20], '337062':['clock',.70,.65,.27], '436575':['city',.74,.44,.38], '435844':['phone',.75,.80,.23],
'436324':['plane',.71,.16,.28], '436325':['phone',.71,.73,.23], '436105':['phone',.43,.83,.19], '437925':['clock',.69,.16,.18], '437926':['glasses',.58,.40,.20], '435739':['clock',.19,.22,.19], '435738':['plane',.70,.22,.22], '435888':['phone',.15,.72,.24], '436106':['clock',.67,.17,.22], '436545':['stripes',.51,.61,.27], '436322':['phone',.31,.65,.25], '435743':['plane',.71,.28,.21], '435887':['lizard',.72,.82,.32],
'435702':['plane',.24,.15,.23], '436179':['glasses',.55,.37,.28], '436175':['lizard',.26,.90,.30], '436025':['city',.68,.30,.34], '436833':['moon',.75,.30,.13], '437979':['moon',.70,.30,.14], '438814':['plane',.73,.14,.25], '363029':['clock',.77,.17,.22], '437095':['moon',.19,.21,.17], '436002':['clock',.81,.17,.25], '436022':['clock',.17,.23,.22], '435976':['phone',.66,.72,.24],
'438817':['clock',.70,.20,.23], '436139':['clock',.17,.21,.21], '436140':['phone',.72,.78,.22], '437310':['city',.53,.20,.28], '437425':['glasses',.48,.44,.32], '438815':['clock',.77,.20,.20], '436944':['stripes',.62,.63,.24], '337585':['clock',.72,.17,.22], '436947':['plane',.24,.14,.23], '437159':['phone',.43,.63,.23], '437680':['city',.67,.39,.29], '459108':['snow',.23,.80,.54],
'436532':['glasses',.48,.43,.33], '436535':['plane',.30,.24,.36], '435882':['lizard',.24,.83,.33], '438722':['phone',.32,.68,.22], '436528':['lizard',.78,.90,.36], '436534':['lizard',.25,.91,.35], '436533':['stripes',.64,.65,.28], '436526':['plane',.30,.15,.28], '438821':['phone',.55,.83,.22], '459100':['plane',.71,.15,.25], '437654':['clock',.79,.21,.21], '459117':['plane',.36,.17,.25], '435868':['phone',.49,.78,.23],
'437512':['city',.57,.30,.29], '438822':['moon',.75,.19,.15], '437835':['glasses',.58,.36,.24], '437379':['lizard',.77,.90,.31], '436819':['glasses',.50,.19,.21], '437382':['lizard',.74,.88,.33], '437383':['clock',.74,.17,.22], '437377':['phone',.40,.58,.21], '436820':['glasses',.50,.19,.18], '437839':['plane',.62,.18,.26], '437836':['glasses',.36,.30,.27]
};
const alternates={city:'plane',plane:'city',phone:'watch',glasses:'headphones',stripes:'mono',snow:'plane',clock:'phone',moon:'plane',lizard:'phone'};
const featureVariants={
 '435641':[ ['city',.18,.37,.31],['plane',.15,.17,.22] ],
 '435809':[ ['snow',.22,.69,.52],['plane',.20,.14,.29] ],
 '436545':[ ['stripes',.48,.57,.29],['mono',.50,.50,1] ],
 '437979':[ ['copyMoon',.70,.30,.15],['plane',.72,.21,.23] ],
 '436833':[ ['moon',.75,.30,.13],['mono',.50,.50,1] ],
 '436532':[ ['recolor',.49,.18,.96],['glasses',.48,.43,.33] ],
 '436140':[ ['recolor',.49,.66,.77],['mono',.50,.50,1] ],
 '436528':[ ['lizard',.78,.90,.30],['mono',.50,.50,1] ],
 '436534':[ ['lizard',.25,.91,.29],['mono',.50,.50,1] ],
 '437379':[ ['lizard',.77,.90,.25],['mono',.50,.50,1] ],
 '437382':[ ['lizard',.74,.88,.25],['mono',.50,.50,1] ],
 '436819':[ ['glasses',.50,.19,.18],['mono',.50,.50,1] ],
 '437310':[ ['city',.53,.20,.28],['mono',.50,.50,1] ],
 '436533':[ ['stripes',.64,.65,.25],['mono',.50,.50,1] ],
 '438815':[ ['clock',.77,.20,.18],['mono',.50,.50,1] ],
 '435702':[ ['plane',.24,.15,.23],['mono',.50,.50,1] ]
};
export const anomalyIDs=Object.keys(placements);
export const variantCount=id=>placements[id]?2:0;
// The modern intrusions use a textured brush-like fill sampled from each painting.
export function alteredCanvas(a,im,variant){
 let [kind,x,y,s]=placements[a.id]||['phone',.65,.75,.22];if(featureVariants[a.id]){[kind,x,y,s]=featureVariants[a.id][variant%2]}else if(variant%2)kind=alternates[kind];let c=document.createElement('canvas'),ratio=Math.min(1,1400/Math.max(im.width,im.height));c.width=Math.round(im.width*ratio);c.height=Math.round(im.height*ratio);let g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);let w=c.width,h=c.height,u=Math.min(w,h)*s*(['watch','phone','clock','headphones'].includes(kind)?.72:1),px=x*w,py=y*h,patch=g.getImageData(0,0,w,h),P=patch.data;
 let at=(xx,yy)=>{let ix=(Math.max(0,Math.min(h-1,Math.floor(yy)))*w+Math.max(0,Math.min(w-1,Math.floor(xx))))*4;return [P[ix],P[ix+1],P[ix+2]]};if(kind==='mono'||kind==='recolor'){let out=g.getImageData(0,0,w,h),D=out.data;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){let i=(yy*w+xx)*4,R=D[i],G=D[i+1],B=D[i+2];if(kind==='mono'){let l=.299*R+.587*G+.114*B;D[i]=D[i+1]=D[i+2]=l;}else{let d=Math.hypot((xx-px)/(u*.68),(yy-py)/(u*.48)),mask=Math.max(0,Math.min(1,(1-d)*4));let selected=a.id==='436532'?R>B+24&&G>B+13&&R>110:G>R*1.07&&G>B*.90&&G>50;if(selected&&mask>0){D[i]=R*(1-mask)+B*mask;D[i+1]=G*(1-mask)+(G*.7)*mask;D[i+2]=B*(1-mask)+R*mask}}}g.putImageData(out,0,0);return {canvas:c,reg:kind==='mono'?[.5,.5,1,1]:[x,y,u/w*.63,u/h*.55],kind}}
 let ambient=at(px,py),tint=(col,k=.23)=>'rgb('+col.map((v,i)=>Math.round(v*(1-k)+ambient[i]*k)).join(',')+')';
 g.save();g.translate(px,py);g.scale(u,u);g.lineCap='round';g.lineJoin='round';
 const fill=(col,pts,alpha=1)=>{g.globalAlpha=alpha;g.fillStyle=tint(col);g.beginPath();pts.forEach(([xx,yy],i)=>i?g.lineTo(xx,yy):g.moveTo(xx,yy));g.closePath();g.fill();g.globalAlpha=1};
 const oval=(xx,yy,rx,ry,col,alpha=1)=>{g.globalAlpha=alpha;g.fillStyle=tint(col);g.beginPath();g.ellipse(xx,yy,rx,ry,0,0,Math.PI*2);g.fill();g.globalAlpha=1};
 const line=(pts,col,width)=>{g.strokeStyle=tint(col);g.lineWidth=width;g.beginPath();pts.forEach(([xx,yy],i)=>i?g.lineTo(xx,yy):g.moveTo(xx,yy));g.stroke()};
 const rect=(xx,yy,ww,hh,col)=>fill(col,[[xx,yy],[xx+ww,yy],[xx+ww,yy+hh],[xx,yy+hh]]);
 const dark=[24,25,25],light=[205,199,179],metal=[126,132,128];
 if(kind==='copyMoon'){let sourceX=.39*w,sourceY=.34*h,r=Math.min(w,h)*.06;g.save();g.beginPath();g.arc(0,0,.49,0,Math.PI*2);g.clip();g.drawImage(im,(sourceX-r)/ratio,(sourceY-r)/ratio,r*2/ratio,r*2/ratio,-.49,-.49,.98,.98);g.restore();}
 else if(kind==='city'){let towers=[[-.48,.21,.16],[-.31,.39,.14],[-.15,.55,.16],[.03,.30,.13],[.18,.48,.20],[.40,.22,.13]];for(let [xx,hh,ww] of towers){rect(xx,.25-hh,ww,hh,[88,102,108]);fill([53,67,75],[[xx+ww,.25-hh],[xx+ww+.05,.29-hh],[xx+ww+.05,.25],[xx+ww,.25]]);for(let yy=.30-hh;yy<.23;yy+=.073)for(let k=.02;k<ww-.015;k+=.052)rect(xx+k,yy,.028,.046,[166,166,148]);}line([[-.07,-.30],[-.07,-.40]],metal,.014);}
 else if(kind==='plane'){g.rotate(-.16);fill([216,214,199],[[-.48,-.035],[-.14,-.07],[.33,-.065],[.49,0],[.31,.07],[-.27,.06],[-.48,.015]]);fill([169,178,180],[[-.03,-.01],[-.26,-.37],[-.10,-.36],[.21,-.01],[.05,.03]]);fill([185,185,173],[[-.02,.04],[-.27,.35],[-.12,.34],[.24,.04]]);fill([146,151,154],[[-.33,-.02],[-.46,-.20],[-.39,-.20],[-.23,-.025]]);line([[-.19,-.026],[.25,-.026]],dark,.022);}
 else if(kind==='phone'){g.rotate(-.12);oval(.05,.46,.39,.09,[20,17,14],.37);rect(-.29,-.45,.58,.9,dark);rect(-.25,-.40,.50,.78,[50,68,74]);fill([93,111,113],[[-.24,-.39],[.24,-.39],[.24,-.23],[-.24,.19]]);oval(0,.40,.038,.023,metal);line([[-.08,-.42],[.08,-.42]],metal,.018);}
 else if(kind==='watch'){g.rotate(.26);rect(-.19,-.49,.38,.98,[54,57,51]);oval(0,0,.33,.32,metal);oval(0,0,.27,.26,dark);line([[0,-.17],[0,0],[.13,.08]],light,.035);for(let i=0;i<12;i++){let aa=i*Math.PI/6;line([[Math.sin(aa)*.205,Math.cos(aa)*.205],[Math.sin(aa)*.24,Math.cos(aa)*.24]],light,.016)}}
 else if(kind==='glasses'){g.rotate(-.025);for(let side of [-1,1]){g.strokeStyle=tint(dark,.12);g.lineWidth=.055;g.beginPath();g.roundRect(side*.245-.22,-.13,.44,.27,.055);g.stroke();}line([[-.03,-.025],[.03,-.025]],dark,.055);line([[-.46,-.08],[-.55,-.15]],dark,.04);line([[.46,-.08],[.55,-.15]],dark,.04);}
 else if(kind==='headphones'){g.strokeStyle=tint(dark);g.lineWidth=.12;g.beginPath();g.arc(0,-.02,.44,Math.PI+.04,Math.PI*2-.04);g.stroke();oval(-.43,.06,.12,.26,[40,42,45]);oval(.43,.06,.12,.26,[40,42,45]);line([[-.46,-.08],[-.46,.18]],metal,.025);line([[.46,-.08],[.46,.18]],metal,.025);}
 else if(kind==='stripes'){g.rotate(-.22);for(let i=-1;i<=1;i++)fill([228,221,202],[[i*.14-.035,-.33],[i*.14+.028,-.34],[i*.14+.035,.32],[i*.14-.035,.33]],.9);}
 else if(kind==='clock'){oval(0,.025,.44,.44,[21,20,19],.42);oval(0,0,.41,.41,[120,91,55]);oval(0,0,.35,.35,[216,209,182]);for(let i=0;i<12;i++){let aa=i*Math.PI/6;line([[Math.sin(aa)*.27,Math.cos(aa)*.27],[Math.sin(aa)*.31,Math.cos(aa)*.31]],dark,.023)}line([[0,-.24],[0,0],[.16,.11]],dark,.045);oval(0,0,.04,.04,dark);}
 else if(kind==='moon'){let gr=g.createRadialGradient(0,0,.10,0,0,.51);gr.addColorStop(0,'rgba(250,229,169,.36)');gr.addColorStop(1,'rgba(250,229,169,0)');g.fillStyle=gr;g.fillRect(-.52,-.52,1.04,1.04);oval(0,0,.33,.33,[247,231,182]);oval(-.11,-.04,.10,.08,[191,181,151],.42);oval(.12,.12,.07,.07,[185,176,154],.5);}
 else if(kind==='lizard'){g.rotate(-.15);line([[-.44,.15],[-.32,.07],[-.19,-.01],[.14,-.03],[.33,.02]],[54,78,40],.065);oval(.02,-.025,.23,.105,[85,109,48]);oval(.23,-.05,.12,.079,[106,126,60]);for(let side of [-1,1])for(let i of [-.11,.12])line([[i,0],[i-.07,side*.17],[i+.06,side*.22]],[69,89,44],.036);oval(.28,-.075,.022,.023,dark);}
 else if(kind==='snow'){g.scale(1.35,.72);for(let i=0;i<21;i++){let xx=Math.sin(i*12.98)*.53,yy=Math.cos(i*37.2)*.40;oval(xx,yy,.13+.06*Math.sin(i),.047+.017*Math.cos(i),[227,233,226],.86)}}
 g.restore();
 // Fine surface grain, blended only where the image was altered.
 let out=g.getImageData(0,0,w,h),O=out.data,xx0=Math.max(0,Math.floor(px-u*.85)),xx1=Math.min(w,Math.ceil(px+u*.85)),yy0=Math.max(0,Math.floor(py-u*.85)),yy1=Math.min(h,Math.ceil(py+u*.85));
 for(let yy=yy0;yy<yy1;yy++)for(let xx=xx0;xx<xx1;xx++){let i=(yy*w+xx)*4;if(Math.abs(O[i]-P[i])+Math.abs(O[i+1]-P[i+1])+Math.abs(O[i+2]-P[i+2])<4)continue;let grain=Math.sin(xx*17.9+yy*23.4)*4.5,lum=(P[i]+P[i+1]+P[i+2])/3,shade=kind==='stripes'?.55+lum/280:1;for(let k=0;k<3;k++)O[i+k]=O[i+k]*.91*shade+P[i+k]*.09+grain}
 g.putImageData(out,0,0);
 return {canvas:c,reg:[x,y,Math.max(.05,u/w*.63),Math.max(.05,u/h*.63)],kind};
}
