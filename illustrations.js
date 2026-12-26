/* Technische SVG-Illustrationen (Fallback solange kein eigenes Foto vorliegt). */
(function () {
  const B = "#0b6fa4", B2 = "#2b8cc4", D = "#18212b", D2 = "#2c3a49", M = "#5d6b79",
        L = "#d6e2ec", BG = "#eef4f9", W = "#ffffff", O = "#e06d3b", Y = "#eab308", G = "#1f9d6c",
        GR = "#b4c2ce";

  const grid = (w, h, step) => {
    let d = "";
    for (let x = step; x < w; x += step) d += `M${x} 0V${h}`;
    for (let y = step; y < h; y += step) d += `M0 ${y}H${w}`;
    return `<path d="${d}" stroke="${L}" stroke-width="1" opacity=".55"/>`;
  };

  const wrap = (cls, body, view = "0 0 400 220") =>
    `<svg class="tech-svg ${cls}" viewBox="${view}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${body}</svg>`;

  /* 1. 3D-Drucker (Ender 3 + Klipper + Benchy) */
  function makePrinter(uid) {
    const id = "benchy-clip-" + uid;
    return wrap("art-printer", `
      <defs>
        <clipPath id="${id}">
          <rect class="p-clip-rect" x="150" y="130" width="90" height="44"/>
        </clipPath>
      </defs>
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <rect x="0" y="186" width="400" height="34" fill="#e1eaf2"/>
      <g transform="translate(318 96)"><g class="p-spool">
        <circle r="30" fill="${D2}"/>
        <circle r="24" fill="${B}"/>
        <circle r="11" fill="${BG}"/>
        <path d="M-19 0h8M11 0h8M0 -19v8M0 11v8" stroke="${W}" stroke-width="2.5" stroke-linecap="round"/>
      </g></g>
      <path d="M318 66C300 32 238 30 202 52" fill="none" stroke="${O}" stroke-width="2.5" stroke-dasharray="4 3" class="p-fil"/>
      <rect x="108" y="176" width="174" height="12" rx="4" fill="${D}"/>
      <rect x="122" y="42" width="10" height="136" rx="2" fill="${D}"/>
      <rect x="258" y="42" width="10" height="136" rx="2" fill="${D}"/>
      <rect x="118" y="36" width="154" height="10" rx="3" fill="${D}"/>
      <rect x="133" y="48" width="3" height="126" fill="${M}"/>
      <rect x="254" y="48" width="3" height="126" fill="${M}"/>
      <rect x="142" y="168" width="106" height="6" rx="2" fill="${B}"/>
      <rect x="148" y="174" width="94" height="3" fill="${M}"/>
      <g clip-path="url(#${id})">
        <path d="M167 154h56l-9 14h-38z" fill="${O}"/>
        <rect x="166" y="151" width="58" height="3.5" rx="1.5" fill="#c75728"/>
        <rect x="182" y="135" width="24" height="16" rx="2" fill="${O}"/>
        <rect x="186" y="139" width="12" height="8" rx="1.5" fill="${BG}"/>
        <rect x="180" y="132" width="28" height="4" rx="1.5" fill="#c75728"/>
        <rect x="190" y="124" width="7" height="9" rx="1.5" fill="${O}"/>
        <path d="M170 162h50M172 158h46M183 147h22M183 142h22" stroke="#ffffff" stroke-opacity=".28" stroke-width="1"/>
      </g>
      <g class="p-gantry">
        <rect x="120" y="106" width="150" height="8" rx="2" fill="#8ca3b5"/>
        <rect x="124" y="108.5" width="142" height="3" fill="${D2}"/>
        <g class="p-head">
          <rect x="182" y="94" width="26" height="28" rx="4" fill="${B}"/>
          <rect x="186" y="98" width="18" height="10" rx="2" fill="${D}"/>
          <circle cx="195" cy="103" r="3" fill="${B2}"/>
          <rect x="190" y="122" width="10" height="6" rx="1" fill="${M}"/>
          <path d="M191 128h8l-4 7z" fill="${Y}"/>
          <circle class="p-glow" cx="195" cy="135" r="3.5" fill="${O}"/>
        </g>
      </g>
      <g transform="translate(18 18)">
        <rect width="90" height="44" rx="6" fill="${W}" stroke="${L}"/>
        <text x="8" y="15" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${B}">KLIPPER</text>
        <text x="8" y="27" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${D}">7000 mm/s²</text>
        <rect x="8" y="33" width="74" height="4" rx="2" fill="${L}"/>
        <rect class="p-bar" x="8" y="33" width="74" height="4" rx="2" fill="${G}"/>
      </g>
    `);
  }

  /* 2. Einhausung: Saubere Doppel-IKEA-LACK-Kammer mit Acryl-Türen, gedruckten Eckverbindern, Aktivkohle & Noctua-Lüftern */
  function makeEnclosure() {
    return wrap("art-enclosure", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <rect x="0" y="196" width="400" height="24" fill="#e1eaf2"/>
      <!-- Unterer LACK-Tisch (Sockel) + Oberer LACK-Rahmen -->
      <rect x="92" y="180" width="186" height="16" rx="2" fill="${W}" stroke="${D2}" stroke-width="1.5"/>
      <rect x="92" y="24" width="186" height="14" rx="2" fill="${W}" stroke="${D2}" stroke-width="1.5"/>
      <!-- Vier LACK-Beine (vordere Rahmenpfosten) -->
      <rect x="96" y="38" width="14" height="142" fill="${W}" stroke="${D2}" stroke-width="1.5"/>
      <rect x="260" y="38" width="14" height="142" fill="${W}" stroke="${D2}" stroke-width="1.5"/>
      <!-- 3D-gedruckte Eckverbinder (Akzentfarbe Blau) -->
      <path d="M95 38h16v12h-16zM259 38h16v12h-16zM95 168h16v12h-16zM259 168h16v12h-16z" fill="${B}"/>
      <!-- Plexiglas-Doppeltür mit Mittelspalt & Griffen -->
      <rect x="110" y="38" width="150" height="142" fill="#d9ecf7" fill-opacity=".42"/>
      <line x1="185" y1="38" x2="185" y2="180" stroke="${D2}" stroke-width="1.2" opacity=".45"/>
      <rect x="176" y="102" width="4" height="18" rx="2" fill="${D2}"/>
      <rect x="190" y="102" width="4" height="18" rx="2" fill="${D2}"/>
      <path d="M118 68l22-22M118 82l34-34" stroke="${W}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
      <!-- 3D-Drucker ruhig im Innenraum -->
      <g transform="translate(132 76) scale(.72)">
        <rect x="0" y="118" width="148" height="11" rx="3" fill="${D}"/>
        <rect x="12" y="8" width="9" height="112" rx="2" fill="${D}"/>
        <rect x="127" y="8" width="9" height="112" rx="2" fill="${D}"/>
        <rect x="10" y="2" width="128" height="9" rx="2" fill="${D}"/>
        <rect x="14" y="54" width="120" height="7" rx="2" fill="${M}"/>
        <rect x="60" y="44" width="26" height="24" rx="4" fill="${B}"/>
        <path d="M69 68h8l-4 7z" fill="${Y}"/>
        <rect x="26" y="108" width="96" height="6" rx="2" fill="${B}"/>
        <path d="M56 96h36l-6 12h-24z" fill="${O}"/>
      </g>
      <!-- Matter-Sensor innen oben links -->
      <g transform="translate(116 44)">
        <rect width="50" height="20" rx="4" fill="${W}" stroke="${L}"/>
        <circle cx="9" cy="10" r="3" fill="${G}"/>
        <text x="17" y="13" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${D}">38 °C</text>
      </g>
      <!-- Seitlicher Aktivkohlefilter + Dual-Noctua-Abluftmodul -->
      <rect x="274" y="56" width="18" height="92" rx="2" fill="${D2}"/>
      <path d="M279 62v80M283 62v80M287 62v80" stroke="#93a7b8" stroke-width="1.4" stroke-dasharray="3 3"/>
      <rect x="292" y="52" width="32" height="100" rx="4" fill="${D}"/>
      <g transform="translate(308 77)">
        <circle r="13.5" fill="#d7c4a8" stroke="${D2}" stroke-width="1.2"/>
        <path d="M0 -10L3.5 -2L10 0L2 3.5L0 10L-3.5 2L-10 0L-2 -3.5Z" fill="#6b3e26"/>
        <circle r="3" fill="${D}"/>
      </g>
      <g transform="translate(308 125)">
        <circle r="13.5" fill="#d7c4a8" stroke="${D2}" stroke-width="1.2"/>
        <path d="M0 -10L3.5 -2L10 0L2 3.5L0 10L-3.5 2L-10 0L-2 -3.5Z" fill="#6b3e26"/>
        <circle r="3" fill="${D}"/>
      </g>
      <!-- Saubere Luftstrom-Pfeile -->
      <path d="M332 72h32m-5-4l5 4-5 4M332 88h24m-5-4l5 4-5 4M332 118h32m-5-4l5 4-5 4M332 134h24m-5-4l5 4-5 4" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="16" y="34" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${M}">IKEA LACK</text>
      <text x="16" y="46" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${B}">AKTIVKOHLE</text>
    `);
  }

  /* 3. 3-Zoll FPV Drohne */
  function makeDrone() {
    return wrap("art-drone", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <path d="M0 192c80-22 150-10 220-4s110 8 180-14v46H0z" fill="#dce8f2"/>
      <g transform="translate(18 16)">
        <rect width="94" height="34" rx="6" fill="${W}" stroke="${L}"/>
        <text x="8" y="14" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${B}">4S · 3-ZOLL</text>
        <text x="8" y="26" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${M}">F405 AIO · PID</text>
      </g>
      <g class="d-body">
        <path d="M108 106L172 118M292 106L228 118" stroke="${D}" stroke-width="9" stroke-linecap="round"/>
        <rect x="98" y="90" width="20" height="18" rx="3" fill="${B}"/>
        <rect x="282" y="90" width="20" height="18" rx="3" fill="${B}"/>
        <g transform="translate(108 86)"><g class="d-prop">
          <ellipse rx="50" ry="5" fill="${B2}" opacity=".35"/>
          <rect x="-46" y="-2" width="92" height="4" rx="2" fill="${D2}"/>
        </g></g>
        <g transform="translate(292 86)"><g class="d-prop">
          <ellipse rx="50" ry="5" fill="${B2}" opacity=".35"/>
          <rect x="-46" y="-2" width="92" height="4" rx="2" fill="${D2}"/>
        </g></g>
        <rect x="172" y="88" width="56" height="16" rx="4" fill="${Y}" stroke="${D}" stroke-width="1.5"/>
        <rect x="195" y="86" width="10" height="20" rx="2" fill="${D}"/>
        <rect x="164" y="104" width="72" height="32" rx="7" fill="${D}"/>
        <rect x="174" y="110" width="52" height="6" rx="2" fill="${G}" opacity=".85"/>
        <circle cx="200" cy="122" r="11" fill="${W}" stroke="${D2}" stroke-width="2"/>
        <circle cx="200" cy="122" r="5.5" fill="${B}"/>
        <circle cx="202" cy="120" r="1.8" fill="${W}"/>
        <path d="M230 104l14-24" stroke="${D}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="246" cy="77" r="5" fill="${O}"/>
        <path d="M174 136l-8 14M226 136l8 14" stroke="${D2}" stroke-width="4" stroke-linecap="round"/>
      </g>
    `);
  }

  /* 4. Heimserver & NAS */
  function makeServer() {
    return wrap("art-server", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <rect x="0" y="178" width="400" height="42" fill="#e1eaf2"/>
      <rect x="52" y="58" width="104" height="122" rx="8" fill="${D}"/>
      <rect x="64" y="72" width="80" height="34" rx="4" fill="${W}"/>
      <rect x="64" y="114" width="80" height="34" rx="4" fill="${W}"/>
      <path d="M74 89h38M74 131h38" stroke="${M}" stroke-width="3.5" stroke-linecap="round"/>
      <circle class="s-led1" cx="132" cy="89" r="4" fill="${G}"/>
      <circle class="s-led2" cx="132" cy="131" r="4" fill="${G}"/>
      <circle cx="72" cy="164" r="3" fill="${B2}"/>
      <circle cx="84" cy="164" r="3" fill="${G}"/>
      <text x="96" y="167" font-family="ui-monospace,Consolas,monospace" font-size="8" fill="#9fb3c4">OMV NAS</text>
      <path d="M156 146h46" stroke="${D2}" stroke-width="4"/>
      <circle class="s-pkt1" cx="156" cy="146" r="3.5" fill="${B}"/>
      <rect x="202" y="122" width="106" height="58" rx="6" fill="${G}"/>
      <rect x="212" y="132" width="26" height="26" rx="3" fill="${D}"/>
      <text x="216" y="148" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${W}">Pi</text>
      <rect x="246" y="132" width="22" height="12" rx="2" fill="${W}" opacity=".9"/>
      <rect x="272" y="132" width="22" height="12" rx="2" fill="${W}" opacity=".9"/>
      <rect x="246" y="148" width="22" height="12" rx="2" fill="${W}" opacity=".9"/>
      <rect x="272" y="148" width="22" height="12" rx="2" fill="${W}" opacity=".9"/>
      <text x="212" y="172" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${W}">DOCKER CONTAINERS</text>
      <path d="M255 122V92" stroke="${B}" stroke-width="3" stroke-dasharray="5 4" class="s-tunnel"/>
      <rect x="210" y="34" width="142" height="58" rx="10" fill="${W}" stroke="${B}" stroke-width="2"/>
      <rect x="226" y="56" width="22" height="18" rx="3" fill="${B}"/>
      <path d="M231 56v-6a6 6 0 0 1 12 0v6" fill="none" stroke="${B}" stroke-width="3"/>
      <text x="256" y="58" font-family="ui-monospace,Consolas,monospace" font-size="9" font-weight="700" fill="${D}">WIREGUARD</text>
      <text x="256" y="72" font-family="ui-monospace,Consolas,monospace" font-size="8" fill="${G}">VPN · ENCRYPTED</text>
    `);
  }

  /* 5. VTOL (nach Original-Vorlage: grau-oranger 3D-gedruckter Nurflügler mit 2 Seitenleitwerken, 2 Front-Schwenkmotoren, 1 Heckmotor & GPS-Mast) */
  function makeVtol() {
    return wrap("art-vtol", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <path d="M0 190l74-36 56 22 72-42 78 44 54-20 66 32v30H0z" fill="#dce8f2"/>
      <!-- HUD -->
      <g transform="translate(16 14)">
        <rect width="108" height="34" rx="6" fill="${W}" stroke="${L}"/>
        <text x="8" y="14" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${B}">ARDUPILOT · GPS</text>
        <text x="8" y="26" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${M}">80 cm · 1,2 kg VTOL</text>
      </g>
      <!-- Originalgetreue Draufsicht/3/4-Ansicht des Tricopter-Nurflügel-VTOL -->
      <g transform="translate(205 112)">
        <!-- Gepfeilte Tragflächen (grau 3D-gedruckt mit Ruderklappen) -->
        <path d="M-126 16 L-18 -26 L18 -26 L126 16 L112 52 L28 24 L-28 24 L-112 52 Z" fill="${GR}" stroke="${D2}" stroke-width="2" stroke-linejoin="round"/>
        <!-- Querruder / Elevons -->
        <path d="M-114 42 L-42 18 M114 42 L42 18" stroke="${M}" stroke-width="1.5"/>
        <!-- Zwei rote/orange Seitenleitwerke (Twin-Fins) -->
        <path d="M-32 22 L-44 -28 L-24 -6 L-18 24 Z" fill="${O}" stroke="${D2}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M32 22 L44 -28 L24 -6 L18 24 Z" fill="${O}" stroke="${D2}" stroke-width="1.6" stroke-linejoin="round"/>
        <!-- Heckmotor zwischen den Leitwerken -->
        <rect x="-6" y="18" width="12" height="14" rx="3" fill="${D}"/>
        <ellipse cx="0" cy="36" rx="22" ry="4" fill="${B}" opacity=".85"/>
        <!-- Rumpf (orange-rot & grau, stromlinienförmig) -->
        <path d="M0 -56 C16 -46 22 -14 18 26 L-18 26 C-22 -14 -16 -46 0 -56 Z" fill="${O}" stroke="${D2}" stroke-width="2"/>
        <path d="M0 -54 C8 -46 11 -28 9 -14 L-9 -14 C-11 -28 -8 -46 0 -54 Z" fill="${GR}"/>
        <!-- Zwei Front-Schwenkmotoren an den Tragflächen-Vorderkanten -->
        <g transform="translate(-54 -14)">
          <rect x="-7" y="-12" width="14" height="22" rx="4" fill="${O}" stroke="${D2}" stroke-width="1.5"/>
          <rect x="-5" y="-18" width="10" height="8" rx="2" fill="${D}"/>
          <ellipse cx="0" cy="-21" rx="24" ry="4.5" fill="${G}" opacity=".85"/>
        </g>
        <g transform="translate(54 -14)">
          <rect x="-7" y="-12" width="14" height="22" rx="4" fill="${O}" stroke="${D2}" stroke-width="1.5"/>
          <rect x="-5" y="-18" width="10" height="8" rx="2" fill="${D}"/>
          <ellipse cx="0" cy="-21" rx="24" ry="4.5" fill="${G}" opacity=".85"/>
        </g>
        <!-- GPS-Mast auf dem Rumpf -->
        <line x1="0" y1="-8" x2="0" y2="-30" stroke="${D}" stroke-width="3"/>
        <circle cx="0" cy="-32" r="8" fill="${D}" stroke="${W}" stroke-width="1.5"/>
        <circle cx="0" cy="-32" r="2.5" fill="${B2}"/>
      </g>
    `);
  }

  /* 6. Solar Racing Cup (nach Original-Vorlage: flaches Aluminium/Rot-Bobbycar-Gokart + kompakter angewinkelter Solaranhänger) */
  function makeRacer() {
    return wrap("art-racer", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <!-- Sonne -->
      <circle cx="52" cy="40" r="15" fill="${Y}"/>
      <path d="M52 19v-5M52 66v-5M31 40h-5M78 40h-5M37 25l-4-4M71 59l-4-4M67 25l4-4M33 59l4-4" stroke="${Y}" stroke-width="2" stroke-linecap="round"/>
      <!-- Asphalt -->
      <rect x="0" y="176" width="400" height="44" fill="#dfe8f0"/>
      <line x1="0" y1="176" x2="400" y2="176" stroke="${L}" stroke-width="2"/>
      <!-- Solaranhänger (kompakt, stark geneigtes Dual-Panel wie im Original) -->
      <g>
        <!-- Anhänger-Rahmen & Deichsel -->
        <path d="M62 158h118" stroke="${D2}" stroke-width="5" stroke-linecap="round"/>
        <path d="M84 158l14-30M130 158l-8-40" stroke="${M}" stroke-width="3"/>
        <!-- Solarpanel -->
        <path d="M50 132 L138 96 L146 108 L58 144 Z" fill="${D}" stroke="${D2}" stroke-width="1.5"/>
        <path d="M54 132 L136 99 L142 107 L60 140 Z" fill="${B}"/>
        <path d="M74 124l6 8M96 115l6 8M118 106l6 8M57 136l82-33" stroke="#9ad0ef" stroke-width="1.4"/>
        <!-- Energiekabel -->
        <path d="M114 126 L144 156 H190" fill="none" stroke="${Y}" stroke-width="2.5" stroke-dasharray="6 4"/>
        <!-- Anhängerrad -->
        <circle cx="94" cy="162" r="14" fill="${D}"/><circle cx="94" cy="162" r="6" fill="${GR}"/>
      </g>
      <!-- Bobbycar-Gokart (flaches Chassis, Lenksäule, Sitz, breite Räder, Pi-Display) -->
      <g>
        <!-- Unterrahmen (Alu/Stahl) -->
        <rect x="182" y="148" width="166" height="10" rx="3" fill="${D2}"/>
        <!-- Rotes Bobbycar-Chassis & Sitzschale -->
        <path d="M188 148 L194 122 L252 122 L268 134 L336 134 L344 148 Z" fill="${O}" stroke="${D}" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Sitzlehne -->
        <path d="M196 122 L188 94 L204 94 L214 122 Z" fill="${D}"/>
        <!-- Antriebsblock / Differential hinten -->
        <rect x="196" y="136" width="28" height="14" rx="3" fill="${M}"/>
        <!-- Lenksäule, Lenkrad & Raspberry-Pi-Display -->
        <path d="M294 134 L276 94" stroke="${D}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M266 96 L286 90" stroke="${D}" stroke-width="5" stroke-linecap="round"/>
        <rect x="274" y="102" width="20" height="13" rx="2" fill="${B}" stroke="${D}" stroke-width="1.2"/>
        <!-- Startnummern-Schild vorn -->
        <rect x="334" y="128" width="14" height="16" rx="2" fill="${W}" stroke="${D}" stroke-width="1.2"/>
        <!-- Räder -->
        <circle cx="206" cy="160" r="18" fill="${D}"/><circle cx="206" cy="160" r="8" fill="${GR}"/><circle cx="206" cy="160" r="3" fill="${D}"/>
        <circle cx="326" cy="160" r="16" fill="${D}"/><circle cx="326" cy="160" r="7" fill="${GR}"/><circle cx="326" cy="160" r="2.5" fill="${D}"/>
      </g>
      <g transform="translate(274 16)">
        <rect width="108" height="32" rx="6" fill="${W}" stroke="${L}"/>
        <text x="8" y="14" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${B}">SOLAR RACING</text>
        <text x="8" y="25" font-family="ui-monospace,Consolas,monospace" font-size="7.5" fill="${M}">CAD · ANTRIEB · Pi</text>
      </g>
    `);
  }

  /* 7. Raketenmotor-Prüfstand */
  function makeRocket() {
    return wrap("art-rocket", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <rect x="0" y="186" width="400" height="34" fill="#e1eaf2"/>
      <rect x="76" y="176" width="144" height="12" rx="3" fill="${D}"/>
      <rect x="92" y="48" width="9" height="130" rx="2" fill="${D}"/>
      <rect x="195" y="48" width="9" height="130" rx="2" fill="${D}"/>
      <rect x="92" y="84" width="112" height="8" rx="2" fill="${M}"/>
      <rect x="128" y="34" width="40" height="84" rx="4" fill="${B}" stroke="${D}" stroke-width="2"/>
      <rect x="134" y="44" width="28" height="62" rx="2" fill="${D2}"/>
      <path d="M148 54l7 52h-14z" fill="${BG}"/>
      <path d="M134 118h28l9 16h-46z" fill="${D}"/>
      <g class="rk-flame">
        <path d="M134 134h28l-14 40z" fill="${Y}"/>
        <path d="M140 134h16l-8 24z" fill="${O}"/>
      </g>
      <rect x="116" y="168" width="64" height="10" rx="2" fill="${B2}"/>
      <g transform="translate(238 44)">
        <rect width="140" height="118" rx="8" fill="${W}" stroke="${L}"/>
        <text x="10" y="18" font-family="ui-monospace,Consolas,monospace" font-size="8.5" font-weight="700" fill="${D}">SCHUB F(t)</text>
        <path d="M16 102V28M16 102h112" stroke="${M}" stroke-width="1.5"/>
        <path class="rk-curve" d="M18 100C30 98 34 38 48 36C64 34 76 62 124 98" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
      </g>
    `);
  }

  /* 8. Selbstfahrendes Kettenfahrzeug: sauberer technischer Robotik-Aufbau (ruhig, kein Hüpfen) */
  function makeRover() {
    return wrap("art-rover", `
      <rect width="400" height="220" fill="${BG}"/>
      ${grid(400, 220, 20)}
      <rect x="0" y="178" width="400" height="42" fill="#e1eaf2"/>
      <!-- Hindernis -->
      <rect x="330" y="96" width="34" height="82" rx="4" fill="${D2}"/>
      <path d="M330 112l34-12M330 134l34-12M330 156l34-12" stroke="${Y}" stroke-width="4.5"/>
      <!-- Maßlinie Abstand -->
      <path d="M236 164h90" stroke="${M}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="262" y="158" font-family="ui-monospace,Consolas,monospace" font-size="8" fill="${M}">d = 25 cm</text>
      <!-- Kettenfahrzeug -->
      <g>
        <!-- Gummikette mit Profil -->
        <rect x="64" y="132" width="160" height="46" rx="23" fill="${D}"/>
        <rect x="70" y="138" width="148" height="34" rx="17" fill="${D2}"/>
        <!-- Laufrollen -->
        <circle cx="88" cy="155" r="12" fill="${GR}" stroke="${D}" stroke-width="2"/>
        <circle cx="126" cy="155" r="9" fill="${GR}" stroke="${D}" stroke-width="1.5"/>
        <circle cx="162" cy="155" r="9" fill="${GR}" stroke="${D}" stroke-width="1.5"/>
        <circle cx="200" cy="155" r="12" fill="${GR}" stroke="${D}" stroke-width="2"/>
        <!-- Oberes Chassis -->
        <rect x="82" y="106" width="124" height="28" rx="5" fill="${B}" stroke="${D}" stroke-width="1.5"/>
        <!-- Steuerungsplatine + Motortreiber -->
        <rect x="92" y="88" width="54" height="18" rx="3" fill="${G}" stroke="${D}" stroke-width="1.2"/>
        <text x="100" y="100" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700" fill="${W}">PYTHON</text>
        <rect x="152" y="92" width="24" height="14" rx="2" fill="${D2}"/>
        <!-- HC-SR04 Ultraschallsensor vorn -->
        <rect x="196" y="84" width="22" height="26" rx="3" fill="${B2}" stroke="${D}" stroke-width="1.5"/>
        <circle cx="207" cy="91" r="4.5" fill="${W}" stroke="${D}" stroke-width="1.2"/>
        <circle cx="207" cy="103" r="4.5" fill="${W}" stroke="${D}" stroke-width="1.2"/>
        <!-- Ultraschall-Kegel (ruhig & technisch) -->
        <path d="M226 84c9 8 9 18 0 26" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M244 74c14 14 14 32 0 46" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
        <path d="M262 64c19 19 19 47 0 66" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
      </g>
    `);
  }

  /* 9. Hero-Grafik (animiert, vom Nutzer gelobt) */
  function makeHero(uid) {
    const id = "hero-benchy-" + uid;
    return wrap("art-hero", `
      <defs>
        <clipPath id="${id}">
          <rect class="p-clip-rect" x="88" y="218" width="84" height="44"/>
        </clipPath>
      </defs>
      <rect width="420" height="310" rx="14" fill="${BG}" stroke="${L}" stroke-width="1.5"/>
      ${grid(420, 310, 20)}
      <rect x="14" y="14" width="170" height="24" rx="5" fill="${W}" stroke="${L}"/>
      <circle cx="26" cy="26" r="4" fill="${G}"/>
      <text x="36" y="29" font-family="ui-monospace,Consolas,monospace" font-size="9" font-weight="700" fill="${D}">CAD · 3D · EMBEDDED</text>
      <g transform="translate(182 8) scale(.56)"><g class="d-body">
        <path d="M108 106L172 118M292 106L228 118" stroke="${D}" stroke-width="10" stroke-linecap="round"/>
        <rect x="98" y="90" width="20" height="18" rx="3" fill="${B}"/>
        <rect x="282" y="90" width="20" height="18" rx="3" fill="${B}"/>
        <g transform="translate(108 86)"><g class="d-prop"><ellipse rx="50" ry="6" fill="${B2}" opacity=".4"/><rect x="-46" y="-2" width="92" height="4" rx="2" fill="${D2}"/></g></g>
        <g transform="translate(292 86)"><g class="d-prop"><ellipse rx="50" ry="6" fill="${B2}" opacity=".4"/><rect x="-46" y="-2" width="92" height="4" rx="2" fill="${D2}"/></g></g>
        <rect x="172" y="88" width="56" height="16" rx="4" fill="${Y}" stroke="${D}" stroke-width="1.5"/>
        <rect x="164" y="104" width="72" height="32" rx="7" fill="${D}"/>
        <circle cx="200" cy="122" r="10" fill="${W}"/><circle cx="200" cy="122" r="5" fill="${B}"/>
      </g></g>
      <rect x="24" y="264" width="372" height="10" rx="4" fill="${D2}"/>
      <rect x="44" y="254" width="164" height="10" rx="3" fill="${D}"/>
      <rect x="56" y="132" width="9" height="124" rx="2" fill="${D}"/>
      <rect x="188" y="132" width="9" height="124" rx="2" fill="${D}"/>
      <rect x="52" y="126" width="148" height="9" rx="2" fill="${D}"/>
      <rect x="74" y="246" width="102" height="6" rx="2" fill="${B}"/>
      <g clip-path="url(#${id})">
        <path d="M98 232h54l-8 14h-38z" fill="${O}"/>
        <rect x="112" y="216" width="22" height="16" rx="2" fill="${O}"/>
        <rect x="116" y="220" width="10" height="7" rx="1" fill="${BG}"/>
        <rect x="119" y="207" width="6" height="9" rx="1" fill="${O}"/>
      </g>
      <g class="p-gantry" transform="translate(-68 88)">
        <rect x="122" y="106" width="146" height="7" rx="2" fill="#8ca3b5"/>
        <g class="p-head">
          <rect x="182" y="95" width="24" height="26" rx="4" fill="${B}"/>
          <path d="M190 121h8l-4 7z" fill="${Y}"/>
          <circle class="p-glow" cx="194" cy="128" r="3" fill="${O}"/>
        </g>
      </g>
      <rect x="278" y="156" width="94" height="108" rx="8" fill="${D}"/>
      <rect x="288" y="168" width="74" height="28" rx="4" fill="${W}"/>
      <rect x="288" y="204" width="74" height="28" rx="4" fill="${W}"/>
      <path d="M298 182h34M298 218h34" stroke="${M}" stroke-width="3.5" stroke-linecap="round"/>
      <circle class="s-led1" cx="350" cy="182" r="3.5" fill="${G}"/>
      <circle class="s-led2" cx="350" cy="218" r="3.5" fill="${G}"/>
      <rect x="220" y="232" width="46" height="32" rx="5" fill="${G}"/>
      <rect x="228" y="240" width="14" height="14" rx="2" fill="${D}"/>
      <path d="M266 248h12" stroke="${D2}" stroke-width="3"/>
    `, "0 0 420 310");
  }

  let seq = 0;
  window.getIllustration = function (key) {
    const uid = ++seq;
    switch (key) {
      case "printer": return makePrinter(uid);
      case "enclosure": return makeEnclosure();
      case "drone": return makeDrone();
      case "server": return makeServer();
      case "vtol": return makeVtol();
      case "racer": return makeRacer();
      case "rocket": return makeRocket();
      case "rover": return makeRover();
      case "hero": return makeHero(uid);
      default: return makePrinter(uid);
    }
  };
})();
