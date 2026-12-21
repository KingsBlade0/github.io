// Automatisch vom Editor erzeugt (17.12.2026, 20:43:56).
// Du kannst diese Datei weiter im Editor bearbeiten (editor.html).

const SITE = {
  "name": "Julian Haberecht",
  "eyebrow": "Maschinenbau - RWTH Aachen",
  "tagline": "Ich konstruiere, baue und tüftle gern: von 3D-gedruckten Teilen über FPV-Drohnen bis zum eigenen Server. Vieles davon entsteht aus Neugier und Spaß an der Sache.",
  "typed": [
    "eine Einhausung für meinen 3D-Drucker",
    "eine möglichst leichte 3-Zoll-FPV-Drohne",
    "mein selbst gehosteter Heimserver",
    "die Frage, wie man Luft sauber filtert",
    "die nächste Bastelidee"
  ],
  "github": "https://github.com/KingsBlade0",
  "linkedin": "https://www.linkedin.com/in/julian-haberecht",
  "footer": "Persönliche Portfolio-Seite. Keine kommerziellen Inhalte."
};

const FOCUS = [
  {
    "title": "Konstruktion",
    "text": "Teile entwerfen, die sich gut fertigen und zusammenbauen lassen."
  },
  {
    "title": "Produktentwicklung",
    "text": "Von der Idee über Prototypen bis zur brauchbaren Lösung."
  },
  {
    "title": "Additive Fertigung",
    "text": "3D-Druck als Werkzeug für Prototypen, Halterungen und Gehäuse."
  }
];

const PROJECTS = [
  {
    "slug": "wettbewerb-beispiel",
    "type": "wettbewerb",
    "title": "Wettbewerb: [Name ergänzen]",
    "short": "[Ein Satz: Was war die Aufgabe, und wofür war die Lösung gedacht?]",
    "status": "Beispiel, bitte ersetzen oder löschen",
    "tags": [
      "Teamarbeit",
      "Konstruktion"
    ],
    "period": "[Jahr]",
    "role": "[Deine Rolle, z. B. Konstruktion]",
    "tools": "[Werkzeuge, z. B. Siemens NX, Python]",
    "result": "[Platzierung / Ergebnis]",
    "cover": "cover.svg",
    "images": [
      {
        "file": "01.svg",
        "caption": "Bild 1"
      },
      {
        "file": "02.svg",
        "caption": "Bild 2"
      }
    ],
    "sections": [
      {
        "title": "Ziel und Nutzen",
        "text": [
          "Welches Problem sollte gelöst werden, und für wen? Was war der praktische Nutzen?"
        ]
      },
      {
        "title": "Meine Aufgabe",
        "list": [
          "Konkreter Beitrag 1",
          "Konkreter Beitrag 2"
        ]
      },
      {
        "title": "Ergebnis",
        "list": [
          "Platzierung oder messbares Ergebnis",
          "Was ich daraus mitgenommen habe"
        ]
      }
    ],
    "docs": [
      {
        "file": "dokumentation.pdf",
        "title": "Dokumentation (PDF)"
      }
    ]
  },
  {
    "slug": "3d-drucker-einhausung",
    "type": "projekt",
    "title": "Einhausung für meinen 3D-Drucker",
    "short": "Eine geschlossene Kammer aus zwei IKEA-LACK-Tischen mit gefilterter Abluft, die sich temperaturgesteuert einschaltet.",
    "status": "In Arbeit",
    "tags": [
      "3D-Druck",
      "Konstruktion",
      "Smart Home"
    ],
    "period": "seit Herbst 2026",
    "role": "Einzelprojekt",
    "tools": "3D-Druck, Plexiglas, Noctua-Lüfter, Matter-Temperatursensor",
    "cover": "cover.svg",
    "images": [
      {
        "file": "01.svg",
        "caption": "Konzept der Einhausung"
      },
      {
        "file": "02.svg",
        "caption": "Rahmen aus zwei LACK-Tischen"
      },
      {
        "file": "03.svg",
        "caption": "Filter und Lüfter"
      },
      {
        "file": "04.svg",
        "caption": "Platzhalter"
      }
    ],
    "sections": [
      {
        "title": "Die Idee",
        "text": [
          "Zwei IKEA-LACK-Tische werden übereinander gestellt, einer davon umgedreht. Die Rahmen verbinde ich mit 3D-gedruckten Teilen, die Wände bestehen aus Plexiglas. So entsteht ein günstiger, stabiler Kasten, in dem auch Elektronik und Filament Platz finden."
        ]
      },
      {
        "title": "Luft und Filter",
        "text": [
          "Die Abluft wird gefiltert und zurück in den Raum geleitet, statt sie nach draußen zu führen. Zwei große Noctua-Lüfter springen an, sobald ein Matter-Temperatursensor eine zu hohe Temperatur meldet. Für den Filter probiere ich eine günstige Variante mit Aktivkohle-Granulat aus."
        ]
      },
      {
        "title": "Was mich daran reizt",
        "list": [
          "Günstig bauen statt fertig kaufen",
          "Ein Zusammenspiel aus Konstruktion, Luftführung und Elektronik",
          "Vieles testen, messen und verbessern"
        ]
      },
      {
        "title": "Als Nächstes",
        "list": [
          "Aufbau fertigstellen und Luftführung testen",
          "Temperaturverlauf mit und ohne Lüfter messen [ergänzen]"
        ]
      }
    ],
    "docs": []
  },
  {
    "slug": "fpv-drohne-3zoll",
    "type": "projekt",
    "title": "Leichte 3-Zoll-FPV-Drohne",
    "short": "Ein analoger 3-Zoll-Quadrocopter auf 4S, bei dem jedes Gramm zählt.",
    "status": "Gebaut, wird weiter abgestimmt",
    "tags": [
      "FPV",
      "Elektronik",
      "Löten"
    ],
    "period": "2026",
    "role": "Einzelprojekt",
    "tools": "SpeedyBee F405 AIO, Betaflight, Lötstation",
    "cover": "cover.svg",
    "images": [
      {
        "file": "01.svg",
        "caption": "Fertiger Aufbau"
      },
      {
        "file": "02.svg",
        "caption": "Platzhalter"
      }
    ],
    "sections": [
      {
        "title": "Die Idee",
        "text": [
          "Eine kleine, möglichst leichte Drohne, die sich gut für Flüge in der Umgebung eignet. Als Flugsteuerung dient ein SpeedyBee F405 AIO, betrieben mit einem 4S-Akku. Motoren: [Typ ergänzen, z. B. 1604]."
        ]
      },
      {
        "title": "Was ich dabei gelernt habe",
        "list": [
          "Wie Flugsteuerung, Regler, Motoren und Videosender elektrisch zusammenspielen",
          "Spannungen aller Komponenten vor dem ersten Anschließen mit dem Multimeter prüfen",
          "Gewicht sparen, ohne die Stabilität zu opfern",
          "Den Regler (PID) in Betaflight so einzustellen, dass die Drohne gut fliegt"
        ]
      },
      {
        "title": "Als Nächstes",
        "list": [
          "Feintuning der Regelparameter",
          "Gewicht und Flugzeit vergleichen [Messwerte ergänzen]"
        ]
      }
    ],
    "docs": []
  },
  {
    "slug": "heimserver-nas",
    "type": "projekt",
    "title": "Heimserver und NAS",
    "short": "Eigene Cloud-Dienste im Heimnetz, per VPN erreichbar.",
    "status": "Läuft im Alltag",
    "tags": [
      "Linux",
      "Docker",
      "Netzwerk"
    ],
    "period": "seit 2024",
    "role": "Einzelprojekt",
    "tools": "OpenMediaVault, Docker, Raspberry Pi, WireGuard",
    "cover": "cover.svg",
    "images": [
      {
        "file": "01.svg",
        "caption": "Platzhalter: Netzwerkskizze"
      }
    ],
    "sections": [
      {
        "title": "Die Idee",
        "text": [
          "Meine Daten und Dienste sollen bei mir zu Hause liegen und nicht bei großen Anbietern. Dafür betreibe ich ein NAS und einen Raspberry Pi mit Docker-Containern für Dateien, Fotos und einen Passwort-Manager."
        ]
      },
      {
        "title": "Sicherheit",
        "list": [
          "Zugriff von außen nur über ein WireGuard-VPN",
          "Dienste in getrennten Containern",
          "Regelmäßige Sicherungen [Details ergänzen]"
        ]
      },
      {
        "title": "Was ich dabei lerne",
        "list": [
          "Netzwerkgrundlagen und Router-Einstellungen",
          "Container verwalten und aktualisieren",
          "Abwägen zwischen Komfort und Sicherheit"
        ]
      }
    ],
    "docs": []
  }
];

const AWARDS = [
  {
    "title": "[Mathematikpreis / Auszeichnung ergänzen]",
    "issuer": "[Schule / Organisation]",
    "year": "[Jahr]",
    "text": "[Ein Satz: wofür gab es die Auszeichnung?]",
    "file": ""
  },
  {
    "title": "Englischtest [TOEFL / IELTS / Uni-Test]",
    "issuer": "[Anbieter]",
    "year": "[Jahr]",
    "text": "Ergebnis: [ergänzen]",
    "file": "dokumente/englisch.pdf"
  },
  {
    "title": "CAD-Zertifikat [z. B. CSWA]",
    "issuer": "[Anbieter]",
    "year": "[Jahr]",
    "text": "",
    "file": "dokumente/cad.pdf"
  }
];

const HOBBIES = [
  {
    "title": "Tennis und Darts",
    "text": "Ausgleich zum Studium."
  },
  {
    "title": "Wandern und Skifahren",
    "text": "Gern in den Bergen unterwegs."
  }
];
