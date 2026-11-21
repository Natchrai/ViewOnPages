(function(){
'use strict';
const canvas=document.getElementById('snowflake-tree');
const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
if(!gl){document.querySelector('.tree-error').hidden=false;return;}
const vertex=`attribute vec3 position;attribute vec3 color;attribute float size;attribute float seed;uniform float yaw;uniform float pitch;uniform float aspect;uniform float zoom;uniform float time;uniform float pixelRatio;uniform float framing;uniform float shiftX;varying vec3 vColor;varying float vAlpha;
void main(){vec3 p=position;float cy=cos(yaw),sy=sin(yaw);p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);float cx=cos(pitch),sx=sin(pitch);p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);float depth=zoom-p.z;float f=2.3;gl_Position=vec4(p.x*f/aspect+shiftX*depth,(p.y+framing)*f,depth-0.2,depth);gl_PointSize=clamp(size*pixelRatio*76.0/depth,1.0,36.0*pixelRatio);vColor=color;vAlpha=(0.74+0.18*sin(time*1.3+seed))*clamp((p.z+4.75)/5.75,.52,1.0);}`;
const fragment=`precision mediump float;uniform sampler2D flake;varying vec3 vColor;varying float vAlpha;void main(){float a=texture2D(flake,gl_PointCoord).a;if(a<.015)discard;gl_FragColor=vec4(vColor,a*vAlpha);}`;
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
try{
const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('Shader linking failed');gl.useProgram(program);
// Six crystalline arms and twelve branches make every particle a real snowflake.
const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=128;const ctx=texCanvas.getContext('2d');ctx.translate(64,64);ctx.strokeStyle='white';ctx.lineWidth=3.75;ctx.lineCap='round';ctx.shadowColor='#c4edff';ctx.shadowBlur=2.75;
for(let arm=0;arm<6;arm++){ctx.save();ctx.rotate(arm*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-48);for(const y of [-22,-34]){ctx.moveTo(0,y);ctx.lineTo(-10,y+9);ctx.moveTo(0,y);ctx.lineTo(10,y+9);}ctx.stroke();ctx.restore();}
const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texCanvas);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const positions=[],colors=[],sizes=[],seeds=[];
const palette=[[.3,.86,1],[.91,.35,.72],[.52,.42,1],[1,.77,.34],[.28,1,.72],[.82,.95,1]];
let randomState=19375;function random(){randomState=(randomState*1664525+1013904223)>>>0;return randomState/4294967296;}
function add(x,y,z,col,size){positions.push(x,y,z);colors.push(...col);sizes.push(size);seeds.push(random()*Math.PI*2);}
// Concentric helical branches form a full volumetric tree from every angle.
const count=innerWidth<600?3550:5700;
for(let i=0;i<count;i++){const t=1-Math.pow(random(),.84),y=-2.65+t*5.65;const envelope=(1-t)*2.05+.045;const branch=1+.12*Math.cos(t*Math.PI*18);const radius=envelope*branch*(.6+.4*Math.sqrt(random()));const a=t*Math.PI*2*11+random()*Math.PI*2;const col=palette[Math.floor((a/6.28+t*4)%palette.length)];add(Math.cos(a)*radius,y,Math.sin(a)*radius,col,.85+random()*1.45);}
// A golden helix threads through the multicolored snowflakes.
for(let i=0;i<450;i++){const t=i/450,a=t*Math.PI*2*6,r=(1-t)*2.21+.08;add(Math.cos(a)*r,-2.6+t*5.55,Math.sin(a)*r,[1,.78,.34],1.25);}
for(let i=0;i<130;i++){const a=random()*6.28,r=random()*.16;add(Math.cos(a)*r,-3+random()*.48,Math.sin(a)*r,[.9,.65,.34],.85);}
// Sparkling five-point star, built from the same snowflake particles.
for(let i=0;i<230;i++){const segment=Math.floor(random()*10),u=random(),a=Math.PI/2+segment*Math.PI/5,b=a+Math.PI/5,r=segment%2?.16:.36,r2=segment%2?.36:.16;add(Math.cos(a)*r*(1-u)+Math.cos(b)*r2*u,3.37+Math.sin(a)*r*(1-u)+Math.sin(b)*r2*u,(random()-.5)*.12,[1,.88,.49],1.3+random()*.4);}
function attribute(name,data,width){const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);const location=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,width,gl.FLOAT,false,0,0);}
attribute('position',positions,3);attribute('color',colors,3);attribute('size',sizes,1);attribute('seed',seeds,1);
const uniforms={};for(const name of ['yaw','pitch','aspect','zoom','time','pixelRatio','framing','shiftX'])uniforms[name]=gl.getUniformLocation(program,name);
gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let auto=!reduced.matches,yaw=0,pitch=0,targetYaw=0,targetPitch=0,hoverX=0,hoverY=0,zoom=13.2,drag=null,last=0,elapsed=0,frame=0;
const toggle=document.getElementById('tree-motion');function label(){toggle.textContent=auto?'회전 멈춤':'회전 재생';toggle.setAttribute('aria-pressed',String(!auto));}label();
function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(uniforms.pixelRatio,dpr);}addEventListener('resize',resize);resize();
canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId){targetYaw+=(e.clientX-drag.x)*.009;targetPitch=Math.max(-1.15,Math.min(1.15,targetPitch+(e.clientY-drag.y)*.006));drag.x=e.clientX;drag.y=e.clientY;}else{hoverX=(e.clientX/innerWidth-.5)*.3;hoverY=(e.clientY/innerHeight-.5)*.16;}});
function release(){drag=null;}canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);canvas.addEventListener('pointerleave',()=>{if(!drag)hoverX=hoverY=0;});
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(10.5,Math.min(19,zoom+e.deltaY*.006));},{passive:false});
canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')targetYaw-=.2;if(e.key==='ArrowRight')targetYaw+=.2;if(e.key==='ArrowUp')targetPitch=Math.max(-1.15,targetPitch-.12);if(e.key==='ArrowDown')targetPitch=Math.min(1.15,targetPitch+.12);if(e.key==='+'||e.key==='=')zoom=Math.max(10.5,zoom-.5);if(e.key==='-')zoom=Math.min(19,zoom+.5);}});
toggle.addEventListener('click',()=>{auto=!auto;label();});document.getElementById('tree-reset').addEventListener('click',()=>{targetYaw=targetPitch=hoverX=hoverY=0;zoom=13.2;});reduced.addEventListener('change',()=>{auto=!reduced.matches;label();});
function render(now){frame=0;const delta=Math.min((now-last)/1000,.05);last=now;const modal=document.querySelector('dialog[open]');if(!modal){if(auto&&!drag)targetYaw+=delta*.12;if(!reduced.matches)elapsed+=delta;const smoothing=1-Math.exp(-9*delta);yaw+=(targetYaw+hoverX-yaw)*smoothing;pitch+=(targetPitch+hoverY-pitch)*smoothing;}gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uniforms.yaw,yaw);gl.uniform1f(uniforms.pitch,pitch);gl.uniform1f(uniforms.aspect,innerWidth/innerHeight);const narrow=innerWidth<=760;gl.uniform1f(uniforms.zoom,narrow?Math.max(zoom,16.8):zoom);gl.uniform1f(uniforms.framing,narrow?.1:innerHeight<550?-.35:-.65);gl.uniform1f(uniforms.shiftX,0);gl.uniform1f(uniforms.time,elapsed);gl.drawArrays(gl.POINTS,0,positions.length/3);if(!document.hidden)frame=requestAnimationFrame(render);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!frame){last=performance.now();frame=requestAnimationFrame(render);}});canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(frame)cancelAnimationFrame(frame);document.querySelector('.tree-error').hidden=false;});last=performance.now();frame=requestAnimationFrame(render);
}catch(error){document.querySelector('.tree-error').hidden=false;console.error('Snowflake tree:',error);}
})();
