import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';

const mount = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ba18e);
scene.fog = new THREE.Fog(0x9ba18e, 22, 68);
const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, .1, 120);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
mount.appendChild(renderer.domElement);

const world = new THREE.Group(); scene.add(world);
const mats = {};
function mat(name,color,roughness=.88){return mats[name] ||= new THREE.MeshStandardMaterial({color,roughness});}
function box(parent,name,x,y,z,w,h,d,material,cast=true){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.name=name;mesh.position.set(x,y,z);mesh.castShadow=cast;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function sphere(parent,x,y,z,r,material,segments=14){const m=new THREE.Mesh(new THREE.SphereGeometry(r,segments,Math.max(8,segments-2)),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,x,y,z,rt,rb,h,material,segments=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,segments),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function makeRoom(){
 const floor=mat('oak',0x78684f), wall=mat('plaster',0xc3b99f), dark=mat('wood',0x40382c), trim=mat('trim',0x5c4935), stone=mat('stone',0x77786c);
 box(world,'floor',0,-.18,0,30,.35,24,floor,false);
 // Large open-front mansion room; walls and ceiling frame the playable space.
 box(world,'back wall',0,4,-12,30,8,.5,wall,false);
 box(world,'left wall',-15,4,0,.5,8,24,wall,false);
 box(world,'right wall',15,4,0,.5,8,24,wall,false);
 box(world,'ceiling',0,8.1,0,30,.25,24,mat('ceiling',0x665d4e),false);
 for(let x=-13;x<=13;x+=4){box(world,'wall pilaster',x,4,-11.68,.22,7.7,.22,trim);box(world,'cornice',x,7.55,-11.55,3.8,.22,.45,trim);}
 // Wainscoting and floor boards
 box(world,'back wainscot',0,1,-11.69,29,1.8,.12,trim,false);
 for(let z=-10.5;z<11;z+=1.5)box(world,'floor seam',0,.002,z,29,.012,.018,mat('seam',0x594c3b),false);
 // Windows with warm daylight
 for(let x of [-10,-5,5,10]){
  box(world,'window dark frame',x,4.7,-11.55,2.2,3.2,.16,dark);
  box(world,'window glass',x,4.7,-11.43,1.85,2.85,.05,mat('glass',0x82968d));
  box(world,'window mullion',x,4.7,-11.37,.08,2.9,.08,trim);
  box(world,'window crossbar',x,4.7,-11.35,1.9,.08,.08,trim);
 }
 // Rug
 box(world,'rug',0,.02,0,9,.07,6,mat('rug',0x777052),false);
 box(world,'rug inset',0,.065,0,8.5,.025,5.5,mat('rug2',0x8b8061),false);
 // Fireplace
 box(world,'fireplace body',0,1.6,-11.55,4.2,3.2,.7,stone);
 box(world,'fireplace opening',0,1.15,-11.12,2.2,1.6,.08,mat('fireblack',0x191b18));
 box(world,'mantel',0,3.35,-11.1,4.8,.25,1,trim);
 for(let x of [-1.4,1.4])box(world,'fireplace column',x,1.8,-11.08,.32,2.3,.5,trim);
 // Sofa, chairs and coffee table
 const sofa=mat('sofa',0x69715a), cushion=mat('cushion',0x858a70);
 box(world,'sofa base',-5,.65,-2,5.4,.75,1.8,dark);
 box(world,'sofa seat',-5,1.12,-2,5.1,.38,1.65,sofa);
 box(world,'sofa back',-5,1.75,-2.72,5.3,1.25,.42,sofa);
 for(let x of [-7,-5.8,-4.2,-3])box(world,'sofa cushion',x,1.38,-2,1.1,.18,1.3,cushion);
 for(let x of [-7.35,-2.65])box(world,'sofa arm',x,1.15,-2,.45,1.05,1.9,dark);
 box(world,'coffee table top',0,1.05,-1,3.8,.18,1.8,trim);
 for(let x of [-1.5,1.5])for(let z of [-.6,.6])box(world,'table leg',x,.53,z-.4,.15,1,.15,dark);
 box(world,'books stack',-1.05,1.22,-1.1,.65,.18,.8,mat('bookred',0x8c5140));
 box(world,'books stack',-.95,1.38,-1.1,.55,.14,.72,mat('bookgreen',0x59664b));
 // Armchairs
 for(const x of [5.2,8.4]){
  box(world,'chair seat',x,.85,-1,2,.35,2,mat('chair',0x8a6549));
  box(world,'chair back',x,1.65,-1.8,2,1.5,.3,mat('chairback',0x79563f));
  for(const dx of [-.85,.85])box(world,'chair arm',x+dx,1.2,-1,.25,.7,1.8,trim);
  for(const dx of [-.75,.75])for(const dz of [-.7,.7])box(world,'chair foot',x+dx,.35,-1+dz,.12,.7,.12,dark);
 }
 // Bookcases along side walls
 for(const z of [-7,-2,3,8]){
  box(world,'bookcase',-14.55,3.1,z, .55,6,3.2,dark);
  for(let y=1;y<5.8;y+=1.35)box(world,'bookshelf',-14.15,y,z,.35,.12,3,trim);
  for(let i=0;i<8;i++){const colors=[0x8a5541,0x657253,0x9b8764,0x4c5b60];box(world,'book',-14.05,1.8+Math.floor(i/4)*1.35,z-1.2+(i%4)*.6,.2,.75,.35,mat('book'+i,colors[i%4]));}
 }
 // Plants and decorative urns
 for(const [x,z] of [[-11,6],[11,7],[-8,-8],[12,-7]]){
  cylinder(world,x,.5,z,.7,.85,1,mat('pot',0x66513e));
  for(let i=0;i<7;i++){const a=i*Math.PI*2/7;sphere(world,x+Math.cos(a)*.5,1.6+Math.sin(i)*.2,z+Math.sin(a)*.5,.55,mat('leaf'+i,0x526447));}
  cylinder(world,x,1.55,z,.08,.12,1.2,mat('stem',0x3d5237));
 }
 // Side tables, lamps and scattered props
 for(const [x,z] of [[-8,-2],[8,2]]){
  cylinder(world,x,.65,z,.8,.8,.18,trim);
  cylinder(world,x,.3,z,.12,.16,.7,dark);
  cylinder(world,x,1.35,z,.55,.22,.65,mat('shade',0xb7a47c));
 }
 for(let i=0;i<10;i++){const x=-12+(i%5)*5.8,z=8+(Math.floor(i/5))*1.2;box(world,'loose floorboard',x,.035,z,1.1,.06,.24,mat('board'+i,0x66583f));}
 // Doorway and glimpse of overgrown courtyard
 box(world,'door frame left',-3.4,2.2,-11.5,.22,4.4,.35,dark);
 box(world,'door frame right',3.4,2.2,-11.5,.22,4.4,.35,dark);
 box(world,'door lintel',0,4.35,-11.5,6.8,.25,.4,dark);
 // Exterior courtyard visible beyond the room
 const yard=new THREE.Group();world.add(yard);
 box(yard,'courtyard ground',0,-.05,-25,24,.2,13,mat('grass',0x657354),false);
 for(let i=0;i<18;i++){const x=-11+(i%9)*2.7,z=-20-Math.floor(i/9)*4;sphere(yard,x,.5,z,.8,mat('bush'+i,0x526747));}
 cylinder(yard,0,.15,-24,2.1,2.5,.3,mat('fountain',0x777d75),24);
 cylinder(yard,0,.7,-24,.25,.35,.9,mat('fountain2',0x999c8d),16);
 // Architectural beams
 for(let x of [-14,-7,0,7,14])box(world,'ceiling beam',x,7.8,0,.2,.35,24,dark);
}
makeRoom();

// Warm afternoon lighting with restrained shadows for performance.
scene.add(new THREE.HemisphereLight(0xe6e5d0,0x565443,2.0));
const sun=new THREE.DirectionalLight(0xffe5bd,3.0);sun.position.set(-8,15,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-22;sun.shadow.camera.right=22;sun.shadow.camera.top=22;sun.shadow.camera.bottom=-22;scene.add(sun);
const fill=new THREE.DirectionalLight(0xc1d5c4,1.1);fill.position.set(10,8,-12);scene.add(fill);

// Player model: intentionally stylized and readable, with a paintable canvas texture.
const paintCanvas=document.createElement('canvas');paintCanvas.width=512;paintCanvas.height=512;
const paintCtx=paintCanvas.getContext('2d');paintCtx.fillStyle='#758064';paintCtx.fillRect(0,0,512,512);
for(let i=0;i<1800;i++){paintCtx.fillStyle=Math.random()>.5?'#ffffff12':'#10151012';paintCtx.beginPath();paintCtx.arc(Math.random()*512,Math.random()*512,Math.random()*3+.5,0,Math.PI*2);paintCtx.fill();}
const paintTexture=new THREE.CanvasTexture(paintCanvas);paintTexture.colorSpace=THREE.SRGBColorSpace;
const bodyMat=new THREE.MeshStandardMaterial({map:paintTexture,roughness:.82});
const player=new THREE.Group();scene.add(player);player.position.set(0,0,5);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.95,5,12),bodyMat);body.position.y=1.25;body.castShadow=true;player.add(body);
const headMat=new THREE.MeshStandardMaterial({color:0xc3a77f,roughness:.8});
const head=sphere(player,0,2.35,0,.42,headMat,16);
const eyeMat=mat('eyes',0x24251f);
for(const x of [-.16,.16])sphere(player,x,2.42,.36,.055,eyeMat,8);
const limbMat=mat('limbs',0x758064);
const limbs=[];
for(const x of [-.32,.32]){
 const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.68,4,8),limbMat);arm.position.set(x,1.35,0);arm.rotation.z=x<0?-.15:.15;player.add(arm);limbs.push(arm);
 const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.68,4,8),limbMat);leg.position.set(x*.75,.42,0);player.add(leg);limbs.push(leg);
}
const playerMeshes=[body,head,...limbs];
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
let selectedColor='#6c7952', brushSize=18, painting=false, started=false, yaw=0, pitch=-.13, velocityY=0, grounded=true;
const keys={};
function paintAt(event){
 const rect=renderer.domElement.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
 raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(playerMeshes,false);
 if(!hits.length)return false;
 const hit=hits[0];
 if(hit.object===body&&hit.uv){
  const x=hit.uv.x*512,y=(1-hit.uv.y)*512;
  paintCtx.fillStyle=selectedColor;paintCtx.beginPath();paintCtx.arc(x,y,brushSize,0,Math.PI*2);paintCtx.fill();
  paintTexture.needsUpdate=true;
 }else if(hit.object===head){headMat.color.set(selectedColor);}
 else {hit.object.material.color.set(selectedColor);}
 return true;
}
renderer.domElement.addEventListener('pointerdown',e=>{if(!started)return;painting=true;paintAt(e);});
renderer.domElement.addEventListener('pointermove',e=>{if(painting)paintAt(e);});
addEventListener('pointerup',()=>painting=false);
document.querySelectorAll('#swatches button').forEach((b,i)=>{if(i===0)b.classList.add('selected');b.addEventListener('click',()=>{document.querySelector('#swatches .selected')?.classList.remove('selected');b.classList.add('selected');selectedColor=b.dataset.color;});});
document.querySelector('#brush').addEventListener('input',e=>{brushSize=+e.target.value;document.querySelector('#brushValue').value=brushSize;});
document.querySelector('#resetPaint').addEventListener('click',()=>{paintCtx.fillStyle='#758064';paintCtx.fillRect(0,0,512,512);paintTexture.needsUpdate=true;headMat.color.set(0xc3a77f);limbs.forEach(l=>l.material.color.set(0x758064));});
document.querySelector('#playBtn').addEventListener('click',()=>{started=true;document.querySelector('#intro').classList.add('hidden');document.querySelector('#paintPanel').classList.add('visible');document.querySelector('#bottomHud').classList.add('visible');document.querySelector('#notice').classList.add('show');renderer.domElement.requestPointerLock?.();setTimeout(()=>document.querySelector('#notice').classList.remove('show'),4200);});
document.querySelector('#helpBtn').addEventListener('click',()=>document.querySelector('#helpModal').classList.add('open'));
document.querySelector('#closeHelp').addEventListener('click',()=>document.querySelector('#helpModal').classList.remove('open'));
document.querySelector('#helpModal').addEventListener('click',e=>{if(e.target.id==='helpModal')e.currentTarget.classList.remove('open');});
renderer.domElement.addEventListener('click',()=>{if(started&&!painting&&document.pointerLockElement!==renderer.domElement)renderer.domElement.requestPointerLock?.();});
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==renderer.domElement)painting=false;});
document.addEventListener('mousemove',e=>{if(started&&document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.0022;pitch=Math.max(-.75,Math.min(.48,pitch-e.movementY*.0018));}});
addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();});
addEventListener('keyup',e=>keys[e.code]=false);

const clock=new THREE.Clock();let walkTime=0;
function update(dt){
 if(started){
  const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
  const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
  const move=new THREE.Vector3();
  if(keys.KeyW||keys.ArrowUp)move.add(forward);
  if(keys.KeyS||keys.ArrowDown)move.sub(forward);
  if(keys.KeyD||keys.ArrowRight)move.add(right);
  if(keys.KeyA||keys.ArrowLeft)move.sub(right);
  const moving=move.lengthSq()>0;
  if(moving){move.normalize();const speed=(keys.ShiftLeft||keys.ShiftRight)?8:4.7;player.position.addScaledVector(move,speed*dt);player.rotation.y=Math.atan2(-move.x,-move.z);walkTime+=dt*9;}
  limbs[0].rotation.x=moving?Math.sin(walkTime)*.65:0;limbs[2].rotation.x=moving?-Math.sin(walkTime)*.65:0;
  if(keys.Space&&grounded){velocityY=6.4;grounded=false;}
  velocityY-=17*dt;player.position.y+=velocityY*dt;
  if(player.position.y<0){player.position.y=0;velocityY=0;grounded=true;}
  player.position.x=THREE.MathUtils.clamp(player.position.x,-13.5,13.5);player.position.z=THREE.MathUtils.clamp(player.position.z,-10.5,10.5);
 }
 const target=new THREE.Vector3(player.position.x,player.position.y+1.45,player.position.z);
 const distance=started?7.3:10.5;
 const offset=new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch)+.12,Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(distance);
 camera.position.lerp(target.clone().add(offset),1-Math.pow(.001,dt));
 camera.lookAt(target);
}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);update(dt);renderer.render(scene,camera);}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));});