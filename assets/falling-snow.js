(function(){
  const canvas=document.getElementById('falling-snow');
  const context=canvas.getContext('2d');
  if(!context)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let width=0,height=0,flakes=[],frame=0,last=0;
  // A soft sprite avoids sharp dots and gives the nearest flakes a gentle glow.
  const sprite=document.createElement('canvas');sprite.width=sprite.height=48;
  const brush=sprite.getContext('2d');
  const glow=brush.createRadialGradient(24,24,0,24,24,24);
  glow.addColorStop(0,'rgba(255,255,255,1)');glow.addColorStop(.22,'rgba(240,250,255,.95)');glow.addColorStop(.55,'rgba(222,243,255,.35)');glow.addColorStop(1,'rgba(222,243,255,0)');
  brush.fillStyle=glow;brush.fillRect(0,0,48,48);
  function resize(){
    width=innerWidth;height=innerHeight;const ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);
    flakes=Array.from({length:Math.min(190,Math.max(65,Math.round(width*height/6500)))},()=>{
      const depth=Math.random();return {x:Math.random()*width,y:Math.random()*height,depth,r:.8+depth*3.7,speed:12+depth*37,phase:Math.random()*Math.PI*2,alpha:.2+depth*.6};
    });
    if(reduced.matches)context.clearRect(0,0,width,height);
  }
  function draw(time){
    frame=0;if(reduced.matches||document.hidden)return;
    const delta=Math.min((time-last)/1000,.05);last=time;context.clearRect(0,0,width,height);
    for(const flake of flakes){
      flake.y+=flake.speed*delta;
      flake.x+=(7+Math.sin(time*.00035+flake.phase)*(5+flake.depth*10))*delta;
      if(flake.y>height+12){flake.y=-12;flake.x=Math.random()*width;}
      if(flake.x>width+12)flake.x=-12;
      context.globalAlpha=flake.alpha;
      const diameter=flake.r*4;
      context.drawImage(sprite,flake.x-diameter/2,flake.y-diameter/2,diameter,diameter);
    }
    context.globalAlpha=1;frame=requestAnimationFrame(draw);
  }
  function sync(){if(frame)cancelAnimationFrame(frame);frame=0;last=performance.now();if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(draw);else context.clearRect(0,0,width,height);}
  addEventListener('resize',resize);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);resize();sync();
})();
