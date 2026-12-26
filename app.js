/* Portfolio-Skript für Startseite (index.html) und Projektseiten (projekt.html).
   Kein Tracking, kein Speicher im Browser. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const safeUrl = (u) => {
    const s = String(u || "").trim();
    if (!s) return "";
    if (/^(https?:\/\/|bilder\/|dokumente\/|\.\/)/i.test(s)) return s;
    return "";
  };
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const isPreview = params.has("vorschau");
  const root = document.documentElement;

  let DATA = window.PORTFOLIO_DATA || {};
  let activeFilter = "Alle";
  let typedTimer = null;

  /* Farbschema (startet immer hell, umschaltbar im Arbeitsspeicher) */
  const themeBtn = $("#themeBtn");
  const updateThemeIcon = () => {
    if (!themeBtn) return;
    themeBtn.innerHTML = root.dataset.theme === "dark" ? "&#9788;" : "&#9790;";
  };
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      updateThemeIcon();
    });
    updateThemeIcon();
  }

  /* Obere Scroll-Fortschrittsleiste + Nach-oben-Knopf */
  const progressBar = $("#progress");
  const toTopBtn = $("#toTop");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (progressBar) progressBar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    if (toTopBtn) toTopBtn.hidden = h.scrollTop < 480;
  };
  addEventListener("scroll", onScroll, { passive: true });
  if (toTopBtn) toTopBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* Einblenden beim Scrollen */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }),
    { threshold: 0.06 }
  );
  const observeReveals = () => {
    document.querySelectorAll(".reveal:not(.visible)").forEach((n) => io.observe(n));
  };

  /* Lightbox (Projektseite) */
  const lb = $("#lightbox");
  let lbItems = [], lbIdx = 0;
  function lbShow(i) {
    if (!lb || !lbItems.length) return;
    lbIdx = (i + lbItems.length) % lbItems.length;
    const it = lbItems[lbIdx];
    $("img", lb).src = it.src;
    $("img", lb).alt = it.text || "";
    $("figcaption", lb).textContent = it.text || "";
    lb.hidden = false;
  }
  const lbClose = () => { if (lb) lb.hidden = true; };
  if (lb) {
    $(".lb-close", lb).addEventListener("click", lbClose);
    $(".lb-prev", lb).addEventListener("click", () => lbShow(lbIdx - 1));
    $(".lb-next", lb).addEventListener("click", () => lbShow(lbIdx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") lbClose();
      if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
      if (e.key === "ArrowRight") lbShow(lbIdx + 1);
    });
  }

  /* Slideshow mit Nachbarbildern am Rand */
  function buildSlider(items) {
    const wrap = document.createElement("div");
    wrap.className = "slider";
    wrap.innerHTML =
      `<div class="stage">` +
      `<div class="track" tabindex="0" aria-label="Projektbilder"></div>` +
      `<button class="nav prev" type="button" aria-label="Vorheriges Bild">&#8249;</button>` +
      `<button class="nav next" type="button" aria-label="Nächstes Bild">&#8250;</button>` +
      `<span class="counter"></span>` +
      `</div><div class="thumbs"></div>`;

    const track = $(".track", wrap);
    const thumbs = $(".thumbs", wrap);
    const counter = $(".counter", wrap);
    const slides = [];
    let cur = 0, suppress = false;

    const nearest = () => {
      const c = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bd = 1e9;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - c);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    };
    const go = (i) => {
      i = Math.max(0, Math.min(items.length - 1, i));
      const s = slides[i];
      if (!s) return;
      track.scrollTo({ left: s.offsetLeft + s.offsetWidth / 2 - track.clientWidth / 2, behavior: "smooth" });
    };
    const upd = () => {
      cur = nearest();
      counter.textContent = `${cur + 1} / ${items.length}`;
      slides.forEach((s, i) => s.classList.toggle("active", i === cur));
      [...thumbs.children].forEach((t, i) => t.classList.toggle("active", i === cur));
      const activeThumb = thumbs.children[cur];
      if (activeThumb) {
        thumbs.scrollTo({ left: activeThumb.offsetLeft - thumbs.clientWidth / 2 + activeThumb.clientWidth / 2, behavior: "smooth" });
      }
    };

    const photoItems = items.filter((it) => it.type === "img");
    items.forEach((it, i) => {
      const fig = document.createElement("figure");
      fig.className = "slide";
      if (it.type === "svg") {
        fig.innerHTML = `<div class="slide-svg">${it.html}</div><figcaption>${esc(it.text || "")}</figcaption>`;
      } else if (it.type === "placeholder") {
        fig.innerHTML = `<div class="slide-placeholder"><strong>${esc(it.title || "Eigene Projektfotos")}</strong><span>${esc(it.text || "")}</span></div><figcaption>${esc(it.caption || "")}</figcaption>`;
      } else {
        fig.innerHTML = `<img src="${esc(it.src)}" alt="${esc(it.text || "Bild " + (i + 1))}" draggable="false" ${i > 2 ? 'loading="lazy"' : ""}><figcaption>${esc(it.text || "")}</figcaption>`;
        $("img", fig).addEventListener("load", upd);
      }
      fig.addEventListener("click", () => {
        if (suppress) return;
        if (i === cur && it.type === "img") {
          lbItems = photoItems;
          lbShow(photoItems.indexOf(it));
        } else if (i !== cur) {
          go(i);
        }
      });
      track.appendChild(fig);
      slides.push(fig);

      if (it.type === "img") {
        const th = document.createElement("img");
        th.src = it.src;
        th.alt = "";
        th.loading = "lazy";
        th.addEventListener("click", () => go(i));
        thumbs.appendChild(th);
      } else {
        const th = document.createElement("div");
        th.className = "thumb-box";
        th.textContent = it.thumbLabel || (it.type === "svg" ? "Grafik" : "Foto +");
        th.addEventListener("click", () => go(i));
        thumbs.appendChild(th);
      }
    });

    track.addEventListener("scroll", () => { clearTimeout(track._t); track._t = setTimeout(upd, 40); }, { passive: true });
    addEventListener("resize", upd);
    $(".prev", wrap).addEventListener("click", () => go(cur - 1));
    $(".next", wrap).addEventListener("click", () => go(cur + 1));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    });

    let drag = null;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, l: track.scrollLeft, moved: false };
    });
    addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) { drag.moved = true; track.classList.add("dragging"); }
      if (drag.moved) track.scrollLeft = drag.l - dx;
    });
    addEventListener("pointerup", () => {
      if (!drag) return;
      const mv = drag.moved;
      drag = null;
      track.classList.remove("dragging");
      if (mv) { suppress = true; go(nearest()); setTimeout(() => { suppress = false; }, 0); }
    });

    if (items.length < 2) {
      $(".prev", wrap).remove();
      $(".next", wrap).remove();
      thumbs.remove();
    }
    setTimeout(upd, 30);
    return wrap;
  }

  /* Gemeinsame Navigation & Footer */
  function renderChrome() {
    const p = DATA.profile || {};
    $("#brand").textContent = p.name || "Portfolio";
    const footText = $("#footText");
    if (footText) footText.textContent = `© ${new Date().getFullYear()} ${p.name || ""} · ${p.footerText || "Persönliches Portfolio"}`;

    const social = $("#social");
    if (social) {
      social.innerHTML = "";
      [["LinkedIn", p.linkedin], ["GitHub", p.github]].forEach(([label, url]) => {
        const u = safeUrl(url);
        if (!u) return;
        const a = document.createElement("a");
        a.href = u;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = label;
        social.appendChild(a);
      });
    }

    const navAwards = $("#navAwards");
    if (navAwards) navAwards.hidden = !(DATA.awards && DATA.awards.length);

    const navCustom = $("#navCustom");
    if (navCustom) {
      const prefix = page === "project" ? "index.html" : "";
      navCustom.innerHTML = (DATA.customSections || [])
        .filter((s) => s.inNav && s.title && s.id)
        .map((s) => `<a href="${prefix}#sec-${esc(s.id)}">${esc(s.title)}</a>`)
        .join("");
    }
  }

  /* Projekt- / Wettbewerbskarte */
  function makeCard(item, isComp) {
    const a = document.createElement("a");
    a.className = "card";
    const slug = item.slug || "";
    a.href = `projekt.html?p=${encodeURIComponent(slug)}${isPreview ? "&vorschau" : ""}`;

    const imgs = (item.images || []).filter((m) => m && m.src);
    let mediaHtml = "";
    if (imgs.length) {
      const badge = imgs.length > 1 ? `<span class="photo-badge">${imgs.length} Fotos</span>` : "";
      mediaHtml = `<div class="card-media"><img src="${esc(imgs[0].src)}" alt="${esc(imgs[0].text || item.title)}" loading="lazy">${badge}</div>`;
    } else {
      mediaHtml = `<div class="card-media">${window.getIllustration ? window.getIllustration(item.art) : ""}</div>`;
    }

    const statusText = isComp ? [item.name, item.year].filter(Boolean).join(" · ") : item.status;
    const tags = (item.tags || []).map((t) => `<span>${esc(t)}</span>`).join("");

    a.innerHTML =
      mediaHtml +
      (statusText ? `<span class="status">${esc(statusText)}</span>` : "") +
      `<h3>${esc(item.title)}</h3>` +
      `<p>${esc(item.short)}</p>` +
      (item.result ? `<p class="result-line"><strong>Ergebnis:</strong> ${esc(item.result)}</p>` : "") +
      (tags ? `<div class="tags">${tags}</div>` : "");
    return a;
  }

  /* Typewriter (startet mit vollständigem erstem Eintrag, damit nichts abgeschnitten wirkt) */
  function startTyped(lines) {
    clearTimeout(typedTimer);
    const el = $("#typed");
    if (!el) return;
    const list = (lines || []).filter(Boolean);
    if (!list.length) { el.textContent = ""; return; }
    el.textContent = list[0];
    if (list.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wi = 0, ci = list[0].length, del = true;
    const tick = () => {
      const word = list[wi];
      el.textContent = word.slice(0, ci);
      if (!del && ci === word.length) {
        del = true;
        typedTimer = setTimeout(tick, 2200);
        return;
      }
      if (del && ci === 0) {
        del = false;
        wi = (wi + 1) % list.length;
      }
      ci += del ? -1 : 1;
      typedTimer = setTimeout(tick, del ? 26 : 52);
    };
    typedTimer = setTimeout(tick, 2200);
  }

  /* Startseite rendern */
  function renderHome() {
    const p = DATA.profile || {};
    document.title = `${p.name || "Portfolio"} – Portfolio`;
    $("#heroEyebrow").textContent = p.eyebrow || "";
    $("#heroName").textContent = p.name || "";
    $("#heroIntro").textContent = p.intro || "";
    $("#typedPrefix").textContent = p.typedPrefix || "";
    startTyped(p.typed);

    const heroArt = $("#heroArt");
    if (heroArt && window.getIllustration) {
      heroArt.innerHTML = window.getIllustration("hero");
    }

    /* Wettbewerbe */
    const comps = DATA.competitions || [];
    const compSec = $("#wettbewerbe");
    if (comps.length) {
      compSec.hidden = false;
      $("#compIntro").textContent = p.competitionsIntro || "";
      const grid = $("#compGrid");
      grid.innerHTML = "";
      comps.forEach((c) => grid.appendChild(makeCard(c, true)));
    } else {
      compSec.hidden = true;
    }

    /* Eigene Projekte (ohne Filterleiste) */
    const projs = DATA.projects || [];
    $("#projIntro").textContent = p.projectsIntro || "";
    const projGrid = $("#projGrid");
    projGrid.innerHTML = "";
    projs.forEach((pr) => projGrid.appendChild(makeCard(pr, false)));

    /* Auszeichnungen & Nachweise */
    const awards = DATA.awards || [];
    const awardsSec = $("#auszeichnungen");
    if (awards.length) {
      awardsSec.hidden = false;
      $("#awardsIntro").textContent = p.awardsIntro || "";
      const ul = $("#awardsList");
      ul.innerHTML = "";
      awards.forEach((a) => {
        const li = document.createElement("li");
        const meta = [a.issuer, a.year].filter(Boolean).join(" · ");
        const u = safeUrl(a.url);
        li.innerHTML =
          `<div>` +
          `<strong>${esc(a.title)}</strong>${meta ? ` <span style="color:var(--muted)">· ${esc(meta)}</span>` : ""}` +
          (a.text ? `<span class="item-sub">${esc(a.text)}</span>` : "") +
          `</div>` +
          (u ? `<div class="item-actions"><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(a.urlLabel || "Ansehen")} &rarr;</a></div>` : "");
        ul.appendChild(li);
      });
    } else {
      awardsSec.hidden = true;
    }

    /* Frei anlegbare eigene Abschnitte */
    const customWrap = $("#customSections");
    customWrap.innerHTML = "";
    (DATA.customSections || []).forEach((sec) => {
      if (!sec.title) return;
      const section = document.createElement("section");
      section.className = "reveal";
      if (sec.id) section.id = "sec-" + sec.id;

      let body = "";
      if (sec.layout === "text") {
        const paras = String(sec.text || "").split(/\n\s*\n/).filter(Boolean)
          .map((t) => `<p>${esc(t)}</p>`).join("");
        body = `<div class="card">${paras}</div>`;
      } else if (sec.layout === "list") {
        const rows = (sec.items || []).map((it) => {
          const u = safeUrl(it.url);
          return `<li><div><strong>${esc(it.title)}</strong>${it.meta ? ` <span style="color:var(--muted)">· ${esc(it.meta)}</span>` : ""}` +
            (it.text ? `<span class="item-sub">${esc(it.text)}</span>` : "") +
            `</div>${u ? `<div class="item-actions"><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Ansehen &rarr;</a></div>` : ""}</li>`;
        }).join("");
        body = `<ul class="list">${rows}</ul>`;
      } else {
        const cards = (sec.items || []).map((it) => {
          const u = safeUrl(it.url);
          const inner = (it.meta ? `<div class="meta-line">${esc(it.meta)}</div>` : "") +
            `<h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>`;
          return u
            ? `<a class="card" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
            : `<div class="card">${inner}</div>`;
        }).join("");
        body = `<div class="grid small">${cards}</div>`;
      }

      section.innerHTML =
        `<h2>${esc(sec.title)}</h2>` +
        (sec.intro ? `<p class="intro">${esc(sec.intro)}</p>` : "") +
        body;
      customWrap.appendChild(section);
    });

    /* Kontakt (nur LinkedIn + optionales Kontaktformular) */
    $("#contactTitle").textContent = p.contactTitle || "Kontakt";
    $("#contactText").textContent = p.contactText || "";
    const linksWrap = $("#contactLinks");
    linksWrap.innerHTML = "";
    const liUrl = safeUrl(p.linkedin);
    if (liUrl) {
      const a = document.createElement("a");
      a.className = "button ghost";
      a.href = liUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "LinkedIn";
      linksWrap.appendChild(a);
    }

    const form = $("#contactForm");
    const box = $("#contactBox");
    const key = (p.formKey || "").trim();
    if (key) {
      form.hidden = false;
      box.classList.remove("no-form");
      $("#formAccessKey").value = key;
    } else {
      form.hidden = true;
      box.classList.add("no-form");
    }

    if (window.bindArtInteraction) window.bindArtInteraction(document);
    observeReveals();
    onScroll();
  }

  /* Kontaktformular (Web3Forms) */
  const cForm = $("#contactForm");
  if (cForm) {
    cForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = $("#formSubmit");
      const status = $("#formStatus");
      btn.disabled = true;
      status.textContent = "Nachricht wird gesendet …";
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: new FormData(cForm)
        });
        const json = await res.json();
        if (res.ok && json.success) {
          status.textContent = "Vielen Dank, die Nachricht wurde erfolgreich versendet.";
          cForm.reset();
          $("#formAccessKey").value = (DATA.profile && DATA.profile.formKey) || "";
        } else {
          status.textContent = "Senden fehlgeschlagen. Bitte später erneut versuchen oder LinkedIn nutzen.";
        }
      } catch (err) {
        status.textContent = "Keine Verbindung möglich. Bitte später erneut versuchen.";
      }
      btn.disabled = false;
    });
  }

  /* Projekt-Detailseite rendern */
  function renderProject() {
    const comps = (DATA.competitions || []).map((x) => ({ ...x, _type: "wettbewerb" }));
    const projs = (DATA.projects || []).map((x) => ({ ...x, _type: "projekt" }));
    const all = [...comps, ...projs];
    const slug = params.get("p");
    let idx = all.findIndex((x) => x.slug === slug);
    if (idx === -1 && isPreview && all.length) idx = 0;

    if (idx === -1) {
      $("#projectPage").innerHTML = `<a class="back-link" href="index.html">&larr; Zur Übersicht</a><p>Eintrag nicht gefunden.</p>`;
      return;
    }

    const item = all[idx];
    const profile = DATA.profile || {};
    document.title = `${item.title} – ${profile.name || "Portfolio"}`;

    const back = $(".back-link");
    if (back) back.href = isPreview ? "index.html?vorschau" : "index.html";

    $("#pType").textContent = item._type === "wettbewerb"
      ? [item.name || "Wettbewerb", item.year].filter(Boolean).join(" · ")
      : "Eigenes Projekt";
    $("#pTitle").textContent = item.title || "";
    $("#pShort").textContent = item.short || "";

    const facts = [
      ["Status", item.status],
      ["Zeitraum", item.period || item.year],
      ["Rolle", item.role],
      ["Werkzeuge", item.tools],
      ["Ergebnis", item.result]
    ].filter((f) => f[1]);
    $("#pFacts").innerHTML = facts.map(([k, v]) => `<span><b>${esc(k)}:</b> ${esc(v)}</span>`).join("");
    $("#pTags").innerHTML = (item.tags || []).map((t) => `<span>${esc(t)}</span>`).join("");

    /* Galerie / Slideshow (zeigt eigene Fotos oder Grafik + Foto-Platzhalter) */
    const gal = $("#pGallery");
    gal.innerHTML = "";
    const imgs = (item.images || []).filter((m) => m && m.src);

    if (imgs.length) {
      gal.appendChild(buildSlider(imgs.map((m) => ({ type: "img", src: m.src, text: m.text || "" }))));
    } else {
      const fallbackSlides = [
        {
          type: "svg",
          html: window.getIllustration ? window.getIllustration(item.art) : "",
          text: "Technische Übersichtsgrafik",
          thumbLabel: "Grafik"
        },
        {
          type: "placeholder",
          title: "Platz für eigene Projektfotos",
          text: "Eigene Bilder lassen sich im Online-Editor (editor.html) unter „Fotos & Slideshow“ hinzufügen – die Galerie übernimmt sie automatisch.",
          caption: "Eigene Fotos folgen",
          thumbLabel: "Fotos +"
        }
      ];
      gal.appendChild(buildSlider(fallbackSlides));
    }

    /* Abschnitte (Absätze + optionale Stichpunkte) */
    const secs = $("#pSections");
    secs.innerHTML = (item.sections || []).map((s) => {
      const paras = String(s.text || "").split(/\n\s*\n/).filter(Boolean)
        .map((t) => `<p>${esc(t)}</p>`).join("");
      const bullets = Array.isArray(s.list)
        ? s.list.filter(Boolean)
        : String(s.list || "").split("\n").map((x) => x.trim()).filter(Boolean);
      const ul = bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
      return `<section><h2>${esc(s.title)}</h2>${paras}${ul}</section>`;
    }).join("");

    /* Externe Berichte & Quellen */
    const validLinks = (item.links || []).filter((l) => l && safeUrl(l.url));
    const linksSec = $("#pLinksSec");
    if (validLinks.length) {
      linksSec.hidden = false;
      $("#pLinks").innerHTML = validLinks.map((l) =>
        `<li><span><strong>${esc(l.title || l.url)}</strong></span>` +
        `<span class="item-actions"><a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">Öffnen &rarr;</a></span></li>`
      ).join("");
    } else {
      linksSec.hidden = true;
    }

    /* Vorheriges / Nächstes Projekt */
    const prev = all[(idx - 1 + all.length) % all.length];
    const next = all[(idx + 1) % all.length];
    const q = isPreview ? "&vorschau" : "";
    $("#pPager").innerHTML =
      `<a href="projekt.html?p=${encodeURIComponent(prev.slug)}${q}">&larr; ${esc(prev.title)}</a>` +
      `<a href="projekt.html?p=${encodeURIComponent(next.slug)}${q}">${esc(next.title)} &rarr;</a>`;

    if (window.bindArtInteraction) window.bindArtInteraction(document);
    onScroll();
  }

  function renderAll() {
    renderChrome();
    if (page === "home") renderHome();
    if (page === "project") renderProject();
  }

  renderAll();

  /* Live-Vorschau aus editor.html */
  if (isPreview) {
    addEventListener("message", (e) => {
      if (!e.data || !e.data.portfolio) return;
      DATA = e.data.portfolio;
      renderAll();
      if (e.data.show && page === "home") {
        const target = document.getElementById(e.data.show);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
})();
