/* Online-Editor ohne Code. Läuft nur im Browser. Verbindung nach außen besteht nur zu GitHub beim Veröffentlichen. */
(function () {
  const $ = (id) => document.getElementById(id);
  const site = window.PORTFOLIO_DATA;
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const slugify = (s) => String(s || "neu").toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "eintrag";

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem("portfolio-v2-" + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem("portfolio-v2-" + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem("portfolio-v2-" + k); } catch (e) {} }
  };

  /* Neue Fotos liegen bis zum Veröffentlichen lokal in IndexedDB */
  let files = {}, db = null;
  const openDb = () => new Promise((ok) => {
    try {
      const r = indexedDB.open("portfolio-editor-v2", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("files");
      r.onsuccess = () => { db = r.result; ok(); };
      r.onerror = () => ok();
    } catch (e) { ok(); }
  });
  const filesTx = (mode) => db && db.transaction("files", mode).objectStore("files");
  const loadFiles = () => new Promise((ok) => {
    const s = filesTx("readonly");
    if (!s) return ok();
    s.openCursor().onsuccess = (e) => {
      const c = e.target.result;
      if (!c) return ok();
      files[c.key] = c.value;
      c.continue();
    };
  });

  let draft = clone(site), tab = "Allgemein", undo = null, opened = new Set();
  let previewSlug = (draft.competitions[0] || draft.projects[0] || {}).slug || "";
  const saved = store.get("draft"), meta = store.get("meta") || {};
  if (saved && saved.profile && !same(saved, site)) draft = saved;

  const T = (k, label, hint) => ({ k, label, hint, type: "text" });
  const A = (k, label, hint) => ({ k, label, hint, type: "area" });
  const L = (k, label, hint) => ({ k, label, hint, type: "lines" });

  const DRAWINGS = {
    printer: "3D-Drucker (Benchy)",
    enclosure: "3D-Drucker-Einhausung",
    drone: "3-Zoll FPV-Drohne",
    server: "Heimserver & NAS",
    vtol: "VTOL-Flugzeug",
    racer: "Solarrennwagen",
    rocket: "Raketenmotor-Prüfstand",
    rover: "Selbstfahrendes Kettenfahrzeug"
  };

  const LAYOUTS = {
    cards: "Karten-Raster (z. B. Schwerpunkte / Hobbys)",
    list: "Zeilen-Liste (z. B. Zertifikate / Links)",
    text: "Textblock (Freitext)"
  };

  const projectDetails = [
    { k: "images", label: "Fotos & Slideshow", type: "images" },
    { k: "art", label: "Technische Zeichnung", hint: "Wird angezeigt, solange keine eigenen Fotos hochgeladen sind (und bleibt auf der Projektseite einblendbar).", type: "select", options: DRAWINGS },
    A("short", "Kurzbeschreibung (Karte & Einleitung)"),
    T("tools", "Werkzeuge & Technik"),
    { k: "tags", label: "Schlagwörter / Filter", hint: "Mit Komma trennen.", type: "tags" },
    {
      k: "sections", label: "Projekt-Abschnitte (Detailseite)", type: "list", one: "Abschnitt",
      fields: [
        T("title", "Überschrift"),
        A("text", "Fließtext", "Leerzeile erzeugt einen neuen Absatz."),
        L("list", "Stichpunkte (optional)", "Ein Stichpunkt pro Zeile.")
      ],
      blank: { title: "", text: "", list: [] }
    },
    {
      k: "links", label: "Berichte & Quellen", type: "list", one: "Link",
      fields: [T("title", "Beschriftung"), T("url", "URL", "Beginnt mit https://")],
      blank: { title: "", url: "" }
    }
  ];

  const blankProj = { slug: "", title: "", status: "", period: "", role: "", tools: "", tags: [], short: "", sections: [], images: [], links: [], art: "printer" };

  const TABS = {
    Allgemein: {
      show: "start", at: "profile",
      fields: [
        T("name", "Name"),
        T("eyebrow", "Zeile über dem Namen"),
        A("intro", "Vorstellung im Kopfbereich"),
        T("typedPrefix", "Text vor der Schreibmaschinen-Zeile"),
        L("typed", "Wechselnde Fokus-Zeilen", "Eine Zeile pro Eintrag."),
        T("competitionsIntro", "Einleitung unter „Wettbewerbe“"),
        T("projectsIntro", "Einleitung unter „Eigene Projekte“"),
        T("awardsIntro", "Einleitung unter „Auszeichnungen & Nachweise“"),
        T("footerText", "Fußzeilen-Zusatz")
      ]
    },
    Wettbewerbe: {
      show: "wettbewerbe",
      list: {
        k: "competitions", one: "Wettbewerb", main: true, isProject: true,
        fields: [
          T("title", "Projekttitel"),
          T("name", "Wettbewerb", "z. B. Jugend forscht"),
          T("year", "Jahr"),
          T("period", "Zeitraum"),
          T("role", "Rolle im Team"),
          T("result", "Ergebnis / Platzierung"),
          T("status", "Status"),
          ...projectDetails
        ],
        blank: { ...blankProj, name: "", year: "", result: "" }
      }
    },
    Projekte: {
      show: "projekte",
      list: {
        k: "projects", one: "Projekt", main: true, isProject: true,
        fields: [
          T("title", "Projekttitel"),
          T("status", "Status", "z. B. Im Einsatz, In Arbeit"),
          T("period", "Zeitraum"),
          T("role", "Rolle", "z. B. Einzelprojekt"),
          ...projectDetails
        ],
        blank: { ...blankProj }
      }
    },
    Auszeichnungen: {
      show: "auszeichnungen",
      list: {
        k: "awards", one: "Auszeichnung", main: true,
        fields: [
          T("title", "Titel der Auszeichnung"),
          T("issuer", "Organisation / Ort"),
          T("year", "Jahr"),
          A("text", "Kurzbeschreibung"),
          T("url", "Link oder Datei (optional)", "z. B. https://... oder dokumente/urkunde.pdf"),
          T("urlLabel", "Link-Beschriftung", "z. B. Pressebericht oder Urkunde (PDF)")
        ],
        blank: { title: "", issuer: "", year: "", text: "", url: "", urlLabel: "" }
      }
    },
    "Eigene Abschnitte": {
      show: "customSections",
      hint: "Hier kannst du beliebige weitere Abschnitte anlegen (z. B. Schwerpunkte, Hobbys, Zertifikate oder Veröffentlichungen), verschieben oder entfernen.",
      list: {
        k: "customSections", one: "Abschnitt", main: true, isCustomSec: true,
        fields: [
          T("title", "Abschnitts-Überschrift"),
          T("intro", "Einleitungssatz (optional)"),
          { k: "layout", label: "Darstellung", type: "select", options: LAYOUTS },
          { k: "inNav", label: "In der oberen Navigation verlinken", type: "check" },
          A("text", "Freitext (nur bei Darstellung „Textblock“)", "Leerzeile erzeugt einen neuen Absatz."),
          {
            k: "items", label: "Einträge (für Karten-Raster oder Zeilen-Liste)", type: "list", one: "Eintrag",
            fields: [
              T("title", "Titel"),
              T("meta", "Zusatzzeile (optional)", "z. B. Werkzeug, Jahr oder Kategorie"),
              A("text", "Beschreibung"),
              T("url", "Link (optional)", "Beginnt mit https://")
            ],
            blank: { title: "", meta: "", text: "", url: "" }
          }
        ],
        blank: { id: "", title: "", intro: "", layout: "cards", inNav: false, text: "", items: [] }
      }
    },
    Kontakt: {
      show: "kontakt", at: "profile",
      fields: [
        T("contactTitle", "Überschrift"),
        A("contactText", "Text"),
        T("linkedin", "LinkedIn-Adresse"),
        T("github", "GitHub-Adresse"),
        T("formKey", "Web3Forms-Schlüssel für das Kontaktformular", "Auf web3forms.com deine E-Mail eingeben und den erhaltenen Schlüssel hier einfügen. Deine E-Mail bleibt dadurch unsichtbar. Ohne Schlüssel ist das Formular ausgeblendet.")
      ]
    },
    Veröffentlichen: {}
  };

  const el = (tag, props, ...kids) => {
    const n = Object.assign(document.createElement(tag), props || {});
    n.append(...kids.filter((k) => k != null));
    return n;
  };

  let timer;
  function changed(now) {
    $("state").textContent = "Speichert …";
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!saved && !meta.base) { meta.base = clone(site); store.set("meta", meta); }
      const ok = store.set("draft", draft);
      showState(ok);
      send();
    }, now ? 0 : 220);
  }

  function showState(ok) {
    $("state").textContent = ok === false
      ? "Entwurf kann hier nicht gespeichert werden"
      : same(draft, site)
        ? "Keine Änderungen"
        : same(draft, meta.published)
          ? "Veröffentlicht"
          : "Entwurf gespeichert (noch nicht veröffentlicht)";
  }

  function send(show) {
    const d = clone(draft);
    [...(d.projects || []), ...(d.competitions || [])].forEach((x) =>
      (x.images || []).forEach((m) => { if (files[m.src]) m.src = files[m.src]; })
    );
    const win = $("frame").contentWindow;
    if (win) win.postMessage({ portfolio: d, show }, "*");
  }

  function openProjectPreview(slug) {
    if (!slug) return;
    previewSlug = slug;
    const url = `projekt.html?p=${encodeURIComponent(slug)}&vorschau`;
    const btn = $("previewProjectBtn");
    btn.dataset.src = url;
    [...$("pageMode").children].forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    $("frame").src = url;
    document.body.classList.add("show-preview");
  }

  function field(f, obj) {
    if (f.type === "list") {
      return el("div", {}, el("h3", { className: "group", textContent: f.label }), list(f, obj));
    }
    if (f.type === "images") return images(obj);

    const read = {
      lines: (v) => (Array.isArray(v) ? v : String(v || "").split("\n")).join("\n"),
      tags: (v) => (Array.isArray(v) ? v : []).join(", ")
    }[f.type] || ((v) => v);

    const write = {
      lines: (v) => v.split("\n").map((s) => s.trim()).filter(Boolean),
      tags: (v) => [...new Set(v.split(",").map((s) => s.trim()).filter(Boolean))]
    }[f.type] || ((v) => v);

    if (f.type === "check") {
      const c = el("input", { type: "checkbox", checked: !!obj[f.k] });
      c.onchange = () => { obj[f.k] = c.checked; changed(); };
      return el("label", { className: "check" }, c, f.label);
    }

    let input;
    if (f.type === "select") {
      input = el("select");
      Object.entries(f.options).forEach(([v, t]) => input.append(el("option", { value: v, textContent: t })));
    } else {
      input = el(
        f.type === "area" || f.type === "lines" ? "textarea" : "input",
        f.type === "area" || f.type === "lines" ? { rows: f.type === "lines" ? 4 : 4 } : { type: "text" }
      );
    }
    input.value = read(obj[f.k] == null ? (f.type === "lines" || f.type === "tags" ? [] : "") : obj[f.k]);
    input.oninput = () => {
      obj[f.k] = write(input.value);
      const s = input.closest("details.item");
      if (f.k === "title" && s && s.item === obj) {
        s.firstChild.textContent = obj.title || "Ohne Titel";
        if (!obj.slug && "slug" in obj) obj.slug = slugify(obj.title);
        if (!obj.id && "id" in obj) obj.id = slugify(obj.title);
      }
      changed();
    };
    return el("label", { className: "field" }, f.label, input, f.hint ? el("small", { textContent: f.hint }) : null);
  }

  function remove(arr, i, name) {
    undo = clone(draft);
    arr.splice(i, 1);
    draw();
    changed(true);
    $("toast").firstElementChild.textContent = `${name} gelöscht`;
    $("toast").hidden = false;
    clearTimeout(remove.t);
    remove.t = setTimeout(() => ($("toast").hidden = true), 8000);
  }
  $("toast").lastElementChild.onclick = () => {
    if (!undo) return;
    draft = undo;
    $("toast").hidden = true;
    draw();
    changed(true);
  };

  function controls(arr, i, name, extraBtn) {
    const move = (to) => {
      const [x] = arr.splice(i, 1);
      arr.splice(to, 0, x);
      draw();
      changed(true);
    };
    return el("div", { className: "row" },
      extraBtn || null,
      el("button", { type: "button", className: "mini", textContent: "Nach oben", disabled: i === 0, onclick: () => move(i - 1) }),
      el("button", { type: "button", className: "mini", textContent: "Nach unten", disabled: i === arr.length - 1, onclick: () => move(i + 1) }),
      el("button", { type: "button", className: "mini del", textContent: "Löschen", onclick: () => remove(arr, i, name) })
    );
  }

  function list(f, obj) {
    const arr = obj[f.k] || (obj[f.k] = []);
    const box = el("div");
    arr.forEach((x, i) => {
      const previewBtn = f.isProject && x.slug
        ? el("button", { type: "button", className: "mini accent", textContent: "Projektseite in Vorschau", onclick: () => openProjectPreview(x.slug) })
        : null;
      const body = [...f.fields.map((g) => field(g, x)), controls(arr, i, f.one, previewBtn)];
      if (!f.main) return box.append(el("div", { className: "sub" }, ...body));
      const d = el("details", { className: "item", open: opened.has(x) },
        el("summary", { textContent: x.title || "Ohne Titel" }),
        el("div", {}, ...body)
      );
      d.item = x;
      d.ontoggle = () => {
        if (d.open) {
          opened.add(x);
          if (f.isProject && x.slug) previewSlug = x.slug;
        } else {
          opened.delete(x);
        }
      };
      box.append(d);
    });

    box.append(el("button", {
      type: "button",
      className: "mini accent",
      textContent: `+ ${f.one} hinzufügen`,
      onclick: () => {
        const x = clone(f.blank);
        if (f.main) x.title = `Neu: ${f.one}`;
        if (f.isProject) x.slug = `${slugify(f.one)}-${Date.now().toString(36).slice(-4)}`;
        if (f.isCustomSec) x.id = `abschnitt-${Date.now().toString(36).slice(-4)}`;
        arr.push(x);
        opened.add(x);
        draw();
        changed(true);
      }
    }));
    return box;
  }

  /* Fotos verkleinern (max. 1600 px) und EXIF-Metadaten entfernen */
  async function shrink(file) {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = el("canvas", { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.86);
  }

  function images(obj) {
    const arr = obj.images || (obj.images = []);
    const box = el("div", { className: "photo-zone" },
      el("h3", { textContent: "Fotos & Slideshow" }),
      el("p", { className: "hint", textContent: "Lade hier eigene Bilder hoch. Das erste Foto wird als Titelbild genutzt; ab 2 Fotos entsteht automatisch die Slideshow mit Lightbox auf der Projektseite." })
    );

    arr.forEach((m, i) => {
      const right = el("div", {},
        i === 0 ? el("span", { className: "cover-tag", textContent: "Titelbild (Slide 1)" }) : null,
        field(T("text", "Bildunterschrift"), m),
        controls(arr, i, "Foto")
      );
      box.append(el("div", { className: "photo-card" },
        el("img", { className: "thumb", src: files[m.src] || m.src, alt: "" }),
        right
      ));
    });

    const pick = el("input", { type: "file", accept: "image/*", multiple: true, className: "file-pick" });
    const msg = el("p", { className: "hint" });
    pick.onchange = async () => {
      const failed = [];
      for (const file of [...pick.files]) {
        try {
          const data = await shrink(file);
          const src = `bilder/foto-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.jpg`;
          files[src] = data;
          const s = filesTx("readwrite");
          if (s) s.put(data, src);
          arr.push({ src, text: "" });
        } catch (e) { failed.push(file.name); }
      }
      if (failed.length) {
        msg.textContent = `Nicht lesbar: ${failed.join(", ")}. Bitte als JPG oder PNG speichern.`;
        pick.value = "";
        changed(true);
        if (failed.length === pick.files.length) return;
      }
      if (!failed.length) draw();
      changed(true);
    };

    box.append(el("label", { className: "field" }, "Bilder auswählen (Mehrfachauswahl möglich)", pick), msg);
    return box;
  }

  const output = () => "/* Alle Inhalte der Website. Am einfachsten in editor.html bearbeiten. */\nwindow.PORTFOLIO_DATA = " + JSON.stringify(draft, null, 2) + ";\n";
  const parse = (text) => { try { return JSON.parse(text.slice(text.indexOf("=") + 1, text.lastIndexOf(";"))); } catch (e) { return null; } };
  const newFiles = () => [...(draft.projects || []), ...(draft.competitions || [])]
    .flatMap((x) => (x.images || []).map((m) => m.src)).filter((s) => files[s]);
  const download = (name, href) => el("a", { download: name, href }).click();

  let force = false;
  async function publish(form, status, button) {
    const v = Object.fromEntries(new FormData(form));
    Object.keys(v).forEach((k) => (v[k] = v[k].trim()));
    store.set("repo", { owner: v.owner, repo: v.repo, branch: v.branch });
    const base = `https://api.github.com/repos/${encodeURIComponent(v.owner)}/${encodeURIComponent(v.repo)}`;
    const api = async (path, method, body) => {
      const r = await fetch(base + path, {
        method: method || "GET",
        cache: "no-store",
        headers: { Authorization: `Bearer ${v.token}`, Accept: "application/vnd.github+json" },
        body: body && JSON.stringify(body)
      });
      if (!r.ok) throw Object.assign(new Error(), { status: r.status });
      return r.json();
    };
    button.disabled = true;
    status.textContent = "Verbindung zu GitHub wird geprüft …";
    try {
      const snapshot = clone(draft), text = output(), ref = encodeURIComponent(v.branch);
      const head = (await api(`/git/ref/heads/${ref}`)).object.sha;
      const tree = (await api(`/git/commits/${head}`)).tree.sha;
      const rootFiles = (await api(`/git/trees/${tree}`)).tree;
      const dataFile = rootFiles.find((f) => f.path === "data.js");
      if (!dataFile || !rootFiles.some((f) => f.path === "illustrations.js")) {
        throw new Error("In diesem Repository liegt die neue Website noch nicht. Lade zuerst einmal den Inhalt der ZIP-Datei hoch, danach klappt das Veröffentlichen direkt von hier.");
      }
      const raw = atob((await api(`/git/blobs/${dataFile.sha}`)).content.replace(/\s/g, ""));
      const remote = parse(new TextDecoder().decode(Uint8Array.from(raw, (c) => c.charCodeAt(0))));
      if (same(remote, snapshot)) {
        status.textContent = "Auf GitHub ist bereits genau dieser Stand.";
        button.disabled = false;
        return;
      }
      if (!force && !same(remote, meta.base || site) && !same(remote, meta.published)) {
        force = true;
        button.textContent = "Trotzdem veröffentlichen";
        throw new Error("Auf GitHub liegt ein anderer Stand als dein Ausgangsstand. Wenn du fortfährst, wird er durch deinen Entwurf ersetzt.");
      }
      const entries = [{ path: "data.js", mode: "100644", type: "blob", content: text }];
      const up = newFiles();
      for (const [i, src] of up.entries()) {
        status.textContent = `Foto ${i + 1} von ${up.length} wird hochgeladen …`;
        entries.push({
          path: src, mode: "100644", type: "blob",
          sha: (await api("/git/blobs", "POST", { content: files[src].split(",")[1], encoding: "base64" })).sha
        });
      }
      status.textContent = "Änderungen werden gespeichert …";
      const newTree = await api("/git/trees", "POST", { base_tree: tree, tree: entries });
      const commit = await api("/git/commits", "POST", { message: "Inhalte im Editor aktualisiert", tree: newTree.sha, parents: [head] });
      await api(`/git/refs/heads/${ref}`, "PATCH", { sha: commit.sha });
      meta.published = snapshot;
      meta.base = snapshot;
      store.set("meta", meta);
      force = false;
      button.textContent = "Jetzt veröffentlichen";
      status.textContent = "Veröffentlicht. In ein bis zwei Minuten ist die Website aktuell.";
      showState();
    } catch (e) {
      status.textContent = {
        401: "GitHub erkennt den Zugangsschlüssel nicht. Bitte prüfen, ob er vollständig und gültig ist.",
        403: "Der Schlüssel hat keine Schreibrechte. Er benötigt „Contents: Read and write“ für dieses Repository.",
        404: "Repository oder Branch nicht gefunden. Namen und Schlüsselberechtigung prüfen.",
        422: "Auf GitHub gab es eine parallele Änderung. Bitte noch einmal versuchen."
      }[e.status] || (e.status ? `GitHub meldet Fehler ${e.status}. Dein Entwurf bleibt erhalten.` : e.name === "TypeError" ? "Keine Verbindung zu GitHub. Dein Entwurf bleibt erhalten." : e.message);
    }
    button.disabled = false;
  }

  function publishPanel() {
    const repo = store.get("repo") || { owner: "KingsBlade0", repo: "github.io", branch: "main" };
    const input = (name, label, props, hint) => el("label", { className: "field" }, label, el("input", { name, required: true, ...props }), hint ? el("small", { textContent: hint }) : null);
    const status = el("p", { id: "pubStatus", role: "status" });
    const button = el("button", { className: "button", type: "submit", textContent: "Jetzt veröffentlichen" });
    const form = el("form", {},
      input("owner", "GitHub-Name", { value: repo.owner, autocomplete: "username" }),
      input("repo", "Repository", { value: repo.repo }),
      input("branch", "Branch", { value: repo.branch }),
      input("token", "Zugangsschlüssel (PAT)", { type: "password", autocomplete: "current-password" }, "Wird vom Editor nicht gespeichert."),
      button, status
    );
    form.onsubmit = (e) => { e.preventDefault(); publish(form, status, button); };
    const n = newFiles().length;
    const steps = el("details", {},
      el("summary", { textContent: "Zugangsschlüssel einmalig anlegen" }),
      el("ol", {},
        el("li", {}, el("a", { href: "https://github.com/settings/personal-access-tokens/new", target: "_blank", rel: "noopener noreferrer", textContent: "Fine-grained Token bei GitHub öffnen" })),
        el("li", { textContent: "Namen und Ablaufdatum wählen." }),
        el("li", { textContent: "Unter „Repository access“ nur dein Website-Repository auswählen." }),
        el("li", { textContent: "Unter „Permissions → Contents“ auf „Read and write“ setzen." }),
        el("li", { textContent: "Token erzeugen und unten einfügen." })
      )
    );
    return el("div", {},
      el("div", { className: "box" }, el("h2", { textContent: "Direkt auf GitHub veröffentlichen" }), el("p", { textContent: "Speichert Texte, neue Abschnitte und hochgeladene Fotos in einem einzigen Commit." }), steps, form),
      el("div", { className: "box" }, el("h2", { textContent: "Manuell herunterladen" }), el("p", { textContent: `Lade data.js herunter und ersetze damit die Datei im Repository.${n ? ` Neue Fotos (${n}) gehören in den Ordner „bilder“.` : ""}` }),
        el("div", { className: "row" },
          el("button", { type: "button", className: "mini", textContent: "data.js herunterladen", onclick: () => download("data.js", URL.createObjectURL(new Blob([output()], { type: "text/javascript" }))) }),
          n ? el("button", { type: "button", className: "mini", textContent: `Neue Fotos herunterladen (${n})`, onclick: () => newFiles().forEach((s, i) => setTimeout(() => download(s.split("/").pop(), files[s]), i * 350)) }) : null
        )),
      el("div", { className: "box" }, el("h2", { textContent: "Zurücksetzen" }), el("p", { textContent: "Verwirft den lokalen Entwurf und lädt den gespeicherten Stand aus data.js." }),
        el("div", { className: "row" },
          el("button", {
            type: "button", className: "mini del", textContent: "Entwurf verwerfen",
            onclick: () => {
              undo = clone(draft);
              draft = clone(site);
              draw();
              changed(true);
              $("toast").firstElementChild.textContent = "Entwurf verworfen";
              $("toast").hidden = false;
            }
          })
        ))
    );
  }

  function draw() {
    const t = TABS[tab];
    $("tabs").innerHTML = "";
    Object.keys(TABS).forEach((name) => {
      $("tabs").append(el("button", {
        type: "button",
        textContent: name,
        onclick: () => { tab = name; draw(); send(TABS[name].show); }
      }));
      $("tabs").lastChild.setAttribute("aria-pressed", String(name === tab));
    });

    const panel = $("panel");
    panel.innerHTML = "";
    if (tab === "Veröffentlichen") return panel.append(publishPanel());
    if (t.hint) panel.append(el("p", { className: "hint", textContent: t.hint }));
    if (t.fields) {
      const target = t.at ? draft[t.at] : draft;
      t.fields.forEach((f) => panel.append(field(f, target)));
    }
    if (t.list) panel.append(list(t.list, draft));
  }

  /* Vorschau skalieren */
  let previewWidth = 1140;
  function fit() {
    const stage = $("stage"), f = $("frame");
    const scale = Math.min(1, stage.clientWidth / previewWidth);
    f.style.width = previewWidth + "px";
    f.style.height = Math.round(stage.clientHeight / scale) + "px";
    f.style.transform = `translateX(-50%) scale(${scale})`;
  }
  addEventListener("resize", fit);

  $("viewMode").onclick = (e) => {
    const b = e.target.closest("button[data-width]");
    if (!b) return;
    previewWidth = +b.dataset.width;
    [...$("viewMode").children].forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    fit();
  };

  $("pageMode").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const src = b.id === "previewProjectBtn"
      ? `projekt.html?p=${encodeURIComponent(previewSlug || ((draft.competitions[0] || draft.projects[0] || {}).slug || ""))}&vorschau`
      : b.dataset.src;
    [...$("pageMode").children].forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("frame").src = src;
  };

  $("togglePreview").onclick = () => {
    document.body.classList.toggle("show-preview");
    $("togglePreview").textContent = document.body.classList.contains("show-preview") ? "Bearbeiten" : "Vorschau";
    fit();
  };
  $("goPublish").onclick = () => {
    tab = "Veröffentlichen";
    document.body.classList.remove("show-preview");
    draw();
  };

  $("frame").onload = () => send();

  openDb().then(loadFiles).then(() => {
    if (saved && !same(saved, site)) {
      const n = $("notice");
      n.hidden = false;
      n.textContent = "Dein letzter lokaler Entwurf wurde wiederhergestellt.";
    }
    showState();
    draw();
    fit();
  });
})();
