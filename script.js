// City Walk 3D. Coordinates below are pixels on the 1536x1024 map.
const S=0.5, W=1536, H=1024;
const X=px=>(px-768)*S, Z=py=>(py-512)*S;
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const P=s=>s.split(' ').map(p=>p.split(',').map(Number));

/* ---------- map data ---------- */
const BIG=46, MID=30, SM=15;
const roads=[
 [BIG,'0,482 700,478'],[BIG,'850,473 1450,473 1536,462'],[BIG,'773,0 773,420'],[BIG,'778,530 778,900 800,950 880,1024'],
 [MID,'0,125 290,125 440,130 480,145 540,195 600,203 1070,210 1150,245 1240,252 1340,190 1420,180 1536,218'],
 [MID,'0,620 130,650 240,710 330,780 420,800 560,830 660,880 750,883 1250,880 1280,850 1275,730 1300,640 1295,480'],
 [SM,'275,130 270,225 230,285 190,330 175,372 25,372'],[SM,'100,372 90,475'],[SM,'250,255 420,260 430,340 190,338'],
 [SM,'405,135 400,180 340,190 330,335'],[SM,'195,385 610,390'],[SM,'420,340 455,390 450,475'],[SM,'515,195 510,290 610,290'],
 [SM,'530,40 530,105 560,120 740,125'],[SM,'530,20 740,18'],[SM,'270,65 530,60'],[SM,'610,120 605,740 630,752 1000,752'],
 [SM,'610,345 745,345'],[SM,'80,505 75,577 355,575'],[SM,'370,510 360,710 380,715 590,725 620,755'],[SM,'200,580 195,640 235,660 355,658'],
 [SM,'590,575 510,575 490,590 450,720'],[SM,'590,510 590,720'],[SM,'330,780 310,850 320,890 370,920 560,915 600,880 610,765'],[SM,'388,920 388,985'],
 [SM,'1050,0 1075,110 1080,200'],[SM,'1075,80 1410,78'],[SM,'1190,80 1225,240'],[SM,'1310,80 1315,150'],[SM,'1085,155 1195,155'],
 [SM,'990,220 1015,475 1045,750 1050,880'],[SM,'1005,310 1100,310 1120,340 1175,345 1195,475'],[SM,'1015,405 1265,400'],[SM,'1230,265 1290,460'],[SM,'1400,445 1440,420 1536,412'],
 [SM,'820,645 945,640 955,590 1030,580'],[SM,'820,750 960,740 1000,710 1260,710 1295,680'],[SM,'1040,570 1200,570 1220,590 1215,635 1190,645 1045,640'],[SM,'1150,500 1150,570'],
 [SM,'1310,515 1460,515 1480,545 1530,550'],[SM,'1300,570 1420,575 1450,610 1455,670'],[SM,'1536,675 1360,690 1320,730'],[MID,'1275,730 1360,760 1536,815'],
 [SM,'1035,800 920,800 910,745'],[SM,'1055,805 1180,805 1190,720'],[SM,'890,900 895,980 920,995 1030,995 1045,975 1040,895'],[SM,'1130,890 1140,975'],[SM,'1195,890 1210,975'],[SM,'685,890 683,975']];
const river=P('165,-20 160,50 150,130 110,190 40,240 -20,270');
const piers=[[125,277,75,14],[53,332,18,38],[282,50,16,34]];
// areas kept free of random houses: x1,y1,x2,y2
const reserved=[[840,30,1040,190],[850,245,975,450],[1260,240,1480,400],[1262,790,1536,1024],[730,425,830,525],[668,562,755,642],[0,660,295,1024]];

/* ---------- ground texture ---------- */
function paint(g){
 g.fillStyle='#86b84a';g.fillRect(0,0,W,H);
 for(let i=0;i<9000;i++){g.fillStyle=pick(['#7aab41','#91c254']);g.fillRect(rnd(0,W),rnd(0,H),4,4);}
 g.lineCap=g.lineJoin='round';
 const line=(pts,w,c,dash=[])=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.lineWidth=w;g.strokeStyle=c;g.setLineDash(dash);g.stroke();g.setLineDash([]);};
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
 const oval=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill();};
 line(river,120,'#e3c98a');line(river,96,'#1d6fa5');
 oval(930,130,65,34,'#d9c28d');oval(930,130,57,28,'#1d6fa5');
 rect(852,358,130,90,'#4a4e55');rect(1268,830,268,160,'#777b80');
 roads.forEach(r=>line(P(r[1]),r[0]+8,'#b9b6ad'));
 roads.forEach(r=>line(P(r[1]),r[0],'#3b3f47'));
 roads.forEach(r=>{const p=P(r[1]);if(r[0]>SM)line(p,1.5,'#f0c53a');
  if(r[0]==BIG){g.save();for(const o of[-11,11]){g.translate(o,o);line(p,1,'#ddd',[8,8]);g.translate(-o,-o);}g.restore();}
  if(r[0]==SM)line(p,1,'#ddd',[6,7]);});
 const zebra=(x,y,vert)=>{for(let i=-20;i<=20;i+=7)vert?rect(x-8,y+i,16,3.5,'#eee'):rect(x+i,y-8,3.5,16,'#eee');};
 [[773,185],[773,410],[778,535],[778,658],[778,738],[778,772],[778,866]].forEach(c=>zebra(c[0],c[1],false));
 [[170,480],[425,480],[595,478],[712,476],[848,473],[1015,473],[1200,473],[1290,473]].forEach(c=>zebra(c[0],c[1],true));
 oval(776,473,68,68,'#b9b6ad');oval(776,473,63,63,'#3b3f47');oval(776,473,34,34,'#c9c6bd');oval(776,473,29,29,'#6fa83c');
 g.save();g.translate(1268,975);g.rotate(-0.13);rect(0,-20,300,40,'#33363c');for(let i=20;i<290;i+=30)rect(i,-2,16,4,'#fff');g.restore();
 rect(688,578,68,46,'#9a9da3');
 piers.forEach(p=>rect(p[0]-p[2]/2,p[1]-p[3]/2,p[2],p[3],'#9a7650'));
}
const ground=document.createElement('canvas');ground.width=2048;ground.height=1365;
const gg=ground.getContext('2d');gg.scale(2048/W,1365/H);paint(gg);

/* ---------- masks: where things can go / where you can't walk ---------- */
function mask(fn){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.lineCap=g.lineJoin='round';fn(g);return g.getImageData(0,0,W,H).data;}
const path=(g,pts,w)=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.lineWidth=w;g.stroke();};
const used=mask(g=>{roads.forEach(r=>path(g,P(r[1]),r[0]+10));path(g,river,125);reserved.forEach(a=>g.fillRect(a[0],a[1],a[2]-a[0],a[3]-a[1]));});
const water=mask(g=>{path(g,river,92);g.beginPath();g.ellipse(930,130,55,26,0,0,7);g.fill();
 g.globalCompositeOperation='destination-out';roads.forEach(r=>path(g,P(r[1]),r[0]));piers.forEach(p=>g.fillRect(p[0]-p[2]/2,p[1]-p[3]/2,p[2],p[3]));});
const at=(m,x,y)=>x>=0&&y>=0&&x<W&&y<H&&m[((y|0)*W+(x|0))*4+3]>60;
const solids=[];
const solid=(px,py,w,d)=>solids.push([X(px-w/2),Z(py-d/2),X(px+w/2),Z(py+d/2)]);

/* ---------- scene ---------- */
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('game'),antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
const scene=new THREE.Scene();scene.background=new THREE.Color('#b9bfc6');scene.fog=new THREE.Fog('#b9bfc6',150,520);
const camera=new THREE.PerspectiveCamera(55,1,0.5,900);
scene.add(new THREE.HemisphereLight('#eaf6ff','#687a4a',0.75));
const hemi=scene.children[scene.children.length-1];
const sun=new THREE.DirectionalLight('#fff1d6',0.75);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:250});scene.add(sun,sun.target);
const mat=c=>new THREE.MeshLambertMaterial({color:c});
function add(geo,c,x,y,z,parent=scene){const m=new THREE.Mesh(geo,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d), cyl=(a,b,h,n=12)=>new THREE.CylinderGeometry(a,b,h,n), ball=r=>new THREE.SphereGeometry(r,14,10);
const tex=c=>{const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;};
const floor=add(new THREE.PlaneGeometry(W*S,H*S),new THREE.MeshLambertMaterial({map:tex(ground)}),0,0,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false;

/* ---------- houses and towers ---------- */
function facade(rows,cols,door){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,128,128);const cw=128/cols,rh=(door?80:128)/rows;
 for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){g.fillStyle='#6b4a34';g.fillRect(i*cw+cw*.2,r*rh+rh*.2,cw*.6,rh*.6);g.fillStyle='#7fc4e8';g.fillRect(i*cw+cw*.25,r*rh+rh*.25,cw*.5,rh*.5);}
 if(door){g.fillStyle='#7a4526';g.fillRect(50,78,28,50);g.fillStyle='#f5c542';g.fillRect(70,102,4,4);}
 g.fillStyle='#0003';g.fillRect(0,122,128,6);
 const n=document.createElement('canvas');n.width=n.height=128;const q=n.getContext('2d');q.fillRect(0,0,128,128);q.fillStyle='#fc6';
 for(let r=0;r<rows;r++)for(let i=0;i<cols;i++)if(Math.random()<.7)q.fillRect(i*cw+cw*.25,r*rh+rh*.25,cw*.5,rh*.5);
 const t=tex(c);t.night=tex(n);return t;}
const glow=[];
const houses=[],towers=[];
for(let py=30;py<1000;py+=30)for(let px=30;px<1520;px+=31){
 const x=px+rnd(-3,3),y=py+rnd(-3,3),city=x>590&&x<1040&&y>180&&y<740||x>180&&x<520&&y>340&&y<450;
 const w=rnd(19,24),d=rnd(17,22);let ok=true;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(at(used,x+i*w/2,y+j*d/2))ok=false;
 if(!ok||Math.random()<.08)continue;
 (city?towers:houses).push({x,y,w:w*S,d:d*S,h:city?rnd(10,24):rnd(4.5,7)});solid(x,y,w,d);}
const dummy=new THREE.Object3D(),col=new THREE.Color();
function instances(geo,material,list,fn){const m=new THREE.InstancedMesh(geo,material,list.length);m.castShadow=m.receiveShadow=true;
 list.forEach((o,i)=>{dummy.rotation.set(0,0,0);const c=fn(o,dummy);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,col.set(c));});scene.add(m);}
const walls=t=>{const s=new THREE.MeshLambertMaterial({map:t,emissive:'#fff',emissiveMap:t.night,emissiveIntensity:0});glow.push(s);const top=mat('#ddd');return[s,s,top,top,s,s];};
const put=(o,d,y,w,h,dp,dx=0,dz=0)=>{d.position.set(X(o.x)+dx,y,Z(o.y)+dz);d.scale.set(w,h,dp);};
instances(box(1,1,1),walls(facade(1,3,true)),houses,(o,d)=>{put(o,d,o.h/2,o.w,o.h,o.d);return pick(['#fff3da','#ffe0c2','#f4f4ee','#dcecf5','#f7d9d0','#e4efcf']);});
const roof=new THREE.ConeGeometry(.76,1,4);roof.rotateY(Math.PI/4);
instances(roof,mat('#fff'),houses,(o,d)=>{put(o,d,o.h+1.6,o.w,3.2,o.d);return pick(['#d9603b','#c2492f','#e08a4a','#4c5563','#3c6ea5']);});
instances(box(1,1,1),mat('#fff'),houses,(o,d)=>{put(o,d,o.h+2,1,3,1,o.w*.25);return'#8d5a48';});
instances(box(1,1,1),walls(facade(5,4)),towers,(o,d)=>{put(o,d,o.h/2,o.w,o.h,o.d);return pick(['#eef0f2','#cfd6de','#e8ddc8','#b9c9da']);});
instances(box(1,1,1),mat('#fff'),towers,(o,d)=>{put(o,d,o.h+.6,o.w*.5,1.2,o.d*.5);return'#8d939b';});

/* ---------- landmarks ---------- */
// hospital
add(box(46,18,46),walls(facade(5,8)),X(905),9,Z(300));solid(905,300,92,92);
const hc=document.createElement('canvas');hc.width=hc.height=128;const h=hc.getContext('2d');
h.fillStyle='#444b55';h.fillRect(0,0,128,128);h.fillStyle='#fff';h.font='bold 100px sans-serif';h.textAlign='center';h.fillText('H',64,100);
add(cyl(9,9,.6,32),[mat('#444b55'),new THREE.MeshLambertMaterial({map:tex(hc)}),mat('#444b55')],X(925),18.3,Z(275));
// stadium
const sx=X(1390),sz=Z(315);
add(box(38,.3,22),'#3e9b3a',sx,.3,sz);add(box(.4,.1,22),'#fff',sx,.5,sz);
for(let i=0;i<32;i++){const a=i/32*Math.PI*2,x=sx+Math.cos(a)*30,z=sz+Math.sin(a)*23;
 if(i%8==4)continue; // gates
 const s=add(box(6,9,5),i%2?'#e9edf1':'#c9d1da',x,4.5,z);s.lookAt(sx,4.5,sz);solids.push([x-2.8,z-2.8,x+2.8,z+2.8]);}
// airport: tower, hangar, plane
add(cyl(3,4,22),'#d7dce2',X(1315),11,Z(895));add(cyl(6,4.5,5),'#5aa7d6',X(1315),24,Z(895));solid(1315,895,18,18);
add(box(46,10,22),'#b9c0c8',X(1440),5,Z(830));solid(1440,830,92,44);
const px=X(1425),pz=Z(885);add(cyl(1.6,1.6,18),'#fff',px,3,pz).rotation.z=Math.PI/2;
add(box(4,.4,18),'#fff',px,3,pz);add(box(2,4,.4),'#d9443b',px+8,5,pz);solids.push([px-9,pz-2,px+9,pz+2]);
// roundabout, pond gazebo, bridge rails
add(cyl(14,14,1,32),'#6fa83c',X(776),.5,Z(473));solid(776,473,56,56);
add(cyl(4,4,4,8),'#f3ead8',X(1018),2,Z(135));add(new THREE.ConeGeometry(6,3,8),'#c2492f',X(1018),5.5,Z(135));solid(1018,135,16,16);
for(const y of[108,142])add(box(70,1.4,.6),'#aaa9a2',X(165),.9,Z(y));
// trees
const trees=[];
const plant=(x,y)=>{trees.push({x,y,s:rnd(.8,1.3)});solid(x,y,4,4);};
for(let i=0;i<4200&&trees.length<750;i++){const x=rnd(0,W),y=rnd(0,H);if(!at(used,x,y)&&!solids.some(a=>X(x)>a[0]-2&&X(x)<a[2]+2&&Z(y)>a[1]-2&&Z(y)<a[3]+2))plant(x,y);}
for(let i=0;i<200;i++)plant(rnd(10,285),rnd(680,1010));
[[850,60],[870,45],[895,75],[975,70],[1000,95],[960,180],[880,175],[765,465],[788,480],[778,460]].forEach(p=>plant(...p));
instances(cyl(.4,.6,3,6),mat('#fff'),trees,(o,d)=>{put(o,d,1.5*o.s,o.s,o.s,o.s);return'#7a5233';});
instances(new THREE.IcosahedronGeometry(2.6,1),mat('#fff'),trees,(o,d)=>{put(o,d,4.4*o.s,o.s,o.s,o.s);return pick(['#2f7d32','#3c8f3a','#4a9c3f','#276b30']);});

/* ---------- character ---------- */
const hero=new THREE.Group(),body=new THREE.Group();hero.add(body);scene.add(hero);
const SKIN='#f2bd92',HOOD='#1d1d22',PANTS='#2c2b2e',HAIR='#211715';
function limb(x,y,parts){const g=new THREE.Group();g.position.set(x,y,0);body.add(g);parts.forEach(p=>add(p[0],p[1],p[2]||0,p[3],p[4]||0,g));return g;}
const knees=[],elbows=[];
const legs=[-.34,.34].map(x=>{const l=limb(x,2.3,[[cyl(.34,.4,1.1),PANTS,0,-.55]]),k=new THREE.Group();k.position.y=-1.1;l.add(k);knees.push(k);
 add(cyl(.3,.34,1),PANTS,0,-.45,0,k);add(box(.64,.32,1),'#5c5e64',0,-.98,.15,k);add(box(.68,.14,1.06),'#f1f1ee',0,-1.15,.15,k);return l;});
const arms=[-.93,.93].map(x=>{const a=limb(x,3.9,[[cyl(.26,.3,.9),HOOD,0,-.45]]),e=new THREE.Group();e.position.y=-.9;a.add(e);elbows.push(e);
 add(cyl(.22,.26,.8),HOOD,0,-.35,0,e);add(ball(.2),SKIN,0,-.85,0,e);return a;});
add(cyl(.62,.7,1.8),HOOD,0,3.15,0,body).scale.z=.68;
add(box(.56,1.6,.1),'#f3f1ee',0,3.2,.47,body);
for(const x of[-.3,.3]){add(box(.05,.7,.05),'#15151a',x,3.6,.55,body);add(box(.09,.2,.09),'#bbb',x,3.18,.55,body);}
add(ball(.55),HOOD,0,3.85,-.48,body).scale.set(1.2,.9,.7);
add(cyl(.2,.2,.3),SKIN,0,4.15,0,body);
add(ball(.82),SKIN,0,4.9,0,body);
const eyes=[-.3,.3].map(x=>{const e=add(ball(.11),'#2a1a14',x,4.85,.76,body);e.scale.set(1,1.4,.5);add(box(.32,.06,.06),HAIR,x,5.12,.77,body).rotation.z=x*.4;return e;});
add(box(.2,.04,.04),'#8a4a3a',0,4.48,.76,body);
add(ball(.9),HAIR,0,5.1,-.18,body);
const spike=(x,y,z)=>{const s=add(new THREE.ConeGeometry(.26,.75,6),HAIR,x,y,z,body);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(x,y-4.9,z).normalize());};
for(let i=0;i<46;i++){const a=i*2.4,u=1-i/52,r=Math.sqrt(1-u*u),x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.45&&u<.55)continue;spike(x*.95,4.95+u*.95,z*.9-.1);}
for(const x of[-.5,-.2,.1,.42]){const f=add(new THREE.ConeGeometry(.19,.62,5),HAIR,x,5.4,.72,body);f.rotation.set(Math.PI-.2,0,x*.5);}
add(new THREE.ConeGeometry(.08,.6,5),HAIR,.1,6.15,-.1,body).rotation.z=-.6;
hero.position.set(X(778),0,Z(610));hero.rotation.y=Math.PI;

/* ---------- cars ---------- */
function label(text){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,256,64);g.fillStyle='#111';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText(text,128,46);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c)}));s.scale.set(4,1,1);s.position.y=5;return s;}
const shiny=c=>new THREE.MeshPhongMaterial({color:c,shininess:90,specular:'#999'});
const glass=new THREE.MeshPhongMaterial({color:'#9fd8ff',transparent:true,opacity:.28,shininess:150,depthWrite:false});
function prism(pts,w,m,g){const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));
 const geo=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:true,bevelSize:.12,bevelThickness:.15,bevelSegments:3});
 geo.translate(0,0,-w/2);geo.rotateY(-Math.PI/2);return add(geo,m,0,0,0,g);}
function car(name,color,px,py,sport,coupe){const g=new THREE.Group();scene.add(g);const paint=shiny(color),roof=sport?3.15:3.55;
 if(coupe){
  prism([[-4,.9],[4,.9],[4.15,1.5],[3.6,1.85],[1.3,2.15],[-3,2.25],[-4,2]],3.6,paint,g);
  prism([[1.5,2.15],[.1,3.3],[-1.4,3.35],[-3,2.25]],3.1,glass,g).castShadow=false;
  add(box(3.2,.14,1.8),paint,0,3.45,-.65,g);
  add(box(3.5,.14,.4),paint,0,2.4,-3.85,g);add(box(.12,.3,.6),paint,0,3.65,-1.3,g);
  add(box(3.4,.5,.2),'#08080a',0,1.1,4.15,g);
  for(const x of[-1,1]){add(box(.4,.3,.6),paint,x*2.05,2.35,.9,g);
   add(box(1.1,.14,.1),new THREE.MeshBasicMaterial({color:'#e8f6ff'}),x*1.15,1.65,4.16,g).rotation.z=x*.14;
   add(box(1.3,.18,.1),new THREE.MeshBasicMaterial({color:'#ff2a1f'}),x*1.05,1.75,-4.16,g);
   for(const o of[.85,1.35])add(cyl(.2,.2,.3,16),'#c9ccd1',x*o,.95,-4.1,g).rotation.x=Math.PI/2;}
 }else{
 add(box(3.8,sport?1:1.3,8),paint,0,sport?1.2:1.35,0,g);
 add(box(3.4,.18,sport?3:3.8),paint,0,roof,-.6,g);
 for(const x of[-1.65,1.65])for(const z of[-2.4,1.2])add(box(.14,roof-1.9,.14),paint,x,(roof+1.9)/2,z,g);
 add(box(3.3,roof-2,3.6),glass,0,(roof+1.95)/2,-.6,g).castShadow=false;
 }
 for(const x of[-.8,.8])add(box(1,1,.3),'#222',x,2.35,-.9,g);
 add(box(3.3,.3,.5),'#1b1c20',0,2.05,1,g);
 const steer=new THREE.Group();steer.position.set(.8,2.4,.55);steer.rotation.x=-.35;g.add(steer);
 add(new THREE.TorusGeometry(.42,.07,8,24),'#111',0,0,0,steer);add(box(.8,.08,.06),'#888',0,0,0,steer);
 const man=new THREE.Group();g.add(man);man.visible=false;
 add(box(.9,.8,.5),HOOD,.8,2.3,-.5,man);add(ball(.38),SKIN,.8,2.95,-.4,man);add(ball(.42),HAIR,.8,3.08,-.5,man);
 const wheels=[];
 for(const x of[-1.93,1.93])for(const z of[-2.6,2.6]){const piv=new THREE.Group(),roll=new THREE.Group();piv.position.set(x,.85,z);piv.add(roll);g.add(piv);
  add(cyl(.85,.85,.6,24),'#15161a',0,0,0,roll).rotation.z=Math.PI/2;
  for(const r of[0,1.05,2.1])add(box(.66,1.05,.16),coupe?'#34363c':'#d5d8de',0,0,0,roll).rotation.x=r;
  if(coupe)add(box(.68,.3,.5),'#d5232b',0,.3,.2,piv);
  wheels.push({piv,roll,front:z>0});}
 if(!coupe)for(const x of[-1.25,1.25]){add(box(.8,.3,.1),'#fff6c2',x,1.5,4.02,g);add(box(.8,.3,.1),'#d5232b',x,1.5,-4.02,g);}
 if(sport){add(box(3.8,.15,.9),paint,0,2.5,-3.6,g);for(const x of[-1.4,1.4])add(box(.15,.8,.3),'#111',x,2,-3.6,g);add(box(.5,.06,3),'#fff',0,1.74,2.4,g);}
 g.add(label(name));g.position.set(X(px),0,Z(py));g.rotation.y=Math.PI;
 return{name,group:g,speed:0,paint,wheels,steer,man,level:0,top:sport?50:32};}
const cars=[car('BMW','#0b0c10',763,598,true,true),car('Toyota','#c7262d',793,598)];

/* ---------- traffic lights ---------- */
const lamps=[0,1].map(()=>['#ff2b2b','#ffc21a','#24e05a'].map(c=>({on:c,m:new THREE.MeshBasicMaterial({color:'#222'})})));
[[744,172],[802,218],[744,452],[808,498],[746,735],[810,772],[746,862],[810,898],[586,452],[614,504],[1000,448],[1032,500]].forEach((q,i)=>{
 const x=X(q[0]),z=Z(q[1]);add(cyl(.22,.28,7),'#3a3d42',x,3.5,z);add(box(1,3,1),'#1b1c20',x,8,z);
 lamps[i%2].forEach((l,j)=>add(box(1.15,.7,1.15),l.m,x,9-j,z));solids.push([x-.3,z-.3,x+.3,z+.3]);});
function lights(t){lamps.forEach((set,i)=>{const u=(t+i*8)%16,on=u<6?2:u<8?1:0;set.forEach((l,j)=>l.m.color.set(j==on?l.on:'#222'));});}

/* ---------- driving and wallet ---------- */
const ray=new THREE.Raycaster();let driving=null,money=0,metres=0;
function ui(html,css){const e=document.createElement(css?'button':'div');e.innerHTML=html;e.style.cssText='position:fixed;border:0;border-radius:10px;padding:10px 14px;font:bold 16px system-ui;color:#fff;background:#1d2430dd;'+(css||'');document.body.appendChild(e);return e;}
const wallet=ui('Wallet: $0');wallet.style.cssText+='left:12px;top:80px';
const door=ui('Open car door','right:20px;bottom:148px;background:#2f8f4e;display:none');
const pop=ui('+$10');pop.style.cssText+='left:50%;top:40%;background:#2f8f4e;opacity:0;transition:all .7s;pointer-events:none';
function earn(){money+=10;pop.innerHTML='+$10';pop.style.transition='none';pop.style.left='50%';pop.style.top='45%';pop.style.opacity=1;pop.offsetWidth;
 pop.style.transition='all .8s';pop.style.left='40px';pop.style.top='85px';pop.style.opacity=0;
 setTimeout(()=>wallet.innerHTML='Wallet: $'+money,700);}
const near=()=>cars.find(c=>c.group.position.distanceTo(hero.position)<10);
function enter(c){if(!c||driving||c.group.position.distanceTo(hero.position)>10)return;driving=c;c.man.visible=true;hero.visible=false;dist=Math.max(dist,24);}
function leave(){const c=driving.group,a=c.rotation.y;
 for(const [s,f] of[[4,0],[-4,0],[0,-6],[0,6]]){const x=c.position.x+Math.cos(a)*s+Math.sin(a)*f,z=c.position.z-Math.sin(a)*s+Math.cos(a)*f;
  if(!blocked(x,z)){hero.position.set(x,0,z);hero.visible=true;driving.speed=0;driving.man.visible=false;inside=false;driving=null;pads.forEach((b,i)=>keys[['KeyA','KeyD','KeyS','KeyW'][i]]=false);return;}}}
const useDoor=()=>driving?leave():enter(near());
door.onpointerdown=e=>{e.preventDefault();useDoor();};
addEventListener('keydown',e=>{if(e.code=='KeyE'&&!e.repeat)useDoor();});
function carBlocked(c,x,z,a){return[[0,0],[1.6,3.6],[-1.6,3.6],[1.6,-3.6],[-1.6,-3.6]].some(([s,f])=>{
 const qx=x+Math.cos(a)*s+Math.sin(a)*f,qz=z-Math.sin(a)*s+Math.cos(a)*f;
 return blocked(qx,qz,.1)||traffic.some(o=>Math.hypot(qx-o.group.position.x,qz-o.group.position.z)<3)||cars.some(o=>o!==c&&Math.hypot(qx-o.group.position.x,qz-o.group.position.z)<3);});}
function drive(ix,iy,fast,dt){const c=driving,g=c.group,max=(c.top+c.level*8)*(fast?1.35:1);
 c.speed+=iy*(c.top-4+c.level*7)*dt;c.speed*=Math.pow(Math.abs(iy)>.1?.85:.2,dt);c.speed=Math.max(-12,Math.min(max,c.speed));
 const a=g.rotation.y-ix*dt*2.1*Math.max(-1,Math.min(1,c.speed/10)),d=c.speed*dt,x=g.position.x+Math.sin(a)*d,z=g.position.z+Math.cos(a)*d;
 c.wheels.forEach(w=>{if(w.front)w.piv.rotation.y=-ix*.5;w.roll.rotation.x+=d/.85;});c.steer.rotation.z=ix*1.8;
 if(carBlocked(c,x,z,a))c.speed*=-.25;else{g.position.set(x,0,z);g.rotation.y=a;metres+=Math.abs(d);if(metres>=40){metres-=40;earn();}}
 if(!pts.size){const t=a+Math.PI-yaw;yaw+=Math.atan2(Math.sin(t),Math.cos(t))*Math.min(1,dt*3);}}

/* ---------- garage and shop ---------- */
const gx=X(718),gz=Z(600);
add(box(1,7,19),'#c7ccd3',gx-11,3.5,gz);for(const o of[-9,9])add(box(22,7,1),'#c7ccd3',gx,3.5,gz+o);
solids.push([gx-11.5,gz-9.5,gx-10.5,gz+9.5],[gx-11,gz-9.5,gx+11,gz-8.5],[gx-11,gz+8.5,gx+11,gz+9.5]);
add(box(23,.4,20),new THREE.MeshLambertMaterial({color:'#e8733a',transparent:true,opacity:.35}),gx,7.3,gz).castShadow=false;
const sign=label('GARAGE');sign.scale.set(10,2.5,1);sign.position.set(gx+11,10,gz);scene.add(sign);
const inGarage=c=>Math.abs(c.group.position.x-gx)<11&&Math.abs(c.group.position.z-gz)<9;
const gBtn=ui('Garage','left:50%;transform:translateX(-50%);bottom:200px;background:#e8733a;display:none');
const panel=ui('');panel.style.cssText+='left:5vw;right:5vw;top:18vh;max-height:64vh;overflow:auto;display:none;z-index:5';
let shopping=false,current=null;
const stock=[{name:'Sport GT',color:'#ffb300',price:2000,top:50,stars:3,review:'Good first sport car. Quick and cheap.'},
 {name:'Super Sport',color:'#7a2bd1',price:5000,top:58,stars:4,review:'Very good. Much faster than a normal car.'},
 {name:'Thunder GT',color:'#d81f26',price:10000,top:66,stars:4,review:'Strong and fast. Great on long roads.'},
 {name:'Falcon RS',color:'#0a84ff',price:25000,top:76,stars:5,review:'Excellent. Harder to control at full speed.'},
 {name:'Diamond X',color:'#d9f2ff',price:60000,top:90,stars:5,review:'The best and fastest car in the city.'}];
function pay(n){if(money<n)return false;money-=n;wallet.innerHTML='Wallet: $'+money;return true;}
function btn(text,fn,bg,off){const b=document.createElement('button');b.textContent=text;b.disabled=!!off;
 b.style.cssText='margin:4px;padding:10px;border:0;border-radius:8px;font:bold 14px system-ui;color:#fff;background:'+(bg||'#46536b')+(off?';opacity:.45':'');
 b.onclick=fn;panel.appendChild(b);}
function draw(msg){const c=current;panel.innerHTML='<div>'+(shopping?'Sport car shop':c.name+' in the garage')+'. Wallet: $'+money+(msg?'<br>'+msg:'')+'</div>';
 if(shopping){stock.forEach(i=>btn(i.name+(i.owned?' (owned)':' $'+i.price),()=>viewCar(i),'#46536b'));
  btn('Back',()=>{shopping=false;draw();});
 }else{['#111111','#ffffff','#c7262d','#1f4fa8','#2f9e55','#ff7ab6','#ffb300','#7a2bd1'].forEach(k=>btn('Try colour',()=>viewPaint(k),k));
  const price=200*(c.level+1);btn(c.level<3?'Upgrade engine $'+price:'Engine is at max',()=>{if(pay(price)){c.level++;draw('Engine level '+c.level+'.');}},'#2f8f4e',c.level>2||money<price);
  btn('Shop',()=>{shopping=true;draw();},'#e8733a');}
 btn('Close',()=>panel.style.display='none');}
gBtn.onclick=()=>{gunShop=false;shopping=false;panel.style.display='block';draw();};

/* ---------- showroom preview ---------- */
let show=null,spin=0;
function endShow(){if(show)scene.remove(show);show=null;panel.style.top='18vh';panel.style.bottom='';}
function stage(model,html){endShow();show=model;show.position.set(gx,200,gz);scene.add(show);
 panel.style.top='';panel.style.bottom='12px';panel.innerHTML='<div>'+html+'</div>';}
function viewCar(i,msg){const m=car(i.name,i.color,764,640,true);
 stage(m.group,'<b>'+i.name+'</b> '+'★'.repeat(i.stars)+'☆'.repeat(5-i.stars)+'<br>Top speed '+i.top*3+' km/h. '+i.review+'<br>Wallet: $'+money+(msg?'. '+msg:''));
 btn(i.owned?'Owned':'Buy $'+i.price,()=>{let x=764,y=640;
   for(let n=0;n<60;n++){x=764+(n/20|0)*18;y=640+(n%20)*20;if(!carBlocked(null,X(x),Z(y),0))break;}
   if(!pay(i.price))return;i.owned=true;const c=car(i.name,i.color,x,y,true);c.top=i.top;cars.push(c);viewCar(i,'Bought! It is parked near the garage.');},'#2f8f4e',i.owned||money<i.price);
 btn('Back',()=>{endShow();draw();});}
function viewPaint(k,msg){const c=current,m=c.group.clone(true),paint=c.paint.clone();paint.color.set(k);
 m.traverse(o=>{if(o.material===c.paint)o.material=paint;});m.rotation.set(0,0,0);
 stage(m,'This is how your '+c.name+' will look.<br>Wallet: $'+money+(msg?'. '+msg:''));
 btn('Buy paint $50',()=>{if(!pay(50))return;c.paint.color.set(k);viewPaint(k,'Painted!');},'#2f8f4e',money<50);
 btn('Back',()=>{endShow();draw();});}

/* ---------- clock, night, inside view ---------- */
let hour=16,inside=false;const clockUI=ui('');clockUI.style.cssText+='left:12px;top:132px';
const day=new THREE.Color('#b9bfc6'),dark=new THREE.Color('#0b1230');
const sp=[];for(let i=0;i<500;i++){const a=rnd(0,7),r=rnd(100,420);sp.push(Math.cos(a)*r,rnd(80,260),Math.sin(a)*r);}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:'#fff',size:2,sizeAttenuation:false,fog:false}));scene.add(stars);
const beam=new THREE.SpotLight('#fff2c0',0,70,.5,.5);scene.add(beam,beam.target);
let night=0;
function sky(dt){hour=(hour+dt/30)%24;const h=hour|0,m=(hour%1*60|0);clockUI.innerHTML=(h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM');
 night+=(((hour>=17||hour<10)?1:0)-night)*Math.min(1,dt);
 scene.background.set(hour>=10&&hour<12?'#a9d8f5':day).lerp(dark,night);scene.fog.color.copy(scene.background);
 hemi.intensity=.75-.5*night;sun.intensity=.75-.65*night;glow.forEach(g=>g.emissiveIntensity=night);stars.visible=night>.5;
 beam.intensity=driving?night*2.5:0;if(driving){const g=driving.group,a=g.rotation.y;beam.position.set(g.position.x+Math.sin(a)*4,2,g.position.z+Math.cos(a)*4);beam.target.position.set(g.position.x+Math.sin(a)*30,0,g.position.z+Math.cos(a)*30);}}
const view=ui('Inside view','right:20px;bottom:208px;display:none');
view.onpointerdown=e=>{e.preventDefault();inside=!inside;};
setTimeout(()=>$('help').style.display='none',8000);

/* ---------- people and traffic ---------- */
function route(i){const r=roads[i],p=P(r[1]).map(q=>[X(q[0]),Z(q[1])]);let len=0;
 const seg=p.slice(1).map((b,j)=>{const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]);len+=l;return{a,b,l,end:len};});return{seg,len,w:r[0]*S};}
function follow(o,obj,side){const t=o.dir>0?o.d:o.r.len-o.d,q=o.r.seg.find(k=>t<=k.end)||o.r.seg[o.r.seg.length-1],f=1-(q.end-t)/q.l,
 a=Math.atan2((q.b[0]-q.a[0])*o.dir,(q.b[1]-q.a[1])*o.dir);
 obj.position.set(q.a[0]+(q.b[0]-q.a[0])*f-Math.cos(a)*side,0,q.a[1]+(q.b[1]-q.a[1])*f+Math.sin(a)*side);obj.rotation.y=a;}
function move(o,d){o.d+=d;if(o.d>o.r.len){o.d=0;o.dir*=-1;}}
const traffic=[0,1,4,5,4,5,0,1].map((n,i)=>{const c=car('',pick(['#e9e9ec','#d9a400','#2f9e55','#8a8f99','#c7262d','#1f6fc2']),0,0);
 c.group.remove(c.group.children[c.group.children.length-1]);c.man.visible=true;
 const o={group:c.group,wheels:c.wheels,r:route(n),dir:i%2?1:-1,speed:rnd(10,16)};o.d=o.r.len*((i*.31+.1)%1);follow(o,o.group,o.r.w/4);return o;});
const people=[],geo={thigh:box(.42,1.05,.46),shin:box(.34,1,.38),shoe:box(.44,.24,.75),up:box(.3,.85,.34),low:box(.24,.8,.28),torso:box(1.1,1.65,.62),hand:ball(.16),head:ball(.52),hair:ball(.57),eye:ball(.07),long:box(.95,1.2,.3),skirt:cyl(.55,.85,.9),line:box(.08,1.4,.04),mouth:box(.24,.05,.04)};
const mats={},M=c=>mats[c]||(mats[c]=mat(c));
for(let i=0;i<130;i++){const g=new THREE.Group();scene.add(g);const girl=i%2==1,tee=Math.random()<.5,short=Math.random()<.3,skirt=girl&&Math.random()<.4;
 const top=pick(['#e8733a','#3c78d8','#d5434f','#45a35a','#f4f4f4','#8e5bb5','#f2a7c3','#22303f']),pants=pick(['#333a4a','#2b4a73','#1d1d1f','#8a7a5c']),skin=pick(['#f2bd92','#c98e62','#8d5a3a']),hair=pick(['#211715','#5a3a22','#b5772f','#d9b45a']);
 const part=(k,c,x,y,z,to=g)=>{const m=add(geo[k],M(c),x,y,z,to);m.castShadow=k=='torso';return m;};
 const joint=(x,y,to)=>{const j=new THREE.Group();j.position.set(x,y,0);to.add(j);return j;};
 const knees=[],legs=[-.27,.27].map(x=>{const l=joint(x,2.2,g),k=joint(0,-1.05,l);knees.push(k);part('thigh',skirt?skin:pants,0,-.5,0,l);part('shin',skirt||short?skin:pants,0,-.48,0,k);part('shoe','#2a2a2e',0,-1,.14,k);return l;});
 const elbows=[],arms=[-.72,.72].map(x=>{const a=joint(x,3.55,g),e=joint(0,-.8,a);elbows.push(e);part('up',top,0,-.4,0,a);part('low',tee?skin:top,0,-.38,0,e);part('hand',skin,0,-.85,0,e);return a;});
 part('torso',top,0,2.9,0);if(!tee)part('line','#ddd',0,2.9,.33);if(skirt)part('skirt',pants,0,1.9,0);
 part('head',skin,0,4.25,0);part('hair',hair,0,4.45,-.14);for(const x of[-.18,.18])part('eye','#1b1210',x,4.32,.49);part('mouth','#9a4038',0,4.03,.5);
 if(girl)part('long',hair,0,3.95,-.45);
 const o={g,legs,knees,arms,elbows,girl,scared:0,hi:0,r:route(i<30?pick([2,3,0,1]):i%roads.length),dir:i%4<2?1:-1,d:0,speed:rnd(2.5,4)};o.d=rnd(0,o.r.len);g.scale.setScalar(girl?.95:1.02);people.push(o);}
let clockT=0;
function life(dt){clockT+=dt;const me=driving?driving.group.position:hero.position;
 people.forEach(o=>{o.g.visible=o.g.position.distanceTo(me)<170;if(o.dead)return;
  o.scared=Math.max(0,o.scared-dt);const hi=o.hi>0;if(hi)o.hi-=dt;
  const sp=o.scared?o.speed*3.2:o.speed;if(!hi){move(o,sp*dt);follow(o,o.g,o.r.w/2+1);}
  else o.g.rotation.y=Math.atan2(me.x-o.g.position.x,me.z-o.g.position.z);
  const ph=clockT*sp*2.2,m=hi?0:1;
  [0,1].forEach(i=>{const q=ph+i*Math.PI;o.legs[i].rotation.x=Math.sin(q)*(o.scared?.9:.45)*m;o.knees[i].rotation.x=Math.max(0,-Math.cos(q))*(o.scared?1.5:.85)*m;
   o.arms[i].rotation.set(-Math.sin(q)*(o.scared?.3:.4)*m,0,o.scared?(i?2.5:-2.5):(i?.07:-.07));o.elbows[i].rotation.set(o.scared?0:-.25,0,0);});
  if(hi&&o.hi<2.4){o.arms[1].rotation.z=2.5;o.elbows[1].rotation.z=Math.sin(clockT*10)*.6;}});
 traffic.forEach(o=>{const g=o.group,a=g.rotation.y,ahead=[me,...traffic.map(t=>t.group.position)].some(q=>{const x=q.x-g.position.x,z=q.z-g.position.z,f=x*Math.sin(a)+z*Math.cos(a);return f>1&&f<13&&Math.abs(x*Math.cos(a)-z*Math.sin(a))<3.5;});
  if(ahead)return;move(o,o.speed*dt);follow(o,g,o.r.w/4);o.wheels.forEach(w=>w.roll.rotation.x+=o.speed*dt/.85);});}

/* ---------- driving buttons and speed ---------- */
const speedo=ui('');speedo.style.cssText+='left:50%;transform:translateX(-50%);bottom:120px;text-align:center;pointer-events:none;display:none';
const pads=[['◀','KeyA','left:20px;bottom:32px'],['▶','KeyD','left:110px;bottom:32px'],['Brake','KeyS','right:110px;bottom:32px'],['Gas','KeyW','right:20px;bottom:32px;height:110px']].map(q=>{
 const b=ui(q[0],q[2]+';width:80px;min-height:70px;touch-action:none;display:none');
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[q[1]]=true;};b.onpointerup=b.onpointercancel=()=>keys[q[1]]=false;return b;});
function hud(){pads.forEach(b=>b.style.display=driving?'block':'none');$('stick').style.display=$('run').style.display=driving?'none':'block';
 speedo.style.display=driving?'block':'none';if(driving)speedo.innerHTML='<span style="font-size:28px">'+Math.round(Math.abs(driving.speed)*3)+'</span><br>km/h';}

/* ---------- controls ---------- */
const $=id=>document.getElementById(id), keys={}, joy={x:0,y:0};
let yaw=0,pitch=.38,dist=18,runBtn=false,walk=0,time=0;
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code.startsWith('Arrow'))e.preventDefault();});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const stick=$('stick'),knob=$('knob');let sid=null;
function moveStick(e){const r=stick.getBoundingClientRect();let x=(e.clientX-r.left-60)/45,y=(e.clientY-r.top-60)/45;const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=-y/l;knob.style.transform=`translate(${joy.x*40}px,${-joy.y*40}px)`;}
stick.onpointerdown=e=>{sid=e.pointerId;stick.setPointerCapture(sid);moveStick(e);};
stick.onpointermove=e=>{if(e.pointerId===sid)moveStick(e);};
stick.onpointerup=stick.onpointercancel=()=>{sid=null;joy.x=joy.y=0;knob.style.transform='';};
$('run').onpointerdown=e=>{e.preventDefault();runBtn=!runBtn;e.target.classList.toggle('on',runBtn);};
const cv=renderer.domElement,pts=new Map();
const zoom=v=>dist=Math.min(120,Math.max(9,v));
let tap=null;
cv.onpointerdown=e=>{tap=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;
 if(pts.size==1){yaw-=(e.clientX-p[0])*.006;pitch=Math.min(1.35,Math.max(.08,pitch+(e.clientY-p[1])*.004));}
 else{const o=[...pts].find(a=>a[0]!==e.pointerId)[1];zoom(dist*Math.hypot(p[0]-o[0],p[1]-o[1])/Math.max(1,Math.hypot(e.clientX-o[0],e.clientY-o[1])));}
 pts.set(e.pointerId,[e.clientX,e.clientY]);};
cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.onpointerup=e=>{pts.delete(e.pointerId);
 if(driving||!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>10)return;
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera);
 const hit=ray.intersectObjects(cars.map(c=>c.group),true)[0];
 if(hit)enter(cars.find(c=>{let o=hit.object;while(o&&o!==c.group)o=o.parent;return o;}));};
cv.addEventListener('wheel',e=>zoom(dist+e.deltaY*.03),{passive:true});

/* ---------- garage door ---------- */
const gDoor=add(box(.5,6.8,17),'#8b939e',gx+11,3.4,gz);
for(let y=-2.7;y<3;y+=.9)add(box(.1,.12,17),'#5d646e',.3,y,0,gDoor);
let lift=0;
function garageDoor(dt){const q=(driving?driving.group:hero).position,open=Math.hypot(q.x-gx-5,q.z-gz)<24;
 lift=Math.max(0,Math.min(1,lift+(open?dt:-dt)*1.5));gDoor.position.y=3.4+lift*6.2;gDoor.scale.y=1-lift*.85;}

/* ---------- weapons and gun shop ---------- */
const guns=[{name:'Knife',price:0,range:4.5,wait:.5,owned:true,len:1,c:'#e6e9ee'},
 {name:'Pistol',price:50,range:30,wait:.6,len:.9,c:'#15171a'},
 {name:'Rifle',price:300,range:70,wait:.18,len:2,c:'#3b2a1c'},
 {name:'Sword',price:150,range:6,wait:.4,len:2.4,c:'#bfe3ff'},
 {name:'Shotgun',price:600,range:25,wait:.8,len:1.6,c:'#6b4423'},
 {name:'Machine gun',price:1500,range:60,wait:.08,len:1.8,c:'#4a5058'},
 {name:'Sniper',price:3000,range:150,wait:1,len:2.6,c:'#2e4a2e'},
 {name:'Golden gun',price:10000,range:100,wait:.15,len:1.2,c:'#ffc61a'}];
let weapon=0,cool=0,gunShop=false,firing=false;
const held=add(box(.18,.25,1),new THREE.MeshLambertMaterial(),0,-.9,.4,elbows[1]);
function equip(i){weapon=i;const w=guns[i];held.material.color.set(w.c);held.scale.z=w.len;swap.innerHTML=w.name;}
// gun shop: first clear spot near the garage, away from roads
let sx2=gx,sz2=gz+24;
search:for(let d=20;d<120;d+=4)for(let a=0;a<6.28;a+=.3){const x=gx+Math.cos(a)*d,z=gz+Math.sin(a)*d;
 if([[0,0],[-6,-6],[6,-6],[-6,6],[6,6]].every(([u,v])=>!blocked(x+u,z+v,1)&&!at(used,(x+u)/S+768,(z+v)/S+512))){sx2=x;sz2=z;break search;}}
add(box(9,6,9),'#56616f',sx2,3,sz2);add(box(10,.8,10),'#c7262d',sx2,6.4,sz2);
solids.push([sx2-4.5,sz2-4.5,sx2+4.5,sz2+4.5]);
const gs=label('GUNS');gs.scale.set(9,2.25,1);gs.position.set(sx2,8.5,sz2);scene.add(gs);
const shopBtn=ui('Gun shop','left:50%;transform:translateX(-50%);bottom:200px;background:#c7262d;display:none');
function gunDraw(msg){panel.innerHTML='<div>Gun shop. Wallet: $'+money+(msg?'<br>'+msg:'')+'</div>';
 guns.slice(1).forEach((w,i)=>btn(w.owned?w.name+' (owned)':w.name+' $'+w.price,()=>{if(!pay(w.price))return gunDraw('Not enough money.');w.owned=true;equip(i+1);gunDraw(w.name+' is yours.');},'#46536b',w.owned||money<w.price));
 btn('Close',()=>{gunShop=false;panel.style.display='none';});}
shopBtn.onclick=()=>{gunShop=true;panel.style.display='block';gunDraw();};
const swap=ui('','right:120px;bottom:130px;width:80px'),hit=ui('Attack','right:120px;bottom:48px;width:80px;height:70px;background:#c7262d;touch-action:none');
swap.onclick=()=>{do weapon=(weapon+1)%guns.length;while(!guns[weapon].owned);equip(weapon);};
hit.onpointerdown=e=>{e.preventDefault();hit.setPointerCapture(e.pointerId);firing=true;attack();};
hit.onpointerup=hit.onpointercancel=()=>firing=false;
addEventListener('keydown',e=>{if(e.code=='KeyF')attack();if(e.code=='KeyQ'&&!e.repeat)swap.onclick();});
equip(0);
const fx=[],red=new THREE.MeshBasicMaterial({color:'#8a0303'});
function spawn(geo,m,x,y,z,life,v,grow){const o=add(geo,m,x,y,z);o.castShadow=false;fx.push({o,life,v,grow});return o;}
function clear(x,z,q){for(let t=.1;t<.95;t+=.05)if(blocked(x+(q.x-x)*t,z+(q.z-z)*t,0))return false;return true;}
function target(){const p=hero.position;let best=null,bd=guns[weapon].range;
 people.forEach(o=>{const d=o.g.position.distanceTo(p);if(!o.dead&&d<bd&&clear(p.x,p.z,o.g.position)){best=o;bd=d;}});return best;}
function panic(at){people.forEach(o=>{if(o.dead||o.g.position.distanceTo(at)>70)return;o.scared=10;o.hi=0;
 const a=o.g.position.distanceTo(at),t={position:new THREE.Vector3(),rotation:{}},d=o.d;o.d=Math.min(o.r.len,d+4);follow(o,t,o.r.w/2+1);o.d=d;
 if(t.position.distanceTo(at)<a){o.d=o.r.len-d;o.dir*=-1;}});}
function attack(){const w=guns[weapon];if(driving||cool>0)return;cool=w.wait;
 const p=hero.position,best=target();
 if(!best)return;const q=best.g.position;hero.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);
 if(w.range>6){const a=new THREE.Vector3(p.x,2.8,p.z),b=new THREE.Vector3(q.x,2.8,q.z),
  line=spawn(box(.08,.08,a.distanceTo(b)),new THREE.MeshBasicMaterial({color:'#ffe27a'}),0,0,0,.07);line.position.copy(a).lerp(b,.5);line.lookAt(b);}
 panic(hero.position);best.dead=20;best.g.rotation.order='YXZ';best.g.rotation.x=-Math.PI/2;q.y=.4;
 for(let i=0;i<22;i++)spawn(ball(rnd(.07,.18)),red,q.x,2.8,q.z,.9,new THREE.Vector3(rnd(-4,4),rnd(1,7),rnd(-4,4)));
 const pool=spawn(new THREE.CircleGeometry(1,20),red,q.x-Math.sin(best.g.rotation.y)*3,.08+rnd(0,.03),q.z-Math.cos(best.g.rotation.y)*3,20,null,true);
 pool.rotation.x=-Math.PI/2;pool.scale.set(.2,.2,1);
 const cash=20+(Math.random()*81|0);money+=cash;wallet.innerHTML='Wallet: $'+money;
 pop.innerHTML='+$'+cash;pop.style.transition='none';pop.style.left='50%';pop.style.top='40%';pop.style.opacity=1;pop.offsetWidth;pop.style.transition='all 1s';pop.style.top='25%';pop.style.opacity=0;}
function arsenal(dt){garageDoor(dt);cool-=dt;if(firing||keys.KeyF)attack();
 if(cool>0&&!weapon)arms[1].rotation.x=-1.6;else if(weapon)arms[1].rotation.x=cool>0?-1.5:arms[1].rotation.x;
 people.forEach(o=>{if(o.dead&&(o.dead-=dt)<=0){o.dead=0;o.g.rotation.x=0;o.d=rnd(0,o.r.len);}});
 for(let i=fx.length;i--;){const f=fx[i];f.life-=dt;
  if(f.v){f.v.y-=18*dt;f.o.position.addScaledVector(f.v,dt);if(f.o.position.y<.1){f.o.position.y=.1;f.v.set(0,0,0);}}
  if(f.grow&&f.o.scale.x<2.2)f.o.scale.x=f.o.scale.y=f.o.scale.x+dt;
  if(f.life<=0){scene.remove(f.o);f.o.geometry.dispose();fx.splice(i,1);}}
 hit.style.display=swap.style.display=driving?'none':'block';
 const near2=!driving&&Math.hypot(hero.position.x-sx2,hero.position.z-sz2)<14;
 shopBtn.style.display=near2&&panel.style.display=='none'?'block':'none';
 if(!near2&&gunShop){gunShop=false;panel.style.display='none';}}

/* ---------- aim and saying hi ---------- */
const aim=ui('');aim.style.cssText='position:fixed;width:44px;height:44px;margin:-22px;border:3px solid #ff2d2d;border-radius:50%;pointer-events:none;display:none;background:radial-gradient(#ff2d2d 3px,transparent 4px)';
const hiBtn=ui('Say hi 👋','left:50%;transform:translateX(-50%);bottom:260px;background:#2f6fd6;display:none');
let waving=0,friend=null;
const bubble=label('Hi!');bubble.scale.set(4,1,1);bubble.visible=false;scene.add(bubble);
const closest=()=>people.find(o=>!o.dead&&!o.scared&&o.g.position.distanceTo(hero.position)<10);
function sayHi(){const o=closest();if(!o||driving)return;friend=o;o.hi=3.2;waving=2;const q=o.g.position;hero.rotation.y=Math.atan2(q.x-hero.position.x,q.z-hero.position.z);}
hiBtn.onpointerdown=e=>{e.preventDefault();sayHi();};addEventListener('keydown',e=>{if(e.code=='KeyH'&&!e.repeat)sayHi();});
function social(dt){waving-=dt;if(waving>0&&!driving){arms[1].rotation.set(0,0,2.5);elbows[1].rotation.set(0,0,Math.sin(time*10)*.6);}
 bubble.visible=!!friend&&friend.hi>0&&friend.hi<2.4;if(bubble.visible)bubble.position.copy(friend.g.position).setY(6.2);
 hiBtn.style.display=!driving&&closest()?'block':'none';
 const t=!driving&&weapon?target():null;aim.style.display=t?'block':'none';
 if(t){const v=t.g.position.clone().setY(3).project(camera);if(v.z>1)aim.style.display='none';aim.style.left=(v.x+1)*innerWidth/2+'px';aim.style.top=(1-v.y)*innerHeight/2+'px';}}

/* ---------- outer city (bigger map) ---------- */
const EX=600,EZ=460,outer=[];
add(new THREE.PlaneGeometry(EX*2,EZ*2),'#79b447',0,-.15,0).rotation.x=-Math.PI/2;
const strip=(x,z,w,d)=>{outer.push([x,z,w,d]);add(box(w,.1,d),'#474b52',x,-.03,z).castShadow=false;add(box(w>d?w:.4,.02,w>d?.4:d),'#f2c531',x,.04,z).castShadow=false;};
for(const z of[-420,-300,300,420])strip(0,z,EX*2-30,14);
for(const x of[-560,-440,440,560])strip(x,0,14,EZ*2-30);
for(const x of[-300,-200,200,300])strip(x,360,12,108);
for(const x of[-300,-200,-100,0,100,200,300])strip(x,-360,12,108);
for(const z of[-180,-60,60,180])for(const x of[-500,500])strip(x,z,106,12);
const lots=[];for(let x=-540;x<=540;x+=40)for(let z=-400;z<=400;z+=40){
 if(Math.abs(x)<W*S/2+18&&Math.abs(z)<H*S/2+18)continue;
 if(outer.some(([a,b,w,d])=>Math.abs(x-a)<w/2+13&&Math.abs(z-b)<d/2+13))continue;
 if(Math.abs(x)<125&&z>300&&z<420||Math.abs(x-160)<45&&z>300&&z<390)continue;
 lots.push({x,z,h:Math.random()<.4?rnd(22,45):rnd(7,12),w:rnd(14,20)});}
instances(box(1,1,1),walls(facade(5,4)),lots,(o,d)=>{d.position.set(o.x,o.h/2,o.z);d.scale.set(o.w,o.h,o.w);solids.push([o.x-o.w/2,o.z-o.w/2,o.x+o.w/2,o.z+o.w/2]);return pick(['#eef0f2','#e8ddc8','#b9c9da','#f7d9d0','#e4efcf']);});
function miniMap(){const x=v=>(v+EX)*96/EX,z=v=>(v+EZ)*64/EZ;mm.fillStyle='#79b447';mm.fillRect(0,0,192,128);
 mm.fillStyle='#474b52';outer.forEach(([a,b,w,d])=>mm.fillRect(x(a-w/2),z(b-d/2),w*96/EX,d*64/EZ));
 mm.drawImage(ground,x(-W*S/2),z(-H*S/2),W*S*96/EX,H*S*64/EZ);
 mm.fillStyle='#ffe600';mm.fillRect(x(sx2)-3,z(sz2)-3,6,6);
 mm.fillStyle='#ff9f1a';mm.fillRect(x(0)-5,z(360)-4,10,8);mm.fillStyle='#ff4fd8';mm.fillRect(x(160)-4,z(350)-4,8,8);}

/* ---------- zoo ---------- */
const B=(w,h,d,c,x,y,z,to=scene)=>add(box(w,h,d),c,x,y,z,to);
const solidAt=(x,z,w,d)=>{const a=[x-w/2,z-d/2,x+w/2,z+d/2];solids.push(a);return a;};
const sign3=(t,x,y,z,w=10)=>{const l=label(t);l.scale.set(w,w/4,1);l.position.set(x,y,z);scene.add(l);};
B(200,.1,86,'#c9b183',0,-.04,361).castShadow=false;
for(const [x,z,w,d] of[[-54,318,92,1],[54,318,92,1],[0,404,200,1],[-100,361,1,86],[100,361,1,86]]){B(w,2.5,d,'#7a5233',x,1.25,z);solidAt(x,z,w,d);}
sign3('CITY ZOO',0,9,318,18);for(const x of[-9,9])B(1.5,8,1.5,'#7a5233',x,4,318);
const beasts=[];
function beast(kind,cx,cz){B(28,.2,22,'#8fa35a',cx,.05,cz);B(29,.6,23,'#3a3f47',cx,6.5,cz).material=new THREE.MeshLambertMaterial({color:'#3a3f47',transparent:true,opacity:.18});
 const bars=[];for(let x=-14;x<=14;x+=2)bars.push([x,-11],[x,11]);for(let z=-9;z<=9;z+=2)bars.push([-14,z],[14,z]);
 instances(box(.22,6.4,.22),mat('#fff'),bars,(b,d)=>{d.position.set(cx+b[0],3.2,cz+b[1]);d.scale.set(1,1,1);return'#2b2f36';});
 solidAt(cx,cz,29,23);sign3(kind,cx,8.5,cz-11.5,9);
 const g=new THREE.Group();scene.add(g);const legs=[];
 const [c,len,wid,hi,leg]={LION:['#d9a14a',4.5,1.8,1.8,1.8],TIGER:['#e8791f',4.8,1.8,1.7,1.7],GORILLA:['#2b2b30',2.6,2.8,3,1.5],BEAR:['#6b4428',4.2,2.6,2.4,1.5],CROCODILE:['#3f6b35',6,1.8,.9,.5]}[kind];
 B(wid,hi,len,c,0,leg+hi/2,0,g);
 for(const x of[-1,1])for(const z of[-1,1]){const l=new THREE.Group();l.position.set(x*wid*.36,leg,z*len*.36);g.add(l);B(.6,leg,.6,c,0,-leg/2,0,l);legs.push(l);}
 const gor=kind=='GORILLA',cro=kind=='CROCODILE',hy=leg+hi*(gor?1.15:.85),hz=len/2+(cro?1:.4);
 B(cro?1.3:1.6,cro?.6:1.5,cro?2.6:1.4,c,0,hy,hz,g);
 for(const x of[-.4,.4]){B(.22,.22,.1,cro?'#e8d21f':'#111',x,hy+(cro?.4:.2),hz+(cro?.6:.72),g);if(!cro&&!gor)B(.4,.5,.3,c,x*1.6,hy+.9,hz-.2,g);}
 if(kind=='LION')B(2.6,2.6,.9,'#8a4f1d',0,hy,hz-.6,g);
 if(kind=='TIGER')for(let z=-1.6;z<2;z+=.8)B(wid+.05,hi+.05,.22,'#1c1410',0,leg+hi/2,z,g);
 if(gor){B(1.1,.9,.2,'#77706c',0,hy-.2,hz+.72,g);for(const x of[-1.8,1.8])B(.8,3,.8,c,x,2,1,g);}
 if(cro)B(.7,.5,3.5,c,0,.9,-len/2-1.6,g);else if(!gor)B(.3,.3,2.2,c,0,leg+hi*.8,-len/2-1,g);
 beasts.push({g,legs,cx,cz,t:rnd(0,9)});}
beast('LION',-70,385);beast('GORILLA',0,385);beast('TIGER',70,385);beast('BEAR',-70,341);beast('CROCODILE',70,341);

/* ---------- street cats ---------- */
const cats=[];for(let i=0;i<18;i++){const g=new THREE.Group();scene.add(g);const c=pick(['#e8913a','#222226','#eeeeee','#8a8078']),legs=[];
 B(.55,.55,1.2,c,0,.65,0,g);B(.6,.55,.5,c,0,1.05,.7,g);for(const x of[-.18,.18]){B(.15,.25,.12,c,x,1.42,.68,g);B(.09,.09,.04,'#3ecf5a',x,1.12,.97,g);
  for(const z of[-.4,.4]){const l=new THREE.Group();l.position.set(x,.45,z);g.add(l);B(.15,.45,.15,c,0,-.22,0,l);legs.push(l);}}
 B(.13,.9,.13,c,0,1.15,-.68,g).rotation.x=-.4;
 const o={g,legs,r:route(i<8?pick([2,3,0,1]):i%roads.length),dir:i%2?1:-1,speed:rnd(2,4)};o.d=rnd(0,o.r.len);cats.push(o);}

/* ---------- my VIP house ---------- */
const HX=160,HZ=350,H_=(w,h,d,c,x,y,z,hard)=>{if(hard)solidAt(HX+x,HZ+z,w,d);return B(w,h,d,c,HX+x,y,HZ+z);};
const wall=(x,z,w,d)=>H_(w,7,d,'#f3ead8',x,3.5,z,true);
// outer walls and room walls
wall(-12.5,-16,19,.8);wall(12.5,-16,19,.8);wall(0,16,44,.8);wall(-22,0,.8,32);wall(22,0,.8,32);
for(const [x,w] of[[-19,6],[-7,10],[5,8],[17.5,9]])wall(x,2,w,.6);wall(-7,9,.6,14);wall(7,9,.6,14);
for(const x of[-22,22])for(const z of[-16,16])H_(1.4,8.5,1.4,'#d4a017',x,4.25,z);
// floors
H_(44,.1,18,'#a9713f',0,.02,-7);H_(15,.1,14,'#8d6fb0',-14.5,.02,9);H_(14,.1,14,'#bfe3ee',0,.02,9);H_(15,.1,14,'#e9e4da',14.5,.02,9);
// hall: carpet, TV, sofa, table, plants
H_(20,.1,12,'#9e1b32',-5,.1,-7);H_(17,.1,9,'#d4a017',-5,.12,-7);H_(15,.1,7,'#7a1025',-5,.14,-7);
H_(2,1.4,8,'#3b2a1c',-20,.7,-7,true);H_(.4,4,7,'#111',-20.4,3.6,-7);
const screen=new THREE.MeshBasicMaterial({color:'#3aa0ff'});H_(.1,3.6,6.6,screen,-20.15,3.6,-7);
H_(2,1.2,9,'#2f4f8f',4,.8,-7,true);H_(.8,2.2,9,'#27427a',5.2,1.8,-7);for(const z of[-11.8,-2.2])H_(3,1.8,.8,'#27427a',4.4,1.1,z);
for(const z of[-9,-5])H_(.6,1.1,1.6,'#f2c14e',4.6,1.9,z);
H_(3,.3,5,'#d4a017',-5,1.2,-7,true);H_(.5,1,.5,'#222',-5,.6,-7);
for(const [x,z] of[[19,-13],[19,-1]]){H_(1.6,1.6,1.6,'#c46a3a',x,.8,z,true);add(ball(1.6),'#2f8f3c',HX+x,2.8,HZ+z);}
// bedroom
H_(7,1,9,'#5a3a22',-17,.5,10.5,true);H_(6.6,.6,8.4,'#fff',-17,1.3,10.4);H_(6.7,.3,5,'#c7262d',-17,1.75,8.8);
for(const x of[-18.6,-15.4])H_(2.6,.5,1.6,'#e8e8ff',x,1.9,13.7);H_(7,3,.5,'#3b2a1c',-17,1.5,15.3);
H_(1.8,1.6,1.8,'#7a5233',-11.5,.8,14,true);add(ball(.6),'#ffe9a0',HX-11.5,2.4,HZ+14);H_(3,5,2,'#6b4428',-9,2.5,12,true);
// bathroom
H_(4,1.4,8,'#fff',-4,.7,11,true);H_(3.2,.2,7,'#5ac8e8',-4,1.42,11);
H_(1.6,1,2,'#fff',4.5,.5,13,true);H_(1.8,2,.7,'#fff',4.5,1.5,14.5);
H_(2,1.6,2.4,'#fff',5,.8,6,true);H_(.15,2.6,2.2,'#a8d8f0',6.5,3.8,6);
// kitchen
H_(14,2.2,2,'#2f8f8a',14.5,1.1,14.6,true);H_(14,.3,2.2,'#333',14.5,2.35,14.5);
for(const x of[11,12.6])for(const z of[14,15])H_(.9,.1,.7,'#d9342b',x,2.55,z);
H_(2.6,5.4,2.4,'#dfe4ea',20,2.7,11,true);H_(5,.4,3.6,'#a9713f',13,1.8,7.5,true);
for(const [x,z] of[[11,6.6],[15,6.6],[11,8.4],[15,8.4]])H_(.3,1.7,.3,'#3b2a1c',x,.85,z);
for(const x of[9.4,16.6]){H_(1.4,.2,1.4,'#c7262d',x,1.1,7.5);H_(.2,1.6,1.4,'#c7262d',x+(x<13?-.6:.6),1.9,7.5);}
const hroof=new THREE.Group();scene.add(hroof);B(46,.8,34,'#7b2d26',HX,7.6,HZ,hroof);B(30,2,22,'#8f3a30',HX,9,HZ,hroof);
sign3('MY VIP HOUSE',HX,12,HZ-17,18);
const lamp=new THREE.PointLight('#ffd9a0',0,45);lamp.position.set(HX,9,HZ);scene.add(lamp);
// doors
const doors=[[0,-16,6],[-14,2,4],[-.5,2,3],[11,2,4]].map(([x,z,w])=>{const g=new THREE.Group();g.position.set(HX+x-w/2,0,HZ+z);scene.add(g);
 B(w,6.4,.35,'#7a4a24',w/2,3.2,0,g);B(.3,.3,.7,'#ffd24a',w-.6,3,0,g);
 return{g,x:HX+x,z:HZ+z,open:false,box:solidAt(HX+x,HZ+z,w,.6)};});
const doorBtn=ui('Open door','left:50%;transform:translateX(-50%);bottom:200px;background:#8a5a2b;display:none');
const nearDoor=()=>doors.find(d=>Math.hypot(hero.position.x-d.x,hero.position.z-d.z)<6);
function toggleDoor(){const d=nearDoor();if(!d||driving)return;
 if(d.open&&Math.abs(hero.position.z-d.z)<1.5&&Math.abs(hero.position.x-d.x)<4)return;
 d.open=!d.open;d.box[1]=d.open?9999:d.z-.3;d.box[3]=d.open?9999:d.z+.3;}
doorBtn.onpointerdown=e=>{e.preventDefault();toggleDoor();};addEventListener('keydown',e=>{if(e.code=='KeyR'&&!e.repeat)toggleDoor();});
function world(dt){const me=driving?driving.group.position:hero.position;
 beasts.forEach(b=>{b.t+=dt*.5;const x=Math.sin(b.t)*9;b.g.position.set(b.cx+x,.1,b.cz);b.g.rotation.y=Math.cos(b.t)>0?Math.PI/2:-Math.PI/2;
  b.legs.forEach((l,i)=>l.rotation.x=Math.sin(b.t*8+(i%3?Math.PI:0))*.35);});
 cats.forEach(o=>{o.g.visible=o.g.position.distanceTo(me)<120;move(o,o.speed*dt);follow(o,o.g,o.r.w/2+2.5);o.legs.forEach((l,i)=>l.rotation.x=Math.sin(time*9+(i%3?Math.PI:0))*.5);});
 doors.forEach(d=>d.g.rotation.y+=((d.open?-1.6:0)-d.g.rotation.y)*Math.min(1,dt*6));
 const d=nearDoor();doorBtn.style.display=d&&!driving?'block':'none';if(d)doorBtn.innerHTML=d.open?'Close door':'Open door';
 const home=!driving&&Math.abs(me.x-HX)<22&&Math.abs(me.z-HZ)<16;hroof.visible=!home;lamp.intensity=home?night*1.2:0;
 screen.color.setHSL(time*.08%1,.7,.55);
 if(home){const q=Math.max(1.05,pitch),n=Math.min(24,dist+4);camera.position.set(me.x+Math.sin(yaw)*Math.cos(q)*n,4+Math.sin(q)*n,me.z+Math.cos(yaw)*Math.cos(q)*n);camera.lookAt(me.x,2,me.z);}}

/* ---------- loop ---------- */
function blocked(x,z,r=.8){if(Math.abs(x)>598||Math.abs(z)>458||at(water,x/S+768,z/S+512))return true;
 return solids.some(a=>x>a[0]-r&&x<a[2]+r&&z>a[1]-r&&z<a[3]+r);}
const mm=$('map').getContext('2d'),clock=new THREE.Clock();
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
(function loop(){
 requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);time+=dt;
 const k=(a,b)=>keys[a]||keys[b]?1:0;
 let ix=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+joy.x, iy=k('KeyW','ArrowUp')-k('KeyS','ArrowDown')+joy.y;
 const len=Math.hypot(ix,iy),p=hero.position,run=runBtn||k('ShiftLeft','ShiftRight');
 if(driving)drive(Math.max(-1,Math.min(1,ix)),Math.max(-1,Math.min(1,iy)),run,dt);
 else if(len>.1){if(len>1){ix/=len;iy/=len;}
  const dx=Math.cos(yaw)*ix-Math.sin(yaw)*iy,dz=-Math.sin(yaw)*ix-Math.cos(yaw)*iy,v=(run?28:11)*dt;
  const hitCar=(x,z)=>cars.concat(traffic).some(c=>Math.hypot(x-c.group.position.x,z-c.group.position.z)<3.2);
  if(!blocked(p.x+dx*v,p.z)&&!hitCar(p.x+dx*v,p.z))p.x+=dx*v;
  if(!blocked(p.x,p.z+dz*v)&&!hitCar(p.x,p.z+dz*v))p.z+=dz*v;
  const turn=Math.atan2(dx,dz)-hero.rotation.y;hero.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*12);
  walk+=dt*(run?14:9);
 }else walk=0;
 [0,1].forEach(i=>{const ph=walk+i*Math.PI,m=walk?1:0;legs[i].rotation.x=Math.sin(ph)*(run?.85:.55)*m;knees[i].rotation.x=Math.max(0,-Math.cos(ph))*(run?1.5:.9)*m;
  arms[i].rotation.set(-Math.sin(ph)*(run?.9:.45)*m,0,(i?1:-1)*.06);elbows[i].rotation.set(run&&m?-1.3:-.2,0,0);});
 body.rotation.x=walk&&run?.18:0;
 body.position.y=walk?Math.abs(Math.cos(walk))*.12:Math.sin(time*2)*.03;
 eyes.forEach(e=>e.scale.y=time%4<.12?.15:1.4);
 lights(time);door.style.display=driving||near()?'block':'none';door.innerHTML=driving?'Get out':'Open car door';
 const f=driving?driving.group.position:p;
 camera.position.set(f.x+Math.sin(yaw)*Math.cos(pitch)*dist,4+Math.sin(pitch)*dist,f.z+Math.cos(yaw)*Math.cos(pitch)*dist);
 camera.lookAt(f.x,4,f.z);
 sun.position.set(f.x+50,90,f.z+35);sun.target.position.copy(f);
 miniMap();mm.fillStyle='#ff2d2d';mm.strokeStyle='#fff';mm.lineWidth=2;
 mm.beginPath();mm.arc((f.x+EX)*96/EX,(f.z+EZ)*64/EZ,4,0,7);mm.fill();mm.stroke();
 sky(dt);life(dt);hud();
 current=driving&&inGarage(driving)?driving:(!driving&&cars.find(c=>inGarage(c)&&c.group.position.distanceTo(p)<16))||null;
 gBtn.style.display=current&&panel.style.display=='none'?'block':'none';if(!current&&!gunShop)panel.style.display='none';
 arsenal(dt);world(dt);social(dt);
 view.style.display=driving?'block':'none';view.innerHTML=inside?'Outside view':'Inside view';
 if(driving){driving.man.visible=!inside;if(inside){const g=driving.group;g.updateMatrixWorld();camera.position.copy(g.localToWorld(new THREE.Vector3(.8,3.15,-.6)));camera.lookAt(g.localToWorld(new THREE.Vector3(.8,2.3,6)));}}
 if(show&&panel.style.display=='none')endShow();
 if(show){spin+=dt*.8;camera.position.set(gx+Math.sin(spin)*17,208,gz+Math.cos(spin)*17);camera.lookAt(gx,199,gz);}
 renderer.render(scene,camera);
})();

/* ========== ADD-ONS (the code above is unchanged) ========== */
const phong=c=>new THREE.MeshPhongMaterial({color:c,shininess:80});
const part=(g,w,h,d,c,x,y,z)=>add(box(w,h,d),c.isMaterial?c:phong(c),x,y,z,g);

/* --- different car models --- */
function restyle(c,type){const g=c.group,p=c.paint||g.children[0].material;
 const hideTop=()=>{for(let i=1;i<=6;i++)if(g.children[i])g.children[i].visible=false;};
 if(type=='taxi'){p.color.set('#f4b400');part(g,1.4,.45,.6,'#fff',0,3.9,-.6);part(g,3.86,.25,5,'#111',0,1.5,0);}
 if(type=='pickup'){hideTop();part(g,3.4,1.5,2.4,p,0,2.6,.2);part(g,3.2,.7,2.45,'#223',0,2.9,.2);for(const x of[-1.75,1.75])part(g,.3,.9,3.6,p,x,2.3,-2.2);part(g,3.8,.9,.3,p,0,2.3,-3.9);g.scale.set(1.08,1.05,1.05);}
 if(type=='van'){part(g,3.7,2.5,5.6,p,0,3.1,-1.1);part(g,3.75,.8,1.6,'#223',0,3.4,.9);g.scale.y=1.08;}
 if(type=='convertible'){hideTop();part(g,3.3,.7,.15,glass,0,2.4,1.3);part(g,3,.5,1.2,'#5a1620',0,2,-1.9);g.scale.set(1,.92,.95);}
 if(type=='police'){p.color.set('#f5f5f5');part(g,3.86,.8,2.6,'#111',0,1.4,0);part(g,.9,.3,.5,'#e11',-.5,3.8,-.6);part(g,.9,.3,.5,'#16f',.5,3.8,-.6);}
 if(type=='suv'){part(g,3.6,1.1,2.2,p,0,2.7,-2.8);for(const x of[-1.3,1.3])part(g,.15,.2,4,'#222',x,3.8,-1);part(g,1.5,1.5,.45,'#111',0,2.2,-4.2);g.scale.set(1.06,1.12,1);}
 if(type=='racer'){for(const x of[-.5,.5])part(g,.35,.08,7.6,'#fff',x,1.87,0);for(const x of[-1.4,1.4])part(g,.15,1.2,.3,'#111',x,2.6,-3.8);part(g,4.3,.15,1,'#111',0,3.2,-3.8);g.scale.set(1.08,.9,1.05);}
 if(type=='truck'){part(g,3.9,2.8,4.4,'#e9e9ec',0,3.3,-2);part(g,3.95,.4,4.45,p,0,3,-2);g.scale.set(1.05,1.08,1.1);}
 if(type=='muscle'){part(g,1.3,.45,1.6,'#111',0,2.3,2.4);for(const x of[-2,2])part(g,.2,.25,3.4,'#ccc',x,1,0);}
 if(type=='rally'){for(let i=-1;i<2;i++)part(g,.5,.4,.3,'#ffe98a',i*.8,3.75,-.2);part(g,4,.5,.5,'#111',0,1,4.3);}}
const baseCar=car;
car=function(name,...a){const c=baseCar(name,...a),i=stock.findIndex(s=>s.name===name);
 if(i>=0)restyle(c,['muscle','rally','racer'][i%3]);return c;};
traffic.forEach((o,i)=>restyle(o,['taxi','pickup','van','convertible','police','suv','racer','truck'][i%8]));
cars.forEach((c,i)=>restyle(c,i?'suv':'muscle'));

/* --- manual aim --- */
let aiming=false;
const aimBtn=ui('🎯 Aim','right:210px;bottom:48px;height:70px;width:80px;background:#1d2430'),
 cross=ui('','left:50%;top:50%');
cross.style.cssText='position:fixed;left:50%;top:50%;width:26px;height:26px;margin:-13px;border:2px solid #fff;border-radius:50%;background:radial-gradient(#fff 2px,transparent 3px);pointer-events:none;display:none';
const toggleAim=()=>{if(!driving&&guns[weapon].range>6)aiming=!aiming;else aiming=false;};
aimBtn.onpointerdown=e=>{e.preventDefault();toggleAim();};
addEventListener('keydown',e=>{if(e.code=='KeyV'&&!e.repeat)toggleAim();});
function aimRay(){const s=Math.sin(yaw),c=Math.cos(yaw),a=(pitch-.3)*.6,p=hero.position;
 return new THREE.Ray(new THREE.Vector3(p.x+s*7+c*1.8,5.2,p.z+c*7-s*1.8),new THREE.Vector3(-s*Math.cos(a),-Math.sin(a),-c*Math.cos(a)));}
const autoTarget=target;
target=function(){if(!aiming)return autoTarget();const r=aimRay(),p=hero.position;let best=null,bd=guns[weapon].range;
 people.forEach(o=>{if(o.dead)return;const q=o.g.position,d=q.distanceTo(p);
  if(d<bd&&r.distanceSqToSegment(new THREE.Vector3(q.x,.3,q.z),new THREE.Vector3(q.x,4.6,q.z))<1&&clear(p.x,p.z,q)){best=o;bd=d;}});return best;};

/* --- cinematic deaths --- */
const falling=[];
const baseAttack=attack;
attack=function(){if(driving||cool>0)return;const o=target(),p=hero.position;
 if(o)o.g.rotation.y=Math.atan2(p.x-o.g.position.x,p.z-o.g.position.z);
 baseAttack();
 if(o&&o.dead){o.g.rotation.x=0;o.g.position.y=0;falling.push({o,t:0,side:rnd(-.5,.5),push:guns[weapon].range>6?3:1});}
 else if(aiming){const r=aimRay(),b=r.at(40,new THREE.Vector3()),a=new THREE.Vector3(p.x,2.8,p.z),
  l=spawn(box(.08,.08,a.distanceTo(b)),new THREE.MeshBasicMaterial({color:'#ffe27a'}),0,0,0,.07);l.position.copy(a).lerp(b,.5);l.lookAt(b);panic(p);}};
function deaths(dt){for(let i=falling.length;i--;){const f=falling[i],o=f.o,g=o.g;f.t+=dt*1.4;
 if(!o.dead){g.rotation.z=0;falling.splice(i,1);continue;}
 const k=Math.min(1,f.t),e=k*k,buckle=Math.sin(Math.min(1,k*1.6)*Math.PI);
 g.rotation.x=-Math.PI/2*e;g.rotation.z=f.side*.4*e;g.position.y=.4*e+Math.sin(k*Math.PI)*.5;
 if(f.t<1){g.position.x-=Math.sin(g.rotation.y)*f.push*dt;g.position.z-=Math.cos(g.rotation.y)*f.push*dt;}
 [0,1].forEach(j=>{const s=j?1:-1;o.legs[j].rotation.set(-buckle*.6+f.side*s*.3*e,0,s*.25*e);o.knees[j].rotation.x=buckle*1.3+(j?.5:.1)*e;
  o.arms[j].rotation.set(-buckle*1.8,0,s*(.3+1.1*e));o.elbows[j].rotation.x=-.6*buckle;});}}

/* --- sunset sky --- */
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{n:{value:0},t:{value:0}},
 vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;uniform float n,t;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
 float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){float y=max(v.y,0.);vec3 c=mix(vec3(1.,.62,.45),vec3(.82,.42,.68),smoothstep(0.,.18,y));c=mix(c,vec3(.22,.45,.85),smoothstep(.15,.6,y));
 c+=vec3(1.,.75,.35)*pow(max(dot(v,normalize(vec3(-.5,.16,-.85))),0.),300.);
 vec2 p=v.xz/(y+.15)*2.+t*.02;float q=ns(p)*.6+ns(p*2.7)*.3+ns(p*7.)*.1;c=mix(c,vec3(1.,.8,.75),smoothstep(.5,.8,q)*smoothstep(.02,.2,y));
 gl_FragColor=vec4(mix(c,vec3(.04,.07,.19),n*.93),1.);}`});
const dome=new THREE.Mesh(new THREE.SphereGeometry(800,32,16),skyMat);dome.renderOrder=-1;dome.frustumCulled=false;scene.add(dome);
const horizon=new THREE.Color('#e7a693');
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
scene.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true);});

/* --- house upgrade --- */
const neon=c=>new THREE.MeshBasicMaterial({color:c});
for(const z of[-17,17])part(hroof,46.4,.3,.3,neon('#ff3fa4'),HX,8.1,HZ+z);
for(const x of[-23,23])part(hroof,.3,.3,34,neon('#29e0ff'),HX+x,8.1,HZ);
part(hroof,30,1.2,.15,glass,HX,10.6,HZ-11);
for(const [x,z] of[[-25,-19],[25,-19],[-25,19],[25,19]]){add(cyl(.4,.65,11),'#8a6a45',HX+x,5.5,HZ+z);
 for(let i=0;i<7;i++){const a=i*.9,l=part(scene,1.1,.15,5,'#1f9d55',HX+x+Math.sin(a)*2.2,10.8,HZ+z+Math.cos(a)*2.2);l.rotation.order='YXZ';l.rotation.set(.35,a,0);}}

/* --- clothes shop in the house --- */
const CX=HX+14,CZ=HZ-7;
part(scene,.2,.2,6,'#ccd',CX,4.6,CZ);for(const z of[-3,3])part(scene,.2,4.6,.2,'#ccd',CX,2.3,CZ+z);
['#d5434f','#3c78d8','#45a35a','#f2a7c3','#f4f4f4'].forEach((c,i)=>part(scene,1.3,2,.35,c,CX,3.4,CZ-2+i));
solidAt(CX,CZ,1.4,6);sign3('CLOTHES',CX,6.4,CZ,6);
const wear={top:[],legs:[]};
hero.traverse(o=>{if(o.isMesh){const h='#'+o.material.color.getHexString();if(h==HOOD)wear.top.push(o.material);if(h==PANTS)wear.legs.push(o.material);}});
const shades=new THREE.Group(),chain=add(new THREE.TorusGeometry(.42,.07,8,24),phong('#ffc61a'),0,3.75,.45,body);
for(const x of[-.3,.3])part(shades,.45,.28,.08,'#050505',x,4.85,.86);part(shades,.2,.06,.08,'#050505',0,4.9,.86);
body.add(shades);shades.visible=chain.visible=false;
const clothes=[['Black hoodie','top',HOOD,0],['Red hoodie','top','#c7262d',40],['Blue hoodie','top','#2456c9',40],['White hoodie','top','#eeeeee',60],['Pink Vice shirt','top','#ff4f9e',80],
 ['Black pants','legs',PANTS,0],['Blue jeans','legs','#2b4a73',50],['Cream pants','legs','#cdbb93',50],['Sunglasses',shades,0,100],['Gold chain',chain,0,500]];
let dressing=false,clothMsg='';
const clothBtn=ui('Clothes shop','left:50%;transform:translateX(-50%);bottom:260px;background:#a23bb5;display:none'),
 rackUI=ui('');rackUI.style.cssText+='left:3vw;right:3vw;bottom:12px;max-height:34vh;overflow:auto;display:none;z-index:5';
function clothDraw(){rackUI.innerHTML='<div>Wallet: $'+money+' '+clothMsg+'</div>';
 const b=(t,fn)=>{const e=document.createElement('button');e.textContent=t;e.style.cssText='margin:3px;padding:8px;border-radius:6px';e.onclick=fn;rackUI.appendChild(e);};
 clothes.forEach(it=>{const [name,slot,colr,price]=it,owned=price==0||it.owned;
  b(name+(owned?'':' $'+price),()=>{if(!owned){if(!pay(price)){clothMsg='Not enough money';return clothDraw();}it.owned=true;}
   if(typeof slot=='string')wear[slot].forEach(m=>m.color.set(colr));else slot.visible=!(owned&&slot.visible);clothMsg='';clothDraw();});});
 b('Close',()=>{dressing=false;rackUI.style.display='none';});}
clothBtn.onclick=()=>{dressing=true;aiming=false;rackUI.style.display='block';clothDraw();};

/* --- run the add-ons every frame, just before drawing --- */
const baseRender=renderer.render.bind(renderer);let last=performance.now();
renderer.render=(s,cam)=>{const now=performance.now(),dt=Math.min((now-last)/1000,.05);last=now;
 deaths(dt);
 dome.position.copy(cam.position);skyMat.uniforms.n.value=night;skyMat.uniforms.t.value=time;
 scene.fog.color.copy(horizon).lerp(dark,night);
 if(driving||guns[weapon].range<=6)aiming=false;
 cross.style.display=aiming?'block':'none';aimBtn.style.display=!driving&&!dressing&&guns[weapon].range>6?'block':'none';
 aimBtn.style.background=aiming?'#e8733a':'#1d2430';
 if(aiming){const r=aimRay();cam.position.copy(r.origin);cam.lookAt(r.at(20,new THREE.Vector3()));hero.rotation.y=yaw+Math.PI;
  arms[1].rotation.set(-1.55,0,0);elbows[1].rotation.set(0,0,0);aim.style.display='none';cross.style.borderColor=target()?'#ff2d2d':'#fff';}
 const nearRack=!driving&&Math.hypot(hero.position.x-CX,hero.position.z-CZ)<8;
 clothBtn.style.display=nearRack&&!dressing?'block':'none';
 if(dressing){if(!nearRack){dressing=false;rackUI.style.display='none';}
  const p=hero.position;hero.rotation.y=Math.sin(time*.8)*.7+Math.PI;cam.position.set(p.x,6,p.z-13);cam.lookAt(p.x,1,p.z);hroof.visible=false;}
 baseRender(s,cam);};

/* ========== first person aim ========== */
aimRay=function(){const s=Math.sin(yaw),c=Math.cos(yaw),a=(pitch-.3)*.6,p=hero.position;
 return new THREE.Ray(new THREE.Vector3(p.x,4.85,p.z),new THREE.Vector3(-s*Math.cos(a),-Math.sin(a),-c*Math.cos(a)));};
scene.add(camera);
const vm=new THREE.Group();camera.add(vm);vm.visible=false;
const flash=new THREE.Mesh(ball(.09),new THREE.MeshBasicMaterial({color:'#ffd35a'}));
let vmFor=-1,kick=0,hideTracer=false;
function buildGun(){vm.children.slice().forEach(m=>vm.remove(m));const w=guns[weapon],len=.35+w.len*.3,m=phong(w.c),dk=phong('#15161a');
 part(vm,.14,.18,.6,m,0,0,0);part(vm,.07,.07,len,dk,0,.05,-.3-len/2);part(vm,.11,.3,.14,dk,0,-.2,.14);
 part(vm,.17,.15,.2,SKIN,0,-.22,.16);part(vm,.2,.2,.7,HOOD,.06,-.3,.6);
 if(w.len>1.4){part(vm,.12,.16,.4,dk,0,-.04,.48);part(vm,.16,.13,.18,SKIN,-.04,-.1,-.4);}
 if(w.name=='Sniper')part(vm,.1,.1,.5,dk,0,.17,-.05);else part(vm,.03,.06,.03,dk,0,.12,-.25);
 flash.position.set(0,.05,-.35-len);flash.visible=false;vm.add(flash);vm.children.forEach(o=>o.castShadow=false);vmFor=weapon;}

/* bullet goes straight to the crosshair */
const bullets=[],baseSpawn=spawn;
spawn=function(geo,m,...a){const o=baseSpawn(geo,m,...a);if(hideTracer&&m.color&&m.color.getHexString()=='ffe27a')o.visible=false;return o;};
function impact(){const r=aimRay(),o=target(),v=new THREE.Vector3();
 if(o){const q=o.g.position;r.distanceSqToSegment(new THREE.Vector3(q.x,.3,q.z),new THREE.Vector3(q.x,4.6,q.z),v);return v;}
 for(let d=1;d<guns[weapon].range;d+=.5){r.at(d,v);if(v.y<=0||v.y<7&&blocked(v.x,v.z,0))return v;}return v;}
const aimAttack=attack;
attack=function(){if(!aiming||driving||cool>0)return aimAttack();
 const end=impact();hideTracer=true;aimAttack();hideTracer=false;kick=1;
 camera.updateMatrixWorld();if(vmFor!=weapon)buildGun();
 const start=flash.getWorldPosition(new THREE.Vector3()),b=baseSpawn(box(.09,.09,1.6),new THREE.MeshBasicMaterial({color:'#fff1a8'}),start.x,start.y,start.z,2);
 b.lookAt(end);bullets.push({b,start,end,d:0,len:start.distanceTo(end)});};

const prevRender=renderer.render;let t0=performance.now();
renderer.render=(s,cam)=>{const now=performance.now(),dt=Math.min((now-t0)/1000,.05);t0=now;
 hero.visible=!aiming&&!driving||(!!driving&&hero.visible);vm.visible=aiming;
 const fov=aiming?(guns[weapon].name=='Sniper'?22:50):55;
 if(cam.fov!=fov){cam.fov=fov;cam.updateProjectionMatrix();}
 if(aiming){if(vmFor!=weapon)buildGun();const k=Math.tan(fov*Math.PI/360)/Math.tan(55*Math.PI/360);
  kick=Math.max(0,kick-dt*8);vm.scale.set(k,k,1);vm.position.set(.24*k,(-.3+kick*.03)*k,-1.35+kick*.15);vm.rotation.x=kick*.12;flash.visible=kick>.5;}
 for(let i=bullets.length;i--;){const u=bullets[i];u.d+=300*dt;u.b.position.lerpVectors(u.start,u.end,Math.min(1,u.d/u.len));
  if(u.d>=u.len){u.b.visible=false;bullets.splice(i,1);}}
 prevRender(s,cam);};

/* ========== aim fix, health, bullet holes, taxi, zoo, street ========== */
/* aim: own smooth up/down, slower turning, button clear of the joystick */
let aimP=0,lastPt=null;
cv.addEventListener('pointerdown',e=>{if(!lastPt)lastPt={id:e.pointerId,x:e.clientX,y:e.clientY};});
cv.addEventListener('pointermove',e=>{if(!lastPt||lastPt.id!==e.pointerId)return;
 if(aiming){yaw+=(e.clientX-lastPt.x)*.0035;aimP=Math.max(-.6,Math.min(.6,aimP+(e.clientY-lastPt.y)*.0025));}
 lastPt.x=e.clientX;lastPt.y=e.clientY;});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(lastPt&&lastPt.id===e.pointerId)lastPt=null;});
aimRay=function(){const s=Math.sin(yaw),c=Math.cos(yaw),p=hero.position;
 return new THREE.Ray(new THREE.Vector3(p.x,4.3,p.z),new THREE.Vector3(-s*Math.cos(aimP),-Math.sin(aimP),-c*Math.cos(aimP)));};
aimBtn.style.right='120px';aimBtn.style.bottom='185px';aimBtn.style.height='56px';
aimBtn.onpointerdown=e=>{e.preventDefault();aimP=0;toggleAim();};

/* bullet holes on head, neck or body */
const holes=[],dark2=new THREE.MeshBasicMaterial({color:'#120000'}),rim=new THREE.MeshBasicMaterial({color:'#9c0b0b'});
const holeAttack=attack;
attack=function(){if(driving||cool>0||guns[weapon].range<=6)return holeAttack();
 const o=target();if(!o)return holeAttack();
 const q=o.g.position,p=hero.position,v=aiming?impact():new THREE.Vector3(q.x,pick([4.3,3.75,2.9,2.6]),q.z);
 o.g.rotation.set(0,Math.atan2(p.x-q.x,p.z-q.z),0);o.g.updateMatrixWorld();const l=o.g.worldToLocal(v.clone());
 holeAttack();if(!o.dead)return;
 const zone=l.y>3.82?'HEADSHOT':l.y>3.55?'NECK SHOT':'BODY SHOT';let x=Math.max(-.4,Math.min(.4,l.x)),y=Math.max(1.6,Math.min(4.65,l.y)),z=.33;
 if(zone=='HEADSHOT'){x*=.8;z=Math.sqrt(Math.max(.05,.29-x*x-(y-4.25)**2))+.03;}else if(zone=='NECK SHOT'){x*=.4;z=.36;}
 const h=new THREE.Group();h.position.set(x,y,z);add(new THREE.CircleGeometry(.17,12),rim,0,0,0,h);add(new THREE.CircleGeometry(.09,12),dark2,0,0,.01,h);
 o.g.add(h);holes.push({o,h});pop.innerHTML+=' '+zone;};

/* health */
let hp=100,hurtT=0,lastSpeed=0;
const hpUI=ui('','left:12px;top:184px;width:160px');
function hurt(n){hp=Math.max(0,hp-n);hurtT=4;}
function health(dt){hurtT-=dt;const p=hero.position;
 if(!driving&&hurtT<3&&traffic.some(t=>t.group.position.distanceTo(p)<3.8))hurt(15);
 const sp=driving?Math.abs(driving.speed):0;if(driving&&lastSpeed-sp>12)hurt(Math.round((lastSpeed-sp)/2));lastSpeed=sp;
 if(hurtT<=0&&hp<100)hp=Math.min(100,hp+4*dt);
 if(hp<=0){if(driving)leave();if(!driving){p.set(HX,0,HZ-24);hp=100;pop.innerHTML='WASTED';pop.style.opacity=1;setTimeout(()=>pop.style.opacity=0,2000);}}
 hpUI.innerHTML='❤ Health '+Math.ceil(hp)+'<div style="height:8px;background:#0008;margin-top:4px"><div style="height:8px;width:'+hp+'%;background:'+(hp>35?'#3ecf5a':'#ff3030')+'"></div></div>';}

/* taxi that takes you places */
const cab=car('TAXI','#f4b400',0,0);restyle(cab,'taxi');cab.group.visible=false;
const taxiBtn=ui('🚕 Taxi','left:12px;top:236px;background:#b8860b'),taxiUI=ui('','left:12px;top:284px;display:none');
taxiBtn.onclick=()=>taxiUI.style.display=taxiUI.style.display=='none'?'block':'none';
let ride=0;
for(const [n,x,z] of[['My house',HX,HZ-26],['Zoo',0,366],['Garage',gx+16,gz+6],['Gun shop',sx2,sz2+9]]){
 const b=document.createElement('button');b.textContent=n+' $10';b.style.cssText='display:block;margin:3px;padding:8px;width:130px';taxiUI.appendChild(b);
 b.onclick=()=>{if(driving||ride>0||!pay(10))return;taxiUI.style.display='none';ride=2.5;cab.to=[x,z];
  cab.group.visible=true;cab.group.position.set(hero.position.x+5,0,hero.position.z);};}
function taxi(dt){if(ride<=0)return;const was=ride;ride-=dt;cab.group.position.z+=(was>1.2?0:dt*18);hero.visible=was>1.6;
 if(was>.6&&ride<=.6){const [x,z]=cab.to;hero.position.set(x,0,z);cab.group.position.set(x+5,0,z);}
 if(ride<=0){hero.visible=true;cab.group.visible=false;}}

/* better zoo */
const leaf=phong('#2e8b3e'),trunk=phong('#7a5433'),water2=phong('#3fa9d6'),stone=phong('#9a948a');
beasts.forEach(b=>{for(const [x,z] of[[-11,-8],[11,8],[11,-8]]){add(cyl(.3,.45,3),trunk,b.cx+x,1.5,b.cz+z);add(ball(1.7),leaf,b.cx+x,4,b.cz+z);}
 add(cyl(3,3,.12,20),water2,b.cx-8,.22,b.cz+6);for(let i=0;i<5;i++)add(ball(rnd(.4,.9)),stone,b.cx+rnd(-12,12),.3,b.cz+rnd(5,9));});
for(const x of[-9,9])part(scene,1.6,9,1.6,'#8a5a2b',x,4.5,322);part(scene,21,2.2,1,'#2f6b3a',0,9.5,322);sign3('CITY ZOO',0,12,322,16);
const giraffe=new THREE.Group();giraffe.position.set(-35,0,362);scene.add(giraffe);
for(const x of[-.7,.7])for(const z of[-1.2,1.2])part(giraffe,.45,4,.45,'#d9a441',x,2,z);
part(giraffe,2,2,3.4,'#e8b24c',0,4.8,0);part(giraffe,.8,5,.8,'#e8b24c',0,7.6,1.6).rotation.x=.3;part(giraffe,1,.9,1.7,'#e8b24c',0,10.1,2.7);
for(let i=0;i<9;i++)part(giraffe,2.05,.45,.45,'#7a4a1c',0,rnd(4.2,5.5),rnd(-1.5,1.5));solidAt(-35,362,3,5);

/* street lamps and benches */
const bulb=new THREE.MeshBasicMaterial({color:'#fff1b0'}),pole=phong('#343a42'),wood=phong('#8a5a2b');
roads.forEach((_,i)=>{const r=route(i);for(let d=20;d<r.len;d+=45){const g=new THREE.Group();follow({r,d,dir:1},g,r.w/2+2.6);
 if(blocked(g.position.x,g.position.z,1))continue;scene.add(g);
 add(cyl(.12,.18,6,8),pole,0,3,0,g);part(g,1.2,.15,.15,pole,.55,6,0);add(ball(.3),bulb,1.1,5.85,0,g);
 part(g,.8,.15,2.4,wood,0,.9,4);part(g,.15,.8,2.4,wood,-.4,1.4,4);}});
sun.shadow.mapSize.set(renderer.capabilities&&renderer.capabilities.maxTextureSize>=8192?4096:2048,renderer.capabilities&&renderer.capabilities.maxTextureSize>=8192?4096:2048);
if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}

const lastRender=renderer.render;let t1=performance.now();
renderer.render=(s,cam)=>{const now=performance.now(),dt=Math.min((now-t1)/1000,.05);t1=now;
 health(dt);bulb.color.set('#d8d8cc').lerp(new THREE.Color('#ffe08a'),night);
 for(let i=holes.length;i--;)if(!holes[i].o.dead){holes[i].o.g.remove(holes[i].h);holes.splice(i,1);}
 lastRender(s,cam);if(ride>0){taxi(dt);baseRender(s,cam);}else taxi(dt);};

/* ========== auto aim in first person, no vanishing, no teleporting ========== */
let dragT=0,lastGun=-1,wasDriving=false;
cv.addEventListener('pointermove',()=>{if(lastPt)dragT=1.5;});
const rayTarget=target;
function autoPick(){const p=hero.position;let best=null,bd=guns[weapon].range;
 people.forEach(o=>{if(o.dead)return;const q=o.g.position,d=q.distanceTo(p),a=Math.atan2(p.x-q.x,p.z-q.z)-yaw;
  if(d<bd&&Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<1.05&&clear(p.x,p.z,q)){best=o;bd=d;}});return best;}
target=function(){return aiming&&dragT<=0?autoPick():rayTarget();};
function lockOn(o,f){const p=hero.position,q=o.g.position,a=Math.atan2(p.x-q.x,p.z-q.z)-yaw;
 yaw+=Math.atan2(Math.sin(a),Math.cos(a))*f;aimP+=(Math.atan2(1.4,Math.hypot(p.x-q.x,p.z-q.z))-aimP)*f;}
const autoAttack=attack;
attack=function(){if(aiming&&!driving&&cool<=0&&dragT<=0){const o=autoPick();if(o)lockOn(o,1);}autoAttack();
 falling.forEach(f=>f.push=0);people.forEach(o=>{if(o.dead&&o.dead<=20)o.dead=90;});};

/* people walk and run smoothly, on the same side of the road */
const baseFollow=follow;
follow=function(o,obj,side){baseFollow(o,obj,o.legs?side*o.dir:side);};
const baseLife=life;
life=function(dt){const old=people.map(o=>[o.g.position.x,o.g.position.z,o.g.rotation.y,o.dead]);baseLife(dt);
 people.forEach((o,i)=>{const [x,z,r,dead]=old[i],p=o.g.position;if(o.dead||dead||!o.g.visible)return;
  const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),max=o.speed*(o.scared?3.6:1.4)*dt;
  if(d>max){p.x=x+dx/d*max;p.z=z+dz/d*max;}
  const want=d>max?Math.atan2(dx,dz):o.g.rotation.y,turn=Math.atan2(Math.sin(want-r),Math.cos(want-r));o.g.rotation.y=r+turn*Math.min(1,dt*10);});};

const smoothRender=renderer.render;let t2=performance.now();
renderer.render=(s,cam)=>{const now=performance.now(),dt=Math.min((now-t2)/1000,.05);t2=now;dragT-=dt;
 /* a gun goes straight to first person; the Aim button still switches it off */
 if(weapon!==lastGun||wasDriving&&!driving){aiming=!driving&&guns[weapon].range>6;aimP=0;}
 lastGun=weapon;wasDriving=!!driving;
 /* bodies never disappear while you are near them */
 people.forEach(o=>{if(o.dead&&o.dead<5&&o.g.position.distanceTo(hero.position)<120)o.dead=5;});
 if(aiming&&dragT<=0&&!dressing){const o=autoPick();if(o)lockOn(o,Math.min(1,dt*8));}
 smoothRender(s,cam);};

/* ========== weapon preview before buying ========== */
const show3=new THREE.Group(),spinner=new THREE.Group();camera.add(show3);show3.add(spinner);show3.visible=false;show3.position.set(0,.22,-1.6);
show3.add(new THREE.Mesh(new THREE.CircleGeometry(.5,32),new THREE.MeshBasicMaterial({color:'#1d2430'})));show3.children[1].position.z=-.45;
function previewGun(i){spinner.children.slice().forEach(m=>spinner.remove(m));const w=guns[i],g=new THREE.Group(),m=phong(w.c),dk=phong('#15161a'),L=.25+w.len*.25;
 if(w.name=='Knife'||w.name=='Sword'){part(g,.09,L*1.6,.03,m,0,L*.8,0);part(g,.3,.06,.08,dk,0,0,0);part(g,.08,.28,.08,wood,0,-.17,0);g.position.y=-L*.6;g.scale.setScalar(.8);}
 else{part(g,.6,.18,.14,m,0,0,0);part(g,L,.07,.07,dk,.3+L/2,.04,0);part(g,.13,.3,.11,dk,-.15,-.22,0).rotation.z=-.25;
  if(w.len>1.4){part(g,.42,.17,.11,m,-.5,-.04,0);part(g,.14,.24,.1,dk,.14,-.2,0);}
  if(w.name=='Sniper'){part(g,.5,.09,.09,dk,0,.18,0);part(g,.06,.08,.06,dk,0,.11,0);}
  g.position.x=-(L+.3-.3)/2;g.scale.setScalar(Math.min(1,1.1/(L+1)+.15));}
 g.traverse(o=>o.castShadow=false);spinner.add(g);}
let picked=1;
gunDraw=function(msg){const w=guns[picked];previewGun(picked);
 panel.style.top='';panel.style.bottom='8px';panel.style.maxHeight='42vh';
 panel.innerHTML='<div><b>'+w.name+'</b> $'+w.price+'<br>Range '+w.range+', '+(1/w.wait).toFixed(1)+' hits per second<br>Wallet: $'+money+(msg?'. '+msg:'')+'</div>';
 btn(w.owned?'Equip '+w.name:'Buy $'+w.price,()=>{if(!w.owned){if(!pay(w.price))return gunDraw('Not enough money.');w.owned=true;}equip(picked);gunDraw(w.name+' is yours.');},'#2f8f4e',!w.owned&&money<w.price);
 guns.forEach((x,i)=>{if(i)btn((i==picked?'▶ ':'')+x.name,()=>{picked=i;gunDraw();},'#46536b');});
 btn('Close',()=>{gunShop=false;panel.style.display='none';panel.style.top='18vh';panel.style.bottom='';panel.style.maxHeight='64vh';});};
let shopWas=false;

/* ========== labels in one row along the top ========== */
const bar=document.createElement('div');
bar.style.cssText='position:fixed;top:8px;left:8px;right:calc(min(38vw,230px) + 24px);display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start;pointer-events:none';
document.body.appendChild(bar);
for(const e of[wallet,clockUI,hpUI,taxiBtn]){Object.assign(e.style,{position:'static',margin:'0',fontSize:'13px',padding:'6px 8px',pointerEvents:'auto'});bar.appendChild(e);}
hpUI.style.width='110px';
Object.assign(taxiUI.style,{left:'8px',top:'96px',maxHeight:'55vh',overflow:'auto'});$('help').style.top='96px';

const shopRender=renderer.render;
renderer.render=(s,cam)=>{if(gunShop){aiming=false;spinner.rotation.y+=.02;}
 else if(shopWas){panel.style.top='18vh';panel.style.bottom='';panel.style.maxHeight='64vh';aiming=!driving&&guns[weapon].range>6;}
 shopWas=gunShop;show3.visible=gunShop;shopRender(s,cam);};

/* ========== extras: sounds, coins, jump, horn, saving ========== */
let ac=null;
addEventListener('pointerdown',()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();}catch(e){}});
function beep(f,len,type='square',vol=.08,to){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);
 if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len);}
const soundAttack=attack;
attack=function(){const fire=!driving&&cool<=0;soundAttack();if(fire)guns[weapon].range>6?beep(220,.12,'sawtooth',.15,40):beep(600,.08,'triangle',.08,200);};

/* 40 gold coins along the roads */
const coins=[],gold=new THREE.MeshPhongMaterial({color:'#ffd21f',emissive:'#6b4e00',shininess:120});
for(let i=0;i<200&&coins.length<40;i++){const r=route(i%roads.length),g=new THREE.Group();follow({r,d:rnd(0,r.len),dir:1},g,r.w/2+1);
 if(blocked(g.position.x,g.position.z,1))continue;scene.add(g);add(cyl(.7,.7,.15,20),gold,0,1.8,0,g).rotation.x=Math.PI/2;coins.push({g,wait:0});}
let found=0;
function addMoney(n,text){money+=n;wallet.innerHTML='Wallet: $'+money;pop.innerHTML=text;pop.style.transition='none';pop.style.top='35%';pop.style.opacity=1;pop.offsetWidth;pop.style.transition='all 1s';pop.style.top='22%';pop.style.opacity=0;}

/* jump and horn */
let vy=0;
const jumpBtn=ui('Jump','right:20px;bottom:270px;width:80px'),hornBtn=ui('📣 Horn','right:20px;bottom:270px;width:80px;background:#b8860b');
const jump=()=>{if(!driving&&hero.position.y<=0){vy=11;beep(300,.15,'sine',.06,600);}},horn=()=>{if(!driving)return;beep(400,.4,'square',.08);beep(500,.4,'square',.06);
 people.forEach(o=>{if(!o.dead&&o.g.position.distanceTo(hero.position.copy(driving.group.position))<25)o.scared=4;});};
jumpBtn.onpointerdown=e=>{e.preventDefault();jump();};hornBtn.onpointerdown=e=>{e.preventDefault();horn();};
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code=='Space'){e.preventDefault();jump();}if(e.code=='KeyG')horn();});

/* progress is saved in this browser */
try{const d=JSON.parse(localStorage.getItem('cityWalkSave'));if(d){money=d.money;d.guns.forEach(i=>guns[i]&&(guns[i].owned=true));d.clothes.forEach(i=>clothes[i]&&(clothes[i].owned=true));wallet.innerHTML='Wallet: $'+money;}}catch(e){}
const save=()=>{try{localStorage.setItem('cityWalkSave',JSON.stringify({money,guns:guns.flatMap((w,i)=>w.owned?[i]:[]),clothes:clothes.flatMap((c,i)=>c.owned?[i]:[])}));}catch(e){}};
setInterval(save,3000);addEventListener('pagehide',save);

const extraRender=renderer.render;let t3=performance.now();
renderer.render=(s,cam)=>{const now=performance.now(),dt=Math.min((now-t3)/1000,.05);t3=now;const p=hero.position,me=driving?driving.group.position:p;
 if(driving){p.y=0;vy=0;}else if(vy||p.y>0){vy-=30*dt;p.y=Math.max(0,p.y+vy*dt);if(!p.y)vy=0;if(aiming)cam.position.y+=p.y;}
 jumpBtn.style.display=driving?'none':'block';hornBtn.style.display=driving?'block':'none';
 coins.forEach(c=>{if(c.wait>0){c.wait-=dt;c.g.visible=c.wait<=0;return;}c.g.rotation.y+=dt*3;
  if(Math.hypot(c.g.position.x-me.x,c.g.position.z-me.z)<(driving?4:2)){c.wait=60;c.g.visible=false;found++;beep(900,.2,'sine',.1,1800);
   addMoney(found%10?15:215,found%10?'+$15 coin':'+$215, 10 coins bonus!');}});
 extraRender(s,cam);};

/* ========== cool places on the map ========== */
const taken=[[HX,HZ,45],[0,366,110],[gx,gz,30],[sx2,sz2,15]];
function spot(rad,ax,az){for(let d=0;d<560;d+=8)for(let a=0;a<6.28;a+=.25){const x=ax+Math.cos(a)*d,z=az+Math.sin(a)*d;
 if(Math.abs(x)>580||Math.abs(z)>440||taken.some(t=>Math.hypot(x-t[0],z-t[1])<t[2]+rad))continue;let ok=true;
 for(let u=-rad;u<=rad&&ok;u+=3)for(let v=-rad;v<=rad&&ok;v+=3)if(blocked(x+u,z+v,1)||at(used,(x+u)/S+768,(z+v)/S+512)||outer.some(o=>Math.abs(x+u-o[0])<o[2]/2&&Math.abs(z+v-o[1])<o[3]/2))ok=false;
 if(ok){taken.push([x,z,rad]);return[x,z];}}return null;}
const group=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);return g;};
const hues=['#ff4f9e','#29c5ff','#ffd21f','#57d36b','#b86bff','#ff7a2f'];

/* ferris wheel */
let wheel=null;const cabins=[],fair=spot(9,0,200);
if(fair){const [x,z]=fair,g=group(x,z);for(const s of[-1,1])for(const t of[-1,1])part(g,.8,20,.8,'#e8ecf2',s*5,9,t*2.5).rotation.z=s*.28;
 wheel=new THREE.Group();wheel.position.y=18;g.add(wheel);add(new THREE.TorusGeometry(14,.35,8,48),phong('#ffffff'),0,0,0,wheel);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;part(wheel,.2,14,.2,'#cfd6de',Math.sin(a)*7,Math.cos(a)*7,0).rotation.z=-a;
  const c=new THREE.Group();c.position.set(Math.sin(a)*14,Math.cos(a)*14,0);wheel.add(c);part(c,2.4,2,2,hues[i%6],0,-1.2,0);cabins.push(c);}
 solidAt(x,z,14,7);sign3('FUN FAIR',x,35,z,14);}

/* fountain */
const drops=[],pond=spot(8,-60,60);
if(pond){const [x,z]=pond,g=group(x,z),stone2=phong('#d9d4c7'),aqua=phong('#49b6e8');add(cyl(7,7.4,1.2,32),stone2,0,.6,0,g);add(cyl(6.3,6.3,.2,32),aqua,0,1.3,0,g);add(cyl(.8,1,4,12),stone2,0,3,0,g);
 for(let i=0;i<60;i++)drops.push(add(ball(.16),aqua,0,5,0,g));solidAt(x,z,14,14);}

/* ice cream stand: heals you */
const ice=spot(5,40,-50),iceBtn=ui('🍦 Ice cream $5','left:50%;transform:translateX(-50%);bottom:260px;background:#ff4f9e;display:none');
if(ice){const [x,z]=ice,g=group(x,z);part(g,5,2.6,3,'#fff1c9',0,1.3,0);for(let i=0;i<5;i++)part(g,1.2,.3,4,i%2?'#fff':'#ff4f9e',i*1.2-2.4,5,0);
 for(const s of[-2.6,2.6])part(g,.2,5,.2,'#888',s,2.5,1);add(ball(.9),phong('#ffb3d1'),0,6.3,0,g);add(new THREE.ConeGeometry(.7,1.8,10),phong('#c98e4a'),0,4.9,0,g).rotation.x=Math.PI;solidAt(x,z,5,3);}
iceBtn.onclick=()=>{if(hp<100&&pay(5)){hp=100;beep(700,.3,'sine',.1,1200);}};

/* hot air balloons and night fireworks */
const balloons=[0,1,2,3,4].map(i=>{const g=new THREE.Group();scene.add(g);add(ball(7),phong(hues[i]),0,0,0,g).scale.y=1.2;add(cyl(5,5,1.4,14),phong('#fff'),0,-2,0,g).scale.set(1.3,1,1.3);part(g,2.4,1.8,2.4,'#8a5a2b',0,-12,0);return{g,a:i*1.26,r:rnd(90,260),y:rnd(55,85)};});
const sparks=[];let boom=3;

/* taxi can drive you to the fair */
if(fair){const b=document.createElement('button');b.textContent='Fun fair $10';b.style.cssText='display:block;margin:3px;padding:8px;width:130px';taxiUI.appendChild(b);
 b.onclick=()=>{if(driving||ride>0||!pay(10))return;taxiUI.style.display='none';ride=2.5;cab.to=[fair[0],fair[1]+12];cab.group.visible=true;cab.group.position.set(hero.position.x+5,0,hero.position.z);};}

const mapRender=renderer.render;let t4=performance.now();
renderer.render=(s,cam)=>{const now=performance.now(),dt=Math.min((now-t4)/1000,.05);t4=now;
 if(wheel){wheel.rotation.z+=dt*.25;cabins.forEach(c=>c.rotation.z=-wheel.rotation.z);}
 drops.forEach((d,i)=>{const u=(time*.8+i/60*3.7)%1,a=i*2.4;d.position.set(Math.cos(a)*u*5,5+u*5-u*u*9,Math.sin(a)*u*5);});
 balloons.forEach(b=>{b.a+=dt*.02;b.g.position.set(Math.cos(b.a)*b.r,b.y+Math.sin(time*.5+b.a)*3,Math.sin(b.a)*b.r);});
 if(night>.6&&(boom-=dt)<0){boom=rnd(1,3);const [x,z]=fair||[0,0],y=rnd(45,70),m=new THREE.MeshBasicMaterial({color:pick(hues),fog:false}),geo=ball(.45),ox=x+rnd(-30,30);
  for(let i=0;i<40;i++){const a=rnd(0,7),e=rnd(-1,1),r=Math.sqrt(1-e*e)*14,o=new THREE.Mesh(geo,m);o.position.set(ox,y,z);scene.add(o);sparks.push({o,v:new THREE.Vector3(Math.cos(a)*r,e*14,Math.sin(a)*r),life:1.5});}}
 for(let i=sparks.length;i--;){const k=sparks[i];k.v.y-=6*dt;k.o.position.addScaledVector(k.v,dt);if((k.life-=dt)<=0){scene.remove(k.o);sparks.splice(i,1);}}
 iceBtn.style.display=ice&&!driving&&Math.hypot(hero.position.x-ice[0],hero.position.z-ice[1])<9?'block':'none';
 mapRender(s,cam);
 if(!aiming)for(const [p,c] of[[fair,'#b86bff'],[ice,'#ff4f9e'],[pond,'#29c5ff']])if(p){mm.fillStyle=c;mm.fillRect((p[0]+EX)*96/EX-3,(p[1]+EZ)*64/EZ-3,6,6);}};
