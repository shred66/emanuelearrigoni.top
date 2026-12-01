# emanuelearrigoni.top

Sito statico (HTML + CSS + un po' di JS) pubblicato con GitHub Pages.

## Struttura

```
sito/
├── index.html                  ← homepage (info / opere / CV)
├── terra-incognita/
│   └── index.html              ← pagina progetto → /terra-incognita/
├── css/style.css               ← TUTTO lo stile (colori e font in cima)
├── js/main.js                  ← tema scuro, menu, caroselli (non toccare)
├── images/
│   ├── favicon.ico
│   ├── home/                   ← immagini della colonna "Selected Works"
│   └── terra-incognita/        ← una cartella per progetto
├── 404.html                    ← pagina "non trovata"
├── robots.txt                  ← SEO
├── sitemap.xml                 ← SEO: elenco pagine
├── CNAME                       ← dominio personalizzato
├── _config.yml                 ← esclude il README dalla pubblicazione
├── _modelli/                   ← NON pubblicata: modelli da copiare
│   └── pagina-progetto.html
└── _strumenti/                 ← NON pubblicata
    └── scarica-immagini.sh
```

Ogni pagina è una **cartella con dentro `index.html`**: così l'URL è pulito
(`/terra-incognita/` invece di `/terra-incognita.html`).

## Aggiungere un'opera in homepage

In `index.html`, colonna 2, copia un blocco `<article class="work-item">`:

```html
<article class="work-item">
  <a href="/nome-progetto/">
    <img src="/images/home/nome-progetto.webp" alt="Descrizione dell'opera" loading="lazy">
  </a>
  <h3 class="work-title"><a href="/nome-progetto/">Titolo</a></h3>
  <p class="work-date">2026</p>
</article>
```

Se l'opera non ha (ancora) una pagina, togli i due `<a>`.

## Aggiungere una voce al CV

```html
<div class="cv-entry">
  <span>2026</span>
  <div><p>Titolo mostra<br>Luogo, Città, IT</p></div>
</div>
```

Più voci nello stesso anno → più `<p>` nello stesso `<div>`.
Nuova sezione → copia un intero `<section class="cv-section">`.

## Aggiungere una pagina progetto

1. Crea la cartella, es. `limbik-hein/`
2. Copia `_modelli/pagina-progetto.html` dentro e rinominalo `index.html`
3. Sostituisci le parole IN_MAIUSCOLO (titolo, descrizione, URL, immagini)
4. Immagini in `images/limbik-hein/`
5. Aggiungi la pagina in `sitemap.xml`
6. Collegala dalla homepage

## Checklist SEO per ogni pagina

- `<title>` unico (max ~60 caratteri)
- `<meta name="description">` unica (~150 caratteri)
- `<link rel="canonical">` = URL esatto della pagina, con `/` finale
- `og:image` = URL completo di un'immagine della pagina
- un solo `<h1>` per pagina
- `alt` descrittivo su ogni immagine
- immagini in `.webp`, lato lungo max ~2000 px

## Anteprima in locale

I percorsi iniziano con `/` (es. `/css/style.css`), quindi aprire il file
con doppio clic non funziona: usa un piccolo server.
- VS Code: estensione **Live Server** → tasto destro su `index.html` → *Open with Live Server*
- oppure da terminale nella cartella: `python3 -m http.server` → http://localhost:8000
