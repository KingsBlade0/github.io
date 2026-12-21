(function(){
const $ = (s, r=document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if(c) e.className = c; if(h!==undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const page = document.body.dataset.page;
const root = document.documentElement;

// Theme (Standard: hell)
const tb = $("#themeBtn");
const icon = () => tb.innerHTML = root.dataset.theme === "dark" ? "&#9788;" : "&#9790;";
tb.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = t; try{localStorage.setItem("theme", t)}catch(e){} icon(); };
icon();
$("#brand").textContent = SITE.name;
$("#footText").textContent = "© " + new Date().getFullYear() + " " + SITE.name + " · " + SITE.footer;
(function(){ const s = $("#social"); [["LinkedIn", SITE.linkedin], ["GitHub", SITE.github]].forEach(([n, u]) => { if(u){ const a = el("a", "", n); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; s.appendChild(a); } }); })();
document.title = SITE.name + (page === "home" ? " – Portfolio" : "");
if(!AWARDS.length){ const n = $("#navCert"); if(n) n.remove(); }

// Fortschritt + nach oben
const toTop = $("#toTop"), bar = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + "%";
  toTop.hidden = h.scrollTop < 600;
}, {passive: true});
toTop.onclick = () => scrollTo({top: 0, behavior: "smooth"});

// Einblenden
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("visible"); io.unobserve(e.target); } }), {threshold: .08});

// Lightbox
const lb = $("#lightbox"); let lbItems = [], lbIdx = 0;
function lbShow(i){ lbIdx = (i + lbItems.length) % lbItems.length; const it = lbItems[lbIdx]; $("img", lb).src = it.src; $("figcaption", lb).textContent = it.caption || ""; lb.hidden = false; }
const lbClose = () => lb.hidden = true;
$(".lb-close").onclick = lbClose;
$(".lb-prev").onclick = () => lbShow(lbIdx - 1);
$(".lb-next").onclick = () => lbShow(lbIdx + 1);
lb.addEventListener("click", e => { if(e.target === lb) lbClose(); });
addEventListener("keydown", e => { if(lb.hidden) return; if(e.key === "Escape") lbClose(); if(e.key === "ArrowLeft") lbShow(lbIdx - 1); if(e.key === "ArrowRight") lbShow(lbIdx + 1); });

// Dokumentzeile (zeigt "folgt", wenn Datei fehlt)
const isFile = location.protocol === "file:";
function addDoc(ul, title, file, meta, extra){
  const label = (meta ? "<strong>" + esc(title) + "</strong> · " + esc(meta) : esc(title)) + (extra ? `<br><small style="color:var(--muted)">${esc(extra)}</small>` : "");
  const li = el("li", "", `<span>${label}</span>`);
  ul.appendChild(li);
  const ok = () => li.innerHTML = `<span>${label}</span><span><a href="${file}" target="_blank" rel="noopener">Ansehen</a> · <a href="${file}" download>Download</a></span>`;
  const missing = () => { li.classList.add("missing"); li.innerHTML = `<span>${label}</span><span class="badge">folgt</span>`; };
  if(isFile) return ok();
  fetch(file, {method: "HEAD"}).then(r => r.ok ? ok() : missing()).catch(missing);
}

function card(p){
  const a = el("a", "card", `
    <img src="projekte/${p.slug}/${p.cover}" alt="${esc(p.title)}" loading="lazy" onerror="this.style.visibility='hidden'">
    ${p.status ? `<span class="status">${esc(p.status)}</span>` : ""}
    <h3>${esc(p.title)}</h3><p>${esc(p.short)}</p>
    ${p.result ? `<p><strong>Ergebnis:</strong> ${esc(p.result)}</p>` : ""}
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`);
  a.href = "projekt.html?p=" + encodeURIComponent(p.slug);
  return a;
}

// Slideshow
function buildSlider(items){
  const wrap = el("div", "slider");
  wrap.innerHTML = `<div class="stage"><div class="track" tabindex="0" aria-label="Bilder"></div><button class="nav prev" aria-label="Vorheriges Bild">&#8249;</button><button class="nav next" aria-label="Nächstes Bild">&#8250;</button><span class="counter"></span></div><div class="thumbs"></div>`;
  const track = $(".track", wrap), thumbs = $(".thumbs", wrap), counter = $(".counter", wrap);
  const slides = []; let cur = 0, suppress = false;
  const nearest = () => { const c = track.scrollLeft + track.clientWidth / 2; let best = 0, bd = 1e9; slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - c); if(d < bd){ bd = d; best = i; } }); return best; };
  const go = i => { i = Math.max(0, Math.min(items.length - 1, i)); const s = slides[i]; track.scrollTo({left: s.offsetLeft + s.offsetWidth / 2 - track.clientWidth / 2, behavior: "smooth"}); };
  const upd = () => {
    cur = nearest();
    counter.textContent = (cur + 1) + " / " + items.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === cur));
    [...thumbs.children].forEach((t, i) => t.classList.toggle("active", i === cur));
    const a = thumbs.children[cur]; if(a) thumbs.scrollTo({left: a.offsetLeft - thumbs.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth"});
  };
  items.forEach((it, i) => {
    const f = el("figure", "slide", `<img src="${it.src}" alt="${esc(it.caption || "Bild " + (i+1))}" draggable="false" ${i > 2 ? 'loading="lazy"' : ""}><figcaption>${esc(it.caption || "")}</figcaption>`);
    f.onclick = () => { if(suppress) return; if(i === cur){ lbItems = items; lbShow(i); } else go(i); };
    $("img", f).addEventListener("load", upd);
    track.appendChild(f); slides.push(f);
    const t = el("img"); t.src = it.src; t.alt = ""; t.loading = "lazy"; t.onclick = () => go(i); thumbs.appendChild(t);
  });
  track.addEventListener("scroll", () => { clearTimeout(track._t); track._t = setTimeout(upd, 40); }, {passive: true});
  addEventListener("resize", upd);
  $(".prev", wrap).onclick = () => go(cur - 1);
  $(".next", wrap).onclick = () => go(cur + 1);
  track.addEventListener("keydown", e => { if(e.key === "ArrowRight"){ e.preventDefault(); go(cur + 1); } if(e.key === "ArrowLeft"){ e.preventDefault(); go(cur - 1); } });
  // Maus-Ziehen
  let drag = null;
  track.addEventListener("pointerdown", e => { if(e.pointerType !== "mouse" || e.button !== 0) return; drag = {x: e.clientX, l: track.scrollLeft, moved: false}; });
  addEventListener("pointermove", e => { if(!drag) return; const dx = e.clientX - drag.x; if(Math.abs(dx) > 5){ drag.moved = true; track.classList.add("dragging"); } if(drag.moved) track.scrollLeft = drag.l - dx; });
  addEventListener("pointerup", () => { if(!drag) return; const mv = drag.moved; drag = null; track.classList.remove("dragging"); if(mv){ suppress = true; go(nearest()); setTimeout(() => suppress = false, 0); } });
  if(items.length < 2){ $(".prev", wrap).remove(); $(".next", wrap).remove(); thumbs.remove(); }
  setTimeout(upd, 0);
  return wrap;
}

if(page === "home"){
  $("#heroEyebrow").textContent = SITE.eyebrow;
  $("#heroName").textContent = SITE.name;
  $("#heroTagline").textContent = SITE.tagline;
  const tEl = $("#typed"); let wi = 0, ci = 0, del = false;
  (function tick(){
    const word = SITE.typed[wi];
    tEl.textContent = word.slice(0, ci);
    if(!del && ci === word.length){ del = true; return setTimeout(tick, 1500); }
    if(del && ci === 0){ del = false; wi = (wi + 1) % SITE.typed.length; }
    ci += del ? -1 : 1;
    setTimeout(tick, del ? 30 : 60);
  })();

  const comps = PROJECTS.filter(p => p.type === "wettbewerb"), projs = PROJECTS.filter(p => p.type !== "wettbewerb");
  if(comps.length){ $("#compIntro").textContent = "Aufgaben mit einem konkreten Ziel und Nutzen, meist im Team."; comps.forEach(p => $("#compGrid").appendChild(card(p))); } else $("#wettbewerbe").remove();
  $("#projIntro").textContent = "Projekte, die vor allem aus Neugier und Spaß am Bauen entstehen.";
  projs.forEach(p => $("#projectGrid").appendChild(card(p)));

  AWARDS.forEach(c => { const meta = [c.issuer, c.year].filter(Boolean).join(" · "); if(c.file) addDoc($("#certs"), c.title, c.file, meta, c.text); else $("#certs").appendChild(el("li", "", `<span><strong>${esc(c.title)}</strong>${meta ? " · " + esc(meta) : ""}${c.text ? `<br><small style="color:var(--muted)">${esc(c.text)}</small>` : ""}</span>`)); });
  if(!AWARDS.length) $("#auszeichnungen").remove();
  $("#focus").innerHTML = FOCUS.map(f => `<div class="card"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("");
  $("#hobbies").innerHTML = HOBBIES.map(h => `<div class="card"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join("");

}

if(page === "project"){
  const slug = new URLSearchParams(location.search).get("p");
  const idx = PROJECTS.findIndex(p => p.slug === slug), p = PROJECTS[idx];
  if(!p){ $("#projectPage").innerHTML = "<p>Eintrag nicht gefunden. <a href='index.html'>Zur Startseite</a></p>"; }
  else {
    document.title = p.title + " – " + SITE.name;
    $("#pType").textContent = p.type === "wettbewerb" ? "Wettbewerb" : "Eigenes Projekt";
    $("#pTitle").textContent = p.title;
    $("#pShort").textContent = p.short;
    $("#pFacts").innerHTML = [["Status", p.status], ["Zeitraum", p.period], ["Rolle", p.role], ["Werkzeuge", p.tools], ["Ergebnis", p.result]].filter(f => f[1]).map(f => `<span><b>${f[0]}:</b> ${esc(f[1])}</span>`).join("");
    $("#pTags").innerHTML = p.tags.map(t => `<span>${esc(t)}</span>`).join("");
    if(p.images && p.images.length) $("#pSlider").appendChild(buildSlider(p.images.map(i => ({src: `projekte/${p.slug}/${i.file}`, caption: i.caption}))));
    $("#pSections").innerHTML = (p.sections || []).map(s => `<section><h2>${esc(s.title)}</h2>${(s.text || []).map(t => `<p>${esc(t)}</p>`).join("")}${s.list ? `<ul>${s.list.map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}</section>`).join("");
    if(p.docs && p.docs.length && p.type === "wettbewerb"){
      p.docs.forEach(d => addDoc($("#pDocs"), d.title, `projekte/${p.slug}/${d.file}`));
      const first = p.docs[0], btn = el("button", "button ghost", "PDF hier einblenden");
      btn.onclick = () => { $("#pPdfView").innerHTML = `<iframe class="pdfview" src="projekte/${p.slug}/${first.file}" title="${esc(first.title)}"></iframe>`; };
      $("#pPdfView").appendChild(btn);
    } else $("#pDocsSec").remove();
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(idx + 1) % PROJECTS.length];
    $("#pPager").innerHTML = `<a href="projekt.html?p=${prev.slug}">&larr; ${esc(prev.title)}</a><a href="projekt.html?p=${next.slug}">${esc(next.title)} &rarr;</a>`;
  }
}
document.querySelectorAll(".reveal:not(.visible)").forEach(n => io.observe(n));
})();
