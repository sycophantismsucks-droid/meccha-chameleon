import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';
export const MAPS={oldEstate:{id:'oldEstate',name:'The Old Estate',bounds:{x:24,z:22}}};
export function buildOldEstate(scene){
 const root=new THREE.Group();scene.add(root);const M={};
 const mat=(name,color,rough=.86)=>M[name] ||= new THREE.MeshStandardMaterial({color,roughness:rough});
 function box(x,y,z,w,h,d,m,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;root.add(o);return o;}
 function cyl(x,y,z,rt,rb,h,m,n=12){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;root.add(o);return o;}
 function ball(x,y,z,r,m){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),m);o.position.set(x,y,z);o.castShadow=true;root.add(o);return o;}
 function room(cx,cz,w,d,floor,wall){
  box(cx,-.22,cz,w,.4,d,mat(floor,0x76664e),false);
  const t=.32,h=5.5;
  // Four walls; door gaps face the central hall.
  for(const sx of [cx-w/2,cx+w/2]){box(sx,h/2,cz-7,t,h,8,mat(wall,0xc0b69c),false);box(sx,h/2,cz+7,t,h,8,mat(wall,0xc0b69c),false);box(sx,4.95,cz,t,1.3,5.8,mat(wall,0xc0b69c),false);}
  box(cx,h/2,cz-d/2,w,h,t,mat(wall,0xc0b69c),false);
  // open side on the hall-facing side
  box(cx-w*.34,h/2,cz+d/2,w*.32,h,t,mat(wall,0xc0b69c),false);
  box(cx+w*.34,h/2,cz+d/2,w*.32,h,t,mat(wall,0xc0b69c),false);
  box(cx,4.75,cz+d/2,w*.36,1.5,t,mat(wall,0xc0b69c),false);
  box(cx,5.65,cz,w,.25,d,mat('ceiling',0x615746),false);
 }
 // Main hall: open front, rear fireplace, window wall and a large patterned rug.
 box(0,-.22,0,28,.4,22,mat('oak',0x79694f),false);
 for(const x of [-14,14]){box(x,2.8,-7,.35,5.6,8,mat('plaster',0xc6bda6),false);box(x,2.8,7,.35,5.6,8,mat('plaster',0xc6bda6),false);box(x,4.95,0,.35,1.3,5.8,mat('plaster',0xc6bda6),false);}
 box(0,2.8,-11,28,5.6,.35,mat('plaster',0xc6bda6),false);
 box(0,5.7,0,28,.3,22,mat('ceiling',0x615746),false);
 for(let x=-12;x<=12;x+=4){box(x,2.8,-10.75,.18,5.2,.25,mat('trim',0x594632));box(x,5.35,-10.7,3.8,.22,.4,mat('trim',0x594632));}
 for(const x of [-10,-5,5,10]){
  box(x,3.5,-10.77,2.1,3,.15,mat('frame',0x473a2c));
  box(x,3.5,-10.65,1.75,2.65,.05,mat('glass',0x83988e,.25));
  box(x,3.5,-10.6,.07,2.7,.07,mat('frame2',0x473a2c));
  box(x,3.5,-10.59,1.8,.07,.07,mat('frame2',0x473a2c));
 }
 box(0,.02,0,9,.08,6,mat('rug',0x706b4b),false);box(0,.07,0,8.5,.02,5.5,mat('rugEdge',0x9b8a66),false);
 // Fireplace and mantel.
 box(0,1.5,-10.65,4.4,3,.7,mat('stone',0x77786c));box(0,1,-10.25,2.2,1.5,.08,mat('fire',0x1a1b17));box(0,3.15,-10.1,4.9,.25,1,mat('darkwood',0x4a3929));
 // Living-room sofa, chairs and coffee table.
 box(-5,.65,-2,5.2,.8,1.8,mat('sofa',0x69715a));box(-5,1.5,-2.7,5.3,1.4,.35,mat('sofaBack',0x59634d));
 for(const x of [-7,-5.7,-4.3,-3])box(x,1.15,-2,1.15,.28,1.35,mat('cushion',0x929176));
 box(-7.5,1,-2,.4,.9,1.9,mat('darkwood',0x4a3929));box(-2.5,1,-2,.4,.9,1.9,mat('darkwood',0x4a3929));
 box(0,1,-1,3.8,.18,1.8,mat('darkwood',0x4a3929));for(const x of [-1.5,1.5])for(const z of [-.6,.6])box(x,.48,z-.4,.14,.95,.14,mat('darkwood',0x4a3929));
 for(const x of [5,8]){box(x,.8,-1,2,.35,2,mat('chair',0x805f48));box(x,1.5,-1.8,2,1.4,.3,mat('chairBack',0x6b4d3c));}
 // Library wing, left side, connected through a broad opening.
 room(-20,0,12,22,'libraryFloor','libraryWall');
 for(const z of [-8,-3,2,7]){box(-25,2.7,z,.65,5,3,mat('bookcase',0x493a2d));for(let y=.9;y<4.8;y+=1.15)box(-24.62,y,z,.18,.1,2.8,mat('shelf',0x624b34));for(let i=0;i<8;i++)box(-24.5,.9+Math.floor(i/4)*1.15,z-1.1+(i%4)*.55,.18,.72,.28,mat('books'+i,[0x9a5542,0x657253,0xa18a5c,0x4c5b60][i%4]));}
 box(-20,.7,0,3.5,.7,1.4,mat('readingDesk',0x493a2d));box(-20,1.35,-.1,3.5,.18,1.4,mat('deskTop',0x70563b));
 // Kitchen wing, right side, with cabinets, island and dining nook.
 room(20,0,12,22,'kitchenFloor','kitchenWall');
 box(25,1.2,-6,1,2.4,8,mat('cabinet',0x69634e));box(25,2.45,-6,1.2,.18,8,mat('counter',0xb6aa8c));
 for(const z of [-8,-5,-2])box(24.3,1.5,z,.12,.55,.5,mat('drawer',0x42382d));
 box(19,.65,0,4,.3,3,mat('island',0x75624a));box(19,1,0,4,.25,3,mat('counter2',0xb6aa8c));
 for(const x of [17.8,20.2]){cyl(x,.45,4,.12,.12,.8,mat('tableLeg',0x493a2d));box(x,.9,4,.7,.14,.7,mat('chairSeat',0x7a5b42));}
 // Garden terrace south of hall: stone path, hedges, fountain and gazebo.
 box(0,-.22,19,28,.4,14,mat('gardenGround',0x596a4b),false);
 for(let x=-12;x<=12;x+=3){box(x,.04,15,1.4,.12,2.1,mat('pathStone',0x918d7a),false);}
 for(const x of [-12,12])for(let z of [16,20,23])ball(x,.65,z,1.05,mat('hedge'+x+z,0x40563c));
 cyl(0,.15,21,2.1,2.5,.35,mat('fountain',0x7c8178),24);cyl(0,.75,21,.25,.4,1,mat('fountainTop',0xa6a99a),16);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;ball(Math.cos(a)*7,.7,19+Math.sin(a)*4,.8,mat('gardenBush'+i,0x536a43));}
 // Decorative planters, lamps, paintings and book piles.
 for(const [x,z] of [[-11,6],[11,7],[-8,-8],[12,-7],[-23,9],[23,9]]){cyl(x,.45,z,.55,.7,.9,mat('pot',0x66513e));for(let i=0;i<6;i++){const a=i*Math.PI/3;ball(x+Math.cos(a)*.4,1.35,z+Math.sin(a)*.4,.48,mat('leaf'+i,0x526447));}}
 for(const [x,z] of [[-8,-2],[8,2],[-21,-7],[21,-7]]){cyl(x,.55,z,.55,.6,.15,mat('lampBase',0x4b3a2c));cyl(x,1.05,z,.1,.12,.9,mat('lampStem',0x51402f));cyl(x,1.7,z,.42,.18,.55,mat('lampShade',0xb9a77f));}
 // Ceiling beams and exterior wall trim.
 for(let x=-12;x<=12;x+=6)box(x,5.45,0,.2,.3,22,mat('beam',0x493a2d));
 scene.background=new THREE.Color(0x9ba18e);scene.fog=new THREE.Fog(0x9ba18e,45,100);
 return {root,bounds:MAPS.oldEstate.bounds,spawn:{x:0,z:6}};
}
