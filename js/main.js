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

// --- Visualizzatore a tutto schermo (lightbox) ---------------------------
// Creato una sola volta e usato da tutti i caroselli.
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML =
    '<button class="lightbox-prev" type="button" aria-label="Previous image"><svg viewBox="0 0 16 16"><path d="M10 12L4 8L10 4"/></svg></button>' +
    '<div class="lightbox-media"></div>' +
    '<button class="lightbox-next" type="button" aria-label="Next image"><svg viewBox="0 0 16 16"><path d="M6 4L12 8L6 12"/></svg></button>';
document.body.appendChild(lightbox);
const lbMedia = lightbox.querySelector('.lightbox-media');
let lbCarousel = null; // il carosello aperto in questo momento

// Mostra nel lightbox la slide attiva del carosello
function lbRender() {
    const original = lbCarousel.slides[lbCarousel.getCurrent()];
    const copy = original.cloneNode(true);
    copy.classList.remove('is-active');
    copy.removeAttribute('loading');
    lbMedia.replaceChildren(copy);
    if (copy.tagName === 'VIDEO') {
        copy.muted = true;
        copy.loop = true;
        copy.playsInline = true;
        copy.play().catch(() => {});
    }
}

function lbOpen(api) {
    lbCarousel = api;
    lightbox.classList.toggle('is-single', api.slides.length < 2);
    lbRender();
    lightbox.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden'; // blocca lo scorrimento della pagina
}

function lbClose() {
    lightbox.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    lbMedia.replaceChildren();
    lbCarousel = null;
}

// Avanti/indietro nel lightbox: muove anche il carosello sotto
function lbStep(dir) {
    if (!lbCarousel) return;
    lbCarousel.show(lbCarousel.getCurrent() + dir);
    lbRender();
}

lightbox.querySelector('.lightbox-prev').addEventListener('click', () => lbStep(-1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => lbStep(1));

// Clic fuori dall'immagine (sullo sfondo scuro) → chiude
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target === lbMedia) lbClose();
});

// Tastiera: Esc chiude, frecce sinistra/destra scorrono
document.addEventListener('keydown', (event) => {
    if (!lbCarousel) return;
    if (event.key === 'Escape') lbClose();
    if (event.key === 'ArrowLeft') lbStep(-1);
    if (event.key === 'ArrowRight') lbStep(1);
});


// --- Caroselli ------------------------------------------------------------
// Struttura HTML: <div class="carousel"> <img> / <video> ... <div class="carousel-nav">...</div> </div>
// Clic sulla slide:
//   - quarto sinistro  → slide precedente
//   - centro           → apre la slide in grande (lightbox)
//   - quarto destro    → slide successiva
// I video partono da soli ogni volta che vengono mostrati e si fermano quando li lasci.
const SIDE_ZONE = 0.25; // larghezza delle zone laterali (0.25 = un quarto per lato)

document.querySelectorAll('.carousel').forEach((carousel) => {
    const slides = carousel.querySelectorAll('img, video');
    const nav = carousel.querySelector('.carousel-nav');
    const isVideo = (el) => el.tagName === 'VIDEO';
    let current = 0;

    slides[0].classList.add('is-active');

    // Video: senza audio, in loop, in linea (necessario perché partano da soli).
    // Tutti fermi tranne quello visibile.
    slides.forEach((el, i) => {
        if (!isVideo(el)) return;
        el.muted = true;
        el.loop = true;
        el.playsInline = true;
        if (i === 0) el.play().catch(() => {});
        else el.pause();
    });

    // Bordo delle frecce: sotto ogni freccia aggiunge una copia più spessa
    // (colore e spessore in style.css → .arrow-border)
    carousel.querySelectorAll('.carousel-nav path').forEach((path) => {
        const border = path.cloneNode();
        border.classList.add('arrow-border');
        path.before(border);
    });

    // Appena la prima slide è caricata, scarica in sottofondo anche le altre
    // del carosello: così cliccando "avanti" sono già pronte.
    const preloadRest = () => slides.forEach((el) => {
        if (isVideo(el)) el.preload = 'auto';
        else el.loading = 'eager';
    });
    const first = slides[0];
    const firstReady = isVideo(first) ? first.readyState >= 2 : first.complete;
    if (firstReady) preloadRest();
    else first.addEventListener(isVideo(first) ? 'loadeddata' : 'load', preloadRest, { once: true });

    const single = slides.length < 2;
    if (single && nav) nav.hidden = true; // una sola slide: niente frecce

    const show = (index) => {
        if (single) return;
        const old = slides[current];
        old.classList.remove('is-active');
        if (isVideo(old)) old.pause();

        current = (index + slides.length) % slides.length;
        const now = slides[current];
        now.classList.add('is-active');
        if (isVideo(now)) {
            now.currentTime = 0; // riparte dall'inizio ogni volta
            now.play().catch(() => {});
        }
    };

    // Quello che serve al lightbox per comandare questo carosello
    const api = { slides, show, getCurrent: () => current };

    // Frecce
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');
    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));

    // In quale zona della slide visibile si trova il punto x: 'prev', 'open' o 'next'
    const zoneAt = (x) => {
        if (single) return 'open';
        const r = slides[current].getBoundingClientRect();
        const pos = (x - r.left) / r.width;
        if (pos < SIDE_ZONE) return 'prev';
        if (pos > 1 - SIDE_ZONE) return 'next';
        return 'open';
    };

    // Clic / tocco sulla slide
    carousel.addEventListener('click', (event) => {
        if (event.target.closest('.carousel-nav')) return; // le frecce si gestiscono da sole
        const zone = zoneAt(event.clientX);
        if (zone === 'prev') show(current - 1);
        else if (zone === 'next') show(current + 1);
        else lbOpen(api);
    });

    // Cursore: freccia a sinistra/destra sui lati, lente al centro (solo con il mouse)
    const cursors = { prev: 'w-resize', next: 'e-resize', open: 'zoom-in' };
    carousel.addEventListener('mousemove', (event) => {
        if (event.target.closest('.carousel-nav')) return;
        carousel.style.cursor = cursors[zoneAt(event.clientX)];
    });
});