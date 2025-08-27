
const pages = ["/assets/pages/page-001.jpg", "/assets/pages/page-002.jpg", "/assets/pages/page-003.jpg", "/assets/pages/page-004.jpg", "/assets/pages/page-005.jpg", "/assets/pages/page-006.jpg", "/assets/pages/page-007.jpg", "/assets/pages/page-008.jpg", "/assets/pages/page-009.jpg", "/assets/pages/page-010.jpg", "/assets/pages/page-011.jpg", "/assets/pages/page-012.jpg", "/assets/pages/page-013.jpg", "/assets/pages/page-014.jpg", "/assets/pages/page-015.jpg", "/assets/pages/page-016.jpg", "/assets/pages/page-017.jpg", "/assets/pages/page-018.jpg", "/assets/pages/page-019.jpg", "/assets/pages/page-020.jpg", "/assets/pages/page-021.jpg"];
let idx = 0;
const imgEl = document.getElementById('page-img');
const pageEl = document.getElementById('page');
const loader = document.getElementById('loader');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const viewer = document.getElementById('viewer');

function showIndex(i){
  if(i<0) i=0;
  if(i>=pages.length) i=pages.length-1;
  idx = i;
  loader.textContent = `Loading ${idx+1}/${pages.length}...`;
  imgEl.src = pages[idx];
  imgEl.onload = ()=>{ loader.textContent = ''; };
}

function flipForward(){
  pageEl.classList.add('flip-forward');
  setTimeout(()=>{ pageEl.classList.remove('flip-forward'); showIndex(idx+1); }, 260);
}

function flipBack(){
  pageEl.classList.add('flip-back');
  setTimeout(()=>{ pageEl.classList.remove('flip-back'); showIndex(idx-1); }, 260);
}

nextBtn.addEventListener('click', ()=>{ if(idx < pages.length-1) flipForward(); });
prevBtn.addEventListener('click', ()=>{ if(idx > 0) flipBack(); });

viewer.addEventListener('click', (e)=>{ 
  const rect = viewer.getBoundingClientRect();
  const x = e.clientX - rect.left;
  if(x < rect.width/2) { if(idx>0) flipBack(); } else { if(idx < pages.length-1) flipForward(); }
});

// touch swipe
let startX = null;
viewer.addEventListener('touchstart', e=>{ startX = e.touches[0].clientX; }, {passive:true});
viewer.addEventListener('touchend', e=>{ 
  if(startX===null) return;
  const endX = e.changedTouches[0].clientX;
  const diff = startX - endX;
  if(Math.abs(diff) > 40){
    if(diff > 0 && idx < pages.length-1) flipForward();
    else if(diff < 0 && idx > 0) flipBack();
  }
  startX = null;
}, {passive:true});

// keyboard
document.addEventListener('keydown', e=>{ if(e.key==='ArrowRight'){ if(idx < pages.length-1) flipForward(); } if(e.key==='ArrowLeft'){ if(idx > 0) flipBack(); } });

// register service worker
if('serviceWorker' in navigator){ navigator.serviceWorker.register('/service-worker.js').then(()=>console.log('SW registered')).catch(e=>console.warn(e)); }

// preload images (cache-first strategy)
// prefetch first 3 to keep lightweight
(function preload(){
  const pre = [0, 1, 2].map(i=>Math.min(i, pages.length-1));
  pre.forEach(i=>{ const im = new Image(); im.src = pages[i]; });
})();

// initial show
showIndex(0);
