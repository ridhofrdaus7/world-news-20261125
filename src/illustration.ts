import {
  EDITION_DATE,
  FEATURE_STORIES,
  REGIONAL_BLOCKS,
  SCOREBOARD_METRICS,
  UTC_TIMELINE
} from './stories.ts';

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

// 8 Bespoke Compact Vector Scenes (each 229 x 98 px)

function sceneTariffs(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1"/>
    <text x="114.5" y="15" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#78350F" text-anchor="middle">USTR SEC. 301 TARIFF TARGETS</text>
    <rect x="10" y="22" width="48" height="52" rx="4" fill="#991B1B"/>
    <text x="34" y="45" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">25%</text>
    <text x="34" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">INDIA</text>
    <rect x="64" y="28" width="48" height="46" rx="4" fill="#DC2626"/>
    <text x="88" y="49" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">20%</text>
    <text x="88" y="65" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">CHINA</text>
    <rect x="118" y="34" width="54" height="40" rx="4" fill="#D97706"/>
    <text x="145" y="53" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">~15%</text>
    <text x="145" y="67" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#FEF3C7" text-anchor="middle">EU•JP•KR</text>
    <rect x="178" y="42" width="42" height="32" rx="4" fill="#059669"/>
    <text x="199" y="57" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">USMCA</text>
    <text x="199" y="68" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="800" fill="#D1FAE5" text-anchor="middle">MX SAFE</text>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#78350F"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FEF3C7" text-anchor="middle">14+ PARTNERS • OVERCAPACITY PROBE</text>
  `;
}

function sceneKospi(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#0F172A"/>
    <line x1="12" y1="26" x2="146" y2="26" stroke="#334155" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="14" y="21" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#94A3B8">KOSPI 5,000 LINE</text>
    <polyline points="14,24 42,28 66,42 94,54 120,66 142,74" fill="none" stroke="#EF4444" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="14,24 42,28 66,42 94,54 120,66 142,74 142,84 14,84" fill="#EF4444" opacity="0.22"/>
    <circle cx="142" cy="74" r="4" fill="#FCA5A5" stroke="#EF4444" stroke-width="1.5"/>
    <text x="76" y="74" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="900" fill="#F87171" text-anchor="middle">-6.16%</text>
    <text x="76" y="88" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FECACA" text-anchor="middle">CLOSE 4,697.51 • SIDECAR</text>
    <rect x="150" y="10" width="71" height="24" rx="4" fill="#7F1D1D"/>
    <text x="185.5" y="21" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#FECACA" text-anchor="middle">SAMSUNG</text>
    <text x="185.5" y="31" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">-11.1%</text>
    <rect x="150" y="38" width="71" height="24" rx="4" fill="#991B1B"/>
    <text x="185.5" y="49" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#FECACA" text-anchor="middle">TAIEX</text>
    <text x="185.5" y="59" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">-4.80%</text>
    <rect x="150" y="66" width="71" height="24" rx="4" fill="#B45309"/>
    <text x="185.5" y="77" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#FEF3C7" text-anchor="middle">NIKKEI</text>
    <text x="185.5" y="87" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">-2.78%</text>
  `;
}

function sceneShenzhou(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#091533"/>
    <path d="M0,80 Q114,58 229,80 L229,98 L0,98 Z" fill="#0284C7"/>
    <path d="M0,80 Q114,58 229,80" fill="none" stroke="#7DD3FC" stroke-width="2"/>
    <circle cx="24" cy="14" r="1.2" fill="#FFFFFF"/>
    <circle cx="110" cy="16" r="1.4" fill="#BAE6FD"/>
    <circle cx="198" cy="14" r="1.2" fill="#FDE68A"/>
    <!-- CN + PK Flags -->
    <rect x="8" y="8" width="30" height="16" rx="2.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="0.9"/>
    <text x="23" y="19" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#FACC15" text-anchor="middle">★CN</text>
    <rect x="42" y="8" width="32" height="16" rx="2.5" fill="#15803D" stroke="#FFFFFF" stroke-width="0.9"/>
    <rect x="42" y="8" width="6" height="16" rx="1.5" fill="#FFFFFF"/>
    <text x="61" y="19" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">PK</text>
    <!-- Shenzhou-24 -->
    <g transform="translate(64,48) rotate(-14)">
      <polygon points="-24,-3 -13,0 -24,3" fill="#F97316"/>
      <rect x="-8" y="-18" width="8" height="12" fill="#38BDF8"/>
      <rect x="-8" y="6" width="8" height="12" fill="#38BDF8"/>
      <rect x="-13" y="-5" width="24" height="10" rx="2.5" fill="#F8FAFC"/>
    </g>
    <line x1="84" y1="45" x2="128" y2="39" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4 2"/>
    <!-- Tiangong -->
    <g transform="translate(160,38)">
      <rect x="-5" y="-25" width="10" height="19" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.7"/>
      <rect x="-5" y="10" width="10" height="19" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.7"/>
      <rect x="20" y="-20" width="8" height="15" fill="#D97706"/>
      <rect x="20" y="9" width="8" height="15" fill="#D97706"/>
      <rect x="-24" y="-5" width="60" height="12" rx="3" fill="#E2E8F0"/>
      <rect x="-2" y="-2.5" width="16" height="7" rx="1" fill="#38BDF8"/>
    </g>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#0F172A" opacity="0.9"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#F8FAFC" text-anchor="middle">SHENZHOU-24 -&gt; TIANGONG • 1ST PK CREW</text>
  `;
}

function sceneHormuz(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#0C4A6E"/>
    <path d="M0,0 L229,0 L229,34 Q168,42 134,26 Q98,40 48,26 L0,20 Z" fill="#D6CFC2"/>
    <path d="M0,58 Q56,58 94,48 Q116,40 132,54 Q146,72 184,84 L184,98 L0,98 Z" fill="#E5DEC9"/>
    <text x="184" y="17" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#334155" text-anchor="middle">IRAN</text>
    <text x="52" y="74" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#334155" text-anchor="middle">RAS TANURA</text>
    <!-- Tanker 1 & 2 burning -->
    <g transform="translate(132,38)">
      <polygon points="-18,5 16,5 21,0 -14,0" fill="#1E293B"/>
      <path d="M0,-1 C-4,-12 4,-15 3,-21 C10,-16 14,-9 9,-1 Z" fill="#EF4444"/>
      <path d="M3,-2 C1,-8 5,-11 4,-15 C8,-11 10,-7 7,-2 Z" fill="#FACC15"/>
      <circle cx="20" cy="6" r="3.8" fill="#0F172A" stroke="#F87171" stroke-width="1"/>
    </g>
    <g transform="translate(182,53) scale(0.82)">
      <polygon points="-18,5 16,5 21,0 -14,0" fill="#1E293B"/>
      <path d="M0,-1 C-4,-11 4,-14 3,-20 C9,-15 13,-8 8,-1 Z" fill="#F97316"/>
    </g>
    <!-- Intercept arcs -->
    <path d="M40,62 Q52,40 72,34" fill="none" stroke="#FACC15" stroke-width="1.6" stroke-dasharray="3 2"/>
    <path d="M44,62 Q64,46 86,44" fill="none" stroke="#FACC15" stroke-width="1.6" stroke-dasharray="3 2"/>
    <circle cx="72" cy="34" r="4" fill="#FEF08A" stroke="#EF4444" stroke-width="1.3"/>
    <circle cx="86" cy="44" r="3.8" fill="#FEF08A" stroke="#EF4444" stroke-width="1.3"/>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#7F1D1D"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">2 MINED TANKERS • 4 DRONES • HODEIDAH</text>
  `;
}

function sceneOfgemMacro(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1"/>
    <!-- Left: UK Ofgem Energy Cap Jump -->
    <rect x="8" y="8" width="110" height="66" rx="5" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1"/>
    <text x="63" y="20" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#9A3412" text-anchor="middle">UK OFGEM CAP (+26%)</text>
    <rect x="18" y="42" width="32" height="26" rx="3" fill="#94A3B8"/>
    <text x="34" y="58" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">£1,723</text>
    <path d="M54,50 L68,38" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrow)"/>
    <rect x="70" y="26" width="38" height="42" rx="3" fill="#DC2626"/>
    <text x="89" y="46" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">£2,166</text>
    <text x="89" y="61" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">JAN '27</text>
    <!-- Right: Macro Gauges -->
    <rect x="124" y="8" width="97" height="30" rx="4" fill="#FEF2F2" stroke="#EF4444" stroke-width="1"/>
    <text x="172.5" y="19" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" font-weight="800" fill="#991B1B" text-anchor="middle">AU OCT CPI (ABS)</text>
    <text x="172.5" y="33" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="900" fill="#B91C1C" text-anchor="middle">4.9% ▲</text>
    <rect x="124" y="44" width="97" height="30" rx="4" fill="#ECFDF5" stroke="#10B981" stroke-width="1"/>
    <text x="172.5" y="55" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" font-weight="800" fill="#065F46" text-anchor="middle">US Q3 GDP / CPI</text>
    <text x="172.5" y="69" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="900" fill="#047857" text-anchor="middle">+4.3% / 3.8%</text>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#9A3412"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">ENERGY SHOCK • STICKY INFLATION</text>
  `;
}

function sceneUkraine(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1"/>
    <!-- Left Radar -->
    <rect x="8" y="8" width="106" height="66" rx="5" fill="#1E1B4B"/>
    <circle cx="36" cy="40" r="20" fill="none" stroke="#4338CA" stroke-width="1"/>
    <circle cx="36" cy="40" r="10" fill="none" stroke="#6366F1" stroke-width="1"/>
    <polygon points="28,41 38,35 46,40 38,45" fill="#94A3B8"/>
    <circle cx="37" cy="40" r="6" fill="none" stroke="#EF4444" stroke-width="1.8"/>
    <line x1="14" y1="54" x2="34" y2="42" stroke="#F97316" stroke-width="1.8" stroke-dasharray="3 2"/>
    <text x="84" y="28" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="900" fill="#FFFFFF" text-anchor="middle">SAVASLEYKA</text>
    <text x="84" y="42" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FCA5A5" text-anchor="middle">MiG-31/Su-34</text>
    <text x="84" y="58" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#FCD34D" text-anchor="middle">112 DRONES</text>
    <!-- Right UA-HU Reset -->
    <rect x="119" y="8" width="102" height="66" rx="5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1"/>
    <rect x="128" y="16" width="28" height="9" fill="#0057B7"/>
    <rect x="128" y="25" width="28" height="9" fill="#FFD700"/>
    <circle cx="170" cy="25" r="8" fill="#4338CA"/>
    <path d="M166,25 L174,25 M170,21 L170,29" stroke="#FFFFFF" stroke-width="1.8"/>
    <rect x="184" y="16" width="28" height="6" fill="#CE2939"/>
    <rect x="184" y="22" width="28" height="6" fill="#FFFFFF"/>
    <rect x="184" y="28" width="28" height="6" fill="#477050"/>
    <text x="170" y="48" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#1E1B4B" text-anchor="middle">UA–HU NEW ERA</text>
    <text x="170" y="61" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#4338CA" text-anchor="middle">Zelenskyy • Magyar</text>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#312E81"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">AIRBASE STRIKE • ZAKARPATTIA RESET</text>
  `;
}

function sceneClimateHera(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1"/>
    <!-- Left 6-Day >2.0C Chart -->
    <rect x="8" y="8" width="112" height="66" rx="5" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1"/>
    <text x="64" y="19" font-family="Segoe UI, Arial, sans-serif" font-size="7.6" font-weight="900" fill="#9A3412" text-anchor="middle">6d &gt; +2.0°C • PEAK 2.24</text>
    <rect x="16" y="40" width="12" height="28" rx="2" fill="#FB923C"/>
    <rect x="32" y="36" width="12" height="32" rx="2" fill="#F97316"/>
    <rect x="48" y="32" width="12" height="36" rx="2" fill="#EA580C"/>
    <rect x="64" y="26" width="12" height="42" rx="2" fill="#DC2626"/>
    <rect x="80" y="30" width="12" height="38" rx="2" fill="#EA580C"/>
    <rect x="96" y="34" width="12" height="34" rx="2" fill="#F97316"/>
    <line x1="12" y1="45" x2="114" y2="45" stroke="#7F1D1D" stroke-width="1.3" stroke-dasharray="3 2"/>
    <!-- Right ESA Hera -->
    <rect x="126" y="8" width="95" height="66" rx="5" fill="#0F172A"/>
    <text x="173.5" y="18" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="800" fill="#38BDF8" text-anchor="middle">ESA HERA</text>
    <rect x="150" y="24" width="12" height="4" fill="#60A5FA"/>
    <rect x="163" y="22" width="9" height="8" rx="1" fill="#F8FAFC"/>
    <rect x="173" y="24" width="12" height="4" fill="#60A5FA"/>
    <polygon points="168,30 152,50 192,50" fill="#38BDF8" opacity="0.22"/>
    <path d="M152,56 Q162,48 174,53 Q184,58 194,52 Q200,60 192,68 Q174,73 156,69 Z" fill="#94A3B8" stroke="#CBD5E1" stroke-width="1"/>
    <path d="M164,53 Q174,60 184,53" fill="none" stroke="#1E293B" stroke-width="2"/>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#9A3412"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">RECORD HEAT STREAK • DART CRATER</text>
  `;
}

function sceneDojStorm(): string {
  return `
    <rect width="229" height="98" rx="6" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1"/>
    <!-- Left DOJ Shield -->
    <rect x="8" y="8" width="104" height="66" rx="5" fill="#0F172A"/>
    <path d="M40,14 L58,20 L58,36 C58,48 40,56 40,56 C40,56 22,48 22,36 L22,20 Z" fill="#1E3A8A" stroke="#FACC15" stroke-width="1.6"/>
    <text x="40" y="39" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="900" fill="#FDE047" text-anchor="middle">$8B</text>
    <text x="86" y="28" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">DOJ</text>
    <text x="86" y="41" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#5EEAD4" text-anchor="middle">800+</text>
    <text x="86" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#CBD5E1" text-anchor="middle">CHARGED</text>
    <text x="60" y="69" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="800" fill="#94A3B8" text-anchor="middle">400+ SCAM CASES</text>
    <!-- Right NYC Storm Parade -->
    <rect x="118" y="8" width="103" height="66" rx="5" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1"/>
    <path d="M134,34 A9,9 0 0,1 150,28 A11,11 0 0,1 170,32 A7,7 0 0,1 175,44 L134,44 Z" fill="#475569"/>
    <circle cx="192" cy="24" r="9" fill="#EF4444" stroke="#991B1B" stroke-width="1"/>
    <line x1="192" y1="33" x2="186" y2="44" stroke="#475569" stroke-width="1.2"/>
    <text x="169.5" y="57" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#1E3A8A" text-anchor="middle">NYC MACY PARADE</text>
    <text x="169.5" y="68" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#DC2626" text-anchor="middle">MOVED -&gt; SAT</text>
    <rect x="8" y="79" width="213" height="14" rx="3" fill="#115E59"/>
    <text x="114.5" y="89" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">ANTI-SCAM SURGE • STORM DISRUPTION</text>
  `;
}

function renderFeatureCard(index: number, cx: number, cy: number): string {
  const s = FEATURE_STORIES[index];
  const sceneRenderers = [
    sceneTariffs,
    sceneKospi,
    sceneShenzhou,
    sceneHormuz,
    sceneOfgemMacro,
    sceneUkraine,
    sceneClimateHera,
    sceneDojStorm
  ];
  const cardW = 245;
  const cardH = 220;

  return `
  <g>
    <rect x="${cx + 1.5}" y="${cy + 2}" width="${cardW}" height="${cardH}" rx="8" fill="#0F172A" opacity="0.07"/>
    <rect x="${cx}" y="${cy}" width="${cardW}" height="${cardH}" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
    <!-- Header Band -->
    <path d="M${cx + 8},${cy} L${cx + cardW - 8},${cy} A8,8 0 0,1 ${cx + cardW},${cy + 8} L${cx + cardW},${cy + 24} L${cx},${cy + 24} L${cx},${cy + 8} A8,8 0 0,1 ${cx + 8},${cy} Z" fill="${s.badgeColor}"/>
    <circle cx="${cx + 14}" cy="${cy + 12}" r="8" fill="#FFFFFF"/>
    <text x="${cx + 14}" y="${cy + 15.5}" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="900" fill="${s.badgeColor}" text-anchor="middle">${s.pin}</text>
    <text x="${cx + 27}" y="${cy + 15.5}" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.4">${esc(s.region)}</text>
    <rect x="${cx + cardW - 76}" y="${cy + 4}" width="70" height="16" rx="8" fill="#0F172A" opacity="0.38"/>
    <text x="${cx + cardW - 41}" y="${cy + 15}" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="900" fill="#FEF08A" text-anchor="middle">${esc(s.statLabel)}</text>

    <!-- Vector Illustration -->
    <g transform="translate(${cx + 8},${cy + 29})">
      ${sceneRenderers[index]()}
    </g>

    <!-- Headline -->
    <text x="${cx + 10}" y="${cy + 145}" font-family="Georgia, 'Times New Roman', serif" font-size="14.2" font-weight="700" fill="#0F172A">${esc(s.headlineLines[0])}</text>
    <text x="${cx + 10}" y="${cy + 162}" font-family="Georgia, 'Times New Roman', serif" font-size="14.2" font-weight="700" fill="#0F172A">${esc(s.headlineLines[1])}</text>

    <!-- Concise Details -->
    <text x="${cx + 10}" y="${cy + 179}" font-family="Segoe UI, Arial, sans-serif" font-size="10.6" font-weight="600" fill="#334155">${esc(s.detailLines[0])}</text>
    <text x="${cx + 10}" y="${cy + 193}" font-family="Segoe UI, Arial, sans-serif" font-size="10.6" font-weight="600" fill="#334155">${esc(s.detailLines[1])}</text>

    <!-- Source Strip -->
    <line x1="${cx + 10}" y1="${cy + 201}" x2="${cx + cardW - 10}" y2="${cy + 201}" stroke="#E2E8F0" stroke-width="1"/>
    <text x="${cx + 10}" y="${cy + 213}" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="800" fill="#64748B">25 NOV 2026</text>
    <text x="${cx + cardW - 10}" y="${cy + 213}" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="800" fill="${s.badgeColor}" text-anchor="end">${esc(s.sourceTag)}</text>
  </g>`;
}

function renderLeftMapAndScoreboard(y: number): string {
  const boxX = 10;
  const boxW = 336;
  const mapX = boxX + 10;
  const mapY = y + 28;
  const mapW = 316;
  const mapH = 158;

  const pins: string[] = [];
  for (const s of FEATURE_STORIES) {
    const [px, py] = projectLonLat(s.mapCoords[0], s.mapCoords[1], mapX, mapY, mapW, mapH);
    pins.push(`
      <circle cx="${px}" cy="${py}" r="7.5" fill="${s.badgeColor}" stroke="#FFFFFF" stroke-width="1.3"/>
      <text x="${px}" y="${py + 3}" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">${s.pin}</text>
    `);
  }

  for (const block of REGIONAL_BLOCKS) {
    for (const item of block.items) {
      if (!item.coords) continue;
      const [px, py] = projectLonLat(item.coords[0], item.coords[1], mapX, mapY, mapW, mapH);
      pins.push(`
        <circle cx="${px}" cy="${py}" r="6" fill="${block.color}" stroke="#FEF08A" stroke-width="1"/>
        <text x="${px}" y="${py + 2.5}" font-family="Segoe UI, Arial, sans-serif" font-size="7" font-weight="900" fill="#FFFFFF" text-anchor="middle">${esc(item.pin)}</text>
      `);
    }
  }

  const metricsHtml = SCOREBOARD_METRICS.map((m, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const mx = boxX + 10 + col * 80;
    const my = y + 226 + row * 46;
    return `
      <rect x="${mx}" y="${my}" width="75" height="40" rx="5" fill="#1E293B" stroke="#334155" stroke-width="1"/>
      <text x="${mx + 37.5}" y="${my + 14}" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800" fill="#94A3B8" text-anchor="middle">${esc(m.label)}</text>
      <text x="${mx + 37.5}" y="${my + 31}" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="900" fill="${m.color}" text-anchor="middle">${esc(m.value)}</text>
    `;
  }).join('');

  return `
  <g>
    <rect x="${boxX}" y="${y}" width="${boxW}" height="432" rx="9" fill="#0F172A" stroke="#334155" stroke-width="1.2"/>
    <text x="${boxX + 12}" y="${y + 20}" font-family="Segoe UI, Arial, sans-serif" font-size="10.8" font-weight="900" fill="#38BDF8" letter-spacing="0.6">GLOBAL PIN MAP • 8 REGIONS (1–8, A–X)</text>

    <!-- Map Canvas -->
    <rect x="${mapX}" y="${mapY}" width="${mapW}" height="${mapH}" rx="6" fill="#172554" stroke="#1E40AF" stroke-width="1"/>
    <line x1="${mapX}" y1="${mapY + 91}" x2="${mapX + mapW}" y2="${mapY + 91}" stroke="#1E3A8A" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="${mapX + 156}" y1="${mapY}" x2="${mapX + 156}" y2="${mapY + mapH}" stroke="#1E3A8A" stroke-width="1" stroke-dasharray="3 3"/>

    <!-- Continents -->
    <path d="M${mapX + 18},${mapY + 20} L${mapX + 88},${mapY + 18} L${mapX + 96},${mapY + 48} L${mapX + 74},${mapY + 76} L${mapX + 54},${mapY + 84} L${mapX + 34},${mapY + 58} Z" fill="#334155"/>
    <path d="M${mapX + 74},${mapY + 90} L${mapX + 108},${mapY + 96} L${mapX + 114},${mapY + 120} L${mapX + 94},${mapY + 150} L${mapX + 80},${mapY + 128} Z" fill="#334155"/>
    <path d="M${mapX + 142},${mapY + 20} L${mapX + 188},${mapY + 16} L${mapX + 195},${mapY + 50} L${mapX + 147},${mapY + 54} Z" fill="#334155"/>
    <path d="M${mapX + 140},${mapY + 58} L${mapX + 186},${mapY + 60} L${mapX + 197},${mapY + 95} L${mapX + 178},${mapY + 138} L${mapX + 156},${mapY + 136} L${mapX + 138},${mapY + 88} Z" fill="#334155"/>
    <path d="M${mapX + 192},${mapY + 16} L${mapX + 294},${mapY + 22} L${mapX + 299},${mapY + 70} L${mapX + 266},${mapY + 96} L${mapX + 206},${mapY + 84} L${mapX + 195},${mapY + 52} Z" fill="#334155"/>
    <path d="M${mapX + 260},${mapY + 112} L${mapX + 302},${mapY + 112} L${mapX + 304},${mapY + 144} L${mapX + 266},${mapY + 144} Z" fill="#334155"/>

    ${pins.join('')}

    <!-- Scoreboard Title -->
    <text x="${boxX + 12}" y="${y + 214}" font-family="Segoe UI, Arial, sans-serif" font-size="10.8" font-weight="900" fill="#FCD34D" letter-spacing="0.6">KEY NUMBERS OF 25 NOVEMBER 2026</text>
    ${metricsHtml}

    <!-- Why It Matters / Editorial Verification Box -->
    <rect x="${boxX + 10}" y="${y + 324}" width="${boxW - 20}" height="98" rx="6" fill="#1E293B" stroke="#334155" stroke-width="1"/>
    <text x="${boxX + 20}" y="${y + 342}" font-family="Segoe UI, Arial, sans-serif" font-size="9.8" font-weight="900" fill="#38BDF8">WHY 25 NOV 2026 MATTERS</text>
    <text x="${boxX + 20}" y="${y + 358}" font-family="Segoe UI, Arial, sans-serif" font-size="9.8" font-weight="600" fill="#E2E8F0">• Trade &amp; AI shock: US 14-nation tariffs collide</text>
    <text x="${boxX + 28}" y="${y + 371}" font-family="Segoe UI, Arial, sans-serif" font-size="9.8" font-weight="600" fill="#E2E8F0">with Asian chip rout &amp; Gulf energy inflation.</text>
    <text x="${boxX + 20}" y="${y + 387}" font-family="Segoe UI, Arial, sans-serif" font-size="9.8" font-weight="600" fill="#E2E8F0">• Space &amp; climate milestones: 1st PK astronaut</text>
    <text x="${boxX + 28}" y="${y + 400}" font-family="Segoe UI, Arial, sans-serif" font-size="9.8" font-weight="600" fill="#E2E8F0">on Tiangong, Hera at Dimorphos, 6d &gt;+2°C.</text>
    <text x="${boxX + 20}" y="${y + 415}" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="800" fill="#94A3B8">ALL 32 DISPATCHES DATED 25 NOV 2026 • WIRE-VERIFIED</text>
  </g>`;
}

function renderRegionalMatrix(y: number): string {
  const startX = 354;
  const colW = 326;
  const gapX = 8;
  const blockH = 138;
  const gapY = 9;

  return REGIONAL_BLOCKS.map((block, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = startX + col * (colW + gapX);
    const by = y + row * (blockH + gapY);

    const rowsHtml = block.items.map((item, j) => {
      const ry = by + 30 + j * 26.5;
      return `
        <g>
          <rect x="${bx + 8}" y="${ry}" width="16" height="16" rx="4" fill="${block.color}"/>
          <text x="${bx + 16}" y="${ry + 11.5}" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="900" fill="#FFFFFF" text-anchor="middle">${esc(item.pin)}</text>
          <text x="${bx + 29}" y="${ry + 11.5}" font-family="Segoe UI, Arial, sans-serif" font-size="10.4" font-weight="600" fill="#0F172A">${esc(item.text)}</text>
          <text x="${bx + colW - 8}" y="${ry + 11.5}" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" font-weight="800" fill="#64748B" text-anchor="end">${esc(item.source)}</text>
        </g>
      `;
    }).join('');

    return `
      <g>
        <rect x="${bx}" y="${by}" width="${colW}" height="${blockH}" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
        <path d="M${bx + 8},${by} L${bx + colW - 8},${by} A8,8 0 0,1 ${bx + colW},${by + 8} L${bx + colW},${by + 23} L${bx},${by + 23} L${bx},${by + 8} A8,8 0 0,1 ${bx + 8},${by} Z" fill="${block.color}"/>
        <text x="${bx + 10}" y="${by + 15.5}" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="900" fill="#FFFFFF" letter-spacing="0.6">${esc(block.region)}</text>
        <text x="${bx + colW - 10}" y="${by + 15.5}" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#FEF08A" text-anchor="end">4 STORIES</text>
        ${rowsHtml}
      </g>
    `;
  }).join('');
}

export function buildBroadsheetSvg(): string {
  const timelineHtml = UTC_TIMELINE.map((ev, i) => {
    const tx = 18 + i * 124;
    return `
      <g>
        <rect x="${tx}" y="82" width="119" height="24" rx="4" fill="#1E293B" stroke="#334155" stroke-width="0.9"/>
        <rect x="${tx}" y="82" width="4" height="24" rx="2" fill="${ev.color}"/>
        <text x="${tx + 10}" y="92" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" font-weight="900" fill="#94A3B8">${esc(ev.utc)} UTC</text>
        <text x="${tx + 10}" y="102.5" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800" fill="#F8FAFC">${esc(ev.label)}</text>
      </g>
    `;
  }).join('');

  const featureCardsHtml = FEATURE_STORIES.map((_, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const cx = 10 + col * 253;
    const cy = 122 + row * 228;
    return renderFeatureCard(idx, cx, cy);
  }).join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" fill="#F3EFE6"/>

  <!-- Masthead + 24h UTC Timeline -->
  <rect x="10" y="10" width="1004" height="104" rx="9" fill="#0B132B"/>
  <rect x="10" y="10" width="1004" height="5" rx="2.5" fill="#DC2626"/>
  <text x="22" y="31" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="800" fill="#94A3B8" letter-spacing="1">THE WORLD IN ONE IMAGE  •  GLOBAL DAILY BROADSHEET</text>
  <text x="1002" y="31" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="800" fill="#FCD34D" text-anchor="end" letter-spacing="0.8">32 DATED STORIES • 8 REGIONS • 8 DRAWN SCENES</text>

  <text x="512" y="69" font-family="Georgia, 'Times New Roman', serif" font-size="38" font-weight="700" fill="#FFFFFF" text-anchor="middle" letter-spacing="1.2">${esc(EDITION_DATE)}</text>

  <!-- 24h UTC Timeline Strip -->
  ${timelineHtml}

  <!-- 8 Illustrated Feature Cards (4 x 2 Grid) -->
  ${featureCardsHtml}

  <!-- Bottom Tier: World Map + Macro Scoreboard (Left) & 6 Regional Wire Blocks (Right) -->
  ${renderLeftMapAndScoreboard(580)}
  ${renderRegionalMatrix(580)}
</svg>`;
}
