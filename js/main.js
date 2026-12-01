/* ==========================================================================
   main.js — tema chiaro/scuro, menu a tendina, caroselli
   Non serve modificarlo per aggiungere contenuti.
   ========================================================================== */

// --- Tema chiaro/scuro (la scelta viene ricordata) -----------------------
document.querySelectorAll('.theme-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
  });
});

// --- Menu a tendina -------------------------------------------------------
const menus = document.querySelectorAll('.menu');

menus.forEach((menu) => {
  const btn = menu.querySelector('.menu-btn');
  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    const willOpen = !menu.classList.contains('is-open');
    menus.forEach((m) => closeMenu(m));
    if (willOpen) {
      menu.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

function closeMenu(menu) {
  menu.classList.remove('is-open');
  menu.querySelector('.menu-btn').setAttribute('aria-expanded', 'false');
}

// chiudi cliccando fuori o premendo Esc
document.addEventListener('click', () => menus.forEach(closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menus.forEach(closeMenu); });

// --- Caroselli ------------------------------------------------------------
// Struttura HTML: <div class="carousel"> <img>... <div class="carousel-nav">...</div> </div>
document.querySelectorAll('.carousel').forEach((carousel) => {
  const slides = carousel.querySelectorAll('img');
  const nav = carousel.querySelector('.carousel-nav');
  let current = 0;

  if (slides.length < 2) { if (nav) nav.hidden = true; }

  const show = (index) => {
    slides[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  };

  slides[0].classList.add('is-active');
  carousel.querySelector('.prev')?.addEventListener('click', () => show(current - 1));
  carousel.querySelector('.next')?.addEventListener('click', () => show(current + 1));
});
