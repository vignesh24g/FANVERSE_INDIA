/**
 * Geographically Projected India SVG Map + Interactive Map View Table
 * Uses equirectangular projection adjusted for India's mean latitude (~22°N)
 * so both the full official boundary and all 27 city pins align accurately.
 */
(function () {
  function project(lat, lon) {
    const x = 20 + (lon - 67.5) * 14.6;
    const y = 20 + (37.5 - lat) * 15.75;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  }

  // Full official outer boundary waypoints [lat, lon]
  const INDIA_BOUNDARY_LATLON = [
    [37.05, 74.65], [36.85, 75.55], [35.95, 76.55], [35.45, 77.95], [35.30, 79.45],
    [34.35, 79.90], [33.45, 79.15], [32.65, 79.10], [31.85, 78.65], [31.15, 79.05],
    [30.25, 80.25], [29.45, 80.15], [28.75, 80.05], [27.95, 81.45], [27.45, 83.45],
    [27.25, 85.45], [26.65, 87.95], [27.15, 88.20], [27.95, 88.55], [27.75, 88.90],
    [27.10, 88.90], [26.85, 89.85], [26.85, 91.60], [27.15, 92.15], [27.85, 92.95],
    [28.95, 94.35], [29.35, 96.05], [28.15, 97.38], [27.15, 96.45], [26.55, 95.35],
    [25.65, 94.95], [24.25, 94.35], [23.65, 93.40], [22.15, 93.15], [22.95, 92.45],
    [23.75, 92.25], [24.15, 91.25], [23.15, 91.25], [24.05, 91.55], [24.95, 92.35],
    [25.15, 90.05], [26.15, 89.85], [25.35, 88.95], [24.45, 88.15], [23.05, 88.85],
    [21.65, 88.90], [21.65, 87.55], [20.75, 86.95], [19.85, 85.90], [18.95, 84.55],
    [17.65, 83.25], [16.45, 82.05], [15.85, 80.35], [14.15, 80.15], [13.05, 80.28],
    [11.45, 79.82], [10.28, 79.85], [9.28, 79.15], [8.55, 78.15], [8.08, 77.55],
    [8.45, 76.95], [9.95, 76.24], [11.25, 75.78], [12.85, 74.85], [14.95, 74.05],
    [15.45, 73.78], [17.35, 73.22], [19.05, 72.82], [20.45, 72.85], [21.65, 72.58],
    [22.25, 72.18], [20.75, 70.95], [21.65, 69.60], [22.45, 69.05], [22.85, 70.15],
    [23.15, 68.65], [23.72, 68.18], [24.45, 68.95], [24.55, 71.15], [25.65, 70.55],
    [26.95, 69.55], [27.95, 70.45], [28.95, 72.85], [30.15, 73.85], [31.15, 74.55],
    [32.55, 74.55], [33.15, 73.85], [34.15, 73.75], [34.85, 73.45], [36.05, 72.95],
    [36.90, 73.65]
  ];

  const INDIA_PATH_D = INDIA_BOUNDARY_LATLON
    .map(([lat, lon], idx) => {
      const [x, y] = project(lat, lon);
      return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ') + ' Z';

  // Andaman & Nicobar + Lakshadweep dots [lat, lon]
  const ISLANDS = [
    [13.2, 92.9], [12.3, 92.8], [11.6, 92.7], [10.6, 92.5], [8.1, 93.5], [7.0, 93.8],
    [11.2, 72.7], [10.5, 72.6], [9.8, 72.8]
  ].map(([lat, lon]) => project(lat, lon));

  const CITY_GEO = {
    srinagar: { lat: 34.08, lon: 74.80, label: 'Srinagar', state: 'Jammu & Kashmir' },
    mohali: { lat: 30.70, lon: 76.72, label: 'Mohali / Chandigarh', state: 'Punjab / Chandigarh' },
    panchkula: { lat: 30.69, lon: 76.86, label: 'Panchkula', state: 'Haryana' },
    delhi: { lat: 28.61, lon: 77.21, label: 'New Delhi / NCR', state: 'Delhi / NCR' },
    jaipur: { lat: 26.91, lon: 75.79, label: 'Jaipur', state: 'Rajasthan' },
    lucknow: { lat: 26.85, lon: 80.95, label: 'Lucknow', state: 'Uttar Pradesh' },
    varanasi: { lat: 25.32, lon: 82.97, label: 'Varanasi', state: 'Uttar Pradesh' },
    patna: { lat: 25.59, lon: 85.14, label: 'Patna', state: 'Bihar' },
    guwahati: { lat: 26.14, lon: 91.74, label: 'Guwahati', state: 'Assam' },
    shillong: { lat: 25.58, lon: 91.89, label: 'Shillong', state: 'Meghalaya' },
    aizawl: { lat: 23.73, lon: 92.72, label: 'Aizawl', state: 'Mizoram' },
    ahmedabad: { lat: 23.02, lon: 72.57, label: 'Ahmedabad', state: 'Gujarat' },
    rajkot: { lat: 22.30, lon: 70.80, label: 'Rajkot', state: 'Gujarat' },
    ranchi: { lat: 23.34, lon: 85.31, label: 'Ranchi', state: 'Jharkhand' },
    jamshedpur: { lat: 22.80, lon: 86.20, label: 'Jamshedpur', state: 'Jharkhand' },
    kolkata: { lat: 22.57, lon: 88.36, label: 'Kolkata / Diamond Harbour', state: 'West Bengal' },
    rourkela: { lat: 22.26, lon: 84.85, label: 'Rourkela', state: 'Odisha' },
    bhubaneswar: { lat: 20.30, lon: 85.82, label: 'Bhubaneswar', state: 'Odisha' },
    mumbai: { lat: 19.08, lon: 72.88, label: 'Mumbai', state: 'Maharashtra' },
    pune: { lat: 18.52, lon: 73.86, label: 'Pune', state: 'Maharashtra' },
    hyderabad: { lat: 17.39, lon: 78.49, label: 'Hyderabad', state: 'Telangana' },
    vizag: { lat: 17.69, lon: 83.22, label: 'Visakhapatnam', state: 'Andhra Pradesh' },
    goa: { lat: 15.35, lon: 73.95, label: 'Margao / Panaji', state: 'Goa' },
    bengaluru: { lat: 12.97, lon: 77.59, label: 'Bengaluru', state: 'Karnataka' },
    chennai: { lat: 13.08, lon: 80.27, label: 'Chennai', state: 'Tamil Nadu' },
    kozhikode: { lat: 11.26, lon: 75.78, label: 'Kozhikode', state: 'Kerala' },
    kochi: { lat: 9.93, lon: 76.27, label: 'Kochi', state: 'Kerala' }
  };

  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  window.CITY_META = CITY_GEO;

  window.renderIndiaMapView = function renderIndiaMapView(containerEl, league) {
    const allTeams = [
      ...league.activeTeams.map((t) => ({ ...t, statusLabel: 'Active' })),
      ...league.defunctTeams.map((t) => ({ ...t, statusLabel: 'Defunct / Former', founded: t.years }))
    ];

    const groupedByCoord = new Map();
    for (const team of allTeams) {
      const key = team.mapKey;
      if (!key || !CITY_GEO[key]) continue;
      if (!groupedByCoord.has(key)) groupedByCoord.set(key, []);
      groupedByCoord.get(key).push(team);
    }

    const pinsMarkup = [...groupedByCoord.entries()].map(([key, teams]) => {
      const g = CITY_GEO[key];
      const [x, y] = project(g.lat, g.lon);
      const primaryColor = teams[0]?.colors?.[0] || '#f59e0b';
      const hasActive = teams.some((t) => t.statusLabel === 'Active');
      return `
        <g class="map-pin" data-map-key="${esc(key)}" tabindex="0" role="button" aria-label="${esc(g.label)}: ${esc(teams.map((t) => t.name).join(', '))}">
          <circle class="pin-pulse" cx="${x}" cy="${y}" r="8" />
          <circle class="pin-core" cx="${x}" cy="${y}" r="${teams.length > 1 ? 7.8 : 6}"
            fill="${hasActive ? primaryColor : '#64748b'}" />
          ${teams.length > 1 ? `<text x="${x}" y="${y + 2.8}" text-anchor="middle" fill="#ffffff" font-size="7.5" font-weight="800">${teams.length}</text>` : ''}
          <text class="map-pin-label" x="${x + 9}" y="${y + 3}">${esc(g.label.split('/')[0].trim())}</text>
        </g>
      `;
    }).join('');

    const islandsMarkup = ISLANDS.map(([ix, iy]) =>
      `<circle cx="${ix}" cy="${iy}" r="2.2" class="india-outline" />`
    ).join('');

    const rowsMarkup = allTeams.map((t) => {
      const g = CITY_GEO[t.mapKey];
      return `
        <tr class="map-row" data-map-key="${esc(t.mapKey || '')}">
          <td><strong>${esc(t.name)}</strong></td>
          <td>${esc(g ? g.label : t.city)}</td>
          <td>${esc(g ? g.state : 'India')}</td>
          <td>${esc(t.founded)}</td>
          <td><span class="tag-pill ${t.statusLabel === 'Active' ? '' : 'defunct'}">${esc(t.statusLabel)}</span></td>
        </tr>
      `;
    }).join('');

    containerEl.innerHTML = `
      <section class="panel-card">
        <h2 class="panel-heading">India Map View — ${esc(league.name)}</h2>
        <p style="margin:0 0 18px;color:var(--text-muted)">
          Click any city pin on the map or any row in the Map View Table to see where each team belongs across India.
        </p>
        <div class="map-view-grid">
          <div class="india-map-card">
            <svg class="india-map-svg" viewBox="0 0 490 530" role="img" aria-label="Geographically projected map of India showing team locations">
              <path class="india-outline" d="${INDIA_PATH_D}" />
              ${islandsMarkup}
              ${pinsMarkup}
            </svg>
            <div id="mapPinInfo" style="margin-top:10px;font-size:0.84rem;color:var(--text-muted);text-align:center">
              Select a pin or table row to highlight a city
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Team</th>
                  <th>City / Base</th>
                  <th>State / UT</th>
                  <th>Founded / Era</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${rowsMarkup}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;

    const pinInfo = containerEl.querySelector('#mapPinInfo');

    function highlightLocation(key) {
      containerEl.querySelectorAll('.map-pin').forEach((p) => {
        p.classList.toggle('highlighted', p.dataset.mapKey === key);
      });
      containerEl.querySelectorAll('.map-row').forEach((r) => {
        r.classList.toggle('highlighted', r.dataset.mapKey === key);
      });
      if (key && groupedByCoord.has(key)) {
        const g = CITY_GEO[key];
        const teams = groupedByCoord.get(key).map((t) => t.name).join(' • ');
        pinInfo.innerHTML = `<strong>${esc(g.label)}, ${esc(g.state)}:</strong> ${esc(teams)}`;
      }
    }

    containerEl.querySelectorAll('.map-pin').forEach((pin) => {
      pin.addEventListener('click', () => highlightLocation(pin.dataset.mapKey));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          highlightLocation(pin.dataset.mapKey);
        }
      });
    });

    containerEl.querySelectorAll('.map-row').forEach((row) => {
      row.addEventListener('click', () => {
        if (row.dataset.mapKey) highlightLocation(row.dataset.mapKey);
      });
    });
  };

  /**
   * All-India interactive city selector map for My City page:
   * plots every city with teams and invokes onSelectCity(mapKey) when clicked.
   */
  window.renderCitySelectorIndiaMap = function renderCitySelectorIndiaMap(containerEl, cityCountsMap, selectedKey, onSelectCity) {
    const islandsMarkup = ISLANDS.map(([ix, iy]) =>
      `<circle cx="${ix}" cy="${iy}" r="2.2" class="india-outline" />`
    ).join('');

    const pinsMarkup = [...cityCountsMap.entries()].map(([key, count]) => {
      const g = CITY_GEO[key];
      if (!g) return '';
      const [x, y] = project(g.lat, g.lon);
      const isSelected = key === selectedKey;
      return `
        <g class="map-pin ${isSelected ? 'highlighted' : ''}" data-city-pin="${esc(key)}" tabindex="0" role="button" aria-label="Select ${esc(g.label)} (${count} teams)">
          <circle class="pin-pulse" cx="${x}" cy="${y}" r="8" />
          <circle class="pin-core" cx="${x}" cy="${y}" r="${isSelected ? 8.5 : 6.2}"
            fill="${isSelected ? 'var(--accent)' : '#0ea5e9'}" />
          ${count > 1 ? `<text x="${x}" y="${y + 2.8}" text-anchor="middle" fill="#ffffff" font-size="7.2" font-weight="800">${count}</text>` : ''}
          <text class="map-pin-label" x="${x + 9}" y="${y + 3}">${esc(g.label.split('/')[0].trim())}</text>
        </g>
      `;
    }).join('');

    containerEl.innerHTML = `
      <div class="india-map-card">
        <svg class="india-map-svg" viewBox="0 0 490 530" role="img" aria-label="Interactive India map to choose your city">
          <path class="india-outline" d="${INDIA_PATH_D}" />
          ${islandsMarkup}
          ${pinsMarkup}
        </svg>
        <div style="margin-top:8px;font-size:0.82rem;color:var(--text-muted);text-align:center">
          Tap any city pin on the India map to filter teams
        </div>
      </div>
    `;

    containerEl.querySelectorAll('[data-city-pin]').forEach((pin) => {
      const pick = () => onSelectCity(pin.dataset.cityPin);
      pin.addEventListener('click', pick);
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });
  };
})();
