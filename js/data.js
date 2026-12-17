// =====================================================
// HIER PFLEGST DU ALLE INHALTE. Du musst nur diese Datei
// bearbeiten und Bilder/PDFs in die passenden Ordner legen.
// =====================================================

const SITE = {
  name: "Dein Name",
  eyebrow: "Maschinenbau · RWTH Aachen",
  tagline: "Maschinenbau-Student mit Spaß an Konstruktion, Regelungstechnik und Elektronik. Ich baue gern Dinge, die sich bewegen.",
  typed: ["3D-Druck und Klipper", "FPV-Drohnen und Motorregelung", "Konstruktion mit Siemens NX", "Selbsthosting mit Docker", "Mathematik und Mechanik"],
  email: ["deine.adresse", "example.com"],   // vor und nach dem @
  github: "https://github.com/kingsblade0",
  linkedin: "",                              // leer lassen = Button wird ausgeblendet
  footer: "Persönliche Portfolio-Seite eines Studenten. Keine kommerziellen Inhalte."
};

// ---------- Projekte ----------
// Ordner: projekte/<slug>/ . Dort liegen cover.jpg, die Bilder und PDFs.
// Bilder: Dateinamen hier eintragen. PDFs: Dateinamen unter docs eintragen.
const PROJECTS = [
  {
    slug: "klipper-drucker",
    title: "3D-Drucker mit Klipper",
    short: "Umbau eines 3D-Druckers auf Klipper mit Input Shaping und eigenen Halterungen.",
    cat: "3D-Druck",
    tags: ["Klipper", "Siemens NX", "Python"],
    period: "2025 – heute",
    role: "Einzelprojekt",
    tools: "Siemens NX, Klipper, Raspberry Pi",
    text: ["Beschreibe hier in 3 bis 5 Sätzen, was das Projekt ist und warum du es gemacht hast.", "Zweiter Absatz: Welche Probleme gab es, und wie hast du sie gelöst?"],
    results: ["Ergebnis 1 mit Zahl, z. B. Druckzeit um 30 % verkürzt", "Ergebnis 2, z. B. Ringing sichtbar reduziert", "Ergebnis 3, z. B. 12 eigene Teile konstruiert und gedruckt"],
    cover: "cover.svg",
    images: [{file: "01.svg", caption: "Gesamtansicht"}, {file: "02.svg", caption: "CAD-Modell"}, {file: "03.svg", caption: "Detail Halterung"}],
    docs: [{file: "dokumentation.pdf", title: "Dokumentation (PDF)"}]
  },
  {
    slug: "fpv-drohne",
    title: "FPV-Drohne",
    short: "Aufbau und Abstimmung einer FPV-Drohne: Elektronik, Motoren, Regelparameter.",
    cat: "Elektronik",
    tags: ["Elektronik", "Regelung", "Löten"],
    period: "2025",
    role: "Einzelprojekt",
    tools: "Betaflight, Lötstation, CAD",
    text: ["Kurzbeschreibung: Was wurde gebaut?", "Was hast du über Regelung (PID) und Motoren gelernt?"],
    results: ["Ergebnis 1", "Ergebnis 2"],
    cover: "cover.svg",
    images: [{file: "01.svg", caption: "Fertiger Aufbau"}, {file: "02.svg", caption: "Elektronik"}],
    docs: []
  },
  {
    slug: "heimserver",
    title: "Heimserver mit Docker",
    short: "Selbst gehosteter Server mit Cloud, Fotos und Passwort-Manager, abgesichert per VPN und Reverse Proxy.",
    cat: "IT",
    tags: ["Linux", "Docker", "Netzwerk"],
    period: "2024 – heute",
    role: "Einzelprojekt",
    tools: "Raspberry Pi, Docker, Reverse Proxy, WireGuard",
    text: ["Welche Dienste laufen, und warum hast du sie selbst gehostet?", "Wie hast du Backups und Sicherheit gelöst?"],
    results: ["X Dienste im Dauerbetrieb", "Automatische Backups"],
    cover: "cover.svg",
    images: [{file: "01.svg", caption: "Netzwerkplan"}],
    docs: []
  },
  {
    slug: "mechanik-projekt",
    title: "Studienprojekt Mechanik",
    short: "Berechnung und Auslegung eines Bauteils (Platzhalter, ersetze es durch ein Uni-Projekt).",
    cat: "Studium",
    tags: ["Mechanik", "Python", "FEM"],
    period: "WS 2026/27",
    role: "Teamprojekt",
    tools: "Python, MATLAB, Siemens NX",
    text: ["Aufgabenstellung und dein Beitrag.", "Methode: analytisch, numerisch, Simulation?"],
    results: ["Ergebnis / Note / Erkenntnis"],
    cover: "cover.svg",
    images: [{file: "01.svg", caption: "Skizze"}],
    docs: [{file: "bericht.pdf", title: "Projektbericht (PDF)"}]
  }
];

// ---------- Werdegang ----------
const TIMELINE = [
  {time: "seit 10/2026", title: "B.Sc. Maschinenbau", where: "RWTH Aachen", text: "Schwerpunkte, Kurse, Note (optional)"},
  {time: "20XX – 20XX", title: "Praktikum / Verein / Wettbewerb", where: "Organisation", text: "Deine Rolle und ein messbares Ergebnis"},
  {time: "bis 2026", title: "Abitur", where: "Schule, Ort", text: ""}
];

// ---------- Kenntnisse ----------
const SKILLS = [
  {group: "Konstruktion", items: ["Siemens NX", "Fusion 360"]},
  {group: "Programmieren", items: ["Python", "MATLAB / Simulink", "Git"]},
  {group: "Technik", items: ["Linux", "Docker", "3D-Druck", "Elektronik"]},
  {group: "Sprachen", items: ["Deutsch (Muttersprache)", "Englisch (Niveau eintragen)"]}
];

// ---------- Zertifikate ----------
const CERTS = [
  {title: "MATLAB Onramp", issuer: "MathWorks", year: "2026", file: ""},
  {title: "Simulink Onramp", issuer: "MathWorks", year: "2026", file: ""}
];

// ---------- Bewerbung ----------
const SEEKING = {
  title: "Ich suche",
  lines: ["Pflichtpraktikum im Maschinenbau, Zeitraum: von – bis", "Auslandssemester, Zeitraum: von – bis"]
};
// PDFs in den Ordner dokumente/ legen. Fehlt eine Datei, wird sie als "folgt" angezeigt.
const DOCS = [
  {title: "Lebenslauf (Deutsch)", file: "dokumente/lebenslauf_de.pdf"},
  {title: "CV (English)", file: "dokumente/cv_en.pdf"},
  {title: "Zeugnisse und Zertifikate", file: "dokumente/zeugnisse.pdf"},
  {title: "Notenübersicht", file: "dokumente/noten.pdf"}
];

// ---------- Hobbys ----------
const HOBBIES = [
  {title: "Tennis und Darts", text: "Kurzer Satz mit Detail, z. B. seit wann oder Verein."},
  {title: "Wandern und Ski", text: "Kurzer Satz."},
  {title: "FPV und Elektronik", text: "Kurzer Satz."}
];
