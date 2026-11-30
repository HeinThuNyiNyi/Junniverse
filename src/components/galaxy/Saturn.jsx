import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import './Saturn.css';

const destinations = [
  { label: 'ABOUT', route: '/about', color: '#23D5E8' },
  { label: 'PORTFOLIO', route: '/portfolio', color: '#AE85FF' },
  { label: 'CONTACT', route: '/contact', color: '#78A8FF' },
];
const radius = 4.65;
const tilt = new THREE.Euler(0, 0, Math.PI / 7);
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Seamless procedural atmospheric texture.
function planetTexture() {
  const c = document.createElement('canvas');
  c.width = 2048; c.height = 1024;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(c.width, c.height);
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      const u = x / c.width * Math.PI * 2;
      const v = y / c.height;
      const warp = Math.sin(u*3 + v*19)*2 + Math.sin(u*7-v*31)*0.7;
      const band = 0.45 + 0.18*Math.sin(v*83+warp) + 0.11*Math.sin(v*190+warp*2) + 0.08*Math.sin(v*420+Math.sin(u*11)*2);
      const cloud = 0.12*Math.sin(u*5+v*53) + 0.09*Math.cos(u*13-v*80);
      const a = Math.max(0, Math.min(1, band+cloud));
      const purple = Math.pow(Math.max(0, Math.sin(v*22+u)), 3);
      const i = (y*c.width+x)*4;
      img.data[i] = 8 + a*67 + purple*25;
      img.data[i+1] = 21 + a*105;
      img.data[i+2] = 53 + a*172;
      img.data[i+3] = 255;
    }
  }
  ctx.putImageData(img,0,0);
  const t = new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t;
}

// Continuous ring texture with radial ice and dust bands.
function ringTexture() {
  const c=document.createElement('canvas'); c.width=1024; c.height=1;
  const ctx=c.getContext('2d');
  for(let i=0;i<1024;i++) {
    const r=i/1023;
    const bands=0.55+0.18*Math.sin(r*190)+0.12*Math.sin(r*530)+0.07*Math.cos(r*1100);
    const gap=(r>0.60&&r<0.65)?0.10:1;
    const edge=Math.min(1,r*35,(1-r)*30);
    ctx.fillStyle=`rgba(${Math.round(120+bands*90)},${Math.round(137+bands*85)},245,${Math.max(0,bands*gap*edge)})`;
    ctx.fillRect(i,0,1,1);
  }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t;
}

function Planet() {
  const ref=useRef();
  const texture=useMemo(planetTexture,[]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  useFrame((_,dt)=>{if(ref.current&&!reduced()) ref.current.rotation.y+=Math.min(dt,.05)*.38;});
  return <>
    <mesh ref={ref} scale={[1,.93,1]}>
      <sphereGeometry args={[2.1,96,64]}/>
      <meshStandardMaterial map={texture} roughness={.92}/>
    </mesh>
    <mesh scale={[1.025,.954,1.025]}>
      <sphereGeometry args={[2.1,64,48]}/>
      <meshBasicMaterial color="#548CFF" transparent opacity={.17} side={THREE.BackSide} depthWrite={false} blending={THREE.AdditiveBlending}/>
    </mesh>
  </>;
}

function Rings(){
  const texture=useMemo(ringTexture,[]);
  const geometry=useMemo(()=>{
    const g=new THREE.RingGeometry(2.48,4.25,256,64);
    const p=g.attributes.position, uv=g.attributes.uv;
    for(let i=0;i<p.count;i++) uv.setXY(i,(Math.hypot(p.getX(i),p.getY(i))-2.48)/(4.25-2.48),.5);
    uv.needsUpdate=true;return g;
  },[]);
  useEffect(()=>()=>{texture.dispose();geometry.dispose();},[texture,geometry]);
  return <mesh geometry={geometry} rotation={[-Math.PI/2,0,0]}>
    <meshStandardMaterial map={texture} emissive="#8877FF" emissiveIntensity={.16} side={THREE.DoubleSide} transparent depthWrite={false} roughness={.85}/>
  </mesh>;
}

function Dust(){
  const ref=useRef();
  const positions=useMemo(()=>{
    const a=new Float32Array(1000*3);
    for(let i=0;i<1000;i++){
      const angle=i*2.399963; const r=2.5+((i*73)%1000)/1000*1.85;
      a[i*3]=Math.cos(angle)*r; a[i*3+1]=Math.sin(i*19)*.045; a[i*3+2]=Math.sin(angle)*r;
    }return a;
  },[]);
  useFrame((_,dt)=>{if(ref.current&&!reduced())ref.current.rotation.y+=dt*.035;});
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#C9D6FF" size={.018} transparent opacity={.6} depthWrite={false}/></points>;
}

// Project moon positions into a separate HTML overlay. This avoids Drei Html occlusion issues.
function Orbits({labels,paused}){
  const moons=useRef([]), angle=useRef(0);
  const world=useMemo(()=>new THREE.Vector3(),[]);
  const projected=useMemo(()=>new THREE.Vector3(),[]);
  useFrame(({camera,size},dt)=>{
    const distance=Math.max(15,17/Math.max(size.width/size.height,.1));
    camera.position.set(0,distance/3,distance);camera.lookAt(0,0,0);camera.updateMatrixWorld();
    if(!paused.current&&!reduced())angle.current+=Math.min(dt,.05)*.25;
    destinations.forEach((_,i)=>{
      const a=angle.current+i*Math.PI*2/3;
      const x=Math.cos(a)*radius,z=Math.sin(a)*radius;
      moons.current[i]?.position.set(x,0,z);
      world.set(x,0,z).applyEuler(tilt);
      projected.copy(world).project(camera);
      const el=labels.current[i]; if(!el)return;
      const px=(projected.x+1)*size.width/2,py=(1-projected.y)*size.height/2;
      const half=el.offsetWidth/2+4;
      el.style.left=`${Math.max(half,Math.min(size.width-half,px))}px`;
      el.style.top=`${Math.max(22,Math.min(size.height-22,py-29))}px`;
      el.style.opacity='1';
    });
  });
  return <>{destinations.map((d,i)=><mesh key={d.route} ref={el=>{moons.current[i]=el;}}>
    <sphereGeometry args={[.22,32,32]}/><meshStandardMaterial color={d.color} emissive={d.color} emissiveIntensity={.45} roughness={.6}/>
  </mesh>)}</>;
}

export default function Saturn(){
  const navigate=useNavigate(),labels=useRef([]),paused=useRef(false);
  return <div className="saturn-scene">
    <Canvas camera={{position:[0,5,15],fov:35,near:.1,far:100}} dpr={[1,1.5]} frameloop="always" gl={{alpha:true,antialias:true}}>
      <ambientLight intensity={.28}/>
      <directionalLight position={[-5,7,6]} intensity={2.4} color="#D7E7FF"/>
      <directionalLight position={[5,-2,-4]} intensity={1.4} color="#9670FF"/>
      <group rotation={tilt}>
        <Planet/><Rings/><Dust/>
        <mesh rotation={[-Math.PI/2,0,0]}><ringGeometry args={[4.64,4.655,192]}/><meshBasicMaterial color="#789CFF" transparent opacity={.25} side={THREE.DoubleSide} depthWrite={false}/></mesh>
        <Orbits labels={labels} paused={paused}/>
      </group>
    </Canvas>
    <div className="saturn-label-layer">
      {destinations.map((d,i)=><button key={d.route} ref={el=>{labels.current[i]=el;}} type="button" className="saturn-navigation-card" style={{'--planet-color':d.color}} onPointerEnter={()=>{paused.current=true;}} onPointerLeave={()=>{paused.current=false;}} onFocus={()=>{paused.current=true;}} onBlur={()=>{paused.current=false;}} onClick={()=>navigate(d.route)}><span className="saturn-nav-dot"/>{d.label}</button>)}
    </div>
  </div>;
}
