/* References: GreenSock YzbPYMx (foreground zoom + background push-in),
   Codrops LoopScrolling (repeat and wrap, velocity-sensitive scale).
   GSAP and ScrollTrigger are vendored locally; the gallery uses requestAnimationFrame. */
(() => {
  const hero=document.querySelector('.hero-motion'),stage=hero.querySelector('.hero-motion-stage');
  const scenes=[...hero.querySelectorAll('.hero-motion-scene')],reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const progress=stage.querySelector('.scene-progress');
  let index=0;
  function show(n){index=(n+scenes.length)%scenes.length;scenes.forEach((s,i)=>s.classList.toggle('is-active',i===index));const d=scenes[index].dataset;hero.querySelector('.hero-motion-place').textContent=d.place;hero.querySelector('.hero-motion-heading').textContent=d.title;hero.querySelector('.hero-motion-coordinate').textContent=d.coordinate;hero.querySelector('.hero-motion-count').textContent=`0${index+1} / 0${scenes.length}`;}
  hero.querySelector('.hero-motion-next').onclick=()=>show(index+1);hero.querySelector('.hero-motion-prev').onclick=()=>show(index-1);
  gsap.registerPlugin(ScrollTrigger);
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    const timeline=gsap.timeline({paused:true});
    timeline.fromTo('.binocular-plane',{scale:1,z:0},{scale:2,z:350,transformOrigin:'center center',ease:'power1.inOut',duration:2.1},0)
      .fromTo('.hero-motion-scenes',{scale:1},{scale:1.1,transformOrigin:'center center',ease:'power1.inOut',duration:2.1},0);
    const touch=hero.querySelector('.landscape-toggle');let selected=false;
    const open=()=>{if(matchMedia('(hover:hover)').matches)timeline.play()},close=()=>{selected=false;timeline.reverse();touch.setAttribute('aria-pressed','false');touch.textContent='进入风景';};
    const hotspots=[...hero.querySelectorAll('.lens-hotspot')];
    hotspots.forEach(el=>{el.addEventListener('pointerenter',open);el.addEventListener('pointerleave',close);el.addEventListener('focus',open)});
    stage.addEventListener('pointerleave',close);
    hero.querySelector('.hero-motion-controls').addEventListener('pointerenter',close);
    stage.addEventListener('focusout',e=>{if(!stage.contains(e.relatedTarget))close()});
    touch.onclick=()=>{selected=!selected;selected?timeline.play():timeline.reverse();touch.setAttribute('aria-pressed',String(selected));touch.textContent=selected?'返回双镜':'进入风景'};
    stage.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    return ()=>{timeline.revert();hotspots.forEach(el=>{el.removeEventListener('pointerenter',open);el.removeEventListener('pointerleave',close);el.removeEventListener('focus',open)});stage.removeEventListener('pointerleave',close);hero.querySelector('.hero-motion-controls').removeEventListener('pointerenter',close);touch.onclick=null;};
  });
  let refreshTimer;
  const refresh=()=>{clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>ScrollTrigger.refresh(),100)};
  Promise.all([...hero.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))).then(refresh);
  document.fonts.ready.then(refresh);window.addEventListener('load',refresh);window.addEventListener('resize',refresh);window.addEventListener('orientationchange',refresh);
  document.querySelectorAll('img').forEach(img=>img.addEventListener('load',refresh,{once:true}));
  scenes.forEach(s=>{const img=s.querySelector('img');img.addEventListener('error',()=>{if(!img.dataset.fallback){img.dataset.fallback='true';img.src='assets/hero_gongga_west.jpg';img.classList.remove('figma-original-photo')}})});
  show(0);
})();
