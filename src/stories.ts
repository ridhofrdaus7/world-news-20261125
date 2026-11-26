export interface FeatureStory {
  readonly id: string;
  readonly pin: number;
  readonly region: string;
  readonly badgeColor: string;
  readonly statLabel: string;
  readonly headlineLines: readonly [string, string];
  readonly detailLines: readonly [string, string];
  readonly sourceTag: string;
  readonly mapCoords: readonly [number, number];
}

export interface TimelineEvent {
  readonly utc: string;
  readonly label: string;
  readonly color: string;
}

export interface RegionalBriefItem {
  readonly pin: string;
  readonly text: string;
  readonly source: string;
  readonly coords?: readonly [number, number];
}

export interface RegionalBlock {
  readonly region: string;
  readonly color: string;
  readonly items: readonly RegionalBriefItem[];
}

export interface ScoreMetric {
  readonly label: string;
  readonly value: string;
  readonly color: string;
}

export const EDITION_DATE = 'WEDNESDAY, 25 NOVEMBER 2026';

export const UTC_TIMELINE: readonly TimelineEvent[] = [
  { utc: '00:30', label: 'AU CPI 4.9%', color: '#EA580C' },
  { utc: '04:00', label: 'KOSPI -6.2%', color: '#DC2626' },
  { utc: '07:00', label: 'UK Cap £2,166', color: '#D97706' },
  { utc: '11:30', label: 'SZ-24 Docks', color: '#2563EB' },
  { utc: '14:45', label: 'OPCW 34-Nation', color: '#4F46E5' },
  { utc: '16:00', label: 'USTR 20% Tariffs', color: '#B45309' },
  { utc: '18:30', label: 'DOJ $8B Surge', color: '#0F766E' },
  { utc: '21:00', label: 'NYC Parade->Sat', color: '#0284C7' }
];

export const FEATURE_STORIES: readonly FeatureStory[] = [
  {
    id: 'us-tariffs',
    pin: 1,
    region: 'GLOBAL TRADE',
    badgeColor: '#B45309',
    statLabel: 'UP TO 25%',
    headlineLines: ['US Proposes New Tariffs', 'On 14+ Major Economies'],
    detailLines: ['China up to 20%, India 25%, EU/JP/KR', '~15% in Sec. 301 probe; Mexico spared.'],
    sourceTag: 'USTR / REUTERS',
    mapCoords: [-77.0, 38.9]
  },
  {
    id: 'kospi-ai-selloff',
    pin: 2,
    region: 'ASIA MARKETS',
    badgeColor: '#DC2626',
    statLabel: 'KOSPI -6.2%',
    headlineLines: ['AI Doubts Sink Asian', 'Chip Stocks; Kospi -6.2%'],
    detailLines: ['Sidecar curb hit; Samsung & SK Hynix', 'drop ~11%; Taiex -4.8%, Nikkei -2.8%.'],
    sourceTag: 'KRX / AL JAZEERA',
    mapCoords: [127.0, 37.5]
  },
  {
    id: 'shenzhou-24',
    pin: 3,
    region: 'ASIA • SPACE',
    badgeColor: '#1D4ED8',
    statLabel: '3.5h DOCK',
    headlineLines: ['Shenzhou-24 Docks With', '1st Pakistani Astronaut'],
    detailLines: ['Muhammad Zeeshan Ali boards China', 'Tiangong station after Jiuquan launch.'],
    sourceTag: 'XINHUA / SPACE',
    mapCoords: [99.9, 40.9]
  },
  {
    id: 'hormuz-saudi',
    pin: 4,
    region: 'MIDDLE EAST',
    badgeColor: '#B91C1C',
    statLabel: '2 TANKERS',
    headlineLines: ['Hormuz Tankers Hit Mines;', 'Saudi Downs 4 Drones'],
    detailLines: ['2 oil tankers burn in Hormuz; Saudi', 'blocks Ras Tanura drones, hits Yemen.'],
    sourceTag: 'UKMTO / AA',
    mapCoords: [56.3, 26.2]
  },
  {
    id: 'uk-ofgem-macro',
    pin: 5,
    region: 'UK & MACRO',
    badgeColor: '#C2410C',
    statLabel: '+26% CAP',
    headlineLines: ['UK Energy Cap +26% To', '£2,166; AU CPI Hits 4.9%'],
    detailLines: ['Ofgem cites Gulf gas shock for Jan;', 'US Q3 GDP 4.3% & Oct CPI rises 3.8%.'],
    sourceTag: 'OFGEM / ABS / BEA',
    mapCoords: [-0.1, 51.5]
  },
  {
    id: 'ukraine-diplomacy',
    pin: 6,
    region: 'EUROPE',
    badgeColor: '#4338CA',
    statLabel: '112 DRONES',
    headlineLines: ['Savasleyka Airbase Hit;', 'Zelenskyy–Magyar Reset'],
    detailLines: ['MiG-31/Su-34 base struck amid 112-drone', 'wave; UA & new HU PM meet in west.'],
    sourceTag: 'GUARDIAN / KYIV',
    mapCoords: [43.5, 56.0]
  },
  {
    id: 'climate-hera',
    pin: 7,
    region: 'CLIMATE & SPACE',
    badgeColor: '#EA580C',
    statLabel: '+2.24°C',
    headlineLines: ['Earth 6 Days >+2.0°C;', 'ESA Hera Sees Dimorphos'],
    detailLines: ['Record 6-day streak peaks at +2.24°C;', 'Hera images stadium DART impact crater.'],
    sourceTag: 'ESA / GUARDIAN',
    mapCoords: [8.6, 49.9]
  },
  {
    id: 'doj-storm',
    pin: 8,
    region: 'NORTH AMERICA',
    badgeColor: '#0F766E',
    statLabel: '$8B / 800+',
    headlineLines: ['DOJ $8B Scam Surge;', 'Storm Moves NYC Parade'],
    detailLines: ['800+ charged in 400+ fraud cases;', 'severe storm shifts Macy Parade to Sat.'],
    sourceTag: 'DOJ / CNN',
    mapCoords: [-74.0, 40.7]
  }
];

export const SCOREBOARD_METRICS: readonly ScoreMetric[] = [
  { label: 'KOSPI', value: '-6.16%', color: '#F87171' },
  { label: 'TAIEX', value: '-4.80%', color: '#FB923C' },
  { label: 'UK CAP', value: '£2,166', color: '#FBBF24' },
  { label: 'AU CPI', value: '4.9%', color: '#F87171' },
  { label: 'US GDP', value: '+4.3%', color: '#34D399' },
  { label: 'EARTH', value: '+2.24°C', color: '#FB7185' },
  { label: 'DOJ', value: '$8B', color: '#38BDF8' },
  { label: 'FCC', value: '1M SATS', color: '#A78BFA' }
];

export const REGIONAL_BLOCKS: readonly RegionalBlock[] = [
  {
    region: 'MIDDLE EAST & LEVANT',
    color: '#DC2626',
    items: [
      { pin: 'A', text: 'Gaza strikes kill 11 incl. Hamas security chief', source: 'AL-MON', coords: [34.4, 31.5] },
      { pin: 'B', text: 'UN tribunal faults 2024 UNRWA staff dismissals', source: 'UN' },
      { pin: 'C', text: 'Saudi coalition strikes Hodeidah, Saada & Amran', source: 'GULF', coords: [43.0, 14.8] },
      { pin: 'D', text: 'Iran rejects Israeli chemical-weapons claims', source: 'TEHRAN' }
    ]
  },
  {
    region: 'EUROPE & DIPLOMACY',
    color: '#4F46E5',
    items: [
      { pin: 'E', text: '34 nations at OPCW condemn RU tear gas in UA', source: 'OPCW', coords: [4.3, 52.1] },
      { pin: 'F', text: 'EU leaders split over €45B Ukraine loan pact', source: 'EU' },
      { pin: 'G', text: 'IISS warns Russian sabotage threatens EU rail', source: 'CNN' },
      { pin: 'H', text: 'German Chancellor Merz warns Moscow aims past UA', source: 'BERLIN' }
    ]
  },
  {
    region: 'AFRICA',
    color: '#059669',
    items: [
      { pin: 'I', text: 'Cairo Giza Ring Rd tanker fire kills 30, inj. 25', source: 'AFRNEWS', coords: [31.2, 30.0] },
      { pin: 'J', text: 'CAS restores Senegal as 2025 AFCON champions', source: 'CAS', coords: [-17.4, 14.7] },
      { pin: 'K', text: 'EIB €75M loan scales SA Biovac vaccine plant', source: 'EIB', coords: [18.4, -33.9] },
      { pin: 'L', text: 'AfDB & UNICEF launch Port Sudan water aid', source: 'UN/IOM', coords: [37.2, 19.6] }
    ]
  },
  {
    region: 'ASIA-PACIFIC',
    color: '#D97706',
    items: [
      { pin: 'M', text: 'Bogor West Java gold mine flood kills 13+', source: 'AJ/JP', coords: [106.8, -6.6] },
      { pin: 'N', text: 'ABS: Australia Oct CPI surges to 4.9% (core 3.8%)', source: 'ABS', coords: [149.1, -35.3] },
      { pin: 'O', text: 'India faces 25% US Section 301 tariff threat', source: 'USTR', coords: [77.2, 28.6] },
      { pin: 'P', text: 'IOM flags high-risk Afghan Balkan transit routes', source: 'IOM' }
    ]
  },
  {
    region: 'AMERICAS',
    color: '#0284C7',
    items: [
      { pin: 'Q', text: 'US Army safely blasts 5t toxic lead azide in Iowa', source: 'CNN', coords: [-91.2, 40.8] },
      { pin: 'R', text: 'Brazil objects to US aircraft & sugar tariffs', source: 'BR', coords: [-47.9, -15.8] },
      { pin: 'S', text: 'El Nino waves close dozens of Peruvian ports', source: 'AJ', coords: [-77.0, -12.0] },
      { pin: 'T', text: 'WHO urges end to US Cuba fuel block; ICAO AI pact', source: 'WHO', coords: [-82.4, 23.1] }
    ]
  },
  {
    region: 'SCIENCE, TECH & CLIMATE',
    color: '#7C3AED',
    items: [
      { pin: 'U', text: 'FCC approves SpaceX Starmind 1M data satellites', source: 'FCC' },
      { pin: 'V', text: 'OceanXplorer maps deep Red Sea anoxic brine pools', source: 'SCI' },
      { pin: 'W', text: 'COP31 Antalya climate friction amid record heat', source: 'CNN', coords: [30.7, 36.9] },
      { pin: 'X', text: 'Tether backs Argentina Lemon; AI chip-design shift', source: 'FIN', coords: [-58.4, -34.6] }
    ]
  }
];
