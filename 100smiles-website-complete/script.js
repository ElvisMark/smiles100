// Simple carousel logic
(function(){
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let current = 0;
  let interval = null;

  function showSlide(n){
    slides.forEach((s,i)=> s.classList.toggle('active', i===n));
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((d,i)=> d.classList.toggle('active', i===n));
    current = n;
  }

  function next(){ showSlide((current+1)%slides.length); }
  function prev(){ showSlide((current-1+slides.length)%slides.length); }

  // init dots
  slides.forEach((s,i)=>{
    const btn = document.createElement('button');
    btn.addEventListener('click', ()=> { showSlide(i); resetInterval(); });
    dotsContainer.appendChild(btn);
  });

  prevBtn.addEventListener('click', ()=>{ prev(); resetInterval(); });
  nextBtn.addEventListener('click', ()=>{ next(); resetInterval(); });

  function resetInterval(){
    clearInterval(interval);
    interval = setInterval(next, 5000);
  }

  // keyboard navigation
  document.addEventListener('keydown', function(e){
    if(e.key === 'ArrowLeft') prev();
    if(e.key === 'ArrowRight') next();
  });

  // start
  showSlide(0);
  interval = setInterval(next, 5000);
})();