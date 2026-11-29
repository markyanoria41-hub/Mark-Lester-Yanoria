const slides=[...document.querySelectorAll('.slide')];
let started=performance.now();
function tick(now){
  const elapsed=(now-started)/1000;
  const time=elapsed%120;
  slides.forEach(slide=>{
    const start=Number(slide.dataset.start);
    const end=Number(slide.dataset.end);
    slide.classList.toggle('active',time>=start&&time<end);
  });
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
