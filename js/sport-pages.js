/**
 * Sport Subpage Data & Interactive Renderer
 * Includes latest 2025-2026 defunct/relocated teams in HIL & ISL,
 * Clickable Team Profile Modal, "My Fan Card" (★ localStorage), and India Map View.
 */
(function () {
  let badgeUid = 0;

  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function loadFanCard() {
    return window.getSessionMyTeams ? window.getSessionMyTeams() : [];
  }

  function showLeagueToast(msg) {
    let el = document.getElementById('leagueNoticeToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'leagueNoticeToast';
      el.className = 'sport-spotlight';
      el.style.width = 'auto';
      el.style.padding = '10px 18px';
      el.style.textAlign = 'center';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function toggleFanCardItem(teamObj) {
    if (window.toggleOnePerLeagueTeam) {
      const action = window.toggleOnePerLeagueTeam(teamObj);
      if (action === 'replaced') {
        showLeagueToast(`Updated ${teamObj.league} favorite to ${teamObj.name} (1 per league)`);
      } else if (action === 'added') {
        showLeagueToast(`Saved ${teamObj.name} as your ${teamObj.league} favorite`);
      } else {
        showLeagueToast(`Removed ${teamObj.name} from My Teams`);
      }
      return action !== 'removed';
    }
    return false;
  }

  function isSavedInFanCard(teamId) {
    return loadFanCard().some((item) => item.id === teamId);
  }

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // Completely original, IP-safe geometric badge generator (no official league/club logos)
  function createCrestSVG(team, size = 46) {
    const uid = `crest-${++badgeUid}`;
    const [c1 = '#f59e0b', c2 = '#1e293b'] = team.colors || [];
    const abbr = (team.abbr || team.name.slice(0, 3)).slice(0, 4).toUpperCase();
    const fontSize = abbr.length >= 4 ? 9.6 : abbr.length === 3 ? 11.4 : 13.2;
    const h = hashStr(team.id || team.name || abbr);
    const shapeIdx = h % 5;
    const patternIdx = (h >>> 3) % 5;

    const shapes = [
      // 0: Classic Shield
      'M24 3L42 10V23C42 33.4 34.3 41.2 24 45C13.7 41.2 6 33.4 6 23V10L24 3Z',
      // 1: Geometric Hexagon Seal
      'M24 3L42 13.5V34.5L24 45L6 34.5V13.5L24 3Z',
      // 2: Crowned Arch Crest
      'M10 9L17 4L24 9L31 4L38 9V25C38 35 31.5 41.5 24 45C16.5 41.5 10 35 10 25Z',
      // 3: Diamond Banner Shield
      'M24 3L43 18L36 39L24 45L12 39L5 18L24 3Z',
      // 4: Octagonal Badge
      'M16 4H32L43 15V31L32 44H16L5 31V15L16 4Z'
    ];
    const outerPath = shapes[shapeIdx];

    const patterns = [
      // 0: Diagonal Sash
      `<path d="M0 36 L36 0 L48 0 L12 48 L0 48 Z" fill="rgba(255,255,255,0.18)" />`,
      // 1: Vertical Twin Stripes
      `<rect x="13" y="0" width="6" height="48" fill="rgba(255,255,255,0.14)" /><rect x="29" y="0" width="6" height="48" fill="rgba(255,255,255,0.14)" />`,
      // 2: Half-Split Tint
      `<rect x="24" y="0" width="24" height="48" fill="rgba(0,0,0,0.22)" />`,
      // 3: Sunburst Horizon Arc
      `<circle cx="24" cy="40" r="20" fill="rgba(255,255,255,0.14)" />`,
      // 4: Twin Chevron Band
      `<path d="M0 16 L24 27 L48 16 V24 L24 35 L0 24 Z" fill="rgba(255,255,255,0.18)" />`
    ];

    return `
      <svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" style="flex-shrink:0">
        <defs>
          <linearGradient id="${uid}" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${c1}" />
            <stop offset="100%" stop-color="${c2}" />
          </linearGradient>
          <clipPath id="${uid}-clip">
            <path d="${outerPath}" />
          </clipPath>
        </defs>
        <path d="${outerPath}" fill="url(#${uid})" />
        <g clip-path="url(#${uid}-clip)">
          ${patterns[patternIdx]}
          <rect x="7" y="17.5" width="34" height="13" rx="6.5" fill="rgba(10,14,26,0.62)" stroke="rgba(255,255,255,0.28)" stroke-width="0.9" />
        </g>
        <path d="${outerPath}" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.8" stroke-linejoin="round" />
        <text x="24" y="27.5" text-anchor="middle" fill="#ffffff"
          font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800"
          letter-spacing="0.03em" font-size="${fontSize}">${esc(abbr)}</text>
      </svg>
    `;
  }

  const SPORT_DATA = {
    // 1. KABADDI — ONLY PRO KABADDI LEAGUE
    kabaddi: {
      eyebrow: 'Indian Kabaddi',
      title: 'Pro Kabaddi League (PKL)',
      lead: 'India’s premier professional franchise kabaddi league—12 active franchises, historic raids, and every season since 2014.',
      leagues: [
        {
          id: 'pkl',
          pillLabel: 'Pro Kabaddi League (PKL)',
          name: 'Pro Kabaddi League (PKL)',
          founded: 2014,
          governingBody: 'Mashal Sports & Amateur Kabaddi Federation of India (AKFI)',
          formatSummary: '12 franchises play a 132-match double round-robin caravan stage (40-minute matches: two 20-minute halves), followed by 6-team Playoffs.',
          rules: [
            { name: 'Do-or-Die Raid', desc: 'After two consecutive empty raids, the 3rd raid must score a point or the raider is declared out.' },
            { name: 'Super Tackle (2 Pts)', desc: 'Defenders earn 2 points when tackling a raider with 3 or fewer defenders left on the mat.' },
            { name: 'All-Out (+2 Bonus)', desc: 'Eliminating all 7 opposing players awards 2 bonus points and resets the defending team.' },
            { name: 'Bonus Line & Lobby', desc: 'A raider crossing the bonus line with 6+ defenders on mat scores 1 bonus point; lobbies activate after a touch.' }
          ],
          history: [
            'Launched in 2014 with 8 city-based franchises, transforming traditional Indian kabaddi into an indoor prime-time broadcast spectacle.',
            'Expanded in Season 5 (2017) to 12 teams with Haryana Steelers, Gujarat Giants, Tamil Thalaivas, and UP Yoddhas.',
            'Remarkably stable franchise ecosystem: zero teams have folded permanently since 2014.'
          ],
          activeTeams: [
            { id: 'pkl-pat', name: 'Patna Pirates', abbr: 'PAT', mapKey: 'patna', city: 'Patna, Bihar', venue: 'Patliputra Indoor Stadium', founded: 2014, titles: 3, titleYears: '2016 (Jan), 2016 (Jun), 2017', colors: ['#16a34a', '#facc15'], note: 'Record 3-time PKL champions with an unmatched three-peat (Seasons 3–5).' },
            { id: 'pkl-jpp', name: 'Jaipur Pink Panthers', abbr: 'JPP', mapKey: 'jaipur', city: 'Jaipur, Rajasthan', venue: 'Sawai Mansingh Indoor Stadium', founded: 2014, titles: 2, titleYears: '2014, 2022', colors: ['#ec4899', '#1e293b'], note: 'Inaugural Season 1 champions and Season 9 winners.' },
            { id: 'pkl-del', name: 'Dabang Delhi K.C.', abbr: 'DEL', mapKey: 'delhi', city: 'New Delhi, Delhi', venue: 'Thyagaraj Sports Complex', founded: 2014, titles: 2, titleYears: '2021–22, 2025', colors: ['#dc2626', '#1d4ed8'], note: 'Two-time champions (Season 8 and Season 12 in 2025).' },
            { id: 'pkl-mum', name: 'U Mumba', abbr: 'MUM', mapKey: 'mumbai', city: 'Mumbai, Maharashtra', venue: 'DOME, NSCI SVP Stadium', founded: 2014, titles: 1, titleYears: '2015', colors: ['#f97316', '#111827'], note: 'Season 2 champions and 3-time early finalists.' },
            { id: 'pkl-blr', name: 'Bengaluru Bulls', abbr: 'BLR', mapKey: 'bengaluru', city: 'Bengaluru, Karnataka', venue: 'Kanteerava Indoor Stadium', founded: 2014, titles: 1, titleYears: '2018–19', colors: ['#b91c1c', '#f59e0b'], note: 'Season 6 champions known for relentless raiding firepower.' },
            { id: 'pkl-ben', name: 'Bengal Warriorz', abbr: 'BEN', mapKey: 'kolkata', city: 'Kolkata, West Bengal', venue: 'Netaji Indoor Stadium', founded: 2014, titles: 1, titleYears: '2019', colors: ['#0284c7', '#fb923c'], note: 'Season 7 champions; originally founded as Bengal Warriors.' },
            { id: 'pkl-pun', name: 'Puneri Paltan', abbr: 'PUN', mapKey: 'pune', city: 'Pune, Maharashtra', venue: 'Shree Shiv Chhatrapati Complex', founded: 2014, titles: 1, titleYears: '2023–24', colors: ['#ea580c', '#1e293b'], note: 'Season 10 champions and perennial top-table contenders.' },
            { id: 'pkl-har', name: 'Haryana Steelers', abbr: 'HAR', mapKey: 'panchkula', city: 'Panchkula, Haryana', venue: 'Tau Devi Lal Indoor Stadium', founded: 2017, titles: 1, titleYears: '2024', colors: ['#1d4ed8', '#38bdf8'], note: 'Joined in Season 5 (2017); won their maiden title in Season 11 (2024).' },
            { id: 'pkl-guj', name: 'Gujarat Giants', abbr: 'GUJ', mapKey: 'ahmedabad', city: 'Ahmedabad, Gujarat', venue: 'EKA Arena by TransStadia', founded: 2017, titles: 0, titleYears: 'Runners-up: S5, S6', colors: ['#f97316', '#facc15'], note: 'Debuted as Gujarat Fortune Giants in 2017; rebranded in 2021.' },
            { id: 'pkl-tam', name: 'Tamil Thalaivas', abbr: 'TAM', mapKey: 'chennai', city: 'Chennai, Tamil Nadu', venue: 'Jawaharlal Nehru Indoor Stadium', founded: 2017, titles: 0, titleYears: '—', colors: ['#eab308', '#1e3a8a'], note: 'Joined in the Season 5 (2017) expansion.' },
            { id: 'pkl-upy', name: 'UP Yoddhas', abbr: 'UPY', mapKey: 'lucknow', city: 'Noida / Lucknow, Uttar Pradesh', venue: 'Noida Indoor Stadium', founded: 2017, titles: 0, titleYears: '—', colors: ['#be123c', '#0f172a'], note: 'Originally UP Yoddha (2017); regular playoff qualifiers.' },
            { id: 'pkl-tel', name: 'Telugu Titans', abbr: 'TEL', mapKey: 'hyderabad', city: 'Hyderabad, Telangana', venue: 'Gachibowli Indoor Stadium', founded: 2014, titles: 0, titleYears: '—', colors: ['#facc15', '#15803d'], note: 'Inaugural 2014 franchise representing Telangana & Andhra Pradesh.' }
          ],
          defunctNote: 'No PKL franchise has ever folded permanently—all 8 inaugural 2014 teams and 4 expansion teams (2017) remain active. Below are the prominent franchise rebrandings:',
          defunctTeams: [
            { id: 'pkl-gfg', name: 'Gujarat Fortune Giants (Rebranded)', abbr: 'GFG', mapKey: 'ahmedabad', city: 'Ahmedabad, Gujarat', years: '2017 – 2021', colors: ['#f97316', '#94a3b8'], note: 'Rebranded to Gujarat Giants ahead of Season 8 (2021).' },
            { id: 'pkl-bw', name: 'Bengal Warriors (Rebranded)', abbr: 'BW', mapKey: 'kolkata', city: 'Kolkata, West Bengal', years: '2014 – 2024', colors: ['#0284c7', '#94a3b8'], note: 'Stylized and updated branding to Bengal Warriorz.' },
            { id: 'pkl-upy-old', name: 'UP Yoddha (Rebranded)', abbr: 'UP', mapKey: 'lucknow', city: 'Uttar Pradesh', years: '2017 – 2022', colors: ['#be123c', '#94a3b8'], note: 'Updated name slightly to UP Yoddhas.' }
          ],
          champions: [
            { season: 'S12 (2025)', champion: 'Dabang Delhi K.C.', runnerUp: 'Puneri Paltan', score: '31–28' },
            { season: 'S11 (2024)', champion: 'Haryana Steelers', runnerUp: 'Patna Pirates', score: '32–23' },
            { season: 'S10 (2023–24)', champion: 'Puneri Paltan', runnerUp: 'Haryana Steelers', score: '28–25' },
            { season: 'S9 (2022)', champion: 'Jaipur Pink Panthers', runnerUp: 'Puneri Paltan', score: '33–29' },
            { season: 'S8 (2021–22)', champion: 'Dabang Delhi K.C.', runnerUp: 'Patna Pirates', score: '37–36' },
            { season: 'S7 (2019)', champion: 'Bengal Warriorz', runnerUp: 'Dabang Delhi K.C.', score: '39–34' },
            { season: 'S6 (2018–19)', champion: 'Bengaluru Bulls', runnerUp: 'Gujarat Fortune Giants', score: '38–33' },
            { season: 'S5 (2017)', champion: 'Patna Pirates', runnerUp: 'Gujarat Fortune Giants', score: '55–38' },
            { season: 'S4 (2016 Jun)', champion: 'Patna Pirates', runnerUp: 'Jaipur Pink Panthers', score: '37–29' },
            { season: 'S3 (2016 Jan)', champion: 'Patna Pirates', runnerUp: 'U Mumba', score: '31–28' },
            { season: 'S2 (2015)', champion: 'U Mumba', runnerUp: 'Bengaluru Bulls', score: '36–30' },
            { season: 'S1 (2014)', champion: 'Jaipur Pink Panthers', runnerUp: 'U Mumba', score: '35–24' }
          ]
        }
      ]
    },

    // 2. MEN'S HOCKEY INDIA LEAGUE (SEPARATE PAGE — WITH LATEST 2025-26 EXITS)
    'hockey-men': {
      eyebrow: 'Men’s Field Hockey • India',
      title: 'Men’s Hockey India League (HIL Men)',
      lead: 'India’s premier men’s franchise hockey league—tracking the 6 active 2026–27 franchises, recent withdrawals, and the 2013–2017 charter teams.',
      siblingLink: { href: './hockey-women.html', label: 'Switch to Women’s HIL Page →' },
      leagues: [
        {
          id: 'hil-men',
          pillLabel: 'Men’s Hockey India League',
          name: 'Men’s Hockey India League (HIL Men)',
          founded: 2013,
          governingBody: 'Hockey India',
          formatSummary: '6 continuing franchises compete across four 15-minute quarters (60 minutes total) in Rourkela & Ranchi, followed by knockout Semi-Finals and Final with 8-second shootouts.',
          rules: [
            { name: 'Four 15-Min Quarters', desc: 'Fast-paced 60-minute matches combining Indian stick skills with international Olympians.' },
            { name: '8-Second 1v1 Shootouts', desc: 'Tied knockout matches are decided by one-on-one attacker vs goalkeeper shootouts.' },
            { name: '2026–27 Restructure', desc: 'Consolidated to 6 core men’s franchises following the withdrawals/closures of Team Gonasika, UP Rudras, and Ranchi Royals.' }
          ],
          history: [
            'Launched by Hockey India in 2013 and ran five seasons (2013–2017) before a 7-year hiatus.',
            'Revived in December 2024 with 8 franchises; Shrachi Rarh Bengal Tigers won 2024–25 and Vedanta Kalinga Lancers lifted 2025–26.',
            'Team Gonasika and UP Rudras withdrew due to financial/ownership challenges, and replacement Ranchi Royals later closed due to unpaid salaries—leaving 6 core franchises entering 2026–27.'
          ],
          activeTeams: [
            { id: 'hilm-kl', name: 'Vedanta Kalinga Lancers', abbr: 'KL', mapKey: 'bhubaneswar', city: 'Bhubaneswar / Rourkela, Odisha', venue: 'Birsa Munda / Kalinga Stadium', founded: 2014, titles: 2, titleYears: '2017, 2025–26', colors: ['#f97316', '#0f766e'], note: 'Defending Men’s champions and only franchise to win titles in both HIL eras.' },
            { id: 'hilm-bt', name: 'Shrachi Bengal Tigers', abbr: 'BT', mapKey: 'kolkata', city: 'Kolkata, West Bengal', venue: 'Birsa Munda Hockey Stadium', founded: 2024, titles: 1, titleYears: '2024–25', colors: ['#f59e0b', '#111827'], note: 'Won the 2024–25 Men’s HIL revival title (as Shrachi Rarh Bengal Tigers).' },
            { id: 'hilm-sgp', name: 'SG Pipers', abbr: 'SGP', mapKey: 'delhi', city: 'New Delhi, Delhi', venue: 'Major Dhyan Chand Stadium', founded: 2024, titles: 0, titleYears: '—', colors: ['#2563eb', '#f59e0b'], note: 'Delhi SG Pipers men’s setup among the 6 continuing HIL franchises.' },
            { id: 'hilm-shc', name: 'JSW Soorma Hockey Club', abbr: 'SHC', mapKey: 'mohali', city: 'Punjab & Haryana', venue: 'Birsa Munda / Chandigarh', founded: 2024, titles: 0, titleYears: '—', colors: ['#1d4ed8', '#38bdf8'], note: 'Backed by JSW Sports representing Punjab & Haryana.' },
            { id: 'hilm-ht', name: 'Hyderabad Toofans', abbr: 'HT', mapKey: 'hyderabad', city: 'Hyderabad, Telangana', venue: 'Gachibowli Hockey Complex', founded: 2024, titles: 0, titleYears: 'Runner-Up 2024–25', colors: ['#dc2626', '#0ea5e9'], note: '2024–25 Men’s HIL finalists and continuing core franchise.' },
            { id: 'hilm-tnd', name: 'Accord Tamil Nadu Dragons', abbr: 'TND', mapKey: 'chennai', city: 'Chennai, Tamil Nadu', venue: 'Mayor Radhakrishnan Stadium', founded: 2024, titles: 0, titleYears: '—', colors: ['#eab308', '#991b1b'], note: 'Chennai-based men’s franchise continuing into the 2026–27 season.' }
          ],
          defunctNote: '10 defunct, withdrawn, or terminated Men’s HIL franchises across the 2024–2026 revival exits and the 2013–2017 era:',
          defunctTeams: [
            { id: 'hilm-rr', name: 'Ranchi Royals', abbr: 'RR', mapKey: 'ranchi', city: 'Ranchi, Jharkhand', years: '2025 – 2026 (Terminated)', colors: ['#7c3aed', '#475569'], note: 'Joined in 2025–26 (reaching the final), then terminated after unpaid player & coach salary issues.' },
            { id: 'hilm-upr', name: 'UP Rudras', abbr: 'UPR', mapKey: 'lucknow', city: 'Lucknow, Uttar Pradesh', years: '2024 – 2025 (Withdrew)', colors: ['#7c3aed', '#475569'], note: 'Yadu Sports franchise withdrew citing financial unsustainability ahead of the 2025–26 mini-auction.' },
            { id: 'hilm-gon', name: 'Team Gonasika', abbr: 'GON', mapKey: 'vizag', city: 'Visakhapatnam, Andhra Pradesh', years: '2024 – 2025 (Withdrew)', colors: ['#16a34a', '#475569'], note: 'Competed in 2024–25 before pulling out prior to the 2025–26 season.' },
            { id: 'hilm-rhr', name: 'Ranchi Rhinos', abbr: 'RHR', mapKey: 'ranchi', city: 'Ranchi, Jharkhand', years: '2013 – 2014 (1 Title: 2013)', colors: ['#15803d', '#475569'], note: 'Inaugural 2013 champions; withdrew after 2014.' },
            { id: 'hilm-rry', name: 'Ranchi Rays', abbr: 'RRY', mapKey: 'ranchi', city: 'Ranchi, Jharkhand', years: '2015 – 2017 (1 Title: 2015)', colors: ['#eab308', '#475569'], note: 'Replaced Ranchi Rhinos (co-owned by MS Dhoni); won 2015 before 2017 pause.' },
            { id: 'hilm-dwr', name: 'Delhi Waveriders', abbr: 'DWR', mapKey: 'delhi', city: 'New Delhi, Delhi', years: '2013 – 2017 (1 Title: 2014)', colors: ['#0284c7', '#475569'], note: '2014 champions; inactive post-2017.' },
            { id: 'hilm-jpw', name: 'Jaypee Punjab Warriors', abbr: 'JPW', mapKey: 'mohali', city: 'Chandigarh / Mohali', years: '2013 – 2017 (1 Title: 2016)', colors: ['#ea580c', '#475569'], note: '2016 champions; ceased operations post-2017.' },
            { id: 'hilm-upw', name: 'Uttar Pradesh Wizards', abbr: 'UPW', mapKey: 'lucknow', city: 'Lucknow, Uttar Pradesh', years: '2013 – 2017', colors: ['#7c3aed', '#475569'], note: 'Sahara-owned Lucknow side; folded after 2017.' },
            { id: 'hilm-mmg', name: 'Mumbai Magicians', abbr: 'MMG', mapKey: 'mumbai', city: 'Mumbai, Maharashtra', years: '2013 – 2014', colors: ['#2563eb', '#475569'], note: 'Charter Mumbai franchise; withdrew after 2014.' },
            { id: 'hilm-dbm', name: 'Dabang Mumbai', abbr: 'DBM', mapKey: 'mumbai', city: 'Mumbai, Maharashtra', years: '2015 – 2017', colors: ['#dc2626', '#475569'], note: 'Replaced Mumbai Magicians; 2017 runners-up.' }
          ],
          champions: [
            { season: '2025–26', champion: 'Kalinga Lancers', runnerUp: 'Ranchi Royals', score: '2nd Title' },
            { season: '2024–25', champion: 'Shrachi Rarh Bengal Tigers', runnerUp: 'Hyderabad Toofans', score: '4–3 Final' },
            { season: '2017', champion: 'Kalinga Lancers', runnerUp: 'Dabang Mumbai', score: '4–1 Final' },
            { season: '2016', champion: 'Jaypee Punjab Warriors', runnerUp: 'Kalinga Lancers', score: '6–1 Final' },
            { season: '2015', champion: 'Ranchi Rays', runnerUp: 'Jaypee Punjab Warriors', score: 'Shootout (3–2)' },
            { season: '2014', champion: 'Delhi Waveriders', runnerUp: 'Jaypee Punjab Warriors', score: 'Shootout (3–1)' },
            { season: '2013', champion: 'Ranchi Rhinos', runnerUp: 'Delhi Waveriders', score: '2–1 Final' }
          ]
        }
      ]
    },

    // 3. WOMEN'S HOCKEY INDIA LEAGUE (SEPARATE PAGE — WITH LATEST EXITS)
    'hockey-women': {
      eyebrow: 'Women’s Field Hockey • India',
      title: 'Women’s Hockey India League (HIL Women)',
      lead: 'India’s standalone women’s professional franchise hockey league—tracking continuing franchises, recent exits (Odisha Warriors, Ranchi Royals), and champions.',
      siblingLink: { href: './hockey-men.html', label: 'Switch to Men’s HIL Page →' },
      leagues: [
        {
          id: 'hil-women',
          pillLabel: 'Women’s Hockey India League',
          name: 'Women’s Hockey India League (HIL Women)',
          founded: 2024,
          governingBody: 'Hockey India',
          formatSummary: '4-team double round-robin structure hosted primarily in Ranchi & Rourkela, culminating in a championship Final.',
          rules: [
            { name: 'Historic Standalone League', desc: 'Inaugurated in January 2025 as India’s first dedicated franchise league for women’s field hockey.' },
            { name: '1v1 Penalty Shootout', desc: 'Tied finals are settled via 8-second shootouts (SG Pipers won 2025–26 3–2 on shootout).' },
            { name: 'Franchise Transitions', desc: 'Continues as a 4-team competition after Odisha Warriors’ 2025 withdrawal and Ranchi Royals’ 2026 termination.' }
          ],
          history: [
            'Launched alongside Men’s HIL in January 2025; Odisha Warriors defeated Soorma Hockey Club 2–1 in the inaugural final.',
            'Odisha Warriors withdrew after 2024–25 amid payment delays; Ranchi Royals entered for 2025–26 before later facing termination over unpaid salaries.',
            'SG Pipers (Delhi SG Pipers) captured the 2025–26 crown via shootout against Shrachi Bengal Tigers.'
          ],
          activeTeams: [
            { id: 'hilw-sgp', name: 'SG Pipers (Delhi SG Pipers)', abbr: 'SGP', mapKey: 'delhi', city: 'New Delhi, Delhi', venue: 'Ranchi / New Delhi', founded: 2024, titles: 1, titleYears: '2025–26', colors: ['#2563eb', '#f59e0b'], note: 'Defending 2025–26 Women’s HIL champions (won 3–2 in shootout).' },
            { id: 'hilw-bt', name: 'Shrachi Rarh Bengal Tigers', abbr: 'BT', mapKey: 'kolkata', city: 'West Bengal', venue: 'Ranchi / Kolkata', founded: 2024, titles: 0, titleYears: 'Runner-Up 2025–26', colors: ['#f59e0b', '#111827'], note: 'Continuing core Women’s HIL franchise; 2025–26 runners-up.' },
            { id: 'hilw-shc', name: 'JSW Soorma Hockey Club', abbr: 'SHC', mapKey: 'mohali', city: 'Punjab & Haryana', venue: 'Ranchi / Chandigarh', founded: 2024, titles: 0, titleYears: 'Runner-Up 2024–25', colors: ['#1d4ed8', '#38bdf8'], note: 'Continuing core franchise; 2024–25 inaugural finalists.' }
          ],
          defunctNote: 'Withdrawn or terminated Women’s HIL franchises from the 2024–2026 cycles:',
          defunctTeams: [
            { id: 'hilw-ow', name: 'Odisha Warriors (Withdrew)', abbr: 'OW', mapKey: 'rourkela', city: 'Rourkela, Odisha', years: '2024–25 (1 Title)', colors: ['#0d9488', '#475569'], note: 'Inaugural 2024–25 champions; withdrew amid payment delays ahead of 2025–26.' },
            { id: 'hilw-rr', name: 'Ranchi Royals (Terminated)', abbr: 'RR', mapKey: 'ranchi', city: 'Ranchi, Jharkhand', years: '2025–26 (3rd Place)', colors: ['#7c3aed', '#475569'], note: 'Competed in 2025–26 before franchise operations were terminated due to unpaid player/coach salaries.' }
          ],
          champions: [
            { season: '2025–26', champion: 'Delhi SG Pipers', runnerUp: 'Shrachi Bengal Tigers', score: '1–1 (3–2 Shootout)' },
            { season: '2024–25', champion: 'Odisha Warriors', runnerUp: 'JSW Soorma Hockey Club', score: '2–1 Final' }
          ]
        }
      ]
    },

    // 4. FOOTBALL — ISL (UPDATED 2025-26: SC DELHI, INTER KASHI, HYDERABAD FC RELOCATED)
    football: {
      eyebrow: 'Indian Club Football',
      title: 'Indian Super League (ISL)',
      lead: 'Explore India’s premier professional club football league—tracking active clubs, relocated & defunct franchises, Shield & Cup winners, and the India Map.',
      leagues: [
        {
          id: 'isl',
          pillLabel: 'Indian Super League (ISL)',
          name: 'Indian Super League (ISL)',
          founded: 2013,
          governingBody: 'All India Football Federation (AIFF) & FSDL',
          formatSummary: 'Home-and-away league phase awarding the League Winners’ Shield to 1st place (since 2019–20), alongside the ISL Cup championship.',
          rules: [
            { name: 'Dual Major Honors', desc: 'The League Winners’ Shield rewards regular-season table-toppers; the ISL Cup crowns the season champion.' },
            { name: '4 Foreigners On-Pitch', desc: 'Maximum 4 overseas players on the field simultaneously to showcase Indian talent.' },
            { name: 'Promotion & Relocation', desc: 'Welcomed Punjab FC (2023), Mohammedan SC (2024), Inter Kashi (2025–26), and Sporting Club Delhi (rebranded from Hyderabad FC).' }
          ],
          history: [
            'Founded in 2013 and kicked off in 2014 with 8 franchises.',
            'Welcomed century-old Kolkata clubs Mohun Bagan (est. 1889), East Bengal (est. 1920), and Mohammedan SC (est. 1891).',
            'In 2025–26, Hyderabad FC transitioned into Sporting Club Delhi, Inter Kashi reached the final from Varanasi, and East Bengal FC lifted their maiden ISL crown.'
          ],
          activeTeams: [
            { id: 'isl-mbsg', name: 'Mohun Bagan Super Giant', abbr: 'MBSG', mapKey: 'kolkata', city: 'Kolkata, West Bengal', venue: 'Salt Lake Stadium', founded: 1889, titles: 2, titleYears: 'Cups: 2023, 2025 • Shields: 2024, 2025', colors: ['#15803d', '#881337'], note: 'Founded 1889; merged with ATK in 2020 and won dual Cups & Shields.' },
            { id: 'isl-mdsc', name: 'Mohammedan SC', abbr: 'MDSC', mapKey: 'kolkata', city: 'Kolkata, West Bengal', venue: 'Kishore Bharati Krirangan', founded: 1891, titles: 0, titleYears: 'Promoted 2024', colors: ['#111827', '#64748b'], note: 'Historic 1891 Kolkata giant promoted in 2024.' },
            { id: 'isl-ebfc', name: 'East Bengal FC', abbr: 'EBFC', mapKey: 'kolkata', city: 'Kolkata, West Bengal', venue: 'Salt Lake Stadium', founded: 1920, titles: 1, titleYears: '2025–26', colors: ['#dc2626', '#facc15'], note: 'Founded 1920; captured their maiden ISL title in 2025–26.' },
            { id: 'isl-pfc', name: 'Punjab FC', abbr: 'PFC', mapKey: 'mohali', city: 'Mohali / New Delhi', venue: 'JLN Stadium', founded: 1989, titles: 0, titleYears: 'Promoted 2023', colors: ['#f97316', '#1e293b'], note: 'First club promoted to ISL via sporting merit.' },
            { id: 'isl-bfc', name: 'Bengaluru FC', abbr: 'BFC', mapKey: 'bengaluru', city: 'Bengaluru, Karnataka', venue: 'Sree Kanteerava Stadium', founded: 2013, titles: 1, titleYears: '2018–19', colors: ['#1d4ed8', '#ef4444'], note: 'Won 2018–19 ISL Cup.' },
            { id: 'isl-mcfc', name: 'Mumbai City FC', abbr: 'MCFC', mapKey: 'mumbai', city: 'Mumbai, Maharashtra', venue: 'Mumbai Football Arena', founded: 2014, titles: 2, titleYears: 'Cups: 2021, 2024 • Shields: 2021, 2023', colors: ['#0ea5e9', '#1e3a8a'], note: 'First club to achieve the ISL Shield + Cup Double (2020–21).' },
            { id: 'isl-cfc', name: 'Chennaiyin FC', abbr: 'CFC', mapKey: 'chennai', city: 'Chennai, Tamil Nadu', venue: 'JLN Stadium, Chennai', founded: 2014, titles: 2, titleYears: '2015, 2017–18', colors: ['#2563eb', '#facc15'], note: 'Two-time ISL Cup champions.' },
            { id: 'isl-fcg', name: 'FC Goa', abbr: 'FCG', mapKey: 'goa', city: 'Margao, Goa', venue: 'Fatorda Stadium', founded: 2014, titles: 0, titleYears: 'Shield: 2019–20', colors: ['#f97316', '#1d4ed8'], note: 'Inaugural League Winners’ Shield winners (2019–20).' },
            { id: 'isl-kbfc', name: 'Kerala Blasters FC', abbr: 'KBFC', mapKey: 'kochi', city: 'Kochi, Kerala', venue: 'JLN Stadium, Kochi', founded: 2014, titles: 0, titleYears: '3x Runners-up', colors: ['#facc15', '#1e40af'], note: 'Iconic Kochi club with massive home attendance.' },
            { id: 'isl-neufc', name: 'NorthEast United FC', abbr: 'NEUFC', mapKey: 'guwahati', city: 'Guwahati, Assam', venue: 'Indira Gandhi Stadium', founded: 2014, titles: 0, titleYears: '—', colors: ['#ef4444', '#111827'], note: 'Represents the eight Northeast Indian states.' },
            { id: 'isl-jfc', name: 'Jamshedpur FC', abbr: 'JFC', mapKey: 'jamshedpur', city: 'Jamshedpur, Jharkhand', venue: 'JRD Tata Sports Complex', founded: 2017, titles: 0, titleYears: 'Shield: 2021–22', colors: ['#dc2626', '#1e3a8a'], note: 'Won the 2021–22 League Winners’ Shield.' },
            { id: 'isl-ofc', name: 'Odisha FC', abbr: 'OFC', mapKey: 'bhubaneswar', city: 'Bhubaneswar, Odisha', venue: 'Kalinga Stadium', founded: 2019, titles: 0, titleYears: '—', colors: ['#7c3aed', '#1e293b'], note: 'Formed in 2019 upon relocation from Delhi Dynamos.' },
            { id: 'isl-ik', name: 'Inter Kashi', abbr: 'IK', mapKey: 'varanasi', city: 'Varanasi, Uttar Pradesh', venue: 'Kalyani / Varanasi', founded: 2023, titles: 0, titleYears: '2025–26 ISL Finalist', colors: ['#f97316', '#1e293b'], note: 'Entered the ISL top tier and reached the 2025–26 Final.' },
            { id: 'isl-scd', name: 'Sporting Club Delhi', abbr: 'SCD', mapKey: 'delhi', city: 'New Delhi, Delhi', venue: 'Jawaharlal Nehru Stadium, Delhi', founded: 2025, titles: 0, titleYears: 'Rebranded Lineage (2021–22 Cup as HFC)', colors: ['#2563eb', '#1e293b'], note: 'Formed via ownership transition, relocation, and rebranding of Hyderabad FC to New Delhi.' }
          ],
          defunctNote: 'Defunct, folded, merged, or relocated ISL clubs:',
          defunctTeams: [
            { id: 'isl-hfc', name: 'Hyderabad FC (Relocated / Rebranded)', abbr: 'HFC', mapKey: 'hyderabad', city: 'Hyderabad, Telangana', years: '2019 – 2025 (1 Cup: 2021–22)', colors: ['#eab308', '#475569'], note: 'Won the 2021–22 ISL Cup; following prolonged financial struggles, transitioned and relocated to become Sporting Club Delhi.' },
            { id: 'isl-atk', name: 'ATK (Atlético de Kolkata)', abbr: 'ATK', mapKey: 'kolkata', city: 'Kolkata, West Bengal', years: '2014 – 2020 (3 Cups)', colors: ['#dc2626', '#475569'], note: 'Won 2014, 2016, and 2019–20 ISL Cups before merging with Mohun Bagan.' },
            { id: 'isl-fcpc', name: 'FC Pune City', abbr: 'FCPC', mapKey: 'pune', city: 'Pune, Maharashtra', years: '2014 – 2019', colors: ['#f97316', '#475569'], note: 'Dissolved in 2019 due to financial challenges; rights acquired to form Hyderabad FC.' },
            { id: 'isl-ddfc', name: 'Delhi Dynamos FC', abbr: 'DDFC', mapKey: 'delhi', city: 'New Delhi, Delhi', years: '2014 – 2019', colors: ['#ea580c', '#475569'], note: 'Relocated to Bhubaneswar in 2019 and rebranded as Odisha FC.' }
          ],
          champions: [
            { season: '2025–26', champion: 'East Bengal FC', runnerUp: 'Inter Kashi', score: '2–1 Final' },
            { season: '2024–25', champion: 'Mohun Bagan Super Giant', runnerUp: 'Bengaluru FC', score: 'Double (Shield + Cup)' },
            { season: '2023–24', champion: 'Mumbai City FC', runnerUp: 'Mohun Bagan Super Giant', score: 'Shield: MBSG' },
            { season: '2022–23', champion: 'ATK Mohun Bagan', runnerUp: 'Bengaluru FC', score: 'Shield: Mumbai City' },
            { season: '2021–22', champion: 'Hyderabad FC', runnerUp: 'Kerala Blasters FC', score: 'Shield: Jamshedpur' },
            { season: '2020–21', champion: 'Mumbai City FC', runnerUp: 'ATK Mohun Bagan', score: 'Double (Shield + Cup)' },
            { season: '2019–20', champion: 'ATK', runnerUp: 'Chennaiyin FC', score: 'First Shield: FC Goa' },
            { season: '2018–19', champion: 'Bengaluru FC', runnerUp: 'FC Goa', score: '1–0 Final' },
            { season: '2017–18', champion: 'Chennaiyin FC', runnerUp: 'Bengaluru FC', score: '3–2 Final' },
            { season: '2016', champion: 'Atlético de Kolkata', runnerUp: 'Kerala Blasters FC', score: 'Penalties' },
            { season: '2015', champion: 'Chennaiyin FC', runnerUp: 'FC Goa', score: '3–2 Final' },
            { season: '2014', champion: 'Atlético de Kolkata', runnerUp: 'Kerala Blasters FC', score: '1–0 Final' }
          ]
        }
      ]
    },

    // 5. CRICKET — IPL + WPL
    cricket: {
      eyebrow: 'Indian T20 Franchise Cricket',
      title: 'Cricket in India',
      lead: 'Explore India’s twin T20 franchise spectacles governed by the BCCI: the Indian Premier League (IPL) and the Women’s Premier League (WPL).',
      leagues: [
        {
          id: 'ipl',
          pillLabel: 'Indian Premier League (IPL)',
          name: 'Indian Premier League (IPL)',
          founded: 2007,
          governingBody: 'BCCI (Board of Control for Cricket in India)',
          formatSummary: '10 franchises play 14 league matches each (70 league matches), followed by the 4-match Page Playoff system (Qualifier 1, Eliminator, Qualifier 2, Final).',
          rules: [
            { name: 'Impact Player', desc: 'Tactical 12th-man substitution allowed during any stage of a T20 match.' },
            { name: 'Max 4 Overseas in XI', desc: 'Balances global superstars with at least 7 Indian cricketers in every Playing XI.' },
            { name: 'Orange & Purple Caps', desc: 'Season leaderboards for highest run-scorer and leading wicket-taker.' }
          ],
          history: [
            'Founded in 2007 and launched in 2008 with 8 franchises; Rajasthan Royals lifted the first trophy.',
            'Expanded permanently to 10 teams in 2022 with Gujarat Titans and Lucknow Super Giants.',
            'Mumbai Indians & Chennai Super Kings share 5 titles each, while RCB won back-to-back crowns in 2025 & 2026.'
          ],
          activeTeams: [
            { id: 'ipl-csk', name: 'Chennai Super Kings', abbr: 'CSK', mapKey: 'chennai', city: 'Chennai, Tamil Nadu', venue: 'M. A. Chidambaram Stadium', founded: 2008, titles: 5, titleYears: '2010, 2011, 2018, 2021, 2023', colors: ['#facc15', '#1d4ed8'], note: 'Joint-record 5-time IPL champions.' },
            { id: 'ipl-mi', name: 'Mumbai Indians', abbr: 'MI', mapKey: 'mumbai', city: 'Mumbai, Maharashtra', venue: 'Wankhede Stadium', founded: 2008, titles: 5, titleYears: '2013, 2015, 2017, 2019, 2020', colors: ['#0284c7', '#f59e0b'], note: 'Joint-record 5-time IPL champions.' },
            { id: 'ipl-kkr', name: 'Kolkata Knight Riders', abbr: 'KKR', mapKey: 'kolkata', city: 'Kolkata, West Bengal', venue: 'Eden Gardens', founded: 2008, titles: 3, titleYears: '2012, 2014, 2024', colors: ['#6d28d9', '#eab308'], note: 'Three-time IPL champions.' },
            { id: 'ipl-rcb', name: 'Royal Challengers Bengaluru', abbr: 'RCB', mapKey: 'bengaluru', city: 'Bengaluru, Karnataka', venue: 'M. Chinnaswamy Stadium', founded: 2008, titles: 2, titleYears: '2025, 2026', colors: ['#dc2626', '#111827'], note: 'Won their maiden IPL crown in 2025 and defended it in 2026.' },
            { id: 'ipl-rr', name: 'Rajasthan Royals', abbr: 'RR', mapKey: 'jaipur', city: 'Jaipur, Rajasthan', venue: 'Sawai Mansingh Stadium', founded: 2008, titles: 1, titleYears: '2008', colors: ['#ec4899', '#1e3a8a'], note: 'Inaugural 2008 IPL champions.' },
            { id: 'ipl-srh', name: 'Sunrisers Hyderabad', abbr: 'SRH', mapKey: 'hyderabad', city: 'Hyderabad, Telangana', venue: 'Rajiv Gandhi Intl. Stadium', founded: 2012, titles: 1, titleYears: '2016', colors: ['#f97316', '#1f2937'], note: 'Replaced Deccan Chargers and won the 2016 IPL.' },
            { id: 'ipl-gt', name: 'Gujarat Titans', abbr: 'GT', mapKey: 'ahmedabad', city: 'Ahmedabad, Gujarat', venue: 'Narendra Modi Stadium', founded: 2021, titles: 1, titleYears: '2022', colors: ['#1e293b', '#38bdf8'], note: 'Won the title in their debut 2022 season.' },
            { id: 'ipl-dc', name: 'Delhi Capitals', abbr: 'DC', mapKey: 'delhi', city: 'New Delhi, Delhi', venue: 'Arun Jaitley Stadium', founded: 2008, titles: 0, titleYears: 'Runner-up 2020', colors: ['#2563eb', '#ef4444'], note: 'Founded as Delhi Daredevils in 2008.' },
            { id: 'ipl-pbks', name: 'Punjab Kings', abbr: 'PBKS', mapKey: 'mohali', city: 'Mullanpur / Mohali, Punjab', venue: 'Maharaja Yadavindra Stadium', founded: 2008, titles: 0, titleYears: 'Runners-up: 2014, 2025', colors: ['#b91c1c', '#fbbf24'], note: 'Founded as Kings XI Punjab in 2008; finalists in 2025.' },
            { id: 'ipl-lsg', name: 'Lucknow Super Giants', abbr: 'LSG', mapKey: 'lucknow', city: 'Lucknow, Uttar Pradesh', venue: 'Ekana Cricket Stadium', founded: 2021, titles: 0, titleYears: '—', colors: ['#0ea5e9', '#fb923c'], note: 'Joined in the 2022 10-team expansion.' }
          ],
          defunctNote: '5 former / defunct IPL franchises from earlier eras:',
          defunctTeams: [
            { id: 'ipl-dec', name: 'Deccan Chargers', abbr: 'DEC', mapKey: 'hyderabad', city: 'Hyderabad, Telangana', years: '2008 – 2012 (1 Title: 2009)', colors: ['#475569', '#eab308'], note: 'Won the 2009 IPL in South Africa; terminated after 2012.' },
            { id: 'ipl-pwi', name: 'Pune Warriors India', abbr: 'PWI', mapKey: 'pune', city: 'Pune, Maharashtra', years: '2011 – 2013', colors: ['#0891b2', '#475569'], note: 'Competed for three seasons before withdrawing.' },
            { id: 'ipl-ktk', name: 'Kochi Tuskers Kerala', abbr: 'KTK', mapKey: 'kochi', city: 'Kochi, Kerala', years: '2011', colors: ['#ea580c', '#475569'], note: 'Played solely in the 2011 season.' },
            { id: 'ipl-rps', name: 'Rising Pune Supergiant', abbr: 'RPS', mapKey: 'pune', city: 'Pune, Maharashtra', years: '2016 – 2017', colors: ['#9333ea', '#475569'], note: 'Temporary 2-year franchise; 2017 runners-up.' },
            { id: 'ipl-gl', name: 'Gujarat Lions', abbr: 'GL', mapKey: 'rajkot', city: 'Rajkot, Gujarat', years: '2016 – 2017', colors: ['#f97316', '#475569'], note: 'Temporary 2-year franchise; topped 2016 league stage.' }
          ],
          champions: [
            { season: '2026', champion: 'Royal Challengers Bengaluru', runnerUp: 'Gujarat Titans', score: '2nd Title' },
            { season: '2025', champion: 'Royal Challengers Bengaluru', runnerUp: 'Punjab Kings', score: 'Maiden Title' },
            { season: '2024', champion: 'Kolkata Knight Riders', runnerUp: 'Sunrisers Hyderabad', score: '3rd Title' },
            { season: '2023', champion: 'Chennai Super Kings', runnerUp: 'Gujarat Titans', score: '5th Title' },
            { season: '2022', champion: 'Gujarat Titans', runnerUp: 'Rajasthan Royals', score: 'Debut Title' },
            { season: '2021', champion: 'Chennai Super Kings', runnerUp: 'Kolkata Knight Riders', score: '4th Title' },
            { season: '2020', champion: 'Mumbai Indians', runnerUp: 'Delhi Capitals', score: '5th Title' },
            { season: '2019', champion: 'Mumbai Indians', runnerUp: 'Chennai Super Kings', score: '1-Run Final' },
            { season: '2018', champion: 'Chennai Super Kings', runnerUp: 'Sunrisers Hyderabad', score: '3rd Title' },
            { season: '2017', champion: 'Mumbai Indians', runnerUp: 'Rising Pune Supergiant', score: '1-Run Final' },
            { season: '2016', champion: 'Sunrisers Hyderabad', runnerUp: 'Royal Challengers Bengaluru', score: '1st Title' },
            { season: '2015', champion: 'Mumbai Indians', runnerUp: 'Chennai Super Kings', score: '2nd Title' },
            { season: '2014', champion: 'Kolkata Knight Riders', runnerUp: 'Punjab Kings', score: '2nd Title' },
            { season: '2013', champion: 'Mumbai Indians', runnerUp: 'Chennai Super Kings', score: '1st Title' },
            { season: '2012', champion: 'Kolkata Knight Riders', runnerUp: 'Chennai Super Kings', score: '1st Title' },
            { season: '2011', champion: 'Chennai Super Kings', runnerUp: 'Royal Challengers Bengaluru', score: '2nd Title' },
            { season: '2010', champion: 'Chennai Super Kings', runnerUp: 'Mumbai Indians', score: '1st Title' },
            { season: '2009', champion: 'Deccan Chargers', runnerUp: 'Royal Challengers Bengaluru', score: '1st Title' },
            { season: '2008', champion: 'Rajasthan Royals', runnerUp: 'Chennai Super Kings', score: 'Inaugural' }
          ]
        },
        {
          id: 'wpl',
          pillLabel: "Women's Premier League (WPL)",
          name: "Women's Premier League (WPL)",
          founded: 2022,
          governingBody: 'BCCI',
          formatSummary: '5 franchises play a double round-robin (20 league matches); 1st place advances directly to the Final while 2nd & 3rd meet in a single Eliminator.',
          rules: [
            { name: 'Direct Final for 1st', desc: 'Finishing top of the 5-team table grants an automatic ticket to the WPL Final.' },
            { name: 'Associate Nation Slot', desc: 'Teams can field a 5th overseas player if from an ICC Associate country.' },
            { name: 'DRS for Wides & No-Balls', desc: 'Pioneered player reviews for waist-high no-balls and wide calls.' }
          ],
          history: [
            'Formed by the BCCI in 2022 and kicked off in March 2023 with 5 franchises.',
            'Mumbai Indians (2023, 2025) and Royal Challengers Bengaluru (2024, 2026) have won two titles each, while Delhi Capitals have reached four straight finals.'
          ],
          activeTeams: [
            { id: 'wpl-mi', name: 'Mumbai Indians (WPL)', abbr: 'MI-W', mapKey: 'mumbai', city: 'Mumbai, Maharashtra', venue: 'Brabourne / Wankhede Stadium', founded: 2023, titles: 2, titleYears: '2023, 2025', colors: ['#0284c7', '#fbbf24'], note: 'Inaugural 2023 champions and 2025 winners.' },
            { id: 'wpl-rcb', name: 'Royal Challengers Bengaluru (WPL)', abbr: 'RCB-W', mapKey: 'bengaluru', city: 'Bengaluru, Karnataka', venue: 'M. Chinnaswamy Stadium', founded: 2023, titles: 2, titleYears: '2024, 2026', colors: ['#dc2626', '#fbbf24'], note: 'Two-time WPL champions (2024 & 2026).' },
            { id: 'wpl-dc', name: 'Delhi Capitals (WPL)', abbr: 'DC-W', mapKey: 'delhi', city: 'New Delhi, Delhi', venue: 'Arun Jaitley Stadium', founded: 2023, titles: 0, titleYears: '4x Runners-up (2023–2026)', colors: ['#2563eb', '#ef4444'], note: 'Reached all four WPL finals from 2023 to 2026.' },
            { id: 'wpl-gg', name: 'Gujarat Giants (WPL)', abbr: 'GG-W', mapKey: 'ahmedabad', city: 'Ahmedabad / Vadodara, Gujarat', venue: 'Narendra Modi / Kotambi Stadium', founded: 2023, titles: 0, titleYears: '—', colors: ['#f97316', '#facc15'], note: 'Adani-owned Gujarat franchise since 2023.' },
            { id: 'wpl-upw', name: 'UP Warriorz', abbr: 'UPW', mapKey: 'lucknow', city: 'Lucknow, Uttar Pradesh', venue: 'Ekana Cricket Stadium', founded: 2023, titles: 0, titleYears: '—', colors: ['#7c3aed', '#f59e0b'], note: 'Inaugural 2023 franchise representing Uttar Pradesh.' }
          ],
          defunctNote: 'All 5 inaugural 2023 WPL franchises remain active.',
          defunctTeams: [],
          champions: [
            { season: '2026', champion: 'Royal Challengers Bengaluru', runnerUp: 'Delhi Capitals', score: '2nd Title' },
            { season: '2025', champion: 'Mumbai Indians', runnerUp: 'Delhi Capitals', score: '2nd Title' },
            { season: '2024', champion: 'Royal Challengers Bengaluru', runnerUp: 'Delhi Capitals', score: '1st Title' },
            { season: '2023', champion: 'Mumbai Indians', runnerUp: 'Delhi Capitals', score: 'Inaugural' }
          ]
        }
      ]
    }
  };

  const PAGE_FOR_SPORT = {
    cricket: './cricket.html',
    football: './football.html',
    'hockey-men': './hockey-men.html',
    'hockey-women': './hockey-women.html',
    kabaddi: './kabaddi.html'
  };

  const TEAM_FORT_META = {
    // IPL
    'ipl-csk': { nickname: 'Men in Yellow / Lions', fanclub: 'Whistle Podu Army', capacity: '50,000', surface: 'Red-Clay Spin Turf' },
    'ipl-mi': { nickname: 'Paltan / Men in Blue', fanclub: 'MI Paltan Brigade', capacity: '33,108', surface: 'Red-Soil Pace & Bounce' },
    'ipl-kkr': { nickname: 'The Knights', fanclub: 'Knight Club', capacity: '68,000', surface: 'Sporting Pace & Spin' },
    'ipl-rcb': { nickname: 'The Challengers / Bold Brigade', fanclub: '12th Man Army', capacity: '40,000', surface: 'True-Bounce Batting Track' },
    'ipl-rr': { nickname: 'The Royals', fanclub: 'Halla Bol Royal Army', capacity: '30,000', surface: 'True Pace Outfield' },
    'ipl-srh': { nickname: 'The Sunrisers', fanclub: 'Orange Army', capacity: '55,000', surface: 'Flat Batting Highway' },
    'ipl-gt': { nickname: 'The Titans', fanclub: 'Titans Fam', capacity: '132,000', surface: 'Red & Black Soil Strips' },
    'ipl-dc': { nickname: 'The Capitals', fanclub: 'DC Toli', capacity: '41,842', surface: 'Short-Boundary Batting Turf' },
    'ipl-pbks': { nickname: 'Shers / Kings', fanclub: 'Sadda Squad', capacity: '38,000', surface: 'Pace & Seam Track' },
    'ipl-lsg': { nickname: 'The Super Giants', fanclub: 'LSG Brigade', capacity: '50,000', surface: 'Dual-Soil Tactical Deck' },
    'ipl-dec': { nickname: 'Deccan Chargers', fanclub: 'Deccan Army', capacity: '55,000', surface: 'True Bounce Turf' },
    'ipl-pwi': { nickname: 'Sahara Warriors', fanclub: 'Pune Warriors Support', capacity: '42,000', surface: 'Pace-Friendly Turf' },
    'ipl-ktk': { nickname: 'The Tuskers', fanclub: 'Kochi Tuskers Fans', capacity: '40,000', surface: 'Coastal Seam Deck' },
    'ipl-rps': { nickname: 'The Supergiant', fanclub: 'Pune RPS Support', capacity: '42,000', surface: 'All-Round T20 Strip' },
    'ipl-gl': { nickname: 'Gujarat Lions', fanclub: 'Lions Roar Saurashtra', capacity: '28,000', surface: 'Flat Batting Strip' },
    // WPL
    'wpl-mi': { nickname: 'MI Women / Blue & Gold', fanclub: 'MI Paltan', capacity: '33,108', surface: 'Coastal T20 Turf' },
    'wpl-rcb': { nickname: 'Bold Queens', fanclub: '12th Man Army', capacity: '40,000', surface: 'Batting-Friendly Track' },
    'wpl-dc': { nickname: 'Capitals Women', fanclub: 'DC Toli', capacity: '41,842', surface: 'Balanced Pace & Spin' },
    'wpl-gg': { nickname: 'Gujarat Giants', fanclub: 'Giants Fam', capacity: '40,000+', surface: 'Modern Multi-Soil Turf' },
    'wpl-upw': { nickname: 'UP Warriorz', fanclub: 'Warriorz Fam', capacity: '50,000', surface: 'Tactical Dual-Soil Pitch' },
    // ISL
    'isl-mbsg': { nickname: 'The Mariners', fanclub: "Mariners' Base Camp", capacity: '68,000', surface: 'Natural Grass Turf' },
    'isl-ebfc': { nickname: 'Red & Gold Brigade', fanclub: 'East Bengal Ultras', capacity: '68,000', surface: 'Natural Grass Turf' },
    'isl-mdsc': { nickname: 'The Black Panthers', fanclub: 'Panthers Kolkata Brigades', capacity: '12,000', surface: 'Natural Grass Turf' },
    'isl-pfc': { nickname: 'The Shers', fanclub: 'Sher-E-Punjab Faithful', capacity: '60,000', surface: 'Natural Stadium Pitch' },
    'isl-bfc': { nickname: 'The Blues', fanclub: 'West Block Blues', capacity: '25,810', surface: 'Natural Grass Fortress' },
    'isl-mcfc': { nickname: 'The Islanders', fanclub: 'West Coast Brigade', capacity: '7,000', surface: 'Natural Intimate Pitch' },
    'isl-cfc': { nickname: 'Marina Machans', fanclub: 'Supermachans & B-Stand Blues', capacity: '40,000', surface: 'Natural Coastal Turf' },
    'isl-fcg': { nickname: 'The Gaurs', fanclub: 'FC Goa East Lower Army', capacity: '19,000', surface: 'Natural Lush Grass' },
    'isl-kbfc': { nickname: 'Tuskers / Yellow Army', fanclub: 'Manjappada', capacity: '41,000', surface: 'Natural Kaloor Turf' },
    'isl-neufc': { nickname: 'The Highlanders', fanclub: 'Highlander Brigade', capacity: '25,000', surface: 'Natural Grass Turf' },
    'isl-jfc': { nickname: 'Men of Steel', fanclub: 'The Red Miners', capacity: '24,424', surface: 'Hybrid Natural Furnace' },
    'isl-ofc': { nickname: 'The Juggernauts', fanclub: 'Juggernauts Brigade', capacity: '15,000', surface: 'Championship Grass Turf' },
    'isl-ik': { nickname: 'Kashi Warriors', fanclub: 'Kashi Ultras', capacity: '20,000', surface: 'Natural Football Turf' },
    'isl-scd': { nickname: 'Capital Club', fanclub: 'Delhi Ultras', capacity: '60,000', surface: 'Natural Stadium Turf' },
    'isl-hfc': { nickname: 'The Nawabs', fanclub: 'Deccan Legion', capacity: '30,000', surface: 'Natural Grass Turf' },
    'isl-atk': { nickname: 'Red & Whites', fanclub: 'ATK Kolkata Faithful', capacity: '68,000', surface: 'Natural Grass Turf' },
    'isl-fcpc': { nickname: 'Pune Stallions', fanclub: 'Orange Army Pune', capacity: '11,900', surface: 'Natural Grass Turf' },
    'isl-ddfc': { nickname: 'The Dynamos', fanclub: 'Dynamos Ultras', capacity: '60,000', surface: 'Natural Grass Turf' },
    // PKL
    'pkl-pat': { nickname: 'The Pirates', fanclub: 'Pirate Paltan', capacity: '5,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-jpp': { nickname: 'The Pink Panthers', fanclub: 'Panther Pride Jaipur', capacity: '3,500 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-del': { nickname: 'Dabang Express', fanclub: 'Dabang Dilli Army', capacity: '4,494 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-mum': { nickname: 'Mumba Boys', fanclub: 'U Mumba Paltan', capacity: '5,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-blr': { nickname: 'The Bulls', fanclub: 'Bulls Brigade', capacity: '4,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-ben': { nickname: 'Bengal Warriorz', fanclub: 'Warriorz Kolkata Army', capacity: '12,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-pun': { nickname: 'The Paltan', fanclub: 'Puneri Paltan Army', capacity: '3,800 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-har': { nickname: 'Dhaakad Steelers', fanclub: 'Steeler Squad Haryana', capacity: '7,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-guj': { nickname: 'The Giants', fanclub: 'Giant Paltan Gujarat', capacity: '4,500 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-tam': { nickname: 'Thalaivas', fanclub: 'Thalaivas Army', capacity: '8,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-upy': { nickname: 'The Yoddhas', fanclub: 'Yoddha Brigade UP', capacity: '4,500 Indoor', surface: 'Olympic Kabaddi Mat' },
    'pkl-tel': { nickname: 'The Titans', fanclub: 'Titan Army Telugu', capacity: '5,000 Indoor', surface: 'Olympic Kabaddi Mat' },
    // HIL Men & Women
    'hilm-kl': { nickname: 'The Lancers', fanclub: 'Kalinga Hockey Faithful', capacity: '20,000', surface: 'FIH Blue Poligras Turf' },
    'hilm-bt': { nickname: 'Bengal Tigers', fanclub: 'Rarh Bengal Hockey Fans', capacity: '20,000', surface: 'FIH Blue Astro-Turf' },
    'hilw-bt': { nickname: 'Bengal Tigresses', fanclub: 'Rarh Bengal Hockey Fans', capacity: '20,000', surface: 'FIH Blue Astro-Turf' },
    'hilm-sgp': { nickname: 'The Pipers', fanclub: 'Delhi Pipers Hub', capacity: '16,200', surface: 'FIH Blue Astro-Turf' },
    'hilw-sgp': { nickname: 'The Pipers (Women)', fanclub: 'Delhi Pipers Hub', capacity: '16,200', surface: 'FIH Blue Astro-Turf' },
    'hilm-shc': { nickname: 'The Soormas', fanclub: 'JSW Soorma Brigade', capacity: '20,000', surface: 'FIH Blue Astro-Turf' },
    'hilw-shc': { nickname: 'The Soormas (Women)', fanclub: 'JSW Soorma Brigade', capacity: '20,000', surface: 'FIH Blue Astro-Turf' },
    'hilm-ht': { nickname: 'The Toofans', fanclub: 'Toofan Army Hyderabad', capacity: '4,000', surface: 'FIH Synthetic Turf' },
    'hilm-tnd': { nickname: 'The Dragons', fanclub: 'Chennai Hockey Faithful', capacity: '8,670', surface: 'FIH Synthetic Turf' },
    'hilw-ow': { nickname: 'The Warriors', fanclub: 'Odisha Hockey Faithful', capacity: '20,000', surface: 'FIH Blue Poligras Turf' }
  };

  function getTeamFortressMeta(team, sportKey, isDefunct) {
    const entry = TEAM_FORT_META[team.id] || {};
    const defaultSurface = sportKey === 'kabaddi'
      ? 'Synthetic Kabaddi Mat'
      : sportKey === 'football'
        ? 'Natural Football Turf'
        : String(sportKey).startsWith('hockey')
          ? 'FIH Blue Astro-Turf'
          : 'T20 Cricket Turf';
    return {
      nickname: entry.nickname || `${team.abbr} Squad`,
      fanclub: entry.fanclub || `${team.name.split(' ')[0]} Supporters`,
      capacity: entry.capacity || (isDefunct ? 'Historical Arena' : 'Major Arena'),
      surface: entry.surface || defaultSurface
    };
  }

  window.FANVERSE_SPORT_DATA = SPORT_DATA;
  window.FANVERSE_CREATE_CREST = createCrestSVG;
  window.FANVERSE_GET_FORTRESS_META = getTeamFortressMeta;

  function ensureModalRoot() {
    let modal = document.getElementById('teamProfileModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'teamProfileModal';
      modal.className = 'team-modal-backdrop';
      modal.hidden = true;
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `<div class="attax-modal-shell" id="teamProfileModalCard"></div>`;
      document.body.appendChild(modal);

      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.hidden = true;
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
      });
    }
    return modal;
  }

  function openGlobalTeamModal(team, league, isDefunct, sportKey, onUpdate, onOpenMap) {
    const modal = ensureModalRoot();
    const modalCard = document.getElementById('teamProfileModalCard');
    const saved = isSavedInFanCard(team.id);
    const cityMeta = window.CITY_META?.[team.mapKey];
    const stateName = cityMeta?.state || 'India';
    const shortCity = (cityMeta?.label || team.city).split('/')[0].split(',')[0].trim();
    const foundedNum = isDefunct ? String(team.years).slice(0, 4) : String(team.founded);
    const trophyCount = isDefunct ? '—' : String(team.titles);
    const starCount = isDefunct ? 1 : Math.min(Math.max(team.titles, 1), 5);
    const starsMarkup = (isDefunct || !team.titles)
      ? '<span>☆</span>'
      : Array.from({ length: starCount }, () => '<span>★</span>').join('');
    const [c1 = '#dc2626'] = team.colors || [];
    const fort = getTeamFortressMeta(team, sportKey, isDefunct);
    const sportHref = PAGE_FOR_SPORT[sportKey] || './index.html';

    modalCard.innerHTML = `
      <div class="attax-card">
        <div class="attax-inner" style="--card-c1:${esc(c1)}">
          <button class="attax-close-btn" id="closeTeamModalBtn" type="button" aria-label="Close">&times;</button>

          <div class="attax-left-strip">
            <div class="attax-vert-text">
              <span class="attax-vert-name">${esc(team.name)}</span>
              <span class="attax-vert-sub">${esc(league.pillLabel)}</span>
            </div>
          </div>

          <div class="attax-stars" title="Championship Legacy">${starsMarkup}</div>
          <div class="attax-top-crest">${createCrestSVG(team, 38)}</div>
          <div class="attax-right-tag">${isDefunct ? 'FORMER FRANCHISE' : `EST. ${esc(foundedNum)}`}</div>

          <div class="attax-hero-stage">
            <div class="attax-center-emblem">${createCrestSVG(team, 108)}</div>
            <div class="attax-identity-strip">
              <span class="attax-id-chip">🏷️ ${esc(fort.nickname)}</span>
              <span class="attax-id-chip">📣 ${esc(fort.fanclub)}</span>
            </div>
            <p class="attax-note">${esc(team.note)}</p>
            <div class="attax-gold-banner">
              <small>${esc(shortCity)} • ${esc(stateName)} • Cap. ${esc(fort.capacity)}</small>
              <strong>${esc(team.venue || 'Historical Home Venue')}</strong>
            </div>
          </div>

          <div class="attax-stats-deck">
            <div class="attax-wing attax-wing-left">
              <div>
                <div class="attax-stat-line"><span>City</span><strong>${esc(shortCity)}</strong></div>
                <div class="attax-stat-line"><span>State</span><strong>${esc(stateName)}</strong></div>
                <div class="attax-stat-line"><span>Surface</span><strong>${esc(fort.surface.split(' ')[0])} ${esc(fort.surface.split(' ')[1] || '')}</strong></div>
              </div>
              <div class="attax-big-score">
                <span class="attax-big-num">${esc(trophyCount)}</span>
                <span class="attax-big-lbl">Trophies</span>
              </div>
            </div>

            <div class="attax-center-wedge">
              <span>${esc(league.id.toUpperCase())}</span>
              <strong>${esc(team.abbr)}</strong>
              <span>${isDefunct ? 'ERA' : 'ACTIVE'}</span>
            </div>

            <div class="attax-wing attax-wing-right">
              <div>
                <div class="attax-stat-line"><span>Fanclub</span><strong>${esc(fort.fanclub)}</strong></div>
                <div class="attax-stat-line"><span>Honors</span><strong>${esc(isDefunct ? team.years : team.titleYears)}</strong></div>
                <div class="attax-stat-line"><span>Era</span><strong>${esc(isDefunct ? team.years : `${team.founded}–Now`)}</strong></div>
              </div>
              <div class="attax-big-score">
                <span class="attax-big-lbl">Founded</span>
                <span class="attax-big-num">${esc(foundedNum)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="attax-actions-bar">
        <button class="subpage-tab ${saved ? 'active' : ''}" id="modalFanToggleBtn" type="button">
          ${saved ? '★ Favorite in League' : '☆ Set as League Favorite (1 max)'}
        </button>
        ${typeof onOpenMap === 'function'
          ? `<button class="subpage-tab" id="modalOpenMapBtn" type="button">View on India Map →</button>`
          : `<a class="subpage-tab" style="text-decoration:none" href="${esc(sportHref)}">Open League Page →</a>`
        }
        ${team.mapKey ? `<a class="subpage-tab" style="text-decoration:none" href="./my-city.html?city=${encodeURIComponent(team.mapKey)}">City Hub →</a>` : ''}
      </div>
    `;
    modal.hidden = false;

    modalCard.querySelector('#closeTeamModalBtn').addEventListener('click', () => {
      modal.hidden = true;
    });
    modalCard.querySelector('#modalFanToggleBtn').addEventListener('click', () => {
      const nowSaved = toggleFanCardItem({
        id: team.id,
        name: team.name,
        league: league.pillLabel,
        leagueId: league.id,
        city: team.city,
        sportKey
      });
      const btn = modalCard.querySelector('#modalFanToggleBtn');
      btn.classList.toggle('active', nowSaved);
      btn.textContent = nowSaved ? '★ Favorite in League' : '☆ Set as League Favorite (1 max)';
      onUpdate?.();
    });
    modalCard.querySelector('#modalOpenMapBtn')?.addEventListener('click', () => {
      modal.hidden = true;
      onOpenMap?.();
    });
  }

  window.FANVERSE_OPEN_TEAM_MODAL = openGlobalTeamModal;

  window.renderSportSubpage = function renderSportSubpage(sportKey) {
    const data = SPORT_DATA[sportKey];
    const root = document.getElementById('sportPageRoot');
    if (!data || !root) return;

    let activeLeagueId = data.leagues[0].id;
    let activeTab = 'active'; // 'active' | 'defunct' | 'trophies' | 'map' | 'compare' | 'format'
    let compareAId = null;
    let compareBId = null;
    let editingSlot = 'A';

    function openTeamModal(team, league, isDefunct) {
      openGlobalTeamModal(team, league, isDefunct, sportKey, render, () => {
        activeTab = 'map';
        render();
      });
    }

    function getTrophyCounts(league) {
      const counts = new Map();
      for (const c of league.champions) {
        counts.set(c.champion, (counts.get(c.champion) || 0) + 1);
      }
      return [...counts.entries()].sort((a, b) => b[1] - a[1]);
    }

    function renderTeamCardMarkup(t, isDefunct) {
      const saved = isSavedInFanCard(t.id);
      const fort = getTeamFortressMeta(t, sportKey, isDefunct);
      return `
        <article class="team-card clickable" data-open-team="${esc(t.id)}" data-defunct="${isDefunct ? '1' : '0'}" tabindex="0" role="button">
          <div class="team-card-head">
            ${createCrestSVG(t, 44)}
            <div style="min-width:0;flex:1">
              <h3 class="team-card-name">${esc(t.name)}</h3>
              <div class="team-card-sub">${esc(t.city)} • ${esc(fort.nickname)}</div>
            </div>
            <button class="fav-star-btn ${saved ? 'active' : ''}" data-fav-team="${esc(t.id)}" data-defunct="${isDefunct ? '1' : '0'}" type="button" aria-label="Save to My Fan Card" title="Save to My Fan Card">
              ${saved ? '★' : '☆'}
            </button>
          </div>
          <div class="badge-row">
            ${isDefunct
              ? `<span class="tag-pill defunct">${esc(t.years)}</span>`
              : `<span class="tag-pill">Est. ${esc(t.founded)}</span><span class="tag-pill">🏆 ${t.titles} Title${t.titles === 1 ? '' : 's'}</span>`
            }
            <span class="tag-pill">📣 ${esc(fort.fanclub)}</span>
          </div>
          ${!isDefunct ? `<div style="font-size:0.82rem;color:var(--text-muted)"><strong>Arena:</strong> ${esc(t.venue)} (${esc(fort.capacity)})</div>` : ''}
          <p style="margin:0;font-size:0.83rem;color:var(--text-muted)">${esc(t.note)}</p>
        </article>
      `;
    }

    function render() {
      const league = data.leagues.find((l) => l.id === activeLeagueId) || data.leagues[0];
      const trophyLeaders = getTrophyCounts(league);
      const maxTitles = trophyLeaders[0]?.[1] || 1;

      let tabBody = '';
      if (activeTab === 'active') {
        tabBody = `
          <section class="panel-card">
            <div class="stat-strip">
              <div class="stat-box"><small>League</small><strong>${esc(league.name)}</strong></div>
              <div class="stat-box"><small>Founded</small><strong>${esc(league.founded)}</strong></div>
              <div class="stat-box"><small>Current Teams</small><strong>${league.activeTeams.length}</strong></div>
              <div class="stat-box"><small>Seasons Logged</small><strong>${league.champions.length}</strong></div>
            </div>
            <h2 class="panel-heading">Current Teams (${league.activeTeams.length})</h2>
            <div class="teams-grid">
              ${league.activeTeams.map((t) => renderTeamCardMarkup(t, false)).join('')}
            </div>
          </section>
        `;
      } else if (activeTab === 'defunct') {
        tabBody = `
          <section class="panel-card">
            <h2 class="panel-heading">${sportKey === 'kabaddi' ? 'Franchise Continuity & Rebrandings' : 'Defunct, Withdrawn & Former Teams'}</h2>
            <p style="margin:0 0 16px;color:var(--text-muted)">${esc(league.defunctNote)}</p>
            ${league.defunctTeams.length ? `
              <div class="teams-grid">
                ${league.defunctTeams.map((t) => renderTeamCardMarkup(t, true)).join('')}
              </div>
            ` : `<p style="color:var(--text-muted)">No defunct franchises recorded in this league.</p>`}
          </section>
        `;
      } else if (activeTab === 'trophies') {
        tabBody = `
          <div class="grid-2">
            <section class="panel-card">
              <h2 class="panel-heading">Trophy Cabinet Leaderboard</h2>
              <div class="trophy-bars">
                ${trophyLeaders.map(([name, count]) => `
                  <div class="trophy-bar-row">
                    <div style="font-weight:700;font-size:0.9rem">${esc(name)}</div>
                    <div class="trophy-bar-track">
                      <div class="trophy-bar-fill" style="width:${(count / maxTitles) * 100}%"></div>
                    </div>
                    <div style="font-family:var(--font-mono);font-weight:700">🏆 ${count}</div>
                  </div>
                `).join('')}
              </div>
            </section>
            <section class="panel-card">
              <h2 class="panel-heading">Season-by-Season Champions</h2>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Season</th><th>Champion</th><th>Runner-Up</th><th>Final / Note</th></tr></thead>
                  <tbody>
                    ${league.champions.map((c) => `
                      <tr>
                        <td><strong>${esc(c.season)}</strong></td>
                        <td style="font-weight:700;color:var(--accent)">${esc(c.champion)}</td>
                        <td>${esc(c.runnerUp)}</td>
                        <td style="color:var(--text-muted)">${esc(c.score)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        `;
      } else if (activeTab === 'map') {
        tabBody = `<div id="indiaMapMount"></div>`;
      } else if (activeTab === 'compare') {
        const allLeagueTeams = [
          ...league.activeTeams.map((t) => ({ ...t, _defunct: false })),
          ...league.defunctTeams.map((t) => ({ ...t, _defunct: true }))
        ];
        const teamA = allLeagueTeams.find((t) => t.id === compareAId) || allLeagueTeams[0];
        const teamB = allLeagueTeams.find((t) => t.id === compareBId) || allLeagueTeams[1] || allLeagueTeams[0];
        compareAId = teamA?.id;
        compareBId = teamB?.id;

        const titlesA = teamA._defunct ? 0 : (teamA.titles || 0);
        const titlesB = teamB._defunct ? 0 : (teamB.titles || 0);
        const maxT = Math.max(titlesA, titlesB, 1);

        const foundedA = teamA._defunct ? parseInt(String(teamA.years), 10) || 2014 : teamA.founded;
        const foundedB = teamB._defunct ? parseInt(String(teamB.years), 10) || 2014 : teamB.founded;
        const ageA = Math.max(2026 - foundedA, 1);
        const ageB = Math.max(2026 - foundedB, 1);
        const maxAge = Math.max(ageA, ageB, 1);

        const renderCompareCol = (t) => {
          if (!t) return '';
          const stateName = window.CITY_META?.[t.mapKey]?.state || 'India';
          const fort = getTeamFortressMeta(t, sportKey, t._defunct);
          return `
            <div class="compare-card">
              <div class="team-card-head" style="margin-bottom:12px">
                ${createCrestSVG(t, 54)}
                <div>
                  <h3 style="margin:0;font-family:var(--font-display);font-size:1.2rem">${esc(t.name)}</h3>
                  <div class="team-card-sub">${esc(t.city)} • ${esc(fort.nickname)}</div>
                </div>
              </div>
              <div class="modal-kv-grid">
                <div class="modal-kv-box"><small>Nickname</small><strong>${esc(fort.nickname)}</strong></div>
                <div class="modal-kv-box"><small>Fanclub</small><strong>${esc(fort.fanclub)}</strong></div>
                <div class="modal-kv-box"><small>State / UT</small><strong>${esc(stateName)}</strong></div>
                <div class="modal-kv-box"><small>Championships</small><strong>${t._defunct ? esc(t.years) : `🏆 ${t.titles}`}</strong></div>
              </div>
              <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px">
                <strong>Fortress:</strong> ${esc(t.venue || 'Historical Home Venue')} (Cap. ${esc(fort.capacity)} • ${esc(fort.surface)})<br/>
                <strong>Honors:</strong> ${esc(t._defunct ? t.years : t.titleYears)}
              </div>
              <p style="margin:0;font-size:0.84rem;color:var(--text-muted)">${esc(t.note)}</p>
            </div>
          `;
        };

        tabBody = `
          <section class="panel-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px">
              <h2 class="panel-heading" style="margin:0">Tale of the Tape — ${esc(league.name)}</h2>
              <span class="tag-pill">Tap a VS slot, then pick any crest below</span>
            </div>

            <div class="vs-arena-header">
              <button class="vs-slot-btn ${editingSlot === 'A' ? 'editing' : ''}" data-vs-slot="A" type="button">
                ${createCrestSVG(teamA, 48)}
                <div style="min-width:0">
                  <div class="vs-slot-tag">Corner A ${editingSlot === 'A' ? '• Picking' : ''}</div>
                  <strong style="font-size:0.96rem">${esc(teamA.name)}</strong>
                </div>
              </button>

              <button class="vs-swap-btn" id="vsSwapBtn" type="button" title="Swap Teams">⇄</button>

              <button class="vs-slot-btn ${editingSlot === 'B' ? 'editing' : ''}" data-vs-slot="B" type="button">
                ${createCrestSVG(teamB, 48)}
                <div style="min-width:0">
                  <div class="vs-slot-tag">Corner B ${editingSlot === 'B' ? '• Picking' : ''}</div>
                  <strong style="font-size:0.96rem">${esc(teamB.name)}</strong>
                </div>
              </button>
            </div>

            <div class="picker-roster-strip" aria-label="Pick team for ${editingSlot === 'A' ? 'Corner A' : 'Corner B'}">
              ${allLeagueTeams.map((t) => {
                const cls = t.id === compareAId ? 'selected-a' : t.id === compareBId ? 'selected-b' : '';
                return `
                  <button class="roster-chip ${cls}" data-pick-team="${esc(t.id)}" type="button">
                    ${createCrestSVG(t, 22)}
                    <span>${esc(t.abbr)}${t._defunct ? ' (Former)' : ''}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="compare-grid">
              ${renderCompareCol(teamA)}
              ${renderCompareCol(teamB)}
            </div>

            <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border)">
              <div class="compare-bar-row">
                <strong style="text-align:right">🏆 ${titlesA}</strong>
                <div class="compare-bar-track right"><div class="compare-bar-fill" style="width:${(titlesA / maxT) * 100}%"></div></div>
                <span style="text-align:center;font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted)">TITLES</span>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${(titlesB / maxT) * 100}%"></div></div>
                <strong>🏆 ${titlesB}</strong>
              </div>
              <div class="compare-bar-row">
                <strong style="text-align:right">${foundedA}</strong>
                <div class="compare-bar-track right"><div class="compare-bar-fill" style="width:${(ageA / maxAge) * 100}%"></div></div>
                <span style="text-align:center;font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted)">LEGACY AGE</span>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${(ageB / maxAge) * 100}%"></div></div>
                <strong>${foundedB}</strong>
              </div>
            </div>
          </section>
        `;
      } else {
        tabBody = `
          <div class="grid-2">
            <section class="panel-card">
              <h2 class="panel-heading">League History &amp; Format</h2>
              <p style="margin:0 0 12px;color:var(--text-muted)"><strong>Governing Body:</strong> ${esc(league.governingBody)}</p>
              <p style="margin:0 0 14px;color:var(--text-muted)">${esc(league.formatSummary)}</p>
              <div style="display:flex;flex-direction:column;gap:8px">
                ${league.history.map((h) => `<div class="rule-box"><span>${esc(h)}</span></div>`).join('')}
              </div>
            </section>
            <section class="panel-card">
              <h2 class="panel-heading">Key Rules &amp; Match Dynamics</h2>
              <div style="display:flex;flex-direction:column;gap:10px">
                ${league.rules.map((r) => `
                  <div class="rule-box">
                    <strong>${esc(r.name)}</strong>
                    <span>${esc(r.desc)}</span>
                  </div>
                `).join('')}
              </div>
            </section>
          </div>
        `;
      }

      root.innerHTML = `
        <section class="subpage-hero">
          <span class="subpage-eyebrow">${esc(data.eyebrow)}</span>
          <h1 class="subpage-title">${esc(data.title)}</h1>
          <p class="subpage-lead">${esc(data.lead)}</p>

          <div class="league-pills-row">
            ${data.leagues.length > 1 ? data.leagues.map((l) => `
              <button class="league-selector-pill ${l.id === league.id ? 'active' : ''}" data-select-league="${esc(l.id)}" type="button">
                ${esc(l.pillLabel)}
              </button>
            `).join('') : ''}
            ${data.siblingLink ? `<a class="league-selector-pill" style="text-decoration:none" href="${esc(data.siblingLink.href)}">${esc(data.siblingLink.label)}</a>` : ''}
          </div>
        </section>

        <div class="subpage-tabs" role="tablist">
          <button class="subpage-tab ${activeTab === 'active' ? 'active' : ''}" data-tab="active" type="button">Current Teams</button>
          <button class="subpage-tab ${activeTab === 'defunct' ? 'active' : ''}" data-tab="defunct" type="button">${sportKey === 'kabaddi' ? 'Defunct / Rebranded' : 'Defunct Teams'}</button>
          <button class="subpage-tab ${activeTab === 'trophies' ? 'active' : ''}" data-tab="trophies" type="button">Trophy Cabinet</button>
          <button class="subpage-tab ${activeTab === 'map' ? 'active' : ''}" data-tab="map" type="button">India Map View</button>
          <button class="subpage-tab ${activeTab === 'compare' ? 'active' : ''}" data-tab="compare" type="button">Compare Teams</button>
          <button class="subpage-tab ${activeTab === 'format' ? 'active' : ''}" data-tab="format" type="button">History &amp; Format</button>
        </div>

        ${tabBody}
      `;

      if (activeTab === 'map' && window.renderIndiaMapView) {
        const mount = root.querySelector('#indiaMapMount');
        if (mount) window.renderIndiaMapView(mount, league);
      }

      root.querySelectorAll('[data-vs-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          editingSlot = btn.dataset.vsSlot;
          render();
        });
      });

      root.querySelector('#vsSwapBtn')?.addEventListener('click', () => {
        const tmp = compareAId;
        compareAId = compareBId;
        compareBId = tmp;
        render();
      });

      root.querySelectorAll('[data-pick-team]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (editingSlot === 'A') {
            compareAId = btn.dataset.pickTeam;
            editingSlot = 'B';
          } else {
            compareBId = btn.dataset.pickTeam;
            editingSlot = 'A';
          }
          render();
        });
      });

      root.querySelectorAll('[data-select-league]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeLeagueId = btn.dataset.selectLeague;
          activeTab = 'active';
          compareAId = null;
          compareBId = null;
          editingSlot = 'A';
          render();
        });
      });

      root.querySelectorAll('[data-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.tab;
          render();
        });
      });

      root.querySelectorAll('[data-fav-team]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isDefunct = btn.dataset.defunct === '1';
          const pool = isDefunct ? league.defunctTeams : league.activeTeams;
          const team = pool.find((item) => item.id === btn.dataset.favTeam);
          if (team) {
            toggleFanCardItem({
              id: team.id,
              name: team.name,
              league: league.pillLabel,
              leagueId: league.id,
              city: team.city,
              sportKey
            });
            render();
          }
        });
      });

      root.querySelectorAll('[data-open-team]').forEach((card) => {
        const open = () => {
          const isDefunct = card.dataset.defunct === '1';
          const pool = isDefunct ? league.defunctTeams : league.activeTeams;
          const team = pool.find((item) => item.id === card.dataset.openTeam);
          if (team) openTeamModal(team, league, isDefunct);
        };
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });
    }

    window.addEventListener('fanverse:fancard-updated', render);
    render();
  };

  function initGlobalSearch() {
    if (document.getElementById('globalSearchOpenBtn')) return;
    const topControls = document.querySelector('.top-controls');
    if (topControls) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'globalSearchOpenBtn';
      btn.className = 'control-pill search-pill-btn';
      btn.setAttribute('aria-label', 'Search teams, cities, stadiums, fanclubs');
      btn.title = 'Search teams, cities, stadiums & fanclubs (/ or Ctrl+K)';
      btn.innerHTML = `<span aria-hidden="true">🔍</span><span class="search-pill-label">Search</span>`;
      topControls.prepend(btn);
    }

    const modal = document.createElement('div');
    modal.id = 'globalSearchModal';
    modal.className = 'team-modal-backdrop search-modal-backdrop';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Global Fanverse Search');
    modal.innerHTML = `
      <div class="search-dialog">
        <div class="search-input-wrap">
          <span aria-hidden="true">🔍</span>
          <input id="globalSearchInput" type="search" placeholder="Search team, nickname, fanclub, city, or stadium..." autocomplete="off" />
          <kbd class="search-kbd">ESC</kbd>
          <button type="button" class="search-close-x" id="globalSearchCloseBtn" aria-label="Close search">&times;</button>
        </div>
        <div class="search-chip-row" id="globalSearchSuggestions">
          <button type="button" class="tag-pill search-quick-chip" data-q="Whistle Podu">Whistle Podu</button>
          <button type="button" class="tag-pill search-quick-chip" data-q="Manjappada">Manjappada</button>
          <button type="button" class="tag-pill search-quick-chip" data-q="Birsa Munda">Birsa Munda</button>
          <button type="button" class="tag-pill search-quick-chip" data-q="Kolkata">Kolkata</button>
          <button type="button" class="tag-pill search-quick-chip" data-q="Patna">Patna</button>
          <button type="button" class="tag-pill search-quick-chip" data-q="Bengal">Bengal</button>
        </div>
        <div class="search-results-list" id="globalSearchResults"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const inputEl = modal.querySelector('#globalSearchInput');
    const resultsEl = modal.querySelector('#globalSearchResults');

    const indexedTeams = [];
    Object.entries(SPORT_DATA).forEach(([sportKey, sObj]) => {
      sObj.leagues.forEach((lg) => {
        lg.activeTeams.forEach((t) => {
          indexedTeams.push({ team: t, league: lg, isDefunct: false, sportKey, fort: getTeamFortressMeta(t, sportKey, false) });
        });
        lg.defunctTeams.forEach((t) => {
          indexedTeams.push({ team: t, league: lg, isDefunct: true, sportKey, fort: getTeamFortressMeta(t, sportKey, true) });
        });
      });
    });

    const indexedCities = Object.entries(window.CITY_META || {}).map(([key, meta]) => ({
      key,
      label: meta.label,
      state: meta.state
    }));

    function renderResults(rawQuery) {
      const q = (rawQuery || '').trim().toLowerCase();
      if (!q) {
        const featured = indexedTeams.filter((x) => !x.isDefunct).slice(0, 6);
        resultsEl.innerHTML = `
          <div class="search-section-label">Popular Active Franchises</div>
          ${featured.map((item) => `
            <button type="button" class="search-result-item" data-hit-team="${esc(item.team.id)}">
              ${createCrestSVG(item.team, 34)}
              <div class="search-result-meta">
                <strong>${esc(item.team.name)} <small>(${esc(item.fort.nickname)})</small></strong>
                <span>${esc(item.league.pillLabel)} • 📣 ${esc(item.fort.fanclub)} • ${esc(item.team.venue || item.team.city)}</span>
              </div>
              <span class="tag-pill">Attax Card</span>
            </button>
          `).join('')}
        `;
      } else {
        const teamHits = indexedTeams.filter((item) => {
          const hay = [
            item.team.name,
            item.team.abbr,
            item.team.city,
            item.team.venue,
            item.league.pillLabel,
            item.fort.nickname,
            item.fort.fanclub
          ].join(' ').toLowerCase();
          return hay.includes(q);
        }).slice(0, 10);

        const cityHits = indexedCities.filter((c) => (
          `${c.label} ${c.state}`.toLowerCase().includes(q)
        )).slice(0, 5);

        if (!teamHits.length && !cityHits.length) {
          resultsEl.innerHTML = `<div class="search-empty">No teams, nicknames, stadiums, or cities matched "<strong>${esc(rawQuery)}</strong>".</div>`;
        } else {
          resultsEl.innerHTML = `
            ${teamHits.length ? `<div class="search-section-label">Teams &amp; Stadium Fortresses (${teamHits.length})</div>` : ''}
            ${teamHits.map((item) => `
              <button type="button" class="search-result-item" data-hit-team="${esc(item.team.id)}">
                ${createCrestSVG(item.team, 34)}
                <div class="search-result-meta">
                  <strong>${esc(item.team.name)} ${item.isDefunct ? '<span class="tag-pill defunct">Former</span>' : ''}</strong>
                  <span>🏷️ ${esc(item.fort.nickname)} • 📣 ${esc(item.fort.fanclub)} • 🏟️ ${esc(item.team.venue || item.team.city)}</span>
                </div>
                <span class="tag-pill">${esc(item.league.id.toUpperCase())}</span>
              </button>
            `).join('')}
            ${cityHits.length ? `<div class="search-section-label">Host Cities (${cityHits.length})</div>` : ''}
            ${cityHits.map((c) => `
              <a class="search-result-item" href="./my-city.html?city=${encodeURIComponent(c.key)}">
                <span class="search-city-pin" aria-hidden="true">📍</span>
                <div class="search-result-meta">
                  <strong>${esc(c.label)}</strong>
                  <span>${esc(c.state)} • Open City Franchise Map</span>
                </div>
                <span class="tag-pill">My City →</span>
              </a>
            `).join('')}
          `;
        }
      }

      resultsEl.querySelectorAll('[data-hit-team]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const hit = indexedTeams.find((item) => item.team.id === btn.dataset.hitTeam);
          if (!hit) return;
          modal.hidden = true;
          openGlobalTeamModal(hit.team, hit.league, hit.isDefunct, hit.sportKey);
        });
      });
    }

    function openSearch() {
      modal.hidden = false;
      renderResults(inputEl.value);
      setTimeout(() => inputEl.focus(), 20);
    }

    function closeSearch() {
      modal.hidden = true;
    }

    document.getElementById('globalSearchOpenBtn')?.addEventListener('click', openSearch);
    modal.querySelector('#globalSearchCloseBtn').addEventListener('click', closeSearch);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSearch();
    });
    inputEl.addEventListener('input', () => renderResults(inputEl.value));
    modal.querySelectorAll('.search-quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        inputEl.value = chip.dataset.q || '';
        renderResults(inputEl.value);
        inputEl.focus();
      });
    });

    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable;
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape' && !modal.hidden) {
        closeSearch();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalSearch);
  } else {
    initGlobalSearch();
  }
})();
