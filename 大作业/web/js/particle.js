// 简单粒子系统（canvas）
(function(){
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w,h,particles=[];
  function resize(){ w=canvas.width=canvas.offsetWidth; h=canvas.height=canvas.offsetHeight; }
  window.addEventListener('resize', resize);
  resize();

  function rand(n){ return Math.random()*n }
  function init(){ particles = []; for(let i=0;i<60;i++){ particles.push({
    x: rand(w), y: rand(h), vx: (Math.random()-0.5)*0.6, vy: (Math.random()-0.5)*0.6, r: 1+Math.random()*2
  }) } }
  init();

  function step(){
    ctx.clearRect(0,0,w,h);
    for (let p of particles){
      p.x += p.vx; p.y += p.vy;
      if (p.x<0) p.x=w; if (p.x>w) p.x=0;
      if (p.y<0) p.y=h; if (p.y>h) p.y=0;
      ctx.beginPath(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    }
    requestAnimationFrame(step);
  }
  step();
})();