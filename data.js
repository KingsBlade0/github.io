/* Alle Inhalte der Website. Am einfachsten in editor.html bearbeiten. */
window.PORTFOLIO_DATA = {
  "profile": {
    "name": "Julian Haberecht",
    "eyebrow": "Maschinenbau · RWTH Aachen",
    "intro": "Maschinenbaustudent an der RWTH Aachen mit Fokus auf Konstruktion, additive Fertigung, Embedded-Systeme und praxisnahe Prototypenentwicklung – von CAD-Entwürfen über 3D-Druck und Flugsteuerung bis zur eigenen Server-Infrastruktur.",
    "typedPrefix": "Aktueller Fokus: ",
    "typed": [
      "3D-Drucker-Einhausung mit Aktivkohlefilter",
      "leichte 3-Zoll-FPV-Drohne auf 4S-Basis",
      "High-Speed-3D-Druck mit Klipper",
      "eigenes NAS mit WireGuard-VPN"
    ],
    "competitionsIntro": "Interdisziplinäre Entwicklungsprojekte mit klaren technischen Vorgaben, im Team umgesetzt und vor Fachjurys präsentiert.",
    "projectsIntro": "Eigenständige Konstruktions-, Elektronik- und Systemprojekte aus Werkstatt und Heimnetz.",
    "awardsIntro": "Auszeichnungen und Platzierungen aus technischen Wettbewerben.",
    "contactTitle": "Kontakt",
    "contactText": "Für Rückfragen zu Projekten, Praktika oder technischen Themen bin ich über LinkedIn erreichbar.",
    "footerText": "Persönliches Portfolio",
    "linkedin": "https://www.linkedin.com/in/julian-haberecht",
    "github": "https://github.com/KingsBlade0",
    "formKey": ""
  },
  "competitions": [
    {
      "slug": "vtol",
      "title": "VTOL – Autonome Versorgung in schwer erreichbaren Gebieten",
      "name": "Jugend forscht",
      "year": "2025",
      "status": "Abgeschlossen",
      "period": "2024 – 2025",
      "role": "Dreierteam · Fokus Flugdynamik & autonomer Flug",
      "result": "1. Platz Technik (Regionalwettbewerb), Sonderpreis (Landeswettbewerb NRW)",
      "tools": "ArduPilot, GPS, 3D-Druck, Karbonverstärkung, Telemetrie",
      "tags": [
        "Luftfahrt",
        "Autonomer Flug",
        "3D-Druck"
      ],
      "short": "Entwicklung eines senkrecht startenden Modellflugzeugs (VTOL) mit ArduPilot und GPS zur autonomen Medikamentenlieferung ohne Start- und Landebahn.",
      "sections": [
        {
          "title": "Ausgangslage und Zielsetzung",
          "text": "In abgelegenen oder infrastrukturell schlecht erschlossenen Regionen ist die schnelle Versorgung mit Medikamenten oft schwierig. Multikopter können auf kleinstem Raum senkrecht starten und landen, erreichen im Vorwärtsflug jedoch nur eine begrenzte Reichweite. Flächenflugzeuge fliegen deutlich effizienter, benötigen aber eine geeignete Start- und Landebahn.\n\nZiel des Jugend-forscht-Projekts war es, beide Prinzipien in einem kompakten VTOL-System (Vertical Take-Off and Landing) zu verbinden, das eine definierte Route autonom abfliegen und eine Nutzlast gezielt absetzen kann."
        },
        {
          "title": "Konstruktion und Fertigung",
          "text": "Im Dreierteam haben wir eine Nurflügel-Konfiguration mit doppeltem Seitenleitwerk, rund 80 cm Spannweite und etwa 1,2 kg Abfluggewicht konstruktiv angepasst und weiterentwickelt. Zwei schwenkbare Frontmotoren sowie ein Heckmotor ermöglichen den Übergang zwischen Schwebeflug und effizientem Horizontalflug.",
          "list": [
            "Fertigung der Strukturkomponenten überwiegend im 3D-Druck für schnelle Iterationen und unkomplizierten Teiletausch nach Flugtests",
            "Gezielte Verstärkung hochbelasteter Bereiche mit Karbonprofilen für hohe Steifigkeit bei geringem Gewicht",
            "Vergleichende Untersuchungen zu Akkus, Propellern, Filamentwerkstoffen und Druckparametern"
          ]
        },
        {
          "title": "Flugdynamik und autonome Steuerung",
          "text": "Mein Schwerpunkt lag auf der Flugdynamik sowie der Konfiguration und Abstimmung des autonomen Flugs. Als Flugsteuerung kam ArduPilot in Verbindung mit einem GPS-Modul und Sicherheitsfunktionen wie Return-to-Home zum Einsatz. In Flugversuchen auf einem Modellflugplatz haben wir das Verhalten bei Windböen, die Übergangsphase und die Regelparameter systematisch überprüft und angepasst."
        },
        {
          "title": "Ergebnis",
          "text": "Beim Regionalwettbewerb Jugend forscht in Bielefeld erreichte das Projekt den 1. Platz im Fachgebiet Technik und qualifizierte sich damit für den Landeswettbewerb NRW in Leverkusen. Dort wurde die Arbeit mit einem Sonderpreis ausgezeichnet."
        }
      ],
      "images": [],
      "links": [],
      "art": "vtol"
    },
    {
      "slug": "solar-racing-cup",
      "title": "Solarrennwagen für den Solar Racing Cup",
      "name": "Solar Racing Cup",
      "year": "2023 & 2024",
      "status": "Abgeschlossen",
      "period": "2023 – 2024",
      "role": "Teamleiter (5er-Team) · Fokus Antriebsstrang & Technik",
      "result": "2023: 2. Platz Verfolgungsrennen, je 3. Platz technisches & optisches Design",
      "tools": "Onshape (CAD), Antriebstechnik, Raspberry Pi, Fahrzeugelektronik",
      "tags": [
        "CAD",
        "Antriebstechnik",
        "Teamleitung"
      ],
      "short": "Zwei Generationen eines solarbetriebenen Bobbycar-Gokarts mit Anhänger – im fünfköpfigen Team vom ersten CAD-Entwurf in Onshape bis zum Renneinsatz entwickelt.",
      "sections": [
        {
          "title": "Wettbewerbsrahmen und Aufgabe",
          "text": "Beim Solar Racing Cup entwickeln Schülerteams über mehrere Monate ein elektrisch angetriebenes Fahrzeug auf Bobbycar-Basis inklusive Solaranhänger. Neben einem Geschicklichkeitsparcours und direkten Verfolgungsrennen bewertet eine Fachjury das technische Konzept, die handwerkliche Umsetzung und das Design."
        },
        {
          "title": "Fahrzeuggeneration 2023: Hinterachse mit Differential",
          "text": "Im ersten Teilnahmejahr konzipierten und bauten wir das Fahrzeug im Fünferteam von Grund auf neu. Die Konstruktion erfolgte vollständig in Onshape, ergänzt durch punktuelle Unterstützung regionaler Unternehmen.",
          "list": [
            "Antriebsstrang mit durchgehender Hinterachse und Differential für sauberes Kurvenverhalten",
            "Zusatzfunktionen wie Rückwärtsgang und abgestimmte Energieversorgung über den Solaranhänger",
            "Ergebnis im Wettbewerb: 2. Platz im Verfolgungsrennen sowie jeweils 3. Platz für technisches und optisches Design"
          ]
        },
        {
          "title": "Fahrzeuggeneration 2024: Dreirad mit Gangschaltung und Bordcomputer",
          "text": "Für die zweite Saison überarbeiteten wir das Fahrzeugkonzept grundlegend. Statt einer klassischen Vierrad-Architektur setzten wir auf ein Dreirad-Konzept mit mechanischer Gangschaltung, um Beschleunigung und Endgeschwindigkeit gezielter abstimmen zu können. Ergänzend integrierten wir einen Bordcomputer auf Raspberry-Pi-Basis samt Display und Radio. Das Podest verpassten wir im stark besetzten Feld nur knapp."
        },
        {
          "title": "Projektorganisation und Erkenntnisse",
          "text": "Der Entwicklungs- und Fertigungsaufwand beider Jahre war sehr hoch. Neben der technischen Arbeit an Antriebsstrang und Elektronik prägte mich vor allem die Rolle als Teamleiter: Aufgabenpakete strukturieren, Zeitpläne einhalten und Mechanik, Elektronik sowie Design zu einem zuverlässigen Gesamtsystem zusammenführen."
        }
      ],
      "images": [],
      "links": [],
      "art": "racer"
    },
    {
      "slug": "modellraketenmotoren",
      "title": "Experimentelle Untersuchung von Modellraketenmotoren",
      "name": "Jugend forscht",
      "year": "2025",
      "status": "Abgeschlossen",
      "period": "2024 – 2025",
      "role": "Zweierteam · Versuchsaufbau, Konstruktion & Messung",
      "result": "3. Platz Technik (Regionalwettbewerb)",
      "tools": "3D-Druck, Statischer Schubprüfstand (Waage), Messauswertung",
      "tags": [
        "Antrieb",
        "Messtechnik",
        "3D-Druck"
      ],
      "short": "Systematische Untersuchung des Einflusses von Treibstoff, Düsenform, Ladungsmenge und Hohlraumgeometrie („Seele“) auf den Schub kleiner Feststoffmotoren.",
      "sections": [
        {
          "title": "Fragestellung und Motivation",
          "text": "Ausgehend von einem schulischen Wetterballon-Projekt entstand die Frage, welche konstruktiven und chemischen Parameter die Schubentwicklung eines kleinen Feststoffraketenmotors maßgeblich bestimmen. Ziel war keine bloße Funktionsdemonstration, sondern eine nachvollziehbare, messtechnisch gestützte Auswertung der Einflussgrößen."
        },
        {
          "title": "Versuchsaufbau und variierte Parameter",
          "text": "Im Zweierteam entwickelten wir reproduzierbare Versuchsreihen unter fachlicher Begleitung einer Chemielehrerin und einer Lehrkraft mit Pyrotechnik-Ausbildung.",
          "list": [
            "Variation der Schwarzpulver-Zusammensetzung, der Treibladungsmenge sowie der Düsenkontur",
            "Formung der sogenannten „Seele“ (zentraler Hohlraum in der Treibladung) mithilfe einer 3D-gedruckten, konischen Form zur gezielten Veränderung der Abbrandoberfläche",
            "Statische Schubmessung auf einem Prüfstand mit Waage zur quantitativen Bewertung der Konfigurationen"
          ]
        },
        {
          "title": "Ergebnisse und Bewertung",
          "text": "Die Messreihen zeigten deutlich, dass vor allem die Düsenform und die wirksame Oberfläche der Seele den erzeugten Schub bestimmen, da sie Brennkammerdruck und Massenstrom direkt beeinflussen. Beim Regionalwettbewerb Jugend forscht 2025 erreichte das Projekt den 3. Platz im Fachgebiet Technik."
        }
      ],
      "images": [],
      "links": [],
      "art": "rocket"
    },
    {
      "slug": "selbstfahrendes-auto",
      "title": "Selbstfahrendes Kettenfahrzeug",
      "name": "Jugend forscht",
      "year": "2022",
      "status": "Abgeschlossen",
      "period": "2022",
      "role": "Zweierteam · Aufbau & Python-Steuerung",
      "result": "Sonderpreis (Regionalwettbewerb)",
      "tools": "Python, Ultraschallsensor, Kettenfahrwerk, Motorsteuerung",
      "tags": [
        "Python",
        "Sensorik",
        "Robotik"
      ],
      "short": "Kompaktes Kettenfahrzeug als Einstiegsprojekt bei Jugend forscht: Hinderniserkennung per Ultraschallsensor und autonome Motorsteuerung in Python.",
      "sections": [
        {
          "title": "Projektziel und Aufbau",
          "text": "Dieses Projekt war mein erster Beitrag bei Jugend forscht. Im Zweierteam bauten wir ein kleines Kettenfahrzeug, das sich ohne manuelle Fernsteuerung bewegen und Hindernissen selbstständig ausweichen sollte."
        },
        {
          "title": "Sensorik und Steuerung",
          "text": "Ein frontseitig montierter Ultraschallsensor erfasst kontinuierlich den Abstand zu Objekten vor dem Fahrzeug. Ein in Python geschriebenes Programm wertet die Messwerte aus und steuert bei Unterschreiten eines Schwellenwerts die Antriebsmotoren zum Anhalten und Ausweichen an."
        },
        {
          "title": "Ergebnis",
          "text": "Das Zusammenspiel aus Mechanik, Abstandsmessung und Software arbeitete zuverlässig und wurde beim Regionalwettbewerb mit einem Sonderpreis ausgezeichnet."
        }
      ],
      "images": [],
      "links": [],
      "art": "rover"
    }
  ],
  "projects": [
    {
      "slug": "3d-drucker",
      "title": "High-Speed-Umbau meines Ender 3 V2 Neo",
      "status": "Im Einsatz",
      "period": "laufend",
      "role": "Einzelprojekt",
      "tools": "Klipper, Mainsail, Input Shaping, Linearschienen, Direct Drive",
      "tags": [
        "3D-Druck",
        "Konstruktion"
      ],
      "short": "Mechanischer und firmwareseitiger Umbau eines Einsteiger-Druckers auf Klipper: Beschleunigungen bis ca. 7.000 mm/s² und ein Speed-Benchy in unter 20 Minuten statt rund 1,5 Stunden.",
      "sections": [
        {
          "title": "Ausgangslage und Zielsetzung",
          "text": "Anstatt auf ein geschlossenes Neugerät umzusteigen, wollte ich das Potenzial meines vorhandenen Ender 3 V2 Neo systematisch ausreizen und die zugrunde liegende Mechanik sowie Steuerungstechnik im Detail verstehen. Ziel war eine deutliche Steigerung der Druckgeschwindigkeit bei sauberer Maßhaltigkeit und Oberflächenqualität."
        },
        {
          "title": "Mechanische Modifikationen",
          "text": "Um höhere Geschwindigkeiten und Beschleunigungen reproduzierbar umzusetzen, wurden die zentralen Schwachstellen der Serienmechanik überarbeitet:",
          "list": [
            "Umrüstung auf Linearschienen für eine spielfreiere und steifere Achsführung",
            "Umbau auf einen Direct-Drive-Extruder für präzisere Filamentförderung und kürzere Retract-Wege",
            "Zusätzliche Kühlung für die Schrittmotoren zur Vermeidung thermischer Engpässe im Dauerbetrieb"
          ]
        },
        {
          "title": "Firmware-Wechsel auf Klipper und Input Shaping",
          "text": "Den größten technischen Sprung brachte der Wechsel auf die Klipper-Firmware mit Mainsail-Oberfläche. Durch die Bestimmung der Resonanzfrequenzen des Rahmens und die Kompensation per Input Shaping lassen sich mechanische Schwingungen wirksam reduzieren, sodass die Druckqualität auch bei hohem Tempo stabil bleibt."
        },
        {
          "title": "Ergebnis und Fehlersuche",
          "text": "Der Drucker arbeitet zuverlässig mit Beschleunigungen bis etwa 7.000 mm/s². Ein 3DBenchy-Referenzmodell ist in unter 20 Minuten fertiggestellt – gegenüber rund 1,5 Stunden mit den Standardwerten. Anfängliche Schrittverluste bei hohen Verfahrgeschwindigkeiten wurden durch saubere Ausrichtung und angepasste Bewegungsparameter vollständig behoben."
        }
      ],
      "images": [],
      "links": [],
      "art": "printer"
    },
    {
      "slug": "einhausung",
      "title": "Temperaturgesteuerte 3D-Drucker-Einhausung",
      "status": "In Arbeit",
      "period": "seit Herbst 2026",
      "role": "Einzelprojekt",
      "tools": "3D-Druck, Plexiglas, Noctua-Lüfter, Aktivkohlefilter, Matter-Sensor",
      "tags": [
        "3D-Druck",
        "Konstruktion",
        "Elektronik"
      ],
      "short": "Geschlossene Druckkammer aus zwei IKEA-LACK-Tischen mit selbst konstruierten Verbindungsteilen, Aktivkohlefilter und temperaturgesteuerter Abluft.",
      "sections": [
        {
          "title": "Ausgangslage und Konzept",
          "text": "Für stabile Druckbedingungen, geringere Geräuschemissionen und das sichere Verarbeiten temperaturempfindlicher Filamente entsteht eine geschlossene Einhausung für meinen 3D-Drucker. Als kostengünstige und stabile Grundstruktur dienen zwei übereinandergestellte IKEA-LACK-Tische, von denen einer umgedreht montiert wird."
        },
        {
          "title": "Konstruktion und Aufbau",
          "text": "Die Rahmenverbindungen sowie Aufnahmen für Wände, Türen und Anbauteile werden als 3D-gedruckte Funktionsteile gefertigt. Transparente Plexiglasscheiben bilden die Seitenwände und erlauben jederzeit freie Sicht auf den Druck. Im Innenraum finden zusätzlich Elektronik und Filamentzuführung Platz."
        },
        {
          "title": "Luftführung, Filterung und Regelung",
          "text": "Die Abluft wird gefiltert in den Raum zurückgeleitet, statt nach außen geführt zu werden. Dafür erprobe ich eine kompakte, wartungsfreundliche Filterlösung mit Aktivkohle-Granulat.",
          "list": [
            "Zwei großformatige Noctua-Lüfter sorgen für leisen, ausreichenden Luftdurchsatz",
            "Ein Matter-Temperatursensor überwacht die Bauraumtemperatur und schaltet die Lüfter bei zu hoher Temperatur automatisch zu",
            "Kombination aus passiver Wärmedämmung und bedarfsgerechter Entlüftung"
          ]
        },
        {
          "title": "Nächste Schritte",
          "text": "Fertigstellung der restlichen Druckteile, Überprüfung der Luftführung im Betrieb sowie Messung des Temperaturverlaufs im Bauraum mit und ohne aktive Lüftersteuerung."
        }
      ],
      "images": [],
      "links": [],
      "art": "enclosure"
    },
    {
      "slug": "fpv-drohne",
      "title": "Leichte 3-Zoll-FPV-Drohne (4S)",
      "status": "Gebaut, in Abstimmung",
      "period": "2026",
      "role": "Einzelprojekt",
      "tools": "SpeedyBee F405 AIO, Betaflight, 4S LiPo, Lötstation, Multimeter",
      "tags": [
        "Elektronik",
        "FPV"
      ],
      "short": "Eigenbau eines analogen 3-Zoll-Quadrocopters auf 4S-Basis mit Fokus auf geringes Gewicht, saubere Verkabelung und präzise Abstimmung in Betaflight.",
      "sections": [
        {
          "title": "Zielsetzung und Auslegung",
          "text": "Ziel dieses Projekts war der Aufbau eines möglichst leichten, agilen 3-Zoll-Quadrocopters für Flüge in der Umgebung. Bei dieser Baugröße wirkt sich jedes zusätzliche Gramm unmittelbar auf Schub-Gewichts-Verhältnis, Flugzeit und Robustheit aus."
        },
        {
          "title": "Elektrischer Aufbau und Inbetriebnahme",
          "text": "Als zentrale Einheit kommt ein SpeedyBee F405 AIO (Flugsteuerung mit integrierten Reglern) in Kombination mit einem 4S-Akku und analogem Videosystem zum Einsatz.",
          "list": [
            "Komplette Verkabelung und Lötung aller Leistungs- und Signalleitungen auf engem Bauraum",
            "Systematische Durchgangs- und Spannungsprüfung aller Komponenten mit dem Multimeter vor dem ersten Akkuanschluss",
            "Grundkonfiguration von Empfänger, OSD und Fail-Safe-Funktionen in Betaflight"
          ]
        },
        {
          "title": "Aktueller Stand und nächste Schritte",
          "text": "Der Quadrocopter ist vollständig aufgebaut und flugbereit. Als Nächstes folgen die feinere Abstimmung der PID- und Filterparameter in Betaflight sowie vergleichende Messungen von Gewicht und Flugzeit."
        }
      ],
      "images": [],
      "links": [],
      "art": "drone"
    },
    {
      "slug": "heimserver",
      "title": "Heimserver, NAS und eigene Cloud-Dienste",
      "status": "Im Produktivbetrieb",
      "period": "seit 2024",
      "role": "Einzelprojekt · Administration & Netzwerk",
      "tools": "OpenMediaVault, Docker, Raspberry Pi, WireGuard VPN, Linux",
      "tags": [
        "Linux",
        "Netzwerk"
      ],
      "short": "Eigenbetrieb von Dateispeicher, Fotoverwaltung und Passwort-Manager auf lokaler Hardware – containerisiert unter Linux und von außen ausschließlich über WireGuard-VPN erreichbar.",
      "sections": [
        {
          "title": "Motivation und Architektur",
          "text": "Dateien, Fotos und Zugangsdaten sollten nicht bei externen Cloud-Anbietern liegen, sondern unter eigener Kontrolle im Heimnetz betrieben werden. Auf Basis von OpenMediaVault und einem Raspberry Pi läuft eine modulare Infrastruktur, in der einzelne Dienste voneinander getrennt in Docker-Containern bereitgestellt werden."
        },
        {
          "title": "Dienste und Sicherheitskonzept",
          "text": "Alle Anwendungen werden über strukturierte Container-Konfigurationen verwaltet, was Updates, Fehlersuche und Backups vereinfacht.",
          "list": [
            "Zentraler Netzwerkspeicher (NAS) für Dateien, Backups und Medien",
            "Selbst gehostete Dienste für Fotoverwaltung und Passwort-Management im Heimnetz",
            "Zugriff von außen ausschließlich über ein verschlüsseltes WireGuard-VPN"
          ]
        },
        {
          "title": "Technische Schwerpunkte",
          "text": "Der laufende Betrieb vertieft praktische Kenntnisse in Linux-Administration, Netzwerkgrundlagen, Container-Verwaltung sowie der Abwägung zwischen Bedienkomfort und Systemsicherheit."
        }
      ],
      "images": [],
      "links": [],
      "art": "server"
    }
  ],
  "awards": [
    {
      "title": "Jugend forscht – Sonderpreis auf Landesebene (NRW)",
      "issuer": "Stiftung Jugend forscht · Leverkusen",
      "year": "2025",
      "text": "Auszeichnung beim Landeswettbewerb NRW für das VTOL-Flugzeug zur autonomen medizinischen Versorgung.",
      "url": "",
      "urlLabel": ""
    },
    {
      "title": "Jugend forscht – 1. Platz Technik (Regionalwettbewerb)",
      "issuer": "Stiftung Jugend forscht · Bielefeld",
      "year": "2025",
      "text": "Regionalsieg im Fachgebiet Technik mit dem VTOL-Projekt und Qualifikation für den Landeswettbewerb.",
      "url": "",
      "urlLabel": ""
    },
    {
      "title": "Jugend forscht – 3. Platz Technik (Regionalwettbewerb)",
      "issuer": "Stiftung Jugend forscht · Bielefeld",
      "year": "2025",
      "text": "Auszeichnung für die experimentelle Untersuchung von Modellraketenmotoren.",
      "url": "",
      "urlLabel": ""
    },
    {
      "title": "Solar Racing Cup – Dreifache Podestplatzierung",
      "issuer": "VDI Bezirksverein OWL",
      "year": "2023",
      "text": "2. Platz im Verfolgungsrennen sowie jeweils 3. Platz für technisches und optisches Design als Teamleiter.",
      "url": "",
      "urlLabel": ""
    },
    {
      "title": "Jugend forscht – Sonderpreis auf Regionalebene",
      "issuer": "Stiftung Jugend forscht",
      "year": "2022",
      "text": "Sonderpreis für das autonome Kettenfahrzeug mit Ultraschall-Hinderniserkennung und Python-Steuerung.",
      "url": "",
      "urlLabel": ""
    }
  ],
  "customSections": [
    {
      "id": "schwerpunkte",
      "title": "Technische Schwerpunkte",
      "intro": "Bereiche, in denen ich im Studium und in eigenen Projekten regelmäßig arbeite.",
      "layout": "cards",
      "inNav": false,
      "text": "",
      "items": [
        {
          "title": "Konstruktion & CAD",
          "meta": "Siemens NX · Onshape",
          "text": "Baugruppen und Funktionsteile fertigungsgerecht entwerfen, dimensionieren und iterativ verbessern.",
          "url": ""
        },
        {
          "title": "Produkt- und Prototypenentwicklung",
          "meta": "Konzept bis Test",
          "text": "Von der ersten Idee über mechanische und elektrische Umsetzung bis zu Messung und Abstimmung.",
          "url": ""
        },
        {
          "title": "Additive Fertigung",
          "meta": "Klipper · FDM",
          "text": "3D-Druck als präzises Werkzeug für Prototypen, Halterungen, Gehäuse und mechanische Funktionsteile.",
          "url": ""
        }
      ]
    },
    {
      "id": "ausgleich",
      "title": "Abseits von Studium und Werkstatt",
      "intro": "",
      "layout": "cards",
      "inNav": false,
      "text": "",
      "items": [
        {
          "title": "Modellbau & Modellflug",
          "meta": "",
          "text": "Aufbau, Abstimmung und Flugerprobung von Flächenmodellen und FPV-Multikoptern.",
          "url": ""
        },
        {
          "title": "Tennis & Darts",
          "meta": "",
          "text": "Sportlicher Ausgleich und Präzision abseits des Schreibtischs.",
          "url": ""
        },
        {
          "title": "Wandern & Skifahren",
          "meta": "",
          "text": "Mehrtägige Touren und Wintersport in den Bergen.",
          "url": ""
        }
      ]
    }
  ]
};
