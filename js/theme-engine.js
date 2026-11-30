/**
 * Shared Theme, Time-of-Day Sky, Hike-Inspired Festival Sticker Artwork & Sport Watermarks
 * Mathematically precise, full-color Indian monuments & festival sticker characters
 * preserved at strict 1:1 / true architectural aspect ratios across desktop and mobile.
 */

const FV_INK = '#231728';

function polar(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return [+(cx + r * Math.cos(rad)).toFixed(2), +(cy + r * Math.sin(rad)).toFixed(2)];
}

/* ==================== ARCHITECTURAL MONUMENTS (Clean Multi-Tone Vector) ==================== */
const MONUMENT_POOL = [
  {
    id: 'taj-mahal',
    label: 'Taj Mahal',
    svg: () => `
      <svg viewBox="0 0 240 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="fv-taj-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff8eb" />
            <stop offset="100%" stop-color="#fde68a" />
          </linearGradient>
          <linearGradient id="fv-taj-dome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffbeb" />
            <stop offset="65%" stop-color="#fef3c7" />
            <stop offset="100%" stop-color="#f59e0b" />
          </linearGradient>
        </defs>
        <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <!-- Outer Minarets -->
          <path d="M26,184 L30,78 H38 L42,184 Z" fill="url(#fv-taj-wall)" />
          <rect x="27" y="152" width="14" height="5" rx="2" fill="#f59e0b" />
          <rect x="28" y="124" width="12" height="4.5" rx="2" fill="#f59e0b" />
          <rect x="29" y="96" width="10" height="4" rx="2" fill="#f59e0b" />
          <path d="M30,78 Q34,63 38,78 Z" fill="#fbbf24" />
          <line x1="34" y1="63" x2="34" y2="54" />

          <path d="M198,184 L202,78 H210 L214,184 Z" fill="url(#fv-taj-wall)" />
          <rect x="199" y="152" width="14" height="5" rx="2" fill="#f59e0b" />
          <rect x="200" y="124" width="12" height="4.5" rx="2" fill="#f59e0b" />
          <rect x="201" y="96" width="10" height="4" rx="2" fill="#f59e0b" />
          <path d="M202,78 Q206,63 210,78 Z" fill="#fbbf24" />
          <line x1="206" y1="63" x2="206" y2="54" />

          <!-- Inner Minarets -->
          <path d="M52,184 L55,98 H62 L65,184 Z" fill="#fef3c7" />
          <rect x="53" y="148" width="11" height="4" rx="1.5" fill="#d97706" />
          <rect x="54" y="118" width="9" height="4" rx="1.5" fill="#d97706" />
          <path d="M55,98 Q58.5,85 62,98 Z" fill="#f59e0b" />

          <path d="M175,184 L178,98 H185 L188,184 Z" fill="#fef3c7" />
          <rect x="176" y="148" width="11" height="4" rx="1.5" fill="#d97706" />
          <rect x="177" y="118" width="9" height="4" rx="1.5" fill="#d97706" />
          <path d="M178,98 Q181.5,85 185,98 Z" fill="#f59e0b" />

          <!-- Flanking 2-Story Wings & Chhatri Domes -->
          <rect x="68" y="122" width="104" height="62" fill="url(#fv-taj-wall)" />
          <path d="M74,148 V134 Q82,126 90,134 V148 Z" fill="#9a3412" />
          <path d="M74,180 V162 Q82,154 90,162 V180 Z" fill="#9a3412" />
          <path d="M150,148 V134 Q158,126 166,134 V148 Z" fill="#9a3412" />
          <path d="M150,180 V162 Q158,154 166,162 V180 Z" fill="#9a3412" />

          <!-- Chhatris -->
          <rect x="74" y="110" width="16" height="12" fill="#fde68a" />
          <path d="M72,110 Q82,94 92,110 Z" fill="#f59e0b" />
          <line x1="82" y1="94" x2="82" y2="87" />
          <rect x="150" y="110" width="16" height="12" fill="#fde68a" />
          <path d="M148,110 Q158,94 168,110 Z" fill="#f59e0b" />
          <line x1="158" y1="94" x2="158" y2="87" />

          <!-- Central Drum & Bulbous Onion Dome -->
          <rect x="98" y="92" width="44" height="14" fill="#fde68a" />
          <path d="M98,92 C86,70 98,44 120,34 C142,44 154,70 142,92 Z" fill="url(#fv-taj-dome)" />
          <line x1="120" y1="34" x2="120" y2="14" stroke="#b45309" stroke-width="2.6" />
          <circle cx="120" cy="24" r="3" fill="#fbbf24" />

          <!-- Grand Central Pishtaq Arch -->
          <rect x="95" y="106" width="50" height="78" fill="#fffbeb" />
          <path d="M103,184 V140 Q120,114 137,140 V184 Z" fill="#7c2d12" />
          <path d="M111,184 V158 Q120,145 129,158 V184 Z" fill="#451a03" />

          <!-- Marble Plinth -->
          <rect x="20" y="184" width="200" height="10" rx="2" fill="#fef3c7" />
          <rect x="14" y="194" width="212" height="10" rx="2" fill="#d97706" />
          <rect x="108" y="184" width="24" height="20" fill="#f59e0b" />
        </g>
      </svg>
    `
  },
  {
    id: 'india-gate',
    label: 'India Gate',
    svg: () => `
      <svg viewBox="0 0 220 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="fv-ig-stone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f97316" />
            <stop offset="100%" stop-color="#c2410c" />
          </linearGradient>
        </defs>
        <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <!-- Stepped Top Crown -->
          <rect x="78" y="28" width="64" height="10" rx="2" fill="#ea580c" />
          <rect x="54" y="38" width="112" height="12" rx="2" fill="#f59e0b" />
          <rect x="44" y="50" width="132" height="12" rx="2" fill="#c2410c" />

          <!-- Main Body -->
          <rect x="50" y="62" width="120" height="126" fill="url(#fv-ig-stone)" />
          <!-- Top Frieze Band -->
          <rect x="56" y="70" width="108" height="16" fill="#fbbf24" />
          <line x1="66" y1="78" x2="154" y2="78" stroke="#9a3412" stroke-width="2.6" stroke-dasharray="10 6" />
          <rect x="50" y="92" width="120" height="6" fill="#9a3412" />

          <!-- Side Pier Relief Niches -->
          <rect x="58" y="108" width="18" height="62" rx="2" fill="#fb923c" />
          <rect x="144" y="108" width="18" height="62" rx="2" fill="#fb923c" />

          <!-- Deep Semicircular Central Vault Arch -->
          <path d="M84,188 V130 A26,26 0 0,1 136,130 V188 Z" fill="#451a03" />
          <path d="M90,188 V132 A20,20 0 0,1 130,132 V188 Z" fill="#1f1108" />

          <!-- Amar Jawan Jyoti Eternal Flame -->
          <rect x="100" y="176" width="20" height="12" rx="2" fill="#fbbf24" />
          <path d="M110,152 Q117,164 110,174 Q103,164 110,152 Z" fill="#fde047" stroke="#ea580c" stroke-width="1.6" />

          <!-- Stepped Plinth Base -->
          <rect x="38" y="182" width="48" height="14" rx="2" fill="#b45309" />
          <rect x="134" y="182" width="48" height="14" rx="2" fill="#b45309" />
          <rect x="28" y="194" width="164" height="10" rx="2" fill="#7c2d12" />
        </g>
      </svg>
    `
  },
  {
    id: 'lotus-temple',
    label: 'Lotus Temple',
    svg: () => `
      <svg viewBox="0 0 240 195" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="fv-lt-petal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#dbeafe" />
          </linearGradient>
        </defs>
        <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <!-- Outer Wing Shells -->
          <path d="M22,162 Q42,102 78,86 Q82,126 70,162 Z" fill="#e2e8f0" />
          <path d="M218,162 Q198,102 162,86 Q158,126 170,162 Z" fill="#e2e8f0" />
          <!-- Upper Tall Petals -->
          <path d="M52,162 Q68,84 102,48 Q114,98 106,162 Z" fill="#f8fafc" />
          <path d="M188,162 Q172,84 138,48 Q126,98 134,162 Z" fill="#f8fafc" />
          <!-- Central Crown Shell -->
          <path d="M92,162 Q104,76 120,38 Q136,76 148,162 Z" fill="#ffffff" />
          <!-- Foreground Folded Shells -->
          <path d="M36,162 Q68,112 96,122 Q106,142 96,162 Z" fill="url(#fv-lt-petal)" />
          <path d="M204,162 Q172,112 144,122 Q134,142 144,162 Z" fill="url(#fv-lt-petal)" />
          <path d="M84,162 Q104,96 120,86 Q136,96 156,162 Z" fill="url(#fv-lt-petal)" />
          <!-- Entrance Portal -->
          <path d="M108,162 V140 Q120,126 132,140 V162 Z" fill="#64748b" />
          <!-- Podium Base -->
          <rect x="20" y="162" width="200" height="10" rx="2" fill="#cbd5e1" />
          <rect x="12" y="172" width="216" height="12" rx="2" fill="#94a3b8" />
        </g>
      </svg>
    `
  },
  {
    id: 'brihadeeswarar',
    label: 'Brihadeeswarar Temple',
    svg: () => {
      const tiers = Array.from({ length: 7 }, (_, i) => {
        const y = 166 - i * 16;
        const w = 148 - i * 16;
        const x = 120 - w / 2;
        const fill = i % 2 === 0 ? '#d97706' : '#f59e0b';
        return `
          <rect x="${x}" y="${y}" width="${w}" height="15" rx="2" fill="${fill}" />
          <line x1="${x + 6}" y1="${y + 7}" x2="${x + w - 6}" y2="${y + 7}" stroke="#fef3c7" stroke-width="1.8" stroke-dasharray="6 5" />
        `;
      }).join('');
      return `
        <svg viewBox="0 0 240 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <g stroke="${FV_INK}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
            <!-- Mandapa Wing -->
            <rect x="172" y="148" width="52" height="36" fill="#b45309" />
            <rect x="168" y="142" width="60" height="8" rx="2" fill="#f59e0b" />
            <path d="M190,184 V162 Q198,154 206,162 V184 Z" fill="#451a03" />

            <!-- Grand Chola Tiered Vimana -->
            ${tiers}
            <!-- Neck & Bulbous Shikhara Cupola -->
            <rect x="103" y="56" width="34" height="10" fill="#b45309" />
            <path d="M98,56 C94,40 105,30 120,26 C135,30 146,40 142,56 Z" fill="#fbbf24" />
            <polygon points="120,10 125,26 115,26" fill="#fde047" />
            <!-- Sanctuary Door & Plinth -->
            <rect x="44" y="182" width="152" height="10" fill="#92400e" />
            <path d="M108,184 V156 Q120,146 132,156 V184 Z" fill="#451a03" />
            <rect x="20" y="192" width="204" height="12" rx="2" fill="#78350f" />
          </g>
        </svg>
      `;
    }
  },
  {
    id: 'gateway-of-india',
    label: 'Gateway of India',
    svg: () => `
      <svg viewBox="0 0 230 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <rect x="30" y="90" width="170" height="98" fill="#f59e0b" />
          <rect x="66" y="70" width="98" height="118" fill="#fbbf24" />
          <rect x="60" y="64" width="110" height="10" rx="2" fill="#b45309" />
          <path d="M88,64 C92,42 138,42 142,64 Z" fill="#d97706" />
          <line x1="115" y1="44" x2="115" y2="30" stroke="#78350f" stroke-width="2.6" />

          <rect x="26" y="74" width="14" height="114" fill="#d97706" />
          <path d="M24,74 Q33,56 42,74 Z" fill="#fbbf24" />
          <rect x="62" y="54" width="14" height="134" fill="#d97706" />
          <path d="M60,54 Q69,36 78,54 Z" fill="#fbbf24" />
          <rect x="154" y="54" width="14" height="134" fill="#d97706" />
          <path d="M152,54 Q161,36 170,54 Z" fill="#fbbf24" />
          <rect x="190" y="74" width="14" height="114" fill="#d97706" />
          <path d="M188,74 Q197,56 206,74 Z" fill="#fbbf24" />

          <path d="M90,188 V126 Q115,92 140,126 V188 Z" fill="#451a03" />
          <path d="M44,188 V142 Q51,132 58,142 V188 Z" fill="#78350f" />
          <path d="M172,188 V142 Q179,132 186,142 V188 Z" fill="#78350f" />
          <rect x="16" y="188" width="198" height="14" rx="2" fill="#92400e" />
        </g>
      </svg>
    `
  },
  {
    id: 'hawa-mahal',
    label: 'Hawa Mahal',
    svg: () => {
      const rows = [
        { y: 150, cols: 5, w: 164 },
        { y: 122, cols: 5, w: 148 },
        { y: 94, cols: 3, w: 118 },
        { y: 66, cols: 3, w: 88 }
      ].map((r) => {
        const x0 = 115 - r.w / 2;
        const step = r.w / r.cols;
        const bays = Array.from({ length: r.cols }, (_, idx) => {
          const bx = x0 + idx * step + 6;
          const bw = step - 12;
          return `
            <rect x="${bx}" y="${r.y + 4}" width="${bw}" height="20" rx="5" fill="#fef3c7" />
            <path d="M${bx - 2},${r.y + 6} Q${bx + bw / 2},${r.y - 4} ${bx + bw + 2},${r.y + 6} Z" fill="#be123c" />
          `;
        }).join('');
        return `
          <rect x="${x0}" y="${r.y}" width="${r.w}" height="28" rx="3" fill="#fb7185" />
          ${bays}
        `;
      }).join('');
      return `
        <svg viewBox="0 0 230 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <g stroke="${FV_INK}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
            ${rows}
            <rect x="88" y="42" width="54" height="24" rx="3" fill="#f43f5e" />
            <path d="M84,42 Q115,20 146,42 Z" fill="#fbbf24" />
            <line x1="115" y1="26" x2="115" y2="14" stroke="#be123c" stroke-width="2.4" />
            <rect x="24" y="178" width="182" height="16" rx="2" fill="#e11d48" />
            <rect x="16" y="192" width="198" height="12" rx="2" fill="#881337" />
          </g>
        </svg>
      `;
    }
  },
  {
    id: 'patel-statue',
    label: 'Statue of Unity',
    svg: () => `
      <svg viewBox="0 0 210 215" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="fv-unity-bronze" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fbbf24" />
            <stop offset="55%" stop-color="#d97706" />
            <stop offset="100%" stop-color="#7c2d12" />
          </linearGradient>
        </defs>
        <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <!-- Multi-Tiered Narmada Base & Exhibition Hall Ribs -->
          <path d="M40,200 L54,158 H156 L170,200 Z" fill="#9a3412" />
          <path d="M72,158 V200 M92,158 V200 M118,158 V200 M138,158 V200" stroke="#451a03" stroke-width="2" />
          <path d="M98,200 V178 Q105,170 112,178 V200 Z" fill="#451a03" />
          <rect x="64" y="144" width="82" height="14" rx="2" fill="#b45309" />

          <!-- Sculpted Dhoti & Poised Torso with Khes Shawl -->
          <path d="M84,144 L86,98 L77,74 Q76,56 90,50 H120 Q134,56 133,74 L124,98 L126,144 Z" fill="url(#fv-unity-bronze)" />
          <!-- Draped Pleats & Center Dhoti Fold -->
          <path d="M98,96 L96,144 M110,96 L112,144" stroke="#7c2d12" stroke-width="2" />
          <path d="M88,52 L114,82 L118,144 L125,96 L120,52" fill="#f59e0b" />
          <path d="M88,52 L114,82 L118,144" fill="none" stroke="#fef3c7" stroke-width="2" />

          <!-- Folded Arms Behind Shawl Silhouette -->
          <path d="M81,66 Q79,88 86,102 M129,66 Q131,88 124,102" fill="none" stroke="#451a03" stroke-width="2" />

          <!-- Dignified Head, Brow & Bandhgala Collar -->
          <path d="M92,48 Q105,54 118,48 L115,56 Q105,60 95,56 Z" fill="#b45309" />
          <ellipse cx="105" cy="34" rx="11" ry="13.5" fill="#d97706" />
          <path d="M96,26 Q105,20 114,26" fill="none" stroke="#fef3c7" stroke-width="1.6" />
          <path d="M99,32 H103 M107,32 H111" stroke="#451a03" stroke-width="2" />
          <path d="M101,40 Q105,42 109,40" fill="none" stroke="#7c2d12" stroke-width="1.6" />

          <rect x="28" y="198" width="154" height="10" rx="2" fill="#451a03" />
        </g>
      </svg>
    `
  }
];

/* ==================== HIKE FESTIVAL STICKER CHARACTERS & ICONS ==================== */
const CULTURE_POOL = [
  // 1. Royal Peacock with Mathematically Fanned 9-Plume Eyespot Tail (Image 3 & Image 2)
  () => {
    const feathers = Array.from({ length: 9 }, (_, i) => {
      const ang = -152 + i * 15.5;
      const [tipX, tipY] = polar(120, 146, 78, ang);
      const [midX, midY] = polar(120, 146, 60, ang);
      const plumeFill = i % 2 === 0 ? '#0d9488' : '#0f766e';
      return `
        <line x1="120" y1="146" x2="${tipX}" y2="${tipY}" stroke="${plumeFill}" stroke-width="22" stroke-linecap="round" />
        <line x1="120" y1="146" x2="${tipX}" y2="${tipY}" stroke="#14b8a6" stroke-width="5" stroke-linecap="round" opacity="0.55" />
        <circle cx="${tipX}" cy="${tipY}" r="9" fill="#f59e0b" stroke="${FV_INK}" stroke-width="1.8" />
        <circle cx="${tipX}" cy="${tipY}" r="5.4" fill="#0d9488" />
        <circle cx="${tipX}" cy="${tipY}" r="2.8" fill="#1e1b4b" />
        <circle cx="${midX}" cy="${midY}" r="1.8" fill="#fde047" />
      `;
    }).join('');
    return `
      <svg viewBox="0 0 215 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="fv-peacock-neck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0284c7" />
            <stop offset="100%" stop-color="#0369a1" />
          </linearGradient>
        </defs>
        <g stroke="${FV_INK}" stroke-linejoin="round" stroke-linecap="round">
          ${feathers}
          <path d="M96,158 V184 M96,184 L86,188 M96,184 L104,188 M112,158 V184 M112,184 L104,188 M112,184 L122,188"
            stroke="#d97706" stroke-width="3.2" fill="none" />
          <path d="M68,46 L61,32 M72,45 L72,29 M76,47 L84,33" stroke="#0284c7" stroke-width="2.4" fill="none" />
          <circle cx="61" cy="31" r="3" fill="#0d9488" stroke-width="1.5" />
          <circle cx="72" cy="28" r="3.2" fill="#f59e0b" stroke-width="1.5" />
          <circle cx="84" cy="32" r="3" fill="#0d9488" stroke-width="1.5" />
          <path d="M62,62 C62,48 80,46 84,60 C88,78 76,94 84,108 C94,122 128,120 132,144 C134,158 118,166 96,164 C72,162 66,138 72,118 C76,102 64,84 62,62 Z"
            fill="url(#fv-peacock-neck)" stroke-width="2.4" />
          <path d="M84,124 Q120,116 128,144 Q102,156 82,142 Z" fill="#38bdf8" stroke-width="2" />
          <path d="M90,132 Q112,128 118,142 M90,140 Q108,138 112,148" stroke="#0369a1" stroke-width="1.8" fill="none" />
          <polygon points="62,56 47,63 62,68" fill="#fbbf24" stroke-width="2" />
          <circle cx="71" cy="58" r="4" fill="#ffffff" stroke-width="1.6" />
          <circle cx="70" cy="58" r="2.2" fill="#0f172a" stroke="none" />
          <circle cx="69" cy="57" r="0.8" fill="#ffffff" stroke="none" />
        </g>
      </svg>
    `;
  },

  // 2. Decorated Royal Indian Elephant (Image 3 & Image 1)
  () => `
    <svg viewBox="0 0 215 195" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="fv-ele-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b82f6" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
      <g stroke="${FV_INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Shaded Far Hind & Fore Legs -->
        <rect x="80" y="130" width="20" height="44" rx="7" fill="#172554" />
        <rect x="148" y="130" width="20" height="44" rx="7" fill="#172554" />
        <path d="M170,114 Q186,128 182,148" fill="none" stroke="#1d4ed8" stroke-width="4" />
        <ellipse cx="182" cy="151" rx="4" ry="6" fill="#0f172a" />
        <rect x="64" y="132" width="22" height="44" rx="8" fill="#1e40af" />
        <rect x="136" y="132" width="22" height="44" rx="8" fill="#1e40af" />
        <path d="M44,96 C44,68 74,62 96,74 C116,66 156,66 170,96 C180,118 172,144 156,146 V176 H134 V146 H84 V176 H62 V146 C48,144 44,126 42,114 C32,126 16,122 16,106 C16,96 27,94 31,102 C33,108 38,108 44,96 Z"
          fill="url(#fv-ele-skin)" />
        <path d="M64,175 Q68,170 72,175 Q76,170 80,175 M136,175 Q140,170 144,175 Q148,170 152,175" fill="#fef3c7" stroke-width="1.8" />
        <path d="M98,72 C122,68 148,74 158,92 L152,126 Q130,136 100,126 Z" fill="#e11d48" />
        <path d="M104,78 C124,74 144,80 150,94 L146,116 Q128,124 106,116 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.8" />
        <path d="M100,126 Q108,134 116,126 Q125,134 134,126 Q142,134 152,126" fill="none" stroke="#fde047" stroke-width="3" />
        <path d="M48,112 C34,122 24,114 28,104 C33,110 42,108 48,104 Z" fill="#fffbeb" stroke-width="2" />
        <path d="M78,76 C94,72 108,88 104,108 C100,122 82,122 76,106 Z" fill="#60a5fa" />
        <path d="M48,78 Q58,70 68,78" fill="none" stroke="#fde047" stroke-width="2.4" />
        <circle cx="58" cy="74" r="3.6" fill="#e11d48" stroke="#fde047" stroke-width="1.4" />
        <circle cx="61" cy="91" r="4" fill="#ffffff" stroke-width="1.6" />
        <circle cx="60" cy="91" r="2.2" fill="#0f172a" stroke="none" />
        <circle cx="59" cy="89.5" r="0.9" fill="#ffffff" stroke="none" />
        <circle cx="67" cy="99" r="4" fill="#f472b6" stroke="none" opacity="0.55" />
      </g>
    </svg>
  `,

  // 3. Prowling Royal Bengal Tiger with Clipped Stripes & Rounded Paws (Image 2 bottom-right)
  () => `
    <svg viewBox="0 0 230 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <clipPath id="fv-tiger-clip">
          <path d="M44,108 C24,106 16,86 24,68 C30,58 40,66 35,76 C30,86 38,94 52,92 C82,82 126,80 156,84 C162,62 178,52 196,60 C208,66 210,84 200,94 C194,100 186,104 182,112 L182,150 Q190,154 188,162 H164 Q162,154 166,148 L164,124 Q146,128 144,150 Q150,154 148,162 H126 Q124,154 128,148 L128,124 Q102,126 84,124 L78,150 Q84,154 82,162 H60 Q58,154 64,148 L66,124 L50,152 Q56,156 54,162 H34 Q32,154 38,148 L48,118 Z" />
        </clipPath>
      </defs>
      <g stroke="${FV_INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Far Striding Legs -->
        <path d="M134,120 L130,156 Q130,164 144,162 H152 Q154,152 146,148 L148,120 Z" fill="#c2410c" />
        <path d="M58,120 L48,156 Q48,164 62,162 H70 Q72,152 64,148 L72,120 Z" fill="#c2410c" />

        <!-- Main Tiger Coat + Clipped Natural Tapered Stripes -->
        <path d="M44,108 C24,106 16,86 24,68 C30,58 40,66 35,76 C30,86 38,94 52,92 C82,82 126,80 156,84 C162,62 178,52 196,60 C208,66 210,84 200,94 C194,100 186,104 182,112 L182,150 Q190,154 188,162 H164 Q162,154 166,148 L164,124 Q146,128 144,150 Q150,154 148,162 H126 Q124,154 128,148 L128,124 Q102,126 84,124 L78,150 Q84,154 82,162 H60 Q58,154 64,148 L66,124 L50,152 Q56,156 54,162 H34 Q32,154 38,148 L48,118 Z"
          fill="#f97316" />
        <g clip-path="url(#fv-tiger-clip)" stroke="none" fill="#1e130c">
          <path d="M84,116 Q128,126 168,112 V132 Q128,136 82,128 Z" fill="#fef3c7" />
          <path d="M62,90 Q66,108 72,116 Q72,102 70,88 Z" />
          <path d="M84,84 Q88,108 93,116 Q94,100 92,83 Z" />
          <path d="M106,82 Q110,108 115,116 Q116,98 114,82 Z" />
          <path d="M128,82 Q132,108 136,116 Q138,98 136,83 Z" />
          <path d="M148,84 Q152,104 156,112 Q158,96 156,84 Z" />
          <path d="M16,66 H42 V72 H16 Z M18,80 H44 V86 H18 Z M26,92 H48 V98 H26 Z" />
          <path d="M162,130 Q174,132 184,130 L184,136 Q174,138 162,136 Z" />
          <path d="M58,132 Q68,136 78,132 L78,138 Q68,142 58,138 Z" />
        </g>
        <path d="M44,108 C24,106 16,86 24,68 C30,58 40,66 35,76 C30,86 38,94 52,92 C82,82 126,80 156,84 C162,62 178,52 196,60 C208,66 210,84 200,94 C194,100 186,104 182,112 L182,150 Q190,154 188,162 H164 Q162,154 166,148 L164,124 Q146,128 144,150 Q150,154 148,162 H126 Q124,154 128,148 L128,124 Q102,126 84,124 L78,150 Q84,154 82,162 H60 Q58,154 64,148 L66,124 L50,152 Q56,156 54,162 H34 Q32,154 38,148 L48,118 Z"
          fill="none" />
        <circle cx="164" cy="58" r="7" fill="#ea580c" />
        <circle cx="164" cy="58" r="3" fill="#fef3c7" stroke="none" />
        <circle cx="187" cy="56" r="6.5" fill="#ea580c" />
        <path d="M170,84 Q182,98 202,90 Q194,102 174,98 Z" fill="#fffbeb" stroke-width="1.6" />
        <polygon points="196,80 205,80 201,86" fill="#fb7185" stroke-width="1.5" />
        <circle cx="184" cy="72" r="3.8" fill="#fef08a" stroke-width="1.4" />
        <circle cx="185" cy="72" r="2.1" fill="#0f172a" stroke="none" />
        <circle cx="184" cy="70.8" r="0.8" fill="#ffffff" stroke="none" />
      </g>
    </svg>
  `,

  // 4. Classical Bharatanatyam Dancer in Authentic Aramandi Silk Costume (Image 2 middle-right)
  () => `
    <svg viewBox="0 0 200 215" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="${FV_INK}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="100" cy="30" r="14" fill="#1e1b2e" />
        <path d="M84,34 A17,17 0 0,1 116,34" fill="none" stroke="#fffbeb" stroke-width="5" stroke-dasharray="3 4" />
        <circle cx="100" cy="19" r="3.6" fill="#fbbf24" stroke-width="1.5" />
        <path d="M82,66 Q58,50 68,26" fill="none" stroke="#e59866" stroke-width="7" />
        <circle cx="68" cy="24" r="4.5" fill="#dc2626" />
        <path d="M118,66 Q142,58 160,76" fill="none" stroke="#e59866" stroke-width="7" />
        <circle cx="162" cy="78" r="4.5" fill="#dc2626" />
        <circle cx="100" cy="44" r="12" fill="#e59866" />
        <circle cx="100" cy="41" r="1.8" fill="#dc2626" stroke="none" />
        <circle cx="88" cy="46" r="3" fill="#fbbf24" stroke-width="1.4" />
        <circle cx="112" cy="46" r="3" fill="#fbbf24" stroke-width="1.4" />
        <circle cx="96" cy="43" r="1.4" fill="#111827" stroke="none" />
        <circle cx="104" cy="43" r="1.4" fill="#111827" stroke="none" />
        <path d="M96,49 Q100,52 104,49" fill="none" stroke="#991b1b" stroke-width="1.5" />
        <path d="M84,62 H116 L112,94 H88 Z" fill="#dc2626" />
        <path d="M91,62 Q100,72 109,62" fill="none" stroke="#fde047" stroke-width="2.6" />
        <path d="M88,168 L84,186 L68,192 Q66,186 76,182" fill="#e59866" stroke-width="2" />
        <path d="M112,168 L116,186 L132,192 Q134,186 124,182" fill="#e59866" stroke-width="2" />
        <circle cx="85" cy="182" r="3.4" fill="#fbbf24" stroke-width="1.3" />
        <circle cx="115" cy="182" r="3.4" fill="#fbbf24" stroke-width="1.3" />
        <path d="M84,94 L42,162 Q100,188 158,162 L116,94 Z" fill="#0d9488" />
        <path d="M88,94 L64,168 M100,94 V174 M112,94 L136,168" stroke="#fbbf24" stroke-width="2" />
        <path d="M42,162 Q100,188 158,162 L152,153 Q100,178 48,153 Z" fill="#f59e0b" />
        <polygon points="93,96 107,96 116,174 84,174" fill="#fbbf24" />
        <rect x="84" y="90" width="32" height="7" rx="3" fill="#fde047" />
      </g>
    </svg>
  `,

  // 5. Festive Glowing Crimson Diya (Image 1 row-3 #2)
  () => `
    <svg viewBox="0 0 200 185" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="fv-diya-glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.7" />
          <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="64" r="54" fill="url(#fv-diya-glow)" />
      <g stroke="${FV_INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <path d="M100,20 C122,50 120,76 100,90 C80,76 78,50 100,20 Z" fill="#f59e0b" />
        <path d="M100,40 C112,58 110,76 100,86 C90,76 88,58 100,40 Z" fill="#fef08a" stroke="none" />
        <ellipse cx="100" cy="98" rx="64" ry="12" fill="#f59e0b" />
        <path d="M36,98 C36,144 68,162 100,162 C132,162 164,144 164,98 Z" fill="#dc2626" />
        <path d="M44,114 Q100,126 156,114" fill="none" stroke="#fde047" stroke-width="3" />
        <path d="M62,130 L74,140 L86,130 L100,142 L114,130 L126,140 L138,130" fill="none" stroke="#fde047" stroke-width="2.2" />
        <circle cx="62" cy="108" r="2.6" fill="#fde047" stroke="none" />
        <circle cx="100" cy="112" r="2.6" fill="#fde047" stroke="none" />
        <circle cx="138" cy="108" r="2.6" fill="#fde047" stroke="none" />
        <rect x="78" y="158" width="44" height="10" rx="4" fill="#991b1b" />
      </g>
    </svg>
  `,

  // 6. Emerald & Gold Akash Kandil Sky Lantern (Image 1 row-3 #4)
  () => `
    <svg viewBox="0 0 180 215" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <line x1="90" y1="6" x2="90" y2="26" stroke="#fde047" stroke-width="3" />
        <circle cx="90" cy="28" r="5" fill="#fbbf24" />
        <path d="M66,146 V188 M78,148 V194 M90,150 V198 M102,148 V194 M114,146 V188"
          stroke="#f59e0b" stroke-width="3" />
        <circle cx="66" cy="190" r="4" fill="#ec4899" />
        <circle cx="90" cy="200" r="4.5" fill="#fde047" />
        <circle cx="114" cy="190" r="4" fill="#ec4899" />
        <polygon points="70,34 110,34 134,64 46,64" fill="#16a34a" />
        <polygon points="46,118 134,118 114,148 66,148" fill="#16a34a" />
        <rect x="46" y="64" width="88" height="54" fill="#fbbf24" />
        <polygon points="90,68 112,91 90,114 68,91" fill="#fef08a" />
        <polygon points="62,68 78,91 62,114 48,91" fill="#fde047" />
        <polygon points="118,68 132,91 118,114 102,91" fill="#fde047" />
        <rect x="42" y="60" width="96" height="8" rx="3" fill="#f59e0b" />
        <rect x="42" y="114" width="96" height="8" rx="3" fill="#f59e0b" />
      </g>
    </svg>
  `,

  // 7. Festive Dholak Drum & Stick (Image 1 row-2 #3)
  () => `
    <svg viewBox="0 0 200 185" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g transform="rotate(-10 100 100)" stroke="${FV_INK}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M52,58 C92,50 112,50 148,58 C158,86 158,108 148,136 C112,144 92,144 52,136 C42,108 42,86 52,58 Z" fill="#9a3412" />
        <ellipse cx="52" cy="97" rx="14" ry="39" fill="#fef3c7" />
        <ellipse cx="148" cy="97" rx="14" ry="39" fill="#fef3c7" />
        <ellipse cx="52" cy="97" rx="6" ry="18" fill="#d97706" opacity="0.35" stroke="none" />
        <ellipse cx="148" cy="97" rx="6" ry="18" fill="#1c1917" stroke="none" />
        <polyline points="62,62 84,136 106,58 128,136 142,64" fill="none" stroke="#fbbf24" stroke-width="3" />
        <polyline points="62,132 84,58 106,136 128,58 142,130" fill="none" stroke="#f59e0b" stroke-width="2" />
        <path d="M56,42 L138,26" stroke="#fde047" stroke-width="6" />
        <circle cx="140" cy="26" r="6" fill="#d97706" />
      </g>
    </svg>
  `,

  // 8. Sitar & Tabla Pair (Image 1 & Image 2)
  () => `
    <svg viewBox="0 0 220 195" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <g transform="rotate(-34 72 115)">
          <rect x="64" y="22" width="16" height="92" rx="4" fill="#b45309" />
          <line x1="65" y1="36" x2="79" y2="36" stroke="#fef3c7" stroke-width="1.6" />
          <line x1="65" y1="48" x2="79" y2="48" stroke="#fef3c7" stroke-width="1.6" />
          <line x1="65" y1="60" x2="79" y2="60" stroke="#fef3c7" stroke-width="1.6" />
          <line x1="65" y1="72" x2="79" y2="72" stroke="#fef3c7" stroke-width="1.6" />
          <line x1="65" y1="84" x2="79" y2="84" stroke="#fef3c7" stroke-width="1.6" />
          <circle cx="60" cy="30" r="3" fill="#fde047" /><circle cx="60" cy="40" r="3" fill="#fde047" />
          <circle cx="72" cy="130" r="28" fill="#d97706" />
          <circle cx="72" cy="130" r="14" fill="#fde68a" />
          <circle cx="72" cy="130" r="6" fill="#451a03" />
        </g>
        <ellipse cx="140" cy="166" rx="22" ry="7" fill="#dc2626" />
        <path d="M120,122 C112,148 122,164 140,164 C158,164 168,148 160,122 Z" fill="#94a3b8" />
        <ellipse cx="140" cy="120" rx="20" ry="9" fill="#fef3c7" />
        <circle cx="144" cy="120" r="6.5" fill="#18181b" stroke="none" />
        <ellipse cx="186" cy="168" rx="16" ry="6" fill="#16a34a" />
        <path d="M172,126 L168,164 H204 L200,126 Z" fill="#b45309" />
        <ellipse cx="186" cy="126" rx="14" ry="7" fill="#fef3c7" />
        <circle cx="186" cy="126" r="5.5" fill="#18181b" stroke="none" />
      </g>
    </svg>
  `,

  // 9. Symmetrical Pink Lotus over Olive Calyx Leaves (Image 3 top)
  () => `
    <svg viewBox="0 0 210 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M105,146 Q68,144 46,158 Q78,168 105,146 Z" fill="#84cc16" />
        <path d="M105,146 Q142,144 164,158 Q132,168 105,146 Z" fill="#84cc16" />
        <path d="M105,146 Q92,162 105,172 Q118,162 105,146 Z" fill="#65a30d" />
        <path d="M105,146 Q52,138 30,96 Q68,100 105,146 Z" fill="#ec4899" />
        <path d="M105,146 Q158,138 180,96 Q142,100 105,146 Z" fill="#ec4899" />
        <path d="M105,146 Q56,110 62,56 Q96,82 105,146 Z" fill="#f472b6" />
        <path d="M105,146 Q154,110 148,56 Q114,82 105,146 Z" fill="#f472b6" />
        <path d="M105,146 Q74,94 105,36 Q136,94 105,146 Z" fill="#fb7185" />
        <path d="M105,146 Q92,100 105,58 Q118,100 105,146 Z" fill="#fda4af" stroke-width="1.4" />
      </g>
    </svg>
  `,

  // 10. Festive Bull / Nandi Icon (Image 1 row-1 #2)
  () => `
    <svg viewBox="0 0 185 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="${FV_INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <path d="M62,72 C36,54 34,26 56,20 C48,38 56,54 74,62 Z" fill="#fef3c7" />
        <path d="M123,72 C149,54 151,26 129,20 C137,38 129,54 111,62 Z" fill="#fef3c7" />
        <ellipse cx="54" cy="84" rx="16" ry="7" transform="rotate(-18 54 84)" fill="#9a3412" />
        <ellipse cx="131" cy="84" rx="16" ry="7" transform="rotate(18 131 84)" fill="#9a3412" />
        <path d="M64,62 H121 L126,110 Q92.5,142 59,110 Z" fill="#b45309" />
        <path d="M88,68 V90 M97,68 V90 M92.5,72 V88" stroke="#fde047" stroke-width="2.4" />
        <path d="M71,92 Q78,86 84,92" fill="none" stroke="#ffffff" stroke-width="3" />
        <path d="M101,92 Q107,86 114,92" fill="none" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="92.5" cy="126" rx="22" ry="15" fill="#7c2d12" />
        <circle cx="84" cy="124" r="3" fill="#1c1917" stroke="none" />
        <circle cx="101" cy="124" r="3" fill="#1c1917" stroke="none" />
        <path d="M83,134 A11,11 0 1,0 102,134" fill="none" stroke="#fbbf24" stroke-width="3.6" />
      </g>
    </svg>
  `,

  // 11. Golden Laddu Thali & Tricolor Patang Kites (Image 2 bottom-left + Kites)
  () => `
    <svg viewBox="0 0 215 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M68,94 Q48,120 34,114" fill="none" stroke="#0ea5e9" stroke-width="2.2" />
        <polygon points="68,26 94,54 68,84 42,54" fill="#38bdf8" />
        <polygon points="68,26 94,54 68,54" fill="#f97316" />
        <polygon points="68,84 94,54 68,54" fill="#16a34a" />
        <polygon points="68,82 76,92 60,92" fill="#f59e0b" />

        <polygon points="152,38 174,62 152,88 130,62" fill="#ec4899" />
        <polygon points="152,38 174,62 152,62" fill="#fbbf24" />
        <polygon points="152,86 159,95 145,95" fill="#ec4899" />

        <ellipse cx="108" cy="162" rx="64" ry="12" fill="#e2e8f0" />
        <circle cx="78" cy="146" r="14" fill="#f59e0b" />
        <circle cx="108" cy="146" r="14" fill="#fbbf24" />
        <circle cx="138" cy="146" r="14" fill="#f59e0b" />
        <circle cx="93" cy="124" r="14" fill="#fbbf24" />
        <circle cx="123" cy="124" r="14" fill="#f59e0b" />
        <circle cx="108" cy="102" r="14" fill="#fde047" />
        <circle cx="108" cy="96" r="2.2" fill="#16a34a" stroke="none" />
        <circle cx="93" cy="119" r="2" fill="#16a34a" stroke="none" />
        <circle cx="124" cy="118" r="2" fill="#16a34a" stroke="none" />
      </g>
    </svg>
  `
];

/* ==================== MATHEMATICAL CIRCULAR EMBLEMS ==================== */
const CENTER_EMBLEM_POOL = [
  (() => {
    const spokes = Array.from({ length: 24 }, (_, i) => {
      const a = i * 15;
      const [x1, y1] = polar(200, 200, 28, a);
      const [x2, y2] = polar(200, 200, 140, a);
      const [bx, by] = polar(200, 200, 140, a + 7.5);
      return `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="3.2" />
        <circle cx="${bx}" cy="${by}" r="4.2" fill="currentColor" />
      `;
    }).join('');
    return `
      <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="176" stroke="currentColor" stroke-width="2" stroke-dasharray="5 7" opacity="0.55" />
        <circle cx="200" cy="200" r="144" stroke="currentColor" stroke-width="11" />
        <circle cx="200" cy="200" r="26" fill="currentColor" opacity="0.9" />
        ${spokes}
      </svg>
    `;
  })(),
  (() => {
    const petals = Array.from({ length: 12 }, (_, i) => {
      const a = i * 30;
      const [ox, oy] = polar(200, 200, 152, a);
      const [lx, ly] = polar(200, 200, 114, a - 12);
      const [rx, ry] = polar(200, 200, 114, a + 12);
      const [ix, iy] = polar(200, 200, 118, a);
      const outerFill = i % 3 === 0 ? '#f97316' : i % 3 === 1 ? '#fbbf24' : '#0ea5e9';
      return `
        <polygon points="${lx},${ly} ${ox},${oy} ${rx},${ry}" fill="${outerFill}" fill-opacity="0.34" stroke="currentColor" stroke-width="1.5" />
        <line x1="200" y1="200" x2="${ix}" y2="${iy}" stroke="currentColor" stroke-width="1.8" />
        <circle cx="${ix}" cy="${iy}" r="4" fill="#fbbf24" />
      `;
    }).join('');
    return `
      <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="122" stroke="currentColor" stroke-width="3" />
        ${petals}
        <circle cx="200" cy="200" r="46" fill="#e11d48" fill-opacity="0.22" stroke="currentColor" stroke-width="2" />
        <circle cx="200" cy="200" r="18" fill="#fbbf24" fill-opacity="0.6" />
      </svg>
    `;
  })(),
  `
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" opacity="0.88">
        <polygon points="200,60 340,200 200,340 60,200" />
        <polygon points="200,114 286,200 200,286 114,200" />
        <line x1="130" y1="130" x2="270" y2="270" />
        <line x1="270" y1="130" x2="130" y2="270" />
        <circle cx="200" cy="60" r="12" /><circle cx="340" cy="200" r="12" />
        <circle cx="200" cy="340" r="12" /><circle cx="60" cy="200" r="12" />
      </g>
      <g fill="currentColor" opacity="0.9">
        <circle cx="200" cy="146" r="6" /><circle cx="254" cy="200" r="6" />
        <circle cx="200" cy="254" r="6" /><circle cx="146" cy="200" r="6" />
        <circle cx="200" cy="200" r="8" />
      </g>
    </svg>
  `
];

/* ==================== NON-DISTORTING CORNER FESTIVAL STICKERS ==================== */
const KOLAM_POOL = [
  {
    left: `
      <svg viewBox="0 0 180 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g stroke="${FV_INK}" stroke-width="2.2" fill="none" stroke-linejoin="round">
          <path d="M90,26 L154,90 L90,154 L26,90 Z" stroke="currentColor" stroke-width="2.4" />
          <path d="M90,52 L128,90 L90,128 L52,90 Z" stroke="currentColor" stroke-width="2.2" />
          <circle cx="90" cy="90" r="5" fill="#fbbf24" stroke="none" />
          <circle cx="90" cy="66" r="4" fill="currentColor" stroke="none" />
          <circle cx="90" cy="114" r="4" fill="currentColor" stroke="none" />
          <circle cx="66" cy="90" r="4" fill="currentColor" stroke="none" />
          <circle cx="114" cy="90" r="4" fill="currentColor" stroke="none" />
        </g>
      </svg>
    `,
    right: `
      <svg viewBox="0 0 180 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g stroke="${FV_INK}" stroke-width="2.2" stroke-linejoin="round">
          <path d="M114,34 C146,36 146,120 96,144 C64,158 38,130 50,96 C62,64 88,52 114,34 Z" fill="#ec4899" />
          <path d="M106,56 C122,62 120,108 92,124 C74,132 62,114 70,96 C78,76 92,66 106,56 Z" fill="#fbbf24" stroke-width="1.6" />
          <circle cx="88" cy="104" r="6" fill="#f97316" stroke="none" />
        </g>
      </svg>
    `
  },
  {
    left: `
      <svg viewBox="0 0 180 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g stroke="currentColor" stroke-width="2.2" fill="none">
          <polygon points="90,26 144,122 36,122" fill="#ff9933" fill-opacity="0.22" />
          <polygon points="90,154 36,58 144,58" fill="#10b981" fill-opacity="0.22" />
          <circle cx="90" cy="90" r="56" stroke-dasharray="4 6" />
          <circle cx="90" cy="90" r="14" fill="#fbbf24" fill-opacity="0.55" />
        </g>
      </svg>
    `,
    right: `
      <svg viewBox="0 0 180 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g stroke="${FV_INK}" stroke-width="2" fill="none" stroke-linecap="round">
          <path d="M90,90 C90,74 114,74 114,92 C114,116 74,118 72,90 C70,56 128,54 132,92 C136,134 62,140 54,94 C48,50 108,30 144,64"
            stroke="#f59e0b" stroke-width="8" />
          <path d="M90,90 C90,74 114,74 114,92 C114,116 74,118 72,90 C70,56 128,54 132,92 C136,134 62,140 54,94 C48,50 108,30 144,64"
            stroke="#fde047" stroke-width="3" />
        </g>
      </svg>
    `
  }
];

const TOP_GARLAND_POOL = [
  `<svg viewBox="0 0 1440 130" preserveAspectRatio="none"><g stroke="currentColor" fill="none" stroke-width="1.6"><path d="M0,10 Q180,56 360,10 Q540,56 720,10 Q900,56 1080,10 Q1260,56 1440,10" opacity="0.72" /></g><g fill="#f59e0b" opacity="0.82"><circle cx="180" cy="34" r="6"/><circle cx="540" cy="34" r="6"/><circle cx="900" cy="34" r="6"/><circle cx="1260" cy="34" r="6"/></g></svg>`,
  `<svg viewBox="0 0 1440 130" preserveAspectRatio="none"><g stroke="currentColor" fill="none" stroke-width="1.6" opacity="0.76"><path d="M110,0 V46 M101,46 Q110,34 119,46 L124,62 H96 Z" fill="#f59e0b" fill-opacity="0.38" /><circle cx="110" cy="65" r="4" fill="#fbbf24" /><path d="M1330,0 V46 M1321,46 Q1330,34 1339,46 L1344,62 H1316 Z" fill="#f59e0b" fill-opacity="0.38" /><circle cx="1330" cy="65" r="4" fill="#fbbf24" /></g></svg>`,
  `<svg viewBox="0 0 1440 130" preserveAspectRatio="none"><g stroke="currentColor" fill="none" stroke-width="1.4"><line x1="185" y1="0" x2="185" y2="44" /><polygon points="185,44 202,66 185,90 168,66" fill="#fbbf24" fill-opacity="0.6" /><line x1="1255" y1="0" x2="1255" y2="44" /><polygon points="1255,44 1272,66 1255,90 1238,66" fill="#ec4899" fill-opacity="0.56" /></g></svg>`
];

const SPORT_WATERMARKS = {
  kabaddi: `
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
      <g stroke="currentColor" fill="none" stroke-width="2">
        <rect x="90" y="95" width="1260" height="710" rx="18" stroke-dasharray="10 8" />
        <line x1="160" y1="95" x2="160" y2="805" opacity="0.65" />
        <line x1="1280" y1="95" x2="1280" y2="805" opacity="0.65" />
        <line x1="720" y1="95" x2="720" y2="805" stroke-width="3" />
        <line x1="470" y1="95" x2="470" y2="805" stroke-dasharray="6 6" />
        <line x1="970" y1="95" x2="970" y2="805" stroke-dasharray="6 6" />
        <circle cx="720" cy="450" r="110" opacity="0.7" />
      </g>
    </svg>
  `,
  hockey: `
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
      <g stroke="currentColor" fill="none" stroke-width="2">
        <rect x="90" y="95" width="1260" height="710" rx="18" stroke-dasharray="10 8" />
        <line x1="720" y1="95" x2="720" y2="805" stroke-width="2.6" />
        <circle cx="720" cy="450" r="115" opacity="0.7" />
        <line x1="400" y1="95" x2="400" y2="805" stroke-dasharray="6 6" opacity="0.65" />
        <line x1="1040" y1="95" x2="1040" y2="805" stroke-dasharray="6 6" opacity="0.65" />
        <path d="M90,265 A185,185 0 0 1 90,635" stroke-width="2.5" />
        <path d="M1350,265 A185,185 0 0 0 1350,635" stroke-width="2.5" />
      </g>
    </svg>
  `,
  football: `
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
      <g stroke="currentColor" fill="none" stroke-width="2">
        <rect x="90" y="95" width="1260" height="710" rx="12" stroke-dasharray="10 8" />
        <line x1="720" y1="95" x2="720" y2="805" stroke-width="2.5" />
        <circle cx="720" cy="450" r="120" opacity="0.75" />
        <circle cx="720" cy="450" r="7" fill="currentColor" />
        <rect x="90" y="255" width="190" height="390" />
        <rect x="90" y="345" width="70" height="210" opacity="0.7" />
        <rect x="1160" y="255" width="190" height="390" />
        <rect x="1280" y="345" width="70" height="210" opacity="0.7" />
      </g>
    </svg>
  `,
  cricket: `
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
      <g stroke="currentColor" fill="none" stroke-width="2">
        <ellipse cx="720" cy="450" rx="630" ry="360" stroke-dasharray="10 8" />
        <ellipse cx="720" cy="450" rx="370" ry="215" stroke-dasharray="5 7" opacity="0.75" />
        <rect x="615" y="405" width="210" height="90" rx="6" opacity="0.85" />
        <line x1="635" y1="395" x2="635" y2="505" />
        <line x1="805" y1="395" x2="805" y2="505" />
      </g>
    </svg>
  `
};

function pickDistinctIndices(len, count) {
  const arr = Array.from({ length: len }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

const FESTIVAL_PROFILES = {
  classic: {
    label: 'Classic Almanac',
    monuments: [0, 1, 2, 3, 4, 5, 6],
    culture: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    emblems: [0, 1, 2],
    kolams: [0, 1],
    garlands: [0, 1, 2]
  },
  diwali: {
    label: 'Diwali Glow',
    monuments: [0, 5, 2, 1, 4],
    culture: [4, 5, 8, 10, 3, 0],
    emblems: [1, 2],
    kolams: [1, 0],
    garlands: [2, 1]
  },
  sankranti: {
    label: 'Sankranti Kites',
    monuments: [5, 6, 3, 0, 1],
    culture: [10, 9, 6, 0, 1, 3],
    emblems: [1, 2],
    kolams: [0, 1],
    garlands: [0, 2]
  },
  heritage: {
    label: 'Heritage Parade',
    monuments: [0, 1, 6, 3, 4],
    culture: [0, 1, 2, 7, 3, 8],
    emblems: [0],
    kolams: [0],
    garlands: [0, 1]
  }
};

function pickFromSubset(pool, indices, count, offset = 0) {
  const arr = [...indices];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const chosen = [];
  for (let i = 0; i < count; i += 1) {
    const picked = arr[(i + offset) % arr.length];
    chosen.push(pool[picked % pool.length]);
  }
  return chosen;
}

window.FANVERSE_HERITAGE_ASSETS = {
  MONUMENT_POOL,
  CULTURE_POOL,
  CENTER_EMBLEM_POOL,
  KOLAM_POOL,
  TOP_GARLAND_POOL,
  FESTIVAL_PROFILES
};

function buildRandomHorizonSvg(sceneSeedOffset = 0, festivalMode = 'classic') {
  const profile = FESTIVAL_PROFILES[festivalMode] || FESTIVAL_PROFILES.classic;
  const [monA, monB, monC] = pickFromSubset(MONUMENT_POOL, profile.monuments, 3, sceneSeedOffset);
  const [cultA, cultB, cultC] = pickFromSubset(CULTURE_POOL, profile.culture, 3, sceneSeedOffset);

  return `
    <svg class="horizon-wave-bg" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
      <path fill="var(--hill-fill)" opacity="0.7" d="M0,78 Q320,18 660,58 T1180,34 T1440,52 L1440,160 L0,160 Z" />
      <path d="M0,98 Q120,82 240,98 T480,98 T720,98 T960,98 T1200,98 T1440,98 L1440,160 L0,160 Z"
        fill="var(--water-fill)" opacity="0.94" />
      <path d="M0,98 Q120,82 240,98 T480,98 T720,98 T960,98 T1200,98 T1440,98"
        fill="none" stroke="#38bdf8" stroke-width="3" opacity="0.68" />
      <path d="M0,114 Q120,100 240,114 T480,114 T720,114 T960,114 T1200,114 T1440,114"
        fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="6 8" opacity="0.58" />
      <circle cx="240" cy="88" r="3.4" class="diya-glow" />
      <circle cx="520" cy="88" r="3.2" class="diya-glow" />
      <circle cx="910" cy="88" r="3.2" class="diya-glow" />
      <circle cx="1195" cy="88" r="3.4" class="diya-glow" />
    </svg>
    <div class="horizon-stickers-row">
      <div class="heritage-sticker sticker-monument">${monA.svg()}</div>
      <div class="heritage-sticker sticker-char">${cultA()}</div>
      <div class="heritage-sticker sticker-monument sticker-hide-sm">${monB.svg()}</div>
      <div class="heritage-sticker sticker-char sticker-hide-xs">${cultB()}</div>
      <div class="heritage-sticker sticker-char sticker-hide-md">${cultC()}</div>
      <div class="heritage-sticker sticker-monument sticker-hide-md">${monC.svg()}</div>
    </div>
  `;
}

const SCENE_INDEX = {
  dawn: 0,
  sunrise: 1,
  afternoon: 2,
  sunset: 3,
  night: 4,
  midnight: 5
};

const PREVIEW_HOUR_KEY = 'fanverse_preview_hour_v1';
const FESTIVAL_MODE_KEY = 'fanverse_festival_mode_v1';
const MY_TEAMS_SESSION_KEY = 'fanverse_my_teams_session_v1';

window.getSessionMyTeams = function getSessionMyTeams() {
  try {
    return JSON.parse(sessionStorage.getItem(MY_TEAMS_SESSION_KEY) || '[]');
  } catch {
    return [];
  }
};

window.saveSessionMyTeams = function saveSessionMyTeams(list) {
  try {
    sessionStorage.setItem(MY_TEAMS_SESSION_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
  window.updateMyTeamsNavBadge?.();
};

window.toggleOnePerLeagueTeam = function toggleOnePerLeagueTeam(teamObj) {
  const list = window.getSessionMyTeams();
  const alreadySame = list.some((item) => item.id === teamObj.id);
  let next;
  let action;
  if (alreadySame) {
    next = list.filter((item) => item.id !== teamObj.id);
    action = 'removed';
  } else {
    const hadOtherInLeague = list.some((item) => item.leagueId && item.leagueId === teamObj.leagueId);
    next = [
      ...list.filter((item) => !teamObj.leagueId || item.leagueId !== teamObj.leagueId),
      teamObj
    ];
    action = hadOtherInLeague ? 'replaced' : 'added';
  }
  window.saveSessionMyTeams(next);
  return action;
};

window.updateMyTeamsNavBadge = function updateMyTeamsNavBadge() {
  const count = window.getSessionMyTeams().length;
  document.querySelectorAll('[data-my-teams-count]').forEach((el) => {
    el.textContent = String(count);
  });
};

window.initThemeEngine = function initThemeEngine(sportWatermarkKey = null) {
  let overrideHour = 'auto';
  let festivalMode = 'classic';
  try {
    overrideHour = sessionStorage.getItem(PREVIEW_HOUR_KEY) || 'auto';
    festivalMode = sessionStorage.getItem(FESTIVAL_MODE_KEY) || 'classic';
  } catch {
    overrideHour = 'auto';
    festivalMode = 'classic';
  }
  if (!FESTIVAL_PROFILES[festivalMode]) festivalMode = 'classic';
  let currentSceneKey = null;
  let shuffleBump = 0;
  let theme = localStorage.getItem('fanverse_theme') || 'dark';

  const liveClockEl = document.getElementById('liveClock');
  const themeToggleSwitch = document.getElementById('themeToggleSwitch');
  const drawerThemeSwitch = document.getElementById('drawerThemeSwitch');
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const optionsDrawer = document.getElementById('optionsDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const starsLayer = document.getElementById('starsLayer');
  const ambientParticles = document.getElementById('ambientParticles');
  const dynamicTopLayer = document.getElementById('dynamicTopLayer');
  const dynamicArtLayer = document.getElementById('dynamicArtLayer');
  const dynamicArchLayer = document.getElementById('dynamicArchLayer');
  const dynamicKolamLayer = document.getElementById('dynamicKolamLayer');
  const heroOrnament = document.getElementById('heroOrnament');
  const sportWatermarkLayer = document.getElementById('sportWatermarkLayer');
  const shuffleArtBtn = document.getElementById('shuffleArtBtn');

  if (sportWatermarkLayer && sportWatermarkKey && SPORT_WATERMARKS[sportWatermarkKey]) {
    sportWatermarkLayer.innerHTML = SPORT_WATERMARKS[sportWatermarkKey];
  }

  function getSceneForHour(hour) {
    if (hour >= 4 && hour < 6) return 'dawn';
    if (hour >= 6 && hour < 11) return 'sunrise';
    if (hour >= 11 && hour < 16) return 'afternoon';
    if (hour >= 16 && hour < 19) return 'sunset';
    if (hour >= 19 && hour < 23) return 'night';
    return 'midnight';
  }

  function renderRandomizedHeritageArt(sceneKey) {
    const idx = (SCENE_INDEX[sceneKey] ?? 0) + shuffleBump;
    const profile = FESTIVAL_PROFILES[festivalMode] || FESTIVAL_PROFILES.classic;
    document.documentElement.setAttribute('data-festival', festivalMode);
    if (dynamicTopLayer) {
      const [topSvg] = pickFromSubset(TOP_GARLAND_POOL, profile.garlands, 1, idx);
      dynamicTopLayer.innerHTML = topSvg;
    }
    if (dynamicArtLayer) {
      const [emblemSvg] = pickFromSubset(CENTER_EMBLEM_POOL, profile.emblems, 1, idx);
      dynamicArtLayer.innerHTML = emblemSvg;
    }
    if (dynamicArchLayer) {
      dynamicArchLayer.innerHTML = buildRandomHorizonSvg(idx, festivalMode);
    }
    if (dynamicKolamLayer) {
      const [pair] = pickFromSubset(KOLAM_POOL, profile.kolams, 1, idx);
      dynamicKolamLayer.innerHTML = `
        <div class="kolam-sticker-slot kolam-sticker-left">${pair.left}</div>
        <div class="kolam-sticker-slot kolam-sticker-right">${pair.right}</div>
      `;
    }
    if (heroOrnament) {
      heroOrnament.innerHTML = `
        <svg viewBox="0 0 240 24" fill="none">
          <line x1="14" y1="12" x2="96" y2="12" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
          <line x1="144" y1="12" x2="226" y2="12" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
          <circle cx="120" cy="12" r="7" stroke="currentColor" stroke-width="1.4" />
          <circle cx="120" cy="12" r="2.5" fill="currentColor" />
        </svg>
      `;
    }
  }

  function generateStarsAndParticles() {
    if (starsLayer) {
      const starFrag = document.createDocumentFragment();
      for (let i = 0; i < 72; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'star-dot';
        const size = (i % 3) + 1.2;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(i * 37) % 100}%`;
        dot.style.top = `${(i * 53) % 92}%`;
        dot.style.setProperty('--dur', `${2.4 + (i % 5) * 0.7}s`);
        starFrag.appendChild(dot);
      }
      starsLayer.appendChild(starFrag);
    }

    if (ambientParticles) {
      const pFrag = document.createDocumentFragment();
      for (let i = 0; i < 16; i += 1) {
        const p = document.createElement('span');
        p.className = 'amb-particle';
        const size = (i % 3) + 2.5;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${(i * 19 + 7) % 96}%`;
        p.style.setProperty('--float-dur', `${11 + (i % 6) * 2.5}s`);
        p.style.setProperty('--float-delay', `${-(i * 1.4)}s`);
        p.style.setProperty('--drift', `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8)}px`);
        pFrag.appendChild(p);
      }
      ambientParticles.appendChild(pFrag);
    }
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    if (themeToggleSwitch) themeToggleSwitch.checked = isDark;
    if (drawerThemeSwitch) drawerThemeSwitch.checked = isDark;
    try {
      localStorage.setItem('fanverse_theme', theme);
    } catch {
      // ignore storage errors
    }
  }

  function updateClockAndScene() {
    const now = new Date();
    if (liveClockEl) {
      liveClockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    const hourToUse = overrideHour === 'auto' ? now.getHours() : Number(overrideHour);
    const nextScene = getSceneForHour(hourToUse);
    if (nextScene !== currentSceneKey) {
      currentSceneKey = nextScene;
      document.documentElement.setAttribute('data-scene', nextScene);
      renderRandomizedHeritageArt(nextScene);
    }
  }

  function openDrawer() {
    if (!optionsDrawer || !drawerBackdrop) return;
    optionsDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    menuOpenBtn?.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!optionsDrawer || !drawerBackdrop) return;
    optionsDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    menuOpenBtn?.setAttribute('aria-expanded', 'false');
  }

  themeToggleSwitch?.addEventListener('change', (e) => {
    applyTheme(e.target.checked ? 'dark' : 'light');
  });

  drawerThemeSwitch?.addEventListener('change', (e) => {
    applyTheme(e.target.checked ? 'dark' : 'light');
  });

  document.querySelectorAll('[data-hour-select]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.hourSelect === overrideHour);
    btn.addEventListener('click', () => {
      overrideHour = btn.dataset.hourSelect;
      try {
        sessionStorage.setItem(PREVIEW_HOUR_KEY, overrideHour);
      } catch {
        // ignore storage errors
      }
      document.querySelectorAll('[data-hour-select]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateClockAndScene();
    });
  });

  shuffleArtBtn?.addEventListener('click', () => {
    shuffleBump += 1;
    renderRandomizedHeritageArt(currentSceneKey || 'night');
  });
  menuOpenBtn?.addEventListener('click', openDrawer);
  menuCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && optionsDrawer && !optionsDrawer.hidden) {
      closeDrawer();
    }
  });

  function appendDrawerNotice() {
    if (!optionsDrawer) return;
    if (!optionsDrawer.querySelector('#drawerFestivalSection')) {
      const pagesSection = [...optionsDrawer.querySelectorAll('.drawer-section')]
        .find((sec) => sec.querySelector('.roadmap-list'));
      const festSec = document.createElement('div');
      festSec.id = 'drawerFestivalSection';
      festSec.className = 'drawer-section';
      festSec.innerHTML = `
        <h3>Festival Sticker Theme</h3>
        <div class="hour-grid">
          ${Object.entries(FESTIVAL_PROFILES).map(([key, cfg]) => `
            <button class="hour-btn ${festivalMode === key ? 'active' : ''}" data-festival-select="${key}" type="button">${cfg.label}</button>
          `).join('')}
        </div>
      `;
      if (pagesSection) {
        optionsDrawer.insertBefore(festSec, pagesSection);
      } else {
        optionsDrawer.appendChild(festSec);
      }
      festSec.querySelectorAll('[data-festival-select]').forEach((btn) => {
        btn.addEventListener('click', () => {
          festivalMode = btn.dataset.festivalSelect || 'classic';
          try {
            sessionStorage.setItem(FESTIVAL_MODE_KEY, festivalMode);
          } catch {
            // ignore storage errors
          }
          festSec.querySelectorAll('[data-festival-select]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          shuffleBump += 1;
          renderRandomizedHeritageArt(currentSceneKey || 'night');
        });
      });
    }
    let noteEl = optionsDrawer.querySelector('#drawerIpNotice');
    if (!noteEl) {
      noteEl = document.createElement('p');
      noteEl.id = 'drawerIpNotice';
      noteEl.className = 'drawer-ip-note';
      noteEl.innerHTML = '<strong>Unofficial Open-Source Fan Almanac:</strong> Team names and color palettes are used for informational reference with original geometric badges. Not affiliated with or endorsed by BCCI, IPL, WPL, AIFF, ISL, Hockey India, HIL, AKFI, PKL, or any club.';
      optionsDrawer.appendChild(noteEl);
    }
    if (!document.getElementById('siteDisclaimerFooter')) {
      const heroBox = document.querySelector('.hero-floating');
      const subpageMain = document.querySelector('.subpage-main');
      if (heroBox) {
        const line = document.createElement('p');
        line.id = 'siteDisclaimerFooter';
        line.className = 'hero-disclaimer-line';
        line.textContent = 'Unofficial open-source fan almanac • Original geometric badges • No IPL, ISL, PKL, HIL, or BCCI affiliation';
        heroBox.appendChild(line);
      } else if (subpageMain) {
        const footer = document.createElement('footer');
        footer.id = 'siteDisclaimerFooter';
        footer.className = 'site-disclaimer-bar';
        footer.innerHTML = '<strong>Non-Affiliation Disclaimer:</strong> Fanverse India is an independent, unofficial open-source sports almanac using team names in text, color inspiration, and original geometric badge icons. Not affiliated with or endorsed by IPL, WPL, ISL, PKL, HIL, BCCI, AIFF, Hockey India, or any franchise.';
        subpageMain.appendChild(footer);
      }
    }
  }

  generateStarsAndParticles();
  renderRandomizedHeritageArt();
  applyTheme(theme);
  updateClockAndScene();
  appendDrawerNotice();
  window.updateMyTeamsNavBadge();
  setInterval(updateClockAndScene, 15000);
};
