import { EDITION_DATE, GLOBAL_BRIEFS, STORIES } from './stories.ts';

function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function projectLonLat(
  lon: number,
  lat: number,
  mapX: number,
  mapY: number,
  mapW: number,
  mapH: number
): readonly [number, number] {
  const x = mapX + ((lon + 165) / 335) * mapW;
  const clampedLat = Math.max(-55, Math.min(75, lat));
  const y = mapY + ((75 - clampedLat) / 130) * mapH;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function renderSceneShenzhou(x: number, y: number): string {
  return `
  <g transform="translate(${x},${y})">
    <defs>
      <linearGradient id="spaceBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#060D1F"/>
        <stop offset="65%" stop-color="#0F2557"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </linearGradient>
      <linearGradient id="earthGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="45%" stop-color="#0284C7"/>
        <stop offset="100%" stop-color="#082F49"/>
      </linearGradient>
    </defs>
    <rect width="194" height="168" rx="8" fill="url(#spaceBg)"/>
    <!-- Stars -->
    <circle cx="22" cy="20" r="1.4" fill="#F8FAFC"/>
    <circle cx="58" cy="14" r="1.1" fill="#BAE6FD"/>
    <circle cx="105" cy="24" r="1.5" fill="#FFFFFF"/>
    <circle cx="168" cy="18" r="1.2" fill="#FDE68A"/>
    <circle cx="144" cy="42" r="1.0" fill="#E0F2FE"/>
    <circle cx="30" cy="64" r="1.2" fill="#BAE6FD"/>
    <!-- Earth Limb -->
    <path d="M0,138 Q97,104 194,136 L194,168 L0,168 Z" fill="url(#earthGlow)"/>
    <path d="M0,138 Q97,104 194,136" fill="none" stroke="#7DD3FC" stroke-width="2.5" opacity="0.85"/>
    <!-- Tiangong Station (Right) -->
    <g transform="translate(132,56)">
      <!-- Solar Wings -->
      <rect x="-6" y="-36" width="12" height="28" rx="1.5" fill="#F59E0B" stroke="#FDE68A" stroke-width="1"/>
      <line x1="0" y1="-36" x2="0" y2="-8" stroke="#78350F" stroke-width="0.8"/>
      <rect x="-6" y="20" width="12" height="28" rx="1.5" fill="#F59E0B" stroke="#FDE68A" stroke-width="1"/>
      <line x1="0" y1="20" x2="0" y2="48" stroke="#78350F" stroke-width="0.8"/>
      <rect x="24" y="-28" width="9" height="22" rx="1" fill="#D97706" stroke="#FDE68A" stroke-width="0.8"/>
      <rect x="24" y="18" width="9" height="22" rx="1" fill="#D97706" stroke="#FDE68A" stroke-width="0.8"/>
      <!-- Core Module -->
      <rect x="-18" y="-6" width="56" height="14" rx="4" fill="#E2E8F0" stroke="#475569" stroke-width="1.2"/>
      <circle cx="-18" cy="1" r="4.5" fill="#94A3B8" stroke="#F8FAFC" stroke-width="1"/>
      <rect x="4" y="-3" width="16" height="8" rx="1.5" fill="#38BDF8"/>
    </g>
    <!-- Docking Guide Line -->
    <line x1="78" y1="74" x2="110" y2="60" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- Shenzhou-24 Spacecraft (Left) -->
    <g transform="translate(52,82) rotate(-22)">
      <!-- Thruster Plume -->
      <polygon points="-32,-4 -18,0 -32,4 -26,0" fill="#F97316" opacity="0.9"/>
      <!-- Solar Arrays -->
      <rect x="-10" y="-26" width="10" height="18" rx="1" fill="#38BDF8" stroke="#E0F2FE" stroke-width="0.9"/>
      <rect x="-10" y="8" width="10" height="18" rx="1" fill="#38BDF8" stroke="#E0F2FE" stroke-width="0.9"/>
      <!-- Service + Orbital Capsule -->
      <rect x="-18" y="-7" width="22" height="14" rx="3" fill="#F8FAFC" stroke="#334155" stroke-width="1.2"/>
      <path d="M4,-6 L18,-4 L18,4 L4,6 Z" fill="#CBD5E1" stroke="#334155" stroke-width="1.1"/>
      <circle cx="20" cy="0" r="2.5" fill="#FACC15"/>
    </g>
    <!-- CN + PK Crew Badges -->
    <g transform="translate(10,12)">
      <rect x="0" y="0" width="34" height="20" rx="3" fill="#DC2626" stroke="#FFFFFF" stroke-width="1"/>
      <polygon points="9,5 10.5,9 14.5,9 11.2,11.3 12.5,15 9,12.8 5.5,15 6.8,11.3 3.5,9 7.5,9" fill="#FACC15"/>
      <text x="23" y="14" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">CN</text>
      <rect x="40" y="0" width="38" height="20" rx="3" fill="#15803D" stroke="#FFFFFF" stroke-width="1"/>
      <rect x="40" y="0" width="8" height="20" rx="2" fill="#FFFFFF"/>
      <circle cx="57" cy="10" r="5" fill="#FFFFFF"/>
      <circle cx="59" cy="9" r="4.2" fill="#15803D"/>
      <text x="69" y="14" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">PK</text>
    </g>
    <!-- Bottom Scene Label -->
    <rect x="6" y="141" width="182" height="20" rx="4" fill="#0F172A" opacity="0.9"/>
    <text x="97" y="154.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#F8FAFC" text-anchor="middle">SZ-24 DOCKS • 1ST PK CREW</text>
  </g>`;
}

function renderSceneHormuz(x: number, y: number): string {
  return `
  <g transform="translate(${x},${y})">
    <rect width="194" height="168" rx="8" fill="#0C4A6E"/>
    <!-- Landmasses: Iran (North) & Arabian Peninsula/UAE/Saudi (South-West) -->
    <path d="M0,0 L194,0 L194,54 Q142,64 114,44 Q88,62 46,42 L0,32 Z" fill="#D6CFC2" stroke="#94A3B8" stroke-width="1"/>
    <path d="M0,98 Q48,96 84,82 Q104,68 116,86 Q128,118 164,136 L164,168 L0,168 Z" fill="#E5DEC9" stroke="#94A3B8" stroke-width="1"/>
    <text x="148" y="24" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="800" fill="#334155" text-anchor="middle">IRAN</text>
    <text x="48" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#334155" text-anchor="middle">RAS TANURA</text>
    <!-- Strait Shipping Lane -->
    <path d="M22,68 Q96,52 178,88" fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.8"/>
    <!--Burning Tanker 1 -->
    <g transform="translate(106,62)">
      <polygon points="-22,6 20,6 26,0 -18,0" fill="#1E293B" stroke="#F8FAFC" stroke-width="0.9"/>
      <rect x="-12" y="-5" width="10" height="5" fill="#CBD5E1"/>
      <!-- Flame & Smoke -->
      <path d="M2,-1 C-4,-14 6,-18 4,-26 C12,-20 18,-12 12,-1 Z" fill="#EF4444"/>
      <path d="M5,-2 C2,-10 8,-14 7,-19 C11,-14 14,-9 10,-2 Z" fill="#FACC15"/>
      <!-- Mine Icon -->
      <circle cx="24" cy="8" r="4.5" fill="#0F172A" stroke="#F87171" stroke-width="1.2"/>
    </g>
    <!-- Burning Tanker 2 -->
    <g transform="translate(152,84) scale(0.85)">
      <polygon points="-20,6 18,6 24,0 -16,0" fill="#1E293B" stroke="#F8FAFC" stroke-width="0.9"/>
      <path d="M0,-1 C-4,-12 5,-16 3,-23 C10,-17 15,-10 10,-1 Z" fill="#F97316"/>
      <path d="M3,-2 C1,-8 6,-12 5,-16 C9,-12 11,-8 8,-2 Z" fill="#FDE047"/>
    </g>
    <!-- Saudi Air Defense Intercept Arcs (Left) -->
    <g transform="translate(38,112)">
      <path d="M-12,6 A12,12 0 0,1 12,6 Z" fill="#0F172A" stroke="#FACC15" stroke-width="1.3"/>
      <path d="M0,-4 Q10,-28 28,-36" fill="none" stroke="#FACC15" stroke-width="1.8" stroke-dasharray="3 2"/>
      <path d="M4,-2 Q22,-20 40,-22" fill="none" stroke="#FACC15" stroke-width="1.8" stroke-dasharray="3 2"/>
      <!-- Intercept Burst -->
      <circle cx="28" cy="-36" r="5" fill="#FEF08A" stroke="#EF4444" stroke-width="1.5"/>
      <circle cx="40" cy="-22" r="4.5" fill="#FEF08A" stroke="#EF4444" stroke-width="1.5"/>
    </g>
    <rect x="6" y="141" width="182" height="20" rx="4" fill="#7F1D1D" opacity="0.94"/>
    <text x="97" y="154.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">2 TANKERS HIT • 4 DRONES SHOT</text>
  </g>`;
}

function renderSceneTariffsMacro(x: number, y: number): string {
  return `
  <g transform="translate(${x},${y})">
    <rect width="194" height="168" rx="8" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5"/>
    <!-- Top Section: Tariff Wall Bar Chart -->
    <text x="97" y="20" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="800" fill="#78350F" text-anchor="middle">US TARIFF PLAN (16 PARTNERS)</text>
    <!-- Bars -->
    <rect x="10" y="30" width="46" height="52" rx="4" fill="#DC2626"/>
    <text x="33" y="53" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="900" fill="#FFFFFF" text-anchor="middle">20%</text>
    <text x="33" y="72" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">CHINA</text>

    <rect x="62" y="40" width="66" height="42" rx="4" fill="#D97706"/>
    <text x="95" y="59" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">~15%</text>
    <text x="95" y="74" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#FEF3C7" text-anchor="middle">EU • JP • KR</text>

    <rect x="134" y="46" width="50" height="36" rx="4" fill="#2563EB"/>
    <text x="159" y="62" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">+12</text>
    <text x="159" y="75" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#DBEAFE" text-anchor="middle">NATIONS</text>

    <!-- Divider -->
    <line x1="12" y1="90" x2="182" y2="90" stroke="#FCD34D" stroke-width="1.5"/>

    <!-- Bottom Macro Cards: US Q3 GDP 4.3% & AU CPI 4.9% -->
    <rect x="10" y="97" width="84" height="39" rx="5" fill="#ECFDF5" stroke="#10B981" stroke-width="1.3"/>
    <text x="52" y="111" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#065F46" text-anchor="middle">US Q3 GDP</text>
    <text x="52" y="129" font-family="Segoe UI, Arial, sans-serif" font-size="15.5" font-weight="900" fill="#047857" text-anchor="middle">+4.3%</text>

    <rect x="100" y="97" width="84" height="39" rx="5" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.3"/>
    <text x="142" y="111" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#991B1B" text-anchor="middle">AU OCT CPI</text>
    <text x="142" y="129" font-family="Segoe UI, Arial, sans-serif" font-size="15.5" font-weight="900" fill="#B91C1C" text-anchor="middle">4.9%</text>

    <rect x="6" y="141" width="182" height="20" rx="4" fill="#78350F"/>
    <text x="97" y="154.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FEF3C7" text-anchor="middle">SUBSIDY PROBE • HOT INFLATION</text>
  </g>`;
}

function renderSceneEurope(x: number, y: number): string {
  return `
  <g transform="translate(${x},${y})">
    <rect width="194" height="168" rx="8" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1.5"/>
    <!-- Top Radar Box: Savasleyka Strike -->
    <rect x="8" y="8" width="178" height="74" rx="6" fill="#1E1B4B"/>
    <circle cx="50" cy="45" r="26" fill="none" stroke="#4338CA" stroke-width="1.2"/>
    <circle cx="50" cy="45" r="14" fill="none" stroke="#4F46E5" stroke-width="1.2"/>
    <!-- Jet Silhouette + Strike Crosshair -->
    <polygon points="40,46 54,39 64,45 54,51" fill="#94A3B8"/>
    <circle cx="53" cy="45" r="7" fill="none" stroke="#EF4444" stroke-width="2"/>
    <line x1="18" y1="62" x2="48" y2="47" stroke="#F97316" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="132" y="32" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="800" fill="#F8FAFC" text-anchor="middle">SAVASLEYKA</text>
    <text x="132" y="47" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#FCA5A5" text-anchor="middle">MiG-31 / Su-34 HIT</text>
    <text x="132" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#FCD34D" text-anchor="middle">112 RU DRONES</text>

    <!-- Bottom Diplomacy Box: UA + HU Reset -->
    <rect x="8" y="88" width="178" height="48" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
    <!-- Ukraine Flag -->
    <rect x="16" y="95" width="30" height="9.5" fill="#0057B7"/>
    <rect x="16" y="104.5" width="30" height="9.5" fill="#FFD700"/>
    <rect x="16" y="95" width="30" height="19" fill="none" stroke="#CBD5E1" stroke-width="0.8"/>
    <!-- Handshake / Bridge Badge -->
    <circle cx="64" cy="104.5" r="9.5" fill="#4338CA"/>
    <path d="M58.5,104.5 L69.5,104.5 M64,99 L64,110" stroke="#FFFFFF" stroke-width="2"/>
    <!-- Hungary Flag -->
    <rect x="82" y="95" width="30" height="6.3" fill="#CE2939"/>
    <rect x="82" y="101.3" width="30" height="6.4" fill="#FFFFFF"/>
    <rect x="82" y="107.7" width="30" height="6.3" fill="#477050"/>
    <rect x="82" y="95" width="30" height="19" fill="none" stroke="#CBD5E1" stroke-width="0.8"/>

    <text x="149" y="103" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#1E1B4B" text-anchor="middle">UA–HU</text>
    <text x="149" y="115" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#4338CA" text-anchor="middle">NEW ERA</text>
    <text x="97" y="129" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#334155" text-anchor="middle">Zelenskyy &amp; Magyar • EU €45B</text>

    <rect x="6" y="141" width="182" height="20" rx="4" fill="#312E81"/>
    <text x="97" y="154.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">SAVASLEYKA HIT • UA-HU RESET</text>
  </g>`;
}

function renderSceneClimateHera(x: number, y: number): string {
  return `
  <g transform="translate(${x},${y})">
    <rect width="194" height="168" rx="8" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.5"/>
    <!-- Left Half: 6-Day >2.0C Streak Chart -->
    <rect x="8" y="8" width="92" height="128" rx="6" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1.2"/>
    <text x="54" y="22" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="900" fill="#9A3412" text-anchor="middle">6 DAYS &gt; +2.0°C</text>
    <!-- 6 Thermal Bars -->
    <rect x="15" y="56" width="10" height="54" rx="2" fill="#FB923C"/>
    <rect x="28" y="50" width="10" height="60" rx="2" fill="#F97316"/>
    <rect x="41" y="44" width="10" height="66" rx="2" fill="#EA580C"/>
    <rect x="54" y="36" width="10" height="74" rx="2" fill="#DC2626"/>
    <rect x="67" y="41" width="10" height="69" rx="2" fill="#EA580C"/>
    <rect x="80" y="46" width="10" height="64" rx="2" fill="#F97316"/>
    <!-- +2.0C Threshold Line -->
    <line x1="12" y1="64" x2="96" y2="64" stroke="#7F1D1D" stroke-width="1.6" stroke-dasharray="3 2"/>
    <text x="54" y="126" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="900" fill="#B91C1C" text-anchor="middle">PEAK +2.24°C</text>

    <!-- Right Half: ESA Hera & Asteroid Dimorphos -->
    <rect x="106" y="8" width="80" height="128" rx="6" fill="#0F172A"/>
    <text x="146" y="22" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800" fill="#38BDF8" text-anchor="middle">ESA HERA</text>
    <!-- Hera Probe -->
    <rect x="116" y="34" width="14" height="5" fill="#60A5FA"/>
    <rect x="131" y="32" width="10" height="9" rx="1.5" fill="#F8FAFC"/>
    <rect x="142" y="34" width="14" height="5" fill="#60A5FA"/>
    <!-- Scan Cone -->
    <polygon points="136,42 118,74 166,74" fill="#38BDF8" opacity="0.22"/>
    <!-- Asteroid Dimorphos with Stadium Crater -->
    <path d="M122,86 Q132,74 146,82 Q156,90 168,80 Q176,94 168,108 Q152,118 130,112 Q116,102 122,86 Z" fill="#94A3B8" stroke="#CBD5E1" stroke-width="1.2"/>
    <path d="M134,82 Q146,92 158,82" fill="none" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="118" cy="112" r="2.2" fill="#CBD5E1"/>
    <circle cx="172" cy="74" r="2" fill="#CBD5E1"/>
    <text x="146" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="800" fill="#E2E8F0" text-anchor="middle">DIMORPHOS</text>

    <rect x="6" y="141" width="182" height="20" rx="4" fill="#9A3412"/>
    <text x="97" y="154.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">6d &gt;2°C • HERA AT ASTEROID</text>
  </g>`;
}

function renderSceneDojStorm(x: number, y: number): string {
  return `
  <g transform="translate(${x},${y})">
    <rect width="194" height="168" rx="8" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.5"/>
    <!-- Left Card: DOJ $8B Anti-Scam Surge -->
    <rect x="8" y="8" width="86" height="128" rx="6" fill="#0F172A"/>
    <!-- Shield Icon -->
    <path d="M51,20 L73,28 L73,50 C73,66 51,76 51,76 C51,76 29,66 29,50 L29,28 Z" fill="#1E3A8A" stroke="#FACC15" stroke-width="2"/>
    <text x="51" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="900" fill="#FDE047" text-anchor="middle">$8B</text>
    <text x="51" y="96" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="900" fill="#FFFFFF" text-anchor="middle">DOJ SURGE</text>
    <text x="51" y="111" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#5EEAD4" text-anchor="middle">800+ CHARGED</text>
    <text x="51" y="126" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#CBD5E1" text-anchor="middle">400+ Cases</text>

    <!-- Right Card: NYC Storm Parade Postponed + Iowa 5t Blast -->
    <rect x="100" y="8" width="86" height="82" rx="6" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1.3"/>
    <!-- Storm Cloud & Wind + Balloon -->
    <path d="M116,42 A10,10 0 0,1 134,36 A12,12 0 0,1 156,40 A8,8 0 0,1 162,54 L116,54 Z" fill="#475569"/>
    <circle cx="164" cy="28" r="9" fill="#EF4444" stroke="#991B1B" stroke-width="1"/>
    <line x1="164" y1="37" x2="158" y2="50" stroke="#475569" stroke-width="1.2"/>
    <text x="143" y="70" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="900" fill="#1E3A8A" text-anchor="middle">NYC PARADE</text>
    <text x="143" y="83" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#DC2626" text-anchor="middle">MOVED -&gt; SAT</text>

    <!-- Bottom Right Pill: Iowa 5t Detonation -->
    <rect x="100" y="96" width="86" height="40" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.3"/>
    <text x="143" y="112" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="900" fill="#92400E" text-anchor="middle">IOWA ARMY</text>
    <text x="143" y="127" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#B45309" text-anchor="middle">5t Azide Blast</text>

    <rect x="6" y="141" width="182" height="20" rx="4" fill="#115E59"/>
    <text x="97" y="154.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">$8B SCAM BUST • PARADE MOVED</text>
  </g>`;
}

function wrapTwoLines(text: string, maxChars: number): readonly [string, string] {
  const words = text.trim().split(/\s+/);
  let first = '';
  let idx = 0;
  while (idx < words.length) {
    const candidate = first ? `${first} ${words[idx]}` : words[idx];
    if (candidate.length <= maxChars || first.length === 0) {
      first = candidate;
      idx++;
    } else {
      break;
    }
  }
  const second = words.slice(idx).join(' ');
  return [first, second];
}

function renderStoryCard(index: number, cardX: number, cardY: number): string {
  const story = STORIES[index];
  const pinNum = index + 1;
  const scenes = [
    renderSceneShenzhou,
    renderSceneHormuz,
    renderSceneTariffsMacro,
    renderSceneEurope,
    renderSceneClimateHera,
    renderSceneDojStorm
  ];
  const sceneSvg = scenes[index](cardX + 10, cardY + 38);

  const [hLine1, hLine2] = story.headlineLines;
  const [b1a, b1b] = wrapTwoLines(story.bullets[0], 35);
  const [b2a, b2b] = wrapTwoLines(story.bullets[1], 35);

  return `
  <g>
    <!-- Card Shadow & Container -->
    <rect x="${cardX + 2}" y="${cardY + 3}" width="488" height="216" rx="10" fill="#0F172A" opacity="0.08"/>
    <rect x="${cardX}" y="${cardY}" width="488" height="216" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <!-- Top Accent Bar -->
    <path d="M${cardX + 10},${cardY} L${cardX + 478},${cardY} A10,10 0 0,1 ${cardX + 488},${cardY + 10} L${cardX + 488},${cardY + 30} L${cardX},${cardY + 30} L${cardX},${cardY + 10} A10,10 0 0,1 ${cardX + 10},${cardY} Z" fill="${story.badgeColor}"/>
    <!-- Pin Circle -->
    <circle cx="${cardX + 20}" cy="${cardY + 15}" r="10" fill="#FFFFFF"/>
    <text x="${cardX + 20}" y="${cardY + 19}" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="900" fill="${story.badgeColor}" text-anchor="middle">${pinNum}</text>
    <!-- Region & Beat -->
    <text x="${cardX + 38}" y="${cardY + 19.5}" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800" fill="#FFFFFF" letter-spacing="0.5">${esc(story.region)}  |  ${esc(story.beat)}</text>
    <!-- Stat Pill -->
    <rect x="${cardX + 364}" y="${cardY + 5}" width="114" height="20" rx="10" fill="#0F172A" opacity="0.38"/>
    <text x="${cardX + 421}" y="${cardY + 19}" font-family="Segoe UI, Arial, sans-serif" font-size="11.2" font-weight="900" fill="#FEF08A" text-anchor="middle">${esc(story.statLabel)}</text>

    <!-- Bespoke Vector Scene -->
    ${sceneSvg}

    <!-- Right Editorial Text Column -->
    <text x="${cardX + 214}" y="${cardY + 60}" font-family="Georgia, 'Times New Roman', serif" font-size="18.8" font-weight="700" fill="#0F172A">${esc(hLine1)}</text>
    <text x="${cardX + 214}" y="${cardY + 83}" font-family="Georgia, 'Times New Roman', serif" font-size="18.8" font-weight="700" fill="#0F172A">${esc(hLine2)}</text>

    <line x1="${cardX + 214}" y1="${cardY + 95}" x2="${cardX + 476}" y2="${cardY + 95}" stroke="#E2E8F0" stroke-width="1.5"/>

    <!-- Fact Summary Bullets (Word-Wrapped Cleanly) -->
    <circle cx="${cardX + 219}" cy="${cardY + 112}" r="2.6" fill="${story.badgeColor}"/>
    <text x="${cardX + 227}" y="${cardY + 116}" font-family="Segoe UI, Arial, sans-serif" font-size="12.6" font-weight="600" fill="#1E293B">${esc(b1a)}</text>
    <text x="${cardX + 227}" y="${cardY + 133}" font-family="Segoe UI, Arial, sans-serif" font-size="12.6" font-weight="600" fill="#1E293B">${esc(b1b)}</text>

    <circle cx="${cardX + 219}" cy="${cardY + 153}" r="2.6" fill="${story.badgeColor}"/>
    <text x="${cardX + 227}" y="${cardY + 157}" font-family="Segoe UI, Arial, sans-serif" font-size="12.6" font-weight="600" fill="#334155">${esc(b2a)}</text>
    <text x="${cardX + 227}" y="${cardY + 174}" font-family="Segoe UI, Arial, sans-serif" font-size="12.6" font-weight="600" fill="#334155">${esc(b2b)}</text>

    <!-- Specific Wire Dateline Tag -->
    <rect x="${cardX + 214}" y="${cardY + 188}" width="262" height="19" rx="4" fill="#F1F5F9"/>
    <text x="${cardX + 345}" y="${cardY + 201}" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#475569" text-anchor="middle">${esc(story.dateline)}</text>
  </g>`;
}

function renderWorldMapAndBriefs(y: number): string {
  const mapX = 28;
  const mapY = y + 32;
  const mapW = 396;
  const mapH = 152;

  const pinElements: string[] = [];
  STORIES.forEach((s, idx) => {
    const [px, py] = projectLonLat(s.mapCoords[0], s.mapCoords[1], mapX, mapY, mapW, mapH);
    pinElements.push(`
      <circle cx="${px}" cy="${py}" r="9.5" fill="${s.badgeColor}" stroke="#FFFFFF" stroke-width="1.6"/>
      <text x="${px}" y="${py + 3.8}" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">${idx + 1}</text>
    `);
  });

  GLOBAL_BRIEFS.forEach((b) => {
    const [px, py] = projectLonLat(b.coords[0], b.coords[1], mapX, mapY, mapW, mapH);
    pinElements.push(`
      <circle cx="${px}" cy="${py}" r="9" fill="${b.color}" stroke="#FEF08A" stroke-width="1.4"/>
      <text x="${px}" y="${py + 3.5}" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">${esc(b.pin)}</text>
    `);
  });

  const briefRows = GLOBAL_BRIEFS.map((b, i) => {
    const ry = y + 36 + i * 38;
    return `
      <g>
        <rect x="440" y="${ry}" width="556" height="32" rx="6" fill="#1E293B" stroke="#334155" stroke-width="1"/>
        <circle cx="458" cy="${ry + 16}" r="10" fill="${b.color}"/>
        <text x="458" y="${ry + 20}" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">${esc(b.pin)}</text>
        <text x="476" y="${ry + 20.5}" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FCD34D">${esc(b.region)}:</text>
        <text x="598" y="${ry + 20.5}" font-family="Segoe UI, Arial, sans-serif" font-size="12.2" font-weight="600" fill="#F8FAFC">${esc(b.label)}</text>
      </g>
    `;
  }).join('');

  return `
  <g>
    <rect x="16" y="${y}" width="992" height="196" rx="10" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
    <text x="28" y="${y + 22}" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="900" fill="#38BDF8" letter-spacing="0.8">GLOBAL NEWS PIN LOCATOR (STORIES 1–10)</text>
    <text x="440" y="${y + 22}" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="900" fill="#F8FAFC" letter-spacing="0.8">AFRICA, ASIA &amp; LATIN AMERICA BRIEFINGS • 25 NOV 2026</text>

    <!-- Map Frame -->
    <rect x="${mapX}" y="${mapY}" width="${mapW}" height="${mapH}" rx="7" fill="#172554" stroke="#1E40AF" stroke-width="1.2"/>
    <!-- Equator & Graticules -->
    <line x1="${mapX}" y1="${mapY + 88}" x2="${mapX + mapW}" y2="${mapY + 88}" stroke="#1E3A8A" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="${mapX + 195}" y1="${mapY}" x2="${mapX + 195}" y2="${mapY + mapH}" stroke="#1E3A8A" stroke-width="1" stroke-dasharray="4 3"/>

    <!-- Simplified Continent Silhouettes -->
    <!-- North America -->
    <path d="M${mapX + 24},${mapY + 22} L${mapX + 108},${mapY + 18} L${mapX + 120},${mapY + 46} L${mapX + 94},${mapY + 74} L${mapX + 70},${mapY + 82} L${mapX + 42},${mapY + 56} Z" fill="#334155" stroke="#475569" stroke-width="0.9"/>
    <!-- South America -->
    <path d="M${mapX + 92},${mapY + 88} L${mapX + 134},${mapY + 94} L${mapX + 142},${mapY + 118} L${mapX + 116},${mapY + 146} L${mapX + 100},${mapY + 124} Z" fill="#334155" stroke="#475569" stroke-width="0.9"/>
    <!-- Europe -->
    <path d="M${mapX + 178},${mapY + 20} L${mapX + 236},${mapY + 16} L${mapX + 244},${mapY + 48} L${mapX + 184},${mapY + 52} Z" fill="#334155" stroke="#475569" stroke-width="0.9"/>
    <!-- Africa -->
    <path d="M${mapX + 174},${mapY + 56} L${mapX + 232},${mapY + 58} L${mapX + 246},${mapY + 92} L${mapX + 222},${mapY + 134} L${mapX + 196},${mapY + 132} L${mapX + 172},${mapY + 86} Z" fill="#334155" stroke="#475569" stroke-width="0.9"/>
    <!-- Asia -->
    <path d="M${mapX + 240},${mapY + 16} L${mapX + 368},${mapY + 22} L${mapX + 374},${mapY + 68} L${mapX + 332},${mapY + 92} L${mapX + 258},${mapY + 82} L${mapX + 244},${mapY + 50} Z" fill="#334155" stroke="#475569" stroke-width="0.9"/>
    <!-- Australia -->
    <path d="M${mapX + 326},${mapY + 108} L${mapX + 376},${mapY + 108} L${mapX + 378},${mapY + 138} L${mapX + 332},${mapY + 138} Z" fill="#334155" stroke="#475569" stroke-width="0.9"/>

    ${pinElements.join('')}
    ${briefRows}
  </g>`;
}

export function buildBroadsheetSvg(): string {
  const cards = [
    renderStoryCard(0, 16, 126),
    renderStoryCard(1, 520, 126),
    renderStoryCard(2, 16, 352),
    renderStoryCard(3, 520, 352),
    renderStoryCard(4, 16, 578),
    renderStoryCard(5, 520, 578)
  ].join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <!-- Archival Newsprint Background -->
  <rect width="1024" height="1024" fill="#F4F1EA"/>
  <rect x="8" y="8" width="1008" height="1008" rx="12" fill="none" stroke="#CBD5E1" stroke-width="1.5"/>

  <!-- Masthead -->
  <rect x="16" y="14" width="992" height="102" rx="10" fill="#0F172A"/>
  <rect x="16" y="14" width="992" height="6" rx="3" fill="#DC2626"/>
  <text x="32" y="37" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800" fill="#94A3B8" letter-spacing="1.2">THE WORLD IN ONE IMAGE  •  GLOBAL DAILY BROADSHEET</text>
  <text x="992" y="37" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800" fill="#FCD34D" text-anchor="end" letter-spacing="1">6 CONTINENTS  •  10 VERIFIED STORIES</text>

  <text x="512" y="77" font-family="Georgia, 'Times New Roman', serif" font-size="37" font-weight="700" fill="#FFFFFF" text-anchor="middle" letter-spacing="1.2">${esc(EDITION_DATE)}</text>

  <rect x="30" y="88" width="964" height="21" rx="4" fill="#1E293B"/>
  <text x="512" y="103" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="800" fill="#E2E8F0" text-anchor="middle" letter-spacing="0.4">SHENZHOU-24 1ST PK ASTRONAUT  •  HORMUZ TANKERS &amp; SAUDI DRONES  •  US 20% TARIFFS &amp; AU 4.9% CPI  •  EARTH 6 DAYS &gt;2°C</text>

  <!-- 6 Illustrated Story Cards -->
  ${cards}

  <!-- Bottom World Map & Global South Briefings -->
  ${renderWorldMapAndBriefs(808)}
</svg>`;
}
