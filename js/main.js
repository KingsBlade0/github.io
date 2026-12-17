(function(){
const $ = (s, r=document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if(c) e.className = c; if(h!==undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mail = SITE.email.join("@");
const page = document.body.dataset.page;

// Theme
const root = document.documentElement;
$("#themeBtn").addEventListener("click", () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = t; localStorage.setItem("theme", t);
  $("#themeBtn").innerHTML = t === "dark" ? "&#9788;" : "&#9790;";
});
$("#themeBtn").innerHTML = root.dataset.theme === "dark" ? "&#9788;" : "&#9790;";
$("#brand").textContent = SITE.name;
$("#footText").textContent = "© " + new Date().getFullYear() + " " + SITE.name + " · " + SITE.footer;
document.title = document.title.replace("Portfolio", SITE.name);

// Progress + to-top
const toTop = $("#toTop"), bar = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + "%";
  toTop.hidden = h.scrollTop < 600;
}, {passive: true});
toTop.addEventListener("click", () => scrollTo({top: 0, behavior: "smooth"}));

// Reveal
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("visible"); io.unobserve(e.target);} }), {threshold: .08});
const observe = () => document.querySelectorAll(".reveal:not(.visible)").forEach(n => io.observe(n));

// Lightbox
const lb = $("#lightbox"); let lbItems = [], lbIdx = 0;
function lbShow(i){
  lbIdx = (i + lbItems.length) % lbItems.length;
  const it = lbItems[lbIdx];
  $("img", lb).src = it.src; $("figcaption", lb).textContent = it.caption || "";
  lb.hidden = false;
}
function lbClose(){ lb.hidden = true; }
$(".lb-close").onclick = lbClose;
$(".lb-prev").onclick = () => lbShow(lbIdx - 1);
$(".lb-next").onclick = () => lbShow(lbIdx + 1);
lb.addEventListener("click", e => { if(e.target === lb) lbClose(); });
addEventListener("keydown", e => {
  if(lb.hidden) return;
  if(e.key === "Escape") lbClose();
  if(e.key === "ArrowLeft") lbShow(lbIdx - 1);
  if(e.key === "ArrowRight") lbShow(lbIdx + 1);
});

// Dokumente prüfen
const isFile = location.protocol === "file:";
function addDoc(ul, title, file){
  const li = el("li", "", `<span>${esc(title)}</span>`);
  ul.appendChild(li);
  const ok = () => { li.innerHTML = `<span>${esc(title)}</span><span><a href="${file}" target="_blank" rel="noopener">Ansehen</a> · <a href="${file}" download>Download</a></span>`; };
  const missing = () => { li.classList.add("missing"); li.innerHTML = `<span>${esc(title)}</span><span class="badge">folgt</span>`; };
  if(isFile) return ok();
  fetch(file, {method: "HEAD"}).then(r => r.ok ? ok() : missing()).catch(missing);
}

function projectCard(p){
  const a = el("a", "card", `
    <img src="projekte/${p.slug}/${p.cover}" alt="${esc(p.title)}" loading="lazy" onerror="this.style.visibility='hidden'">
    <h3>${esc(p.title)}</h3><p>${esc(p.short)}</p>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`);
  a.href = "projekt.html?p=" + encodeURIComponent(p.slug);
  return a;
}

if(page === "home"){
  $("#heroEyebrow").textContent = SITE.eyebrow;
  $("#heroName").textContent = SITE.name;
  $("#heroTagline").textContent = SITE.tagline;

  // Tipp-Animation
  const tEl = $("#typed"); let wi = 0, ci = 0, del = false;
  (function tick(){
    const word = SITE.typed[wi];
    tEl.textContent = word.slice(0, ci);
    if(!del && ci === word.length){ del = true; return setTimeout(tick, 1400); }
    if(del && ci === 0){ del = false; wi = (wi + 1) % SITE.typed.length; }
    ci += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();

  // Projekte + Filter
  const grid = $("#projectGrid"), filt = $("#filters");
  const cats = ["Alle", ...new Set(PROJECTS.map(p => p.cat))];
  function render(c){
    grid.innerHTML = "";
    PROJECTS.filter(p => c === "Alle" || p.cat === c).forEach(p => grid.appendChild(projectCard(p)));
    filt.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.textContent === c));
  }
  cats.forEach(c => { const b = el("button", "", esc(c)); b.onclick = () => render(c); filt.appendChild(b); });
  render("Alle");

  $("#timeline").innerHTML = TIMELINE.map(t => `<li><time>${esc(t.time)}</time><div><strong>${esc(t.title)}</strong>${t.where ? ", " + esc(t.where) : ""}<br><span style="color:var(--muted)">${esc(t.text)}</span></div></li>`).join("");
  $("#skills").innerHTML = SKILLS.map(s => `<div class="card"><h3>${esc(s.group)}</h3><div class="tags">${s.items.map(i => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  const certs = $("#certs");
  CERTS.forEach(c => certs.appendChild(el("li", "", `<span><strong>${esc(c.title)}</strong> · ${esc(c.issuer)} · ${esc(c.year)}</span>` + (c.file ? `<a href="${c.file}" target="_blank" rel="noopener">Zertifikat</a>` : ""))));
  if(!CERTS.length) $("#zertifikate").remove();

  $("#seeking").innerHTML = `<h3>${esc(SEEKING.title)}</h3><ul>${SEEKING.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>`;
  DOCS.forEach(d => addDoc($("#docs"), d.title, d.file));
  $("#hobbies").innerHTML = HOBBIES.map(h => `<div class="card"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join("");

  // Kontakt: Mail erst per JS zusammensetzen (Spam-Schutz) + Kopieren
  const cb = $("#contactButtons");
  const m = el("a", "button", "E-Mail schreiben"); m.href = "mailto:" + mail; cb.appendChild(m);
  const cp = el("button", "button ghost", "Adresse kopieren");
  cp.onclick = () => navigator.clipboard.writeText(mail).then(() => { cp.textContent = "Kopiert!"; setTimeout(() => cp.textContent = "Adresse kopieren", 1500); });
  cb.appendChild(cp);
  if(SITE.github){ const g = el("a", "button ghost", "GitHub"); g.href = SITE.github; g.target = "_blank"; g.rel = "noopener"; cb.appendChild(g); }
  if(SITE.linkedin){ const l = el("a", "button ghost", "LinkedIn"); l.href = SITE.linkedin; l.target = "_blank"; l.rel = "noopener"; cb.appendChild(l); }
}

if(page === "project"){
  const slug = new URLSearchParams(location.search).get("p");
  const idx = PROJECTS.findIndex(p => p.slug === slug);
  const p = PROJECTS[idx];
  if(!p){ $("#projectPage").innerHTML = "<p>Projekt nicht gefunden. <a href='index.html#projekte'>Zur Übersicht</a></p>"; }
  else {
    document.title = p.title + " – " + SITE.name;
    $("#pTitle").textContent = p.title;
    $("#pShort").textContent = p.short;
    $("#pFacts").innerHTML = [["Zeitraum", p.period], ["Rolle", p.role], ["Werkzeuge", p.tools]].filter(f => f[1]).map(f => `<span><b>${f[0]}:</b> ${esc(f[1])}</span>`).join("");
    $("#pTags").innerHTML = p.tags.map(t => `<span>${esc(t)}</span>`).join("");
    $("#pText").innerHTML = p.text.map(t => `<p>${esc(t)}</p>`).join("");
    if(p.results && p.results.length) $("#pResults").innerHTML = p.results.map(r => `<li>${esc(r)}</li>`).join(""); else $("#pResultSec").remove();

    if(p.images.length){
      lbItems = p.images.map(i => ({src: `projekte/${p.slug}/${i.file}`, caption: i.caption}));
      const g = $("#pGallery");
      lbItems.forEach((it, i) => {
        const f = el("figure", "", `<img src="${it.src}" alt="${esc(it.caption || p.title)}" loading="lazy">` + (it.caption ? `<figcaption>${esc(it.caption)}</figcaption>` : ""));
        f.onclick = () => lbShow(i); g.appendChild(f);
      });
    } else $("#pGallerySec").remove();

    if(p.docs.length){
      p.docs.forEach(d => addDoc($("#pDocs"), d.title, `projekte/${p.slug}/${d.file}`));
      const first = p.docs[0];
      const btn = el("button", "button ghost", "PDF hier einblenden");
      btn.onclick = () => { $("#pPdfView").innerHTML = `<iframe class="pdfview" src="projekte/${p.slug}/${first.file}" title="${esc(first.title)}"></iframe>`; btn.remove(); };
      $("#pPdfView").appendChild(btn);
    } else $("#pDocsSec").remove();

    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(idx + 1) % PROJECTS.length];
    $("#pPager").innerHTML = `<a href="projekt.html?p=${prev.slug}">&larr; ${esc(prev.title)}</a><a href="projekt.html?p=${next.slug}">${esc(next.title)} &rarr;</a>`;
  }
}
observe();
})();
