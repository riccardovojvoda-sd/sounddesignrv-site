// Configurazione Eleventy per sounddesignrv.com
// Sorgenti in src/, output in _site/. Immagini responsive con @11ty/eleventy-img.
const path = require("path");
const Image = require("@11ty/eleventy-img").default; // dalla 7 è un modulo ES: la funzione sta in .default
const { minify } = require("html-minifier-terser");
const { pubblicato } = require("./lib/articoli");

const LARGHEZZE = [480, 800, 1200, 1600];

module.exports = function (eleventyConfig) {
  // Profilo PDF (/profilo-pdf/<lingua>/): si costruisce solo con PROFILO=1 (scripts/profilo-pdf.js), mai nel sito pubblicato
  if (!process.env.PROFILO) eleventyConfig.ignores.add("src/profilo-pdf.njk");
  // File copiati tali e quali
  eleventyConfig.addPassthroughCopy({ "src/assets/font": "assets/font" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/icone-servizi": "assets/img/icone-servizi" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/loghi": "assets/img/loghi" });
  // Anteprime delle opzioni di copertina degli articoli, linkate nei Google Doc di revisione (approfondimenti/ non si copia tal quale)
  eleventyConfig.addPassthroughCopy({ "src/assets/img/opzioni-copertina": "assets/img/opzioni-copertina" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/logo-sdrv-96.png": "assets/img/logo-sdrv-96.png", "src/assets/img/logo-sdrv-208.png": "assets/img/logo-sdrv-208.png", "src/assets/img/logo-sdrv-dado-colori-208.png": "assets/img/logo-sdrv-dado-colori-208.png", "src/assets/img/logo-sdrv-dado-colori.png": "assets/img/logo-sdrv-dado-colori.png", "src/assets/img/logo-sdrv-dado-incavato-208.png": "assets/img/logo-sdrv-dado-incavato-208.png", "src/assets/img/logo-sdrv-dado-incavato.png": "assets/img/logo-sdrv-dado-incavato.png","src/assets/img/logo-sdrv.png": "assets/img/logo-sdrv.png", "src/assets/img/riccardo-vojvoda-viso.jpg": "assets/img/riccardo-vojvoda-viso.jpg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/*.pdf": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/assets/Riccardo-*.pdf": "s" }); // vecchio percorso Squarespace del profilo PDF
  eleventyConfig.addPassthroughCopy({ "src/radice": "." });
  // Pagine di ascolto per i clienti (casting, vetrine, player), generate da tool-personali/casting-vo/pagina.py: noindex, fuori da sitemap e menu
  eleventyConfig.addPassthroughCopy({ "ascolto": "ascolto" });
  eleventyConfig.addWatchTarget("src/assets/css");
  eleventyConfig.addWatchTarget("lib");

  // Collezione progetti ordinata per campo "ordine"
  const perOrdine = (a, b) => a.data.ordine - b.data.ordine;
  // soloServizi: true nel front matter = pagina progetto generata (e in sitemap) ma fuori da portfolio, home e precedente/successivo; resta in progetti_tutti per le card delle pagine di servizio
  const inPortfolio = (p) => !p.data.soloServizi;
  eleventyConfig.addCollection("progetti_tutti", (api) => api.getFilteredByTag("progetti").sort(perOrdine));
  eleventyConfig.addCollection("progetti", (api) => api.getFilteredByTag("progetti").filter(inPortfolio).sort(perOrdine));
  eleventyConfig.addCollection("progetti_it", (api) => api.getFilteredByTag("progetti").filter(inPortfolio).sort(perOrdine));
  eleventyConfig.addCollection("progetti_tutti_it", (api) => api.getFilteredByTag("progetti").sort(perOrdine));
  for (const l of ["en", "fr", "es"]) {
    eleventyConfig.addCollection("progetti_" + l, (api) => api.getFilteredByTag("progetti_" + l).filter(inPortfolio).sort(perOrdine));
    eleventyConfig.addCollection("progetti_tutti_" + l, (api) => api.getFilteredByTag("progetti_" + l).sort(perOrdine));
  }
  // Pagine dei video completi dei reel (src/video/, fuori dal portfolio): in ordine di serie e puntata
  eleventyConfig.addCollection("video_reel", (api) => api.getFilteredByTag("video_reel").sort(perOrdine));
  // Approfondimenti (it) e Insights (en), dal più recente. Bozze e date future restano fuori: vedi lib/articoli.js
  const perData = (a, b) => b.date - a.date;
  eleventyConfig.addCollection("approfondimenti", (api) => api.getFilteredByTag("approfondimenti").filter(pubblicato).sort(perData));
  eleventyConfig.addCollection("approfondimenti_en", (api) => api.getFilteredByTag("approfondimenti_en").filter(pubblicato).sort(perData));
  eleventyConfig.addCollection("approfondimenti_fr", (api) => api.getFilteredByTag("approfondimenti_fr").filter(pubblicato).sort(perData));

  // Nome delle versioni ridimensionate: nome del file + impronta del contenuto, così se una foto
  // viene corretta cambia l'URL e browser e cache non mostrano più la vecchia
  const impronte = {};
  const nomeVersione = (s, w, format) => {
    impronte[s] ??= require("crypto").createHash("md5").update(require("fs").readFileSync(s)).digest("hex").slice(0, 6);
    return `${path.basename(s, path.extname(s))}-${impronte[s]}-${w}.${format}`;
  };

  // Shortcode immagine responsive: {% img "progetti/pitars.jpg", "alt", "(min-width: 60em) 50vw, 100vw", "lazy" %}
  eleventyConfig.addAsyncShortcode("img", async function (src, alt, sizes = "100vw", loading = "lazy", classe = "") {
    const sorgente = path.join("src/assets/img", src);
    const metadata = await Image(sorgente, {
      widths: LARGHEZZE,
      formats: ["avif", "webp", "jpeg"],
      outputDir: "_site/assets/img/r/",
      urlPath: "/assets/img/r/",
      filenameFormat: (id, s, width, format) => nomeVersione(s, width, format),
      sharpJpegOptions: { quality: 78, mozjpeg: true },
      sharpWebpOptions: { quality: 76 },
      sharpAvifOptions: { quality: 52 },
    });
    return Image.generateHTML(metadata, {
      alt,
      sizes,
      loading,
      decoding: "async",
      class: classe || undefined,
      fetchpriority: loading === "eager" ? "high" : undefined,
    });
  });

  // Solo l'URL della versione jpeg più grande (per og:image e JSON-LD)
  eleventyConfig.addAsyncShortcode("imgUrl", async function (src, width = 1200) {
    const metadata = await Image(path.join("src/assets/img", src), {
      widths: [width],
      formats: ["jpeg"],
      outputDir: "_site/assets/img/r/",
      urlPath: "/assets/img/r/",
      filenameFormat: (id, s, w, format) => nomeVersione(s, w, format),
      sharpJpegOptions: { quality: 80, mozjpeg: true },
    });
    return metadata.jpeg[0].url;
  });

  // Stessa cosa, sincrona, per usarla dentro un oggetto Nunjucks (JSON-LD): il file lo genera il shortcode img
  // eleventy-img 7 non ha più statsSync: le larghezze originali si leggono prima della build (async) e qui si fa il conto
  // come faceva lui, cioè la larghezza chiesta ma mai più grande dell'originale
  const larghezzeOriginali = {};
  eleventyConfig.on("eleventy.before", async () => {
    const sharp = require("sharp");
    const cartella = "src/assets/img";
    for (const f of require("fs").readdirSync(cartella, { recursive: true })) {
      if (!/\.(jpe?g|png|webp)$/i.test(f)) continue;
      const m = await sharp(path.join(cartella, f)).metadata();
      larghezzeOriginali[path.join(cartella, f)] = m.orientation >= 5 ? m.height : m.width;
    }
  });
  eleventyConfig.addFilter("imgUrlSync", (src, width = 1200) => {
    const sorgente = path.join("src/assets/img", src);
    return "/assets/img/r/" + nomeVersione(sorgente, Math.min(width, larghezzeOriginali[sorgente] ?? width), "jpeg");
  });

  // Filtri
  const md = require("markdown-it")({ html: true, typographer: false });
  eleventyConfig.addFilter("md", (testo) => md.render(String(testo || "").trim()));
  // Markdown senza il <p> intorno: per una riga sola, come i crediti con un link dentro
  eleventyConfig.addFilter("mdInline", (testo) => md.renderInline(String(testo || "").trim()));
  // Titolo con la parola chiave evidenziata (campo parola_evidenziata della guida): solo nella pagina,
  // <title>, meta e dati strutturati usano il titolo pulito
  const escHtml = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  eleventyConfig.addFilter("titoloEvidenziato", (titolo, parola) => {
    const t = escHtml(titolo);
    if (!parola) return t;
    const p = escHtml(parola);
    const i = t.indexOf(p);
    return i < 0 ? t : t.slice(0, i) + `<span class="chiave">${p}</span>` + t.slice(i + p.length);
  });
  eleventyConfig.addFilter("testoPiano", (html) =>
    String(html || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
  );
  // Indice delle guide: ogni <h2> del testo prende un id (dal titolo) e finisce nell'elenco della colonna a destra.
  // La sezione Fonti resta fuori dall'indice.
  const idDaTesto = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const TITOLI_FUORI_INDICE = /^(fonti|sources)$/i;
  const conAncore = (html) => String(html || "").replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (tag, attr = "", dentro) => {
    if (/\sid=/.test(attr)) return tag;
    return `<h2${attr} id="${idDaTesto(dentro.replace(/<[^>]+>/g, ""))}">${dentro}</h2>`;
  });
  eleventyConfig.addFilter("conAncore", conAncore);
  eleventyConfig.addFilter("indiceH2", (html) =>
    [...conAncore(html).matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)]
      .map((m) => ({ id: m[1], testo: m[2].replace(/<[^>]+>/g, "").trim() }))
      .filter((v) => !TITOLI_FUORI_INDICE.test(v.testo))
  );
  eleventyConfig.addFilter("slugTema", (tema) => `tema-${tema || "snow"}`);
  // Portfolio: conteggi per genere e ruolo (Nunjucks non sa incrementare una chiave di un oggetto)
  eleventyConfig.addFilter("conta", (oggetto, chiave) => (chiave ? { ...oggetto, [chiave]: (oggetto[chiave] || 0) + 1 } : oggetto));
  // Portfolio: indirizzo di ogni genere in ogni lingua, { it: { "": "/portfolio/", spot: "/portfolio/spot/" }, en: {...} }
  eleventyConfig.addFilter("urlPortfolio", (portfolio) => Object.fromEntries(Object.entries(portfolio.testi).map(([l, tp]) =>
    [l, Object.fromEntries([["", tp.url], ...[portfolio.paginaTutti, ...portfolio.generi].map((g) => [g.chiave, tp.url + g[l].slug + "/"])])])));
  eleventyConfig.addFilter("tempo", (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`);
  eleventyConfig.addFilter("anno", () => new Date().getFullYear());
  eleventyConfig.addFilter("dataIso", (d) => (d instanceof Date ? d : new Date(d)).toISOString().slice(0, 10));
  // Data e ora complete con fuso orario (schema.org uploadDate): Google le vuole così
  eleventyConfig.addFilter("dataOraIso", (d) => (d instanceof Date ? d : new Date(d)).toISOString());
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("correlati", require("./lib/correlati").correlati);
  // Rimandi nelle schede (21/10/2026). vicini: precedente e successivo in una lista, in giro.
  // simili: n progetti dello stesso genere (poi gli altri, nell'ordine del portfolio), mai la pagina stessa.
  eleventyConfig.addFilter("vicini", (lista, url) => {
    const i = (lista || []).findIndex((p) => p.url === url);
    if (i < 0) return {};
    return { prec: lista[(i - 1 + lista.length) % lista.length], succ: lista[(i + 1) % lista.length] };
  });
  // Indice /video/: i reel con data di uscita raggiunta, dal più recente (ANTEPRIMA=1 in locale: tutti)
  eleventyConfig.addFilter("uscitiEntro", (uscite) => {
    const oggi = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" });
    return (uscite || []).filter((u) => u.pagina && (process.env.ANTEPRIMA || u.data <= oggi)).sort((a, b) => (a.data < b.data ? 1 : -1));
  });
  eleventyConfig.addFilter("perSerie", (lista, serie) => (lista || []).filter((p) => serie && p.data.serie === serie));
  eleventyConfig.addFilter("simili", (lista, url, genere, info, n = 3) => {
    const altri = (lista || []).filter((p) => p.url !== url);
    const stesso = altri.filter((p) => (info[p.fileSlug] || {}).genere === genere);
    return [...stesso, ...altri.filter((p) => !stesso.includes(p))].slice(0, n);
  });
  // Data per esteso nella lingua della pagina: "22 settembre 2026" / "22 September 2026"
  const MESI = { it: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
                 en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
                 fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"] };
  // Minuti di lettura (200 parole al minuto, minimo 1)
  eleventyConfig.addFilter("minutiLettura", (html) => Math.max(1, Math.round(String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200)));
  eleventyConfig.addFilter("dataLunga", (d, lang = "it") => {
    const x = d instanceof Date ? d : new Date(d);
    return `${x.getUTCDate()} ${(MESI[lang] || MESI.it)[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  // Versioni della stessa pagina nelle altre lingue: pagine con la stessa "chiave", italiano per primo
  const ORDINE_LINGUE = ["it", "en", "fr", "es"];
  eleventyConfig.addFilter("traduzioni", (tutte, chiave) => {
    if (!chiave) return [];
    return tutte
      .filter((p) => p.data.chiave === chiave && p.url && !p.data.bozza)
      .map((p) => ({ lang: p.data.lang || "it", url: p.url }))
      .sort((a, b) => ORDINE_LINGUE.indexOf(a.lang) - ORDINE_LINGUE.indexOf(b.lang));
  });
  eleventyConfig.addFilter("perSlug", (lista, slug) => (lista || []).find((p) => p.fileSlug === slug));
  eleventyConfig.addFilter("faqSchema", (faq) =>
    faq.map((f) => ({
      "@type": "Question",
      name: f.domanda,
      acceptedAnswer: { "@type": "Answer", text: [].concat(f.risposta).join(" ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim() },
    }))
  );

  // Regola di Riccardo (10/12/2026): ogni riferimento a CROMO nel testo rimanda al suo sito (si apre in un'altra scheda per la regola sotto)
  eleventyConfig.addTransform("link-cromo", function (contenuto) {
    if (!(this.page.outputPath || "").endsWith(".html")) return contenuto;
    const saltano = new Set(["a", "script", "style", "title", "head", "button", "svg", "noscript", "textarea", "option", "label"]);
    const aperti = [];
    return contenuto.split(/(<[^>]+>)/).map((pezzo) => {
      const tag = pezzo.match(/^<(\/?)([a-z0-9]+)/i);
      if (tag) {
        const nome = tag[2].toLowerCase();
        if (saltano.has(nome) && !/\/>$/.test(pezzo)) {
          if (tag[1]) { const i = aperti.lastIndexOf(nome); if (i >= 0) aperti.length = i; } else aperti.push(nome);
        }
        return pezzo;
      }
      if (aperti.length || !/CROMO|Cromo Studio/.test(pezzo)) return pezzo;
      return pezzo.replace(/\b(CROMO|Cromo Studio)\b/g, '<a href="https://cromostudio.it/">$1</a>');
    }).join("");
  });

  // Regola di Riccardo: ogni link che esce dal sito si apre in un'altra scheda
  eleventyConfig.addTransform("link-esterni-nuova-scheda", function (contenuto) {
    if (!(this.page.outputPath || "").endsWith(".html")) return contenuto;
    return contenuto.replace(/<a\s[^>]*href="https?:\/\/[^"]+"[^>]*>/gi, (tag) => {
      const href = tag.match(/href="([^"]+)"/i)[1];
      if (/^https?:\/\/(www\.)?sounddesignrv\.com(\/|$)/i.test(href)) return tag;
      let nuovo = tag;
      if (!/\starget=/i.test(nuovo)) nuovo = nuovo.replace(/>$/, ' target="_blank">');
      if (/\srel="/i.test(nuovo)) {
        if (!/\srel="[^"]*noopener/i.test(nuovo)) nuovo = nuovo.replace(/\srel="/i, ' rel="noopener ');
      } else nuovo = nuovo.replace(/>$/, ' rel="noopener">');
      return nuovo;
    });
  });

  // HTML minificato in produzione
  eleventyConfig.addTransform("minifica", async function (contenuto) {
    if (process.env.ELEVENTY_RUN_MODE !== "build" || process.env.NO_MINIFY) return contenuto;
    if (!(this.page.outputPath || "").endsWith(".html")) return contenuto;
    return minify(contenuto, {
      collapseWhitespace: true,
      removeComments: true,
      minifyCSS: true,
      minifyJS: true,
      conservativeCollapse: true,
    });
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
