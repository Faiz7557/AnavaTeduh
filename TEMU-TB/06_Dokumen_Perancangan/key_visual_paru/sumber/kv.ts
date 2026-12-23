import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
type V={flesh:string;flesh2:string;deep:string;septa:string;pig:string;pigAmt:number;septaAmt:number;mott:number;rough:number;coat:number;coatRough:number;sss:number;open:number;expo:number;cart:string;mem:string;art:string;vein:string;bron:string;key:string;env:number};
const VAR:Record<string,V>={
 // 1: paru segar terventilasi, 2: dewasa dengan pigmen karbon, 3: lobus dibuka
 A1:{flesh:"#cf6f68",flesh2:"#eba99c",deep:"#8a2f38",septa:"#9a4348",pig:"#503640",pigAmt:.26,septaAmt:.34,mott:.55,rough:.5,coat:.85,coatRough:.2,sss:.3,open:0,expo:1.0,cart:"#f1e2d6",mem:"#cf8f86",art:"#6f6f9c",vein:"#a8404a",bron:"#ecd3c6",key:"#fff1e6",env:.85},
 A2:{flesh:"#a87b7a",flesh2:"#d6b1a9",deep:"#663a42",septa:"#74494e",pig:"#2c272d",pigAmt:.8,septaAmt:.42,mott:.8,rough:.46,coat:.95,coatRough:.15,sss:.16,open:0,expo:1.0,cart:"#eadfd4",mem:"#b98a82",art:"#6a6888",vein:"#8a3b46",bron:"#e2cfc4",key:"#fffaf4",env:.95},
 A3:{flesh:"#c0635d",flesh2:"#e39f92",deep:"#7a2a33",septa:"#8f3f43",pig:"#46343b",pigAmt:.34,septaAmt:.36,mott:.6,rough:.5,coat:.8,coatRough:.2,sss:.24,open:1,expo:1.0,cart:"#f1e2d6",mem:"#cf8f86",art:"#6f6f9c",vein:"#a8404a",bron:"#f0dccf",key:"#fff1e6",env:.85},
};
const OPEN:Record<string,[number,number,number]>={lobe_R_upper:[-.05,.12,.02],lobe_R_middle:[-.06,-.03,.12],lobe_R_lower:[-.13,-.15,-.08],lobe_L_upper:[.05,.10,.07],lobe_L_lower:[.13,-.14,-.09]};
const N=`
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);float r=0.;for(int k=0;k<8;k++){vec3 o=vec3(float(k&1),float((k>>1)&1),float((k>>2)&1));vec3 w=mix(1.-f,f,o);r+=w.x*w.y*w.z*h3(i+o).x;}return r;}
float fbm(vec3 p){return .5*vn(p)+.25*vn(p*2.03+1.7)+.125*vn(p*4.01+3.1)+.0625*vn(p*8.1+7.);}
vec3 vor(vec3 x){vec3 p=floor(x),f=fract(x);float a=9.,b=9.;vec3 id=vec3(0.);for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(float(i),float(j),float(k));vec3 r=g-f+h3(p+g);float d=dot(r,r);if(d<a){b=a;a=d;id=p+g;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),h3(id).x,sqrt(a));}
`;
function pleura(v:V){
 const m=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:v.rough,clearcoat:v.coat,clearcoatRoughness:v.coatRough,envMapIntensity:v.env,sheen:.25,sheenColor:new THREE.Color("#ffd2c8"),sheenRoughness:.6});
 const c=(h:string)=>({value:new THREE.Color(h)});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uF:c(v.flesh),uF2:c(v.flesh2),uD:c(v.deep),uS:c(v.septa),uP:c(v.pig),uA:{value:new THREE.Vector4(v.pigAmt,v.septaAmt,v.mott,v.sss)}});
  s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nattribute vec3 aBake;varying vec3 vB,vO;").replace("#include <begin_vertex>","#include <begin_vertex>\nvO=position;vB=aBake;");
  s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB,vO;uniform vec3 uF,uF2,uD,uS,uP;uniform vec4 uA;${N}`)
  .replace("#include <color_fragment>",`
  vec3 q=vO+.05*vec3(fbm(vO*7.),fbm(vO*7.+5.),fbm(vO*7.+11.))+.012*vec3(vn(vO*42.),vn(vO*42.+5.),vn(vO*42.+9.));
  vec3 L1=vor(q*10.5), L2=vor(q*37.);
  float big=fbm(vO*3.2), mid=fbm(vO*11.+3.);
  float sW=.035+.05*fbm(vO*6.+9.);
  float sep=(1.-smoothstep(0.,sW,L1.x))*(.35+.65*smoothstep(.3,.62,fbm(vO*5.+20.)));
  float aci=(1.-smoothstep(0.,.16,L2.x))*smoothstep(.35,.6,fbm(vO*8.+13.)); float grain=vn(vO*120.)*.6+vn(vO*240.)*.4;
  float tone=clamp(.5+uA.z*((big-.47)*1.6+(L1.y-.5)*.62+(L2.y-.5)*.22+(mid-.47)*1.1+(grain-.5)*.30),0.,1.);
  vec3 col=mix(uF,uF2,tone);
  float dep=smoothstep(.25,-.75,vO.z)*.55+smoothstep(-.2,-1.,vO.y)*.25;
  col=mix(col,uD,clamp(dep+(.45-big)*.5,0.,.6));
  col=mix(col,uS,sep*uA.y+aci*.16);
  // pigmen antrakotik: mengikuti limfatik septa, tidak merata
  float patchy=smoothstep(.42,.66,fbm(vO*4.2+31.));
  float speck=smoothstep(.60,.74,vn(vO*85.))*smoothstep(.45,.6,fbm(vO*7.+4.));
  float halo=1.-smoothstep(0.,.26,L1.x);
  col=mix(col,uP,clamp((sep*.85+halo*.30)*patchy+speck*.55*patchy,0.,1.)*uA.x);
  float thin=1.-vB.y; col=mix(col,uF2*1.06,thin*.35);
  float ao=mix(.30,1.,smoothstep(0.,.62,vB.x)); 
  col*=mix(uD*1.2+.12,vec3(1.),ao); col=mix(col,uD*.42,vB.z*.55*(1.-float(${v.open})*.8));
  diffuseColor.rgb=col;
  float H=smoothstep(0.,.35,L1.x)*.0011+smoothstep(0.,.35,L2.x)*.00035+vn(vO*95.)*.00035+big*.012;`)
  .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(H)*r1+dFdy(H)*r2));}`)
  .replace("#include <clearcoat_normal_fragment_maps>","#include <clearcoat_normal_fragment_maps>\nclearcoatNormal=normalize(mix(clearcoatNormal,normal,.75));")
  .replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>\nmaterial.clearcoat*=smoothstep(.05,.6,vB.x)*(1.-.6*vB.z);")
  .replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);
  totalEmissiveRadiance+=vec3(1.,.36,.28)*uA.w*((1.-vB.y)*.22+fr*.30)*smoothstep(.1,.7,vB.x);`);
 };
 return m;
}
function env(r:THREE.WebGLRenderer){
 const s=new THREE.Scene();s.background=new THREE.Color("#6d5a58");
 const p=(w:number,h:number,x:number,y:number,z:number,i:number,c="#ffffff")=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 p(5,3,-5,6,4,7);p(1.2,7,7,1,2.5,4.5,"#ffe9e0");p(6,2,0,-6,2,.5,"#ffb9ad");p(3,5,-7,0,-3,2.5,"#fff0ea");
 return new THREE.PMREMGenerator(r).fromScene(s,.035).texture;
}
(window as any).kv=async(id:string,yaw:number,pitch:number,w:number,h:number)=>{
 const v=VAR[id];const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(w,h,false);r.setClearColor(0,0);
 r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=v.expo;r.shadowMap.enabled=true;r.localClippingEnabled=true;
 const s=new THREE.Scene();s.environment=env(r);const g=(await new GLTFLoader().loadAsync("/kv.glb")).scene;
 const mat=(c:string,ro=.42,cc=.6)=>new THREE.MeshPhysicalMaterial({color:c,roughness:ro,clearcoat:cc,clearcoatRoughness:.22,side:2,envMapIntensity:v.env});
 const pl=pleura(v);const M:Record<string,THREE.Material>={trachea:mat(v.mem),trachea_cartilage:mat(v.cart,.38),main_bronchi:mat(v.mem),bronchi_lobar:mat(v.bron),artery:mat(v.art,.35,.8),vein:mat(v.vein,.35,.8)};
 g.traverse(o=>{const m=o as THREE.Mesh;if(!m.isMesh)return;m.castShadow=m.receiveShadow=true;if(m.name.startsWith("lobe")){m.geometry.setAttribute("aBake",m.geometry.getAttribute("color"));m.geometry.deleteAttribute("color");m.material=pl;if(v.open)m.position.set(...OPEN[m.name])}else m.material=M[m.name]});
 const piv=new THREE.Group();piv.add(g);g.position.y=-.2;piv.rotation.set(pitch,yaw,0,"XYZ");s.add(piv);
 const k=new THREE.DirectionalLight(v.key,2.3);k.position.set(-2.6,3.6,4);k.castShadow=true;k.shadow.mapSize.set(4096,4096);Object.assign(k.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.8,near:1,far:10});k.shadow.radius=5;k.shadow.normalBias=.012;s.add(k);
 const rim=new THREE.DirectionalLight("#ffc6bd",1.5);rim.position.set(3.5,1.6,-3);s.add(rim);
 const cam=new THREE.PerspectiveCamera(26,w/h,.1,50);const cy=v.open?-.12:-.09;cam.position.set(0,cy,v.open?5.7:5.45);cam.lookAt(0,cy,0);
 s.updateMatrixWorld(true);const cp=new THREE.Plane(new THREE.Vector3(0,-1,0),1.10).applyMatrix4(g.matrixWorld);for(const n of["trachea"])(M[n] as any).clippingPlanes=[cp];
 const c2=document.createElement("canvas");c2.width=w;c2.height=h;const x=c2.getContext("2d")!;const N=12,acc=new Float32Array(w*h*4);
 for(let i=0;i<N;i++){const a=i*2.39996,q=Math.sqrt((i+.5)/N)*.75;k.position.set(-2.6+Math.cos(a)*q,3.6+Math.sin(a)*q*.7,4+Math.sin(a)*q*.6);cam.setViewOffset(w,h,((i*.618)%1)-.5,((i*.755)%1)-.5,w,h);r.render(s,cam);x.clearRect(0,0,w,h);x.drawImage(r.domElement,0,0);const d=x.getImageData(0,0,w,h).data;for(let p=0;p<d.length;p+=4){const A=d[p+3];acc[p]+=d[p]*A;acc[p+1]+=d[p+1]*A;acc[p+2]+=d[p+2]*A;acc[p+3]+=A}}
 const im=x.createImageData(w,h);for(let p=0;p<acc.length;p+=4){const A=acc[p+3]||1;im.data[p]=acc[p]/A;im.data[p+1]=acc[p+1]/A;im.data[p+2]=acc[p+2]/A;im.data[p+3]=acc[p+3]/N}x.putImageData(im,0,0);
 const u=c2.toDataURL("image/png");r.dispose();r.forceContextLoss();return{u,info:""};
};
