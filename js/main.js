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
// Si cambia immagine con le frecce oppure cliccando/toccando
// la metà sinistra (indietro) o destra (avanti) dell'immagine.
document.querySelectorAll('.carousel').forEach((carousel) => {
    const slides = carousel.querySelectorAll('img');
    const nav = carousel.querySelector('.carousel-nav');
    let current = 0;

    slides[0].classList.add('is-active');

    // Bordo delle frecce: sotto ogni freccia aggiunge una copia più spessa
    // (colore e spessore in style.css → .arrow-border)
    carousel.querySelectorAll('.carousel-nav path').forEach((path) => {
        const border = path.cloneNode();
        border.classList.add('arrow-border');
        path.before(border);
    });

    // Una sola immagine: niente frecce e niente clic
    if (slides.length < 2) {
        if (nav) nav.hidden = true;
        return;
    }

    const show = (index) => {
        slides[current].classList.remove('is-active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('is-active');
    };

    // Frecce
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');
    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));

    // Appena la prima immagine è caricata, scarica in sottofondo anche le altre
    // del carosello: così cliccando "avanti" sono già pronte.
    const preloadRest = () => slides.forEach((img) => { img.loading = 'eager'; });
    if (slides[0].complete) preloadRest();
    else slides[0].addEventListener('load', preloadRest, { once: true });

    // true se il punto (x) è nella metà sinistra dell'immagine visibile
    const isLeftHalf = (x) => {
        const r = slides[current].getBoundingClientRect();
        return x < r.left + r.width / 2;
    };

    // Clic / tocco sull'immagine
    carousel.addEventListener('click', (event) => {
        if (event.target.closest('.carousel-nav')) return; // le frecce si gestiscono da sole
        show(isLeftHalf(event.clientX) ? current - 1 : current + 1);
    });

    // Cursore a freccia sinistra/destra (solo con il mouse)
    carousel.addEventListener('mousemove', (event) => {
        if (event.target.closest('.carousel-nav')) return;
        carousel.style.cursor = isLeftHalf(event.clientX) ? 'w-resize' : 'e-resize';
    });
});