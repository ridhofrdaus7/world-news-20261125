export interface NewsStory {
  readonly id: string;
  readonly region: string;
  readonly beat: string;
  readonly badgeColor: string;
  readonly headlineLines: readonly [string, string];
  readonly statLabel: string;
  readonly bullets: readonly [string, string];
  readonly dateline: string;
  readonly mapCoords: readonly [number, number]; // [lon, lat]
}

export const EDITION_DATE = 'WEDNESDAY, 25 NOVEMBER 2026';

export const STORIES: readonly NewsStory[] = [
  {
    id: 'shenzhou-24',
    region: 'ASIA • SPACE',
    beat: 'SPACEFLIGHT',
    badgeColor: '#1D4ED8',
    headlineLines: [
      'Shenzhou-24 Docks With',
      'First Pakistani Astronaut'
    ],
    statLabel: '3.5h DOCK',
    bullets: [
      'China launches Shenzhou-24 from Jiuquan; crew docks in 3.5h.',
      'Muhammad Zeeshan Ali boards Tiangong as first foreign visitor.'
    ],
    dateline: 'JIUQUAN & TIANGONG ORBIT • 25 NOV 2026',
    mapCoords: [99.9, 40.9]
  },
  {
    id: 'hormuz-saudi',
    region: 'MIDDLE EAST',
    beat: 'ENERGY & SECURITY',
    badgeColor: '#B91C1C',
    headlineLines: [
      'Hormuz Tankers Hit Mines;',
      'Saudi Downs Four Drones'
    ],
    statLabel: '2 TANKERS',
    bullets: [
      'Two oil tankers catch fire after striking mines in Hormuz.',
      'Saudi defenses intercept 4 drones targeting Ras Tanura oil hub.'
    ],
    dateline: 'STRAIT OF HORMUZ & RAS TANURA • 25 NOV 2026',
    mapCoords: [56.3, 26.2]
  },
  {
    id: 'us-tariffs-macro',
    region: 'GLOBAL ECONOMY',
    beat: 'TRADE & INFLATION',
    badgeColor: '#B45309',
    headlineLines: [
      'US Plans 20% Tariffs;',
      'US GDP 4.3% & AU CPI 4.9%'
    ],
    statLabel: 'UP TO 20%',
    bullets: [
      'US proposes tariffs on China (20%), EU, Japan, Korea & 12 more.',
      'US Q3 GDP revised to 4.3% while Australia Oct CPI jumps to 4.9%.'
    ],
    dateline: 'WASHINGTON, BRUSSELS & SYDNEY • 25 NOV 2026',
    mapCoords: [149.1, -33.9]
  },
  {
    id: 'ukraine-europe',
    region: 'EUROPE',
    beat: 'WAR & DIPLOMACY',
    badgeColor: '#4338CA',
    headlineLines: [
      'Savasleyka Airbase Hit;',
      'Zelenskyy & Magyar Meet'
    ],
    statLabel: '112 DRONES',
    bullets: [
      'Ukraine hits Russian MiG-31/Su-34 base amid 112-drone barrage.',
      'Zelenskyy & Hungarian PM Peter Magyar hail new bilateral era.'
    ],
    dateline: 'NIZHNY NOVGOROD & ZAKARPATTIA • 25 NOV 2026',
    mapCoords: [43.5, 56.0]
  },
  {
    id: 'climate-hera',
    region: 'EARTH & SPACE',
    beat: 'CLIMATE & SCIENCE',
    badgeColor: '#C2410C',
    headlineLines: [
      'Earth 6 Days Above +2°C;',
      'ESA Hera Sees Dimorphos'
    ],
    statLabel: '+2.24°C',
    bullets: [
      'Global heat logs first 6-day streak >2°C (peaking at +2.24°C).',
      'ESA Hera reveals stadium crater on tumbling asteroid Dimorphos.'
    ],
    dateline: 'GLOBAL CLIMATE & DEEP SPACE • 25 NOV 2026',
    mapCoords: [8.6, 49.9]
  },
  {
    id: 'doj-storms',
    region: 'AMERICAS',
    beat: 'LAW & WEATHER',
    badgeColor: '#0F766E',
    headlineLines: [
      'DOJ $8B Scam Crackdown;',
      'Storm Moves NYC Parade'
    ],
    statLabel: '800+ CHARGED',
    bullets: [
      'US charges 800+ suspects in $8B scam surge; blasts 5t lead azide.',
      'Storm shifts NYC Macy Parade to Saturday; swells shut Peru ports.'
    ],
    dateline: 'WASHINGTON, IOWA & NEW YORK • 25 NOV 2026',
    mapCoords: [-76.0, 39.5]
  }
];

export interface GlobalBrief {
  readonly pin: string;
  readonly region: string;
  readonly label: string;
  readonly coords: readonly [number, number];
  readonly color: string;
}

export const GLOBAL_BRIEFS: readonly GlobalBrief[] = [
  {
    pin: '7',
    region: 'CAIRO, EGYPT',
    label: 'Giza Ring Road fuel tanker crash & fire kills at least 30',
    coords: [31.2, 30.0],
    color: '#DC2626'
  },
  {
    pin: '8',
    region: 'AFRICA • CAS',
    label: 'CAS restores Senegal AFCON title; EIB €75M for SA Biovac',
    coords: [-17.4, 14.7],
    color: '#059669'
  },
  {
    pin: '9',
    region: 'SUDAN • ASIA',
    label: 'Port Sudan UN water aid; 13 killed in Indonesia mine flood',
    coords: [114.5, -2.5],
    color: '#D97706'
  },
  {
    pin: '10',
    region: 'LATAM • WHO',
    label: 'El Nino shuts Peru ports; Brazil fights tariffs; WHO Cuba alert',
    coords: [-77.0, -12.0],
    color: '#2563EB'
  }
];
