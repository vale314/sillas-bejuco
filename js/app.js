const track = document.getElementById('carouselTrack');
const items = track.querySelectorAll('.carousel-item');
const dotsWrap = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let active = 0;
let autoplay;

items.forEach((_, i) => {
  const b = document.createElement('button');
  b.className = 'carousel-dot-btn' + (i === 0 ? ' active' : '');
  b.setAttribute('aria-label', 'Slide ' + (i + 1));
  b.addEventListener('click', () => {
    goTo(i);
    restartAutoplay();
  });
  dotsWrap.appendChild(b);
});

const dots = dotsWrap.querySelectorAll('.carousel-dot-btn');

function goTo(i) {
  active = (i + items.length) % items.length;

  const item = items[active];
  const trackRect = track.getBoundingClientRect();
  const itemRect = item.getBoundingClientRect();
  const targetLeft =
    track.scrollLeft +
    (itemRect.left - trackRect.left) -
    (track.clientWidth - itemRect.width) / 2;

  track.scrollTo({
    left: targetLeft,
    behavior: 'smooth'
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === active);
  });
}

function restartAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(() => {
    goTo(active + 1);
  }, 2000);
}

prevBtn.addEventListener('click', () => {
  goTo(active - 1);
  restartAutoplay();
});

nextBtn.addEventListener('click', () => {
  goTo(active + 1);
  restartAutoplay();
});

restartAutoplay();

const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight && heroBg) {
    heroBg.style.transform = 'scale(1.05) translateY(' + (y * 0.15) + 'px)';
  }
}, { passive: true });
