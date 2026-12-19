(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.sniper-feature').forEach(panel=>{
  const button=panel.querySelector('.replay-trade'),label=panel.querySelector('.sniper-animation-state');let timer,started,remaining=4600,playing=false,paused=false;
  const finish=()=>{clearTimeout(timer);playing=false;paused=false;panel.classList.remove('trade-playing','trade-paused');panel.classList.add('trade-finished');button.textContent='Replay chart';label.textContent='Illustrative TP reached · example only';};
  const play=()=>{if(motion.matches)return;clearTimeout(timer);panel.classList.remove('trade-playing','trade-paused','trade-finished');void panel.offsetWidth;panel.classList.add('trade-playing');playing=true;paused=false;remaining=4600;started=performance.now();button.textContent='Pause animation';label.textContent='Illustrative path toward TP';timer=setTimeout(finish,remaining);};
  button.addEventListener('click',()=>{if(!playing){play();return;}if(!paused){remaining-=performance.now()-started;clearTimeout(timer);paused=true;panel.classList.add('trade-paused');button.textContent='Resume animation';label.textContent='Illustration paused';}else{paused=false;started=performance.now();panel.classList.remove('trade-paused');button.textContent='Pause animation';label.textContent='Illustrative path toward TP';timer=setTimeout(finish,remaining);}});
  if(motion.matches){button.hidden=true;label.textContent='Illustrative setup · animation off';return;}
  panel.classList.add('sniper-motion-ready');
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){play();observer.disconnect();}},{threshold:.2});observer.observe(panel);motion.addEventListener('change',()=>{if(motion.matches){observer.disconnect();finish();button.hidden=true;label.textContent='Illustrative setup · animation off';}});}else play();
 });
})();
