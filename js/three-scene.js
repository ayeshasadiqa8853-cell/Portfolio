(function(){const cv=document.getElementById('scene');if(!cv||!window.THREE)return;
const small=innerWidth<700,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const r=new THREE.WebGLRenderer({canvas:cv,antialias:!small,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,small?1:1.75));
const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(45,1,.1,50);c.position.z=7;
s.add(new THREE.AmbientLight(0x9fd8c0,.5));const l1=new THREE.PointLight(0xc5f36b,2,30);l1.position.set(4,4,5);s.add(l1);const l2=new THREE.PointLight(0x00d6a0,2.5,30);l2.position.set(-5,-2,3);s.add(l2);
const g=new THREE.Group();s.add(g);
g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.2,small?2:4),new THREE.MeshPhysicalMaterial({color:0x00d6a0,metalness:.1,roughness:.08,transparent:true,opacity:.75,clearcoat:1})));
const rings=[];[[2,.03,0],[2.5,.025,1],[3,.02,2]].forEach(([R,t,i])=>{const m=new THREE.Mesh(new THREE.TorusGeometry(R,t,16,small?64:128),new THREE.MeshStandardMaterial({color:i==1?0xc5f36b:0xb7f7d8,metalness:1,roughness:.25}));m.rotation.set(i*1.1,i*.6,0);g.add(m);rings.push(m)});
const n=small?150:450,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*6.28,b=Math.acos(2*Math.random()-1),d=3.2+Math.random()*2;p[i*3]=d*Math.sin(b)*Math.cos(a);p[i*3+1]=d*Math.sin(b)*Math.sin(a);p[i*3+2]=d*Math.cos(b)}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(p,3));const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xb7f7d8,size:.03,transparent:true,opacity:.7}));g.add(pts);
let mx=0,my=0,vis=true;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const rs=()=>{const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()};rs();addEventListener('resize',rs);
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
function f(){requestAnimationFrame(f);if(!vis)return;if(!still){rings.forEach((m,i)=>m.rotation.z+=.002*(i+1));pts.rotation.y+=.0006;g.rotation.y+=(mx*.8-g.rotation.y)*.03;g.rotation.x+=(my*.5-g.rotation.x)*.03}r.render(s,c)}f()})();
