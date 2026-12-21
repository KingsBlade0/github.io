(function(){
const $ = (s, r=document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if(c) e.className = c; if(h!==undefined) e.innerHTML = h; return e; };
const KEY = "portfolioDraft";
const clone = o => JSON.parse(JSON.stringify(o));
const base = {SITE: clone(SITE), FOCUS: clone(FOCUS), PROJECTS: clone(PROJECTS), AWARDS: clone(AWARDS), HOBBIES: clone(HOBBIES)};
let D; try{ D = JSON.parse(localStorage.getItem(KEY)) || clone(base); }catch(e){ D = clone(base); }
let tab = "site", cur = 0;
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(D)); $("#saveState").textContent = "Entwurf gespeichert"; }catch(e){} };
const slug = s => s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

function field(parent, label, obj, key, o = {}){
  const wrap = el("label", "f"); wrap.append(label);
  const inp = o.area ? el("textarea") : o.select ? el("select") : el("input");
  if(o.select) o.select.forEach(v => { const op = el("option", "", v[1]); op.value = v[0]; inp.appendChild(op); });
  if(o.area) inp.rows = o.rows || 3;
  const get = () => o.get ? o.get(obj[key]) : (obj[key] ?? "");
  inp.value = get();
  inp.oninput = () => { obj[key] = o.set ? o.set(inp.value) : inp.value; save(); };
  if(o.hint){ const h = el("small", "", o.hint); wrap.append(el("br"), inp, h); } else wrap.append(inp);
  parent.appendChild(wrap); return inp;
}
const lines = a => (a || []).join("\n");
const unlines = s => s.split("\n").map(x => x.trim()).filter(Boolean);
const paras = s => s.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
function move(arr, i, d){ const j = i + d; if(j < 0 || j >= arr.length) return false; [arr[i], arr[j]] = [arr[j], arr[i]]; return true; }

const tabs = [["site","Allgemein"],["projects","Projekte"],["awards","Auszeichnungen"],["more","Schwerpunkte & Hobbys"],["img","Bilder verkleinern"]];
function render(){
  const t = $("#tabs"); t.innerHTML = "";
  tabs.forEach(([k,n]) => { const b = el("button", k === tab ? "active" : "", n); b.onclick = () => { tab = k; render(); }; t.appendChild(b); });
  const p = $("#panel"); p.innerHTML = "";
  ({site: rSite, projects: rProjects, awards: rAwards, more: rMore, img: rImg})[tab](p);
}

function rSite(p){
  const c = el("div", "card"); p.appendChild(c);
  field(c, "Name", D.SITE, "name");
  field(c, "Zeile über dem Namen", D.SITE, "eyebrow");
  field(c, "Kurzvorstellung", D.SITE, "tagline", {area: true, rows: 3});
  field(c, "Tipp-Texte (eine Zeile pro Text, Satzanfang: „Gerade beschäftigt mich: …“)", D.SITE, "typed", {area: true, rows: 5, get: lines, set: unlines});
  field(c, "GitHub-Link", D.SITE, "github");
  field(c, "LinkedIn-Link", D.SITE, "linkedin");
  field(c, "Text in der Fußzeile", D.SITE, "footer");
}

function rProjects(p){
  const box = el("div", "split"); p.appendChild(box);
  const list = el("div", "card plist"); box.appendChild(list);
  D.PROJECTS.forEach((x, i) => { const b = el("button", i === cur ? "active" : "", (x.type === "wettbewerb" ? "🏆 " : "") + (x.title || "(ohne Titel)")); b.onclick = () => { cur = i; render(); }; list.appendChild(b); });
  const add = el("button", "button", "+ Neuer Eintrag"); add.onclick = () => { D.PROJECTS.push({slug: "neu-" + Date.now().toString(36), type: "projekt", title: "Neues Projekt", short: "", status: "", tags: [], period: "", role: "", tools: "", cover: "cover.jpg", images: [], sections: [{title: "Die Idee", text: [""]}], docs: []}); cur = D.PROJECTS.length - 1; save(); render(); };
  list.appendChild(add);
  const d = el("div", "card"); box.appendChild(d);
  const x = D.PROJECTS[cur]; if(!x){ d.textContent = "Noch kein Eintrag."; return; }
  const tools = el("p", "", ""); d.appendChild(tools);
  const up = el("button", "button ghost", "↑"), dn = el("button", "button ghost", "↓"), del = el("button", "button ghost", "Löschen");
  up.onclick = () => { if(move(D.PROJECTS, cur, -1)){ cur--; save(); render(); } };
  dn.onclick = () => { if(move(D.PROJECTS, cur, 1)){ cur++; save(); render(); } };
  del.onclick = () => { if(confirm("Eintrag wirklich löschen?")){ D.PROJECTS.splice(cur, 1); cur = Math.max(0, cur - 1); save(); render(); } };
  tools.append(up, dn, del);
  field(d, "Art", x, "type", {select: [["projekt","Eigenes Projekt"],["wettbewerb","Wettbewerb"]]});
  const ti = field(d, "Titel", x, "title");
  field(d, "Ordnername (nur Kleinbuchstaben, Zahlen, Bindestriche)", x, "slug", {set: v => slug(v), hint: "Bilder liegen später in projekte/" + x.slug + "/"});
  field(d, "Kurzbeschreibung (1 Satz, erscheint auf der Karte)", x, "short", {area: true, rows: 2});
  field(d, "Status (z. B. In Arbeit)", x, "status");
  field(d, "Zeitraum", x, "period");
  field(d, "Rolle", x, "role");
  field(d, "Werkzeuge", x, "tools");
  if(x.type === "wettbewerb") field(d, "Ergebnis / Platzierung", x, "result");
  field(d, "Tags (mit Komma getrennt)", x, "tags", {get: a => (a || []).join(", "), set: s => s.split(",").map(v => v.trim()).filter(Boolean)});
  field(d, "Titelbild (Dateiname im Projektordner)", x, "cover");

  d.appendChild(el("h3", "", "Bilder (Reihenfolge = Reihenfolge in der Slideshow)"));
  const imgs = el("div", ""); d.appendChild(imgs);
  const rImgs = () => { imgs.innerHTML = ""; x.images.forEach((im, i) => {
    const row = el("div", "row"); field(row, "Datei", im, "file"); field(row, "Bildunterschrift", im, "caption");
    const a = el("button", "button ghost", "↑"), b = el("button", "button ghost", "↓"), c = el("button", "button ghost", "✕");
    a.onclick = () => { if(move(x.images, i, -1)){ save(); rImgs(); } }; b.onclick = () => { if(move(x.images, i, 1)){ save(); rImgs(); } }; c.onclick = () => { x.images.splice(i, 1); save(); rImgs(); };
    row.append(a, b, c); imgs.appendChild(row); }); };
  rImgs();
  const pick = el("input"); pick.type = "file"; pick.multiple = true; pick.accept = "image/*";
  pick.onchange = () => { [...pick.files].forEach(f => x.images.push({file: f.name.toLowerCase().replace(/\s+/g, "-"), caption: ""})); save(); rImgs(); };
  const pl = el("label", "f", "Bilder von deinem Computer wählen (trägt nur die Dateinamen ein):<br>"); pl.appendChild(pick); d.appendChild(pl);

  d.appendChild(el("h3", "", "Abschnitte"));
  const secs = el("div", ""); d.appendChild(secs);
  const rSecs = () => { secs.innerHTML = ""; x.sections.forEach((s, i) => {
    const b = el("div", "sub"); field(b, "Überschrift", s, "title");
    field(b, "Text (Absätze mit Leerzeile trennen)", s, "text", {area: true, rows: 4, get: a => (a || []).join("\n\n"), set: paras});
    field(b, "Stichpunkte (eine Zeile pro Punkt)", s, "list", {area: true, rows: 3, get: lines, set: a => { const l = unlines(a); return l.length ? l : undefined; }});
    const u = el("button", "button ghost", "↑"), dd = el("button", "button ghost", "↓"), c = el("button", "button ghost", "Abschnitt löschen");
    u.onclick = () => { if(move(x.sections, i, -1)){ save(); rSecs(); } }; dd.onclick = () => { if(move(x.sections, i, 1)){ save(); rSecs(); } }; c.onclick = () => { x.sections.splice(i, 1); save(); rSecs(); };
    b.append(u, dd, c); secs.appendChild(b); });
    const a = el("button", "button ghost", "+ Abschnitt"); a.onclick = () => { x.sections.push({title: "Neuer Abschnitt", text: [""]}); save(); rSecs(); }; secs.appendChild(a); };
  rSecs();

  if(x.type === "wettbewerb"){
    d.appendChild(el("h3", "", "PDF-Downloads (nur bei Wettbewerben)"));
    const docs = el("div", ""); d.appendChild(docs);
    const rDocs = () => { docs.innerHTML = ""; (x.docs = x.docs || []).forEach((dc, i) => { const row = el("div", "row"); field(row, "Datei", dc, "file"); field(row, "Titel", dc, "title"); const c = el("button", "button ghost", "✕"); c.onclick = () => { x.docs.splice(i, 1); save(); rDocs(); }; row.appendChild(c); docs.appendChild(row); });
      const a = el("button", "button ghost", "+ PDF"); a.onclick = () => { x.docs.push({file: "dokumentation.pdf", title: "Dokumentation (PDF)"}); save(); rDocs(); }; docs.appendChild(a); };
    rDocs();
  }
}

function rAwards(p){
  const c = el("div", "card"); p.appendChild(c);
  c.appendChild(el("p", "intro", "Auszeichnungen und Nachweise, die nicht in den Lebenslauf passen. Ein Download (PDF oder Bild im Ordner <code>dokumente/</code>) ist optional."));
  const L = el("div", ""); c.appendChild(L);
  const rr = () => { L.innerHTML = ""; D.AWARDS.forEach((a, i) => {
    const b = el("div", "sub"); field(b, "Titel", a, "title"); field(b, "Organisation", a, "issuer"); field(b, "Jahr", a, "year"); field(b, "Kurzer Text", a, "text"); field(b, "Datei (z. B. dokumente/englisch.pdf, leer = kein Download)", a, "file");
    const u = el("button", "button ghost", "↑"), dd = el("button", "button ghost", "↓"), x = el("button", "button ghost", "Löschen");
    u.onclick = () => { if(move(D.AWARDS, i, -1)){ save(); rr(); } }; dd.onclick = () => { if(move(D.AWARDS, i, 1)){ save(); rr(); } }; x.onclick = () => { D.AWARDS.splice(i, 1); save(); rr(); };
    b.append(u, dd, x); L.appendChild(b); });
    const a = el("button", "button", "+ Neue Auszeichnung"); a.onclick = () => { D.AWARDS.push({title: "", issuer: "", year: "", text: "", file: ""}); save(); rr(); }; L.appendChild(a); };
  rr();
}

function rMore(p){
  const c1 = el("div", "card"); p.appendChild(c1); c1.appendChild(el("h2", "", "Woran ich gern arbeite"));
  const l1 = el("div", ""); c1.appendChild(l1);
  const r1 = () => { l1.innerHTML = ""; D.FOCUS.forEach((f, i) => { const b = el("div", "sub"); field(b, "Titel", f, "title"); field(b, "Text", f, "text"); const x = el("button", "button ghost", "Löschen"); x.onclick = () => { D.FOCUS.splice(i, 1); save(); r1(); }; b.appendChild(x); l1.appendChild(b); });
    const a = el("button", "button ghost", "+ Hinzufügen"); a.onclick = () => { D.FOCUS.push({title: "", text: ""}); save(); r1(); }; l1.appendChild(a); };
  r1();
  const c2 = el("div", "card"); p.appendChild(c2); c2.appendChild(el("h2", "", "Hobbys"));
  const l2 = el("div", ""); c2.appendChild(l2);
  const r2 = () => { l2.innerHTML = ""; D.HOBBIES.forEach((f, i) => { const b = el("div", "sub"); field(b, "Titel", f, "title"); field(b, "Text", f, "text"); const x = el("button", "button ghost", "Löschen"); x.onclick = () => { D.HOBBIES.splice(i, 1); save(); r2(); }; b.appendChild(x); l2.appendChild(b); });
    const a = el("button", "button ghost", "+ Hinzufügen"); a.onclick = () => { D.HOBBIES.push({title: "", text: ""}); save(); r2(); }; l2.appendChild(a); };
  r2();
}

function rImg(p){
  const c = el("div", "card"); p.appendChild(c);
  c.innerHTML = "<h2>Bilder verkleinern</h2><p class='intro'>Wähle Fotos aus. Sie werden im Browser auf höchstens 1600 Pixel Kantenlänge verkleinert und als JPG gespeichert. Nichts wird hochgeladen.</p>";
  const inp = el("input"); inp.type = "file"; inp.multiple = true; inp.accept = "image/*"; c.appendChild(inp);
  const out = el("ul", "list"); c.appendChild(out);
  inp.onchange = async () => {
    out.innerHTML = "";
    for(const f of inp.files){
      const li = el("li", "", `<span>${f.name}</span><span class="badge">arbeitet …</span>`); out.appendChild(li);
      try{
        const bm = await createImageBitmap(f); const s = Math.min(1, 1600 / Math.max(bm.width, bm.height));
        const cv = document.createElement("canvas"); cv.width = Math.round(bm.width * s); cv.height = Math.round(bm.height * s);
        cv.getContext("2d").drawImage(bm, 0, 0, cv.width, cv.height);
        const blob = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.85));
        const name = f.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";
        const url = URL.createObjectURL(blob);
        li.innerHTML = `<span>${name} · ${cv.width}×${cv.height} · ${Math.round(f.size/1024)} KB &rarr; ${Math.round(blob.size/1024)} KB</span><a href="${url}" download="${name}">Speichern</a>`;
      }catch(e){ li.innerHTML = `<span>${f.name}</span><span class="badge">nicht lesbar</span>`; }
    }
  };
}

function build(){
  const j = o => JSON.stringify(o, null, 2);
  return `// Automatisch vom Editor erzeugt (${new Date().toLocaleString("de-DE")}).\n// Du kannst diese Datei weiter im Editor bearbeiten (editor.html).\n\nconst SITE = ${j(D.SITE)};\n\nconst FOCUS = ${j(D.FOCUS)};\n\nconst PROJECTS = ${j(D.PROJECTS)};\n\nconst AWARDS = ${j(D.AWARDS)};\n\nconst HOBBIES = ${j(D.HOBBIES)};\n`;
}
$("#dl").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([build()], {type: "text/javascript"})); a.download = "data.js"; a.click(); };
$("#cp").onclick = () => navigator.clipboard.writeText(build()).then(() => { $("#cp").textContent = "Kopiert!"; setTimeout(() => $("#cp").textContent = "Text kopieren", 1500); });
$("#reset").onclick = () => { if(confirm("Entwurf verwerfen und zum Stand der Website zurückkehren?")){ localStorage.removeItem(KEY); D = clone(base); cur = 0; render(); } };
render();
})();
