import * as THREE from './vendor/three.module.min.js';

const stage=document.querySelector('#hermes');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
start().catch(error=>console.warn('Hermes mesh unavailable',error));

async function start(){
  const response=await fetch('./public/models/hermes-ludovisi-bust.bin');
  if(!response.ok) throw Error('Mesh download failed');
  const vertices=new Float32Array(await response.arrayBuffer());
  if(!vertices.length || vertices.length%9) throw Error('Invalid mesh');
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(vertices,3));
  geometry.center();
  geometry.computeVertexNormals();
  const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:0xf5f3ef,roughness:.75,side:THREE.DoubleSide}));
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.15;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(32,1,.1,300);
  const light=new THREE.DirectionalLight(0xfff6e8,3);
  light.position.set(24,28,30);
  const rim=new THREE.DirectionalLight(0xc5def9,1.2);
  rim.position.set(-22,18,-25);
  scene.add(mesh,light,rim,new THREE.HemisphereLight(0xf5f8ff,0x7b8790,1.45));
  let pitch=0,yaw=0,frame=0,drag;
  function requestDraw(){
    if(!frame)frame=requestAnimationFrame(draw);
  }
  function draw(){
    frame=0;
    const ease=drag||motion.matches?1:.18;
    mesh.rotation.x+=(pitch-mesh.rotation.x)*ease;
    mesh.rotation.y+=(yaw-mesh.rotation.y)*ease;
    renderer.render(scene,camera);
    if(Math.abs(pitch-mesh.rotation.x)+Math.abs(yaw-mesh.rotation.y)>.001)requestDraw();
  }
  function resize(){
    const {clientWidth:width,clientHeight:height}=stage;
    if(!width||!height)return;
    camera.aspect=width/height;
    camera.position.z=Math.max(59,76/camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    requestDraw();
  }
  const fallback=stage.querySelector('.bust-turn');
  const observer=new ResizeObserver(resize);
  resize();
  renderer.render(scene,camera);
  stage.append(renderer.domElement);
  fallback.hidden=true;
  observer.observe(stage);
  renderer.domElement.addEventListener('webglcontextlost',()=>{
    observer.disconnect();
    renderer.domElement.hidden=true;
    fallback.hidden=false;
  });
  stage.addEventListener('pointerdown',event=>{
    if(drag||event.button!==0)return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY};
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch'&&event.pointerId!==drag?.id)return;
    const box=stage.getBoundingClientRect();
    light.position.set(((event.clientX-box.left)/box.width-.5)*85,(.5-(event.clientY-box.top)/box.height)*65,27);
    if(event.pointerId===drag?.id){
      yaw=THREE.MathUtils.clamp((event.clientX-drag.x)/180,-.75,.75);
      pitch=THREE.MathUtils.clamp((event.clientY-drag.y)/260,-.26,.26);
    }
    requestDraw();
  });
  stage.addEventListener('pointerleave',()=>{
    light.position.set(24,28,30);
    requestDraw();
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,event=>{
    if(event.pointerId!==drag?.id)return;
    drag=undefined;
    stage.classList.remove('is-dragging');
    pitch=yaw=0;
    requestDraw();
  });
}
