// Theme button, and the easter egg at the foot of About (_includes/egg.html).
const root=document.documentElement,btn=document.querySelector('.theme');
const sync=()=>btn.setAttribute('aria-pressed',root.dataset.theme==='dark');sync();
btn.addEventListener('click',()=>{const d=root.dataset.theme!=='dark';d?root.dataset.theme='dark':delete root.dataset.theme;localStorage.theme=d?'dark':'light';sync()});

// Hidden at the foot of About: the bottom line is a potential, and the ball rests in it.
const bump=(x,y,a,b,s,t)=>Math.exp(-(((x-a)/s)**2+((y-b)/t)**2)/2);
const E=(x,y)=>.55+.9*(y-.5)**2-.62*bump(x,y,.2,.56,.085,.2)-.36*bump(x,y,.475,.42,.07,.17)+.12*bump(x,y,.335,.5,.045,.4)+.2*bump(x,y,.63,.45,.06,.45)-bump(0,y,0,.5,1,.3)/(1+Math.exp(-(x-.86)/.07));
const grad=(x,y,h=1e-3)=>[(E(x+h,y)-E(x-h,y))/(2*h),(E(x,y+h)-E(x,y-h))/(2*h)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),DT=1/120;
const egg=document.querySelector('.egg');
if(egg){
const push=egg.querySelector('.well button'),map=egg.querySelector('.map'),cv=egg.querySelector('canvas'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,H=0,k=1,lines=[],n=null,trail=[],raf=0,last=0,wait=0;
const contour=level=>{const p=new Path2D,I=Math.ceil(W/6),J=Math.ceil(H/6);const v=[];for(let j=0;j<=J;j++)for(let i=0;i<=I;i++)v.push(E(i/I,j/J)-level);const at=(i,j)=>v[j*(I+1)+i];
 for(let j=0;j<J;j++)for(let i=0;i<I;i++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],cut=[];for(let e=0;e<4;e++){const A=q[e],B=q[(e+1)%4],a=at(...A),b=at(...B);if(a<0!==b<0){const t=a/(a-b);cut.push([(A[0]+(B[0]-A[0])*t)/I*W,(A[1]+(B[1]-A[1])*t)/J*H])}}for(let e=0;e+1<cut.length;e+=2){p.moveTo(...cut[e]);p.lineTo(...cut[e+1])}}return p};
const oval=(e,r)=>{const P=[];let A=0;for(let i=0;i<72;i++){const t=i/72*2*Math.PI,q=e*e*Math.cos(2*t)+Math.sqrt(1-e**4*Math.sin(2*t)**2);A+=q/72;P.push([Math.sqrt(q)*Math.cos(t),Math.sqrt(q)*Math.sin(t)])}const s=r/Math.sqrt(A);return P.map(([x,y])=>[x*s,y*s])};
const draw=()=>{const st=getComputedStyle(egg);c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);c.strokeStyle=st.color;c.lineWidth=1;lines.forEach((p,i)=>{c.globalAlpha=.42-.28*i/lines.length;c.stroke(p)});
 if(!n)return;c.fillStyle=c.strokeStyle=st.getPropertyValue('--ball').trim();const x=n.x*W,y=n.y*H,R=9;
 if(trail.length>1){c.globalAlpha=.5*(1-n.split);c.beginPath();trail.forEach(([a,b])=>c.lineTo(a*W,b*H));c.stroke()}
 c.globalAlpha=1-n.split;
 if(n.split>0){for(const s of[-1,1]){c.beginPath();c.arc(x+s*R*(.95+2.6*n.split),y,R/Math.SQRT2,0,7);c.fill()}}
 else{c.beginPath();oval(clamp(.1+.95*n.x+.12*Math.sin(n.age*16)*Math.exp(-n.age*1.6),0,.985),R).forEach(([a,b])=>c.lineTo(x+a,y+b));c.fill()}
 c.globalAlpha=1};
const put=(x,y)=>{n={x,y,vx:0,vy:0,age:0,split:0};trail=[]};
const step=()=>{n.age+=DT;if(n.split>0||n.x>.9){n.split+=DT/1.1;if(n.split<1)return true;put(.2,.55);return false}
 const[a,b]=grad(n.x,n.y);n.vx+=(-.9*a-2.2*n.vx)*DT;n.vy+=(-2.7*b-2.2*n.vy)*DT;n.x=Math.max(.02,n.x+n.vx*DT);n.y=clamp(n.y+n.vy*DT,.06,.94);trail.push([n.x,n.y]);return n.age<1||Math.hypot(n.vx,n.vy)>.004||Math.hypot(a,b)>.03};
const tick=t=>{let go=true;const s=clamp(Math.round((t-last)/1000/DT),1,6);last=t;for(let i=0;i<s&&go;i++)go=step();draw();raf=go?requestAnimationFrame(tick):0};
// The ball rolls even with reduced motion on: it is small, and only moves when asked to.
const stop=()=>{clearTimeout(wait);cancelAnimationFrame(raf);raf=0};
const drop=(x,y,after=0)=>{stop();put(clamp(x,.02,.98),clamp(y,.06,.94));draw();wait=setTimeout(()=>{last=performance.now();raf=requestAnimationFrame(tick)},after)};
const size=()=>{const b=cv.getBoundingClientRect();if(!b.width)return;k=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;cv.width=W*k;cv.height=H*k;lines=Array.from({length:14},(_,i)=>contour(-.3+i*.085));draw()};
new ResizeObserver(size).observe(cv);new MutationObserver(()=>setTimeout(draw,320)).observe(root,{attributes:true});
cv.addEventListener('click',e=>{const b=cv.getBoundingClientRect();drop((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)});
const toggle=open=>{egg.classList.toggle('open',open);map.inert=!open;push.setAttribute('aria-expanded',open);if(open){size();drop(.27,.08,still.matches?300:800);setTimeout(()=>egg.scrollIntoView({block:'end',behavior:still.matches?'auto':'smooth'}),still.matches?0:350)}else{stop();push.focus({preventScroll:true})}};
push.addEventListener('click',()=>toggle(!egg.classList.contains('open')));egg.querySelector('.back').addEventListener('click',()=>toggle(false));addEventListener('keydown',e=>e.key==='Escape'&&egg.classList.contains('open')&&toggle(false));
}
