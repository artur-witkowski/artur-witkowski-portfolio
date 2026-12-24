export interface Project {
  slug: string;
  name: string;
  description: { pl: string; en: string };
  stack: string[];
  url: string;
  type: 'solo' | 'team';
  highlights: string[];
  // colour of the glow behind the project and of its tile on hover
  accent: string;
  // square icon for the project menu; without one the tile shows the first letter of the name
  icon?: string;
  image?: string;
  // the same picture 1200px wide, for phones (the main one is 1800px)
  imageSmall?: string;
  // which part of the image stays in view when it is cropped
  imagePos?: string;
  // an app, not a website: the picture is its screens on this colour, so it gets no browser bar
  backdrop?: string;
  // a website: what sits behind its browser window
  field?: string;
  // store pages, shown as buttons next to "Visit"
  stores?: { label: string; url: string; icon: 'apple' | 'play' }[];
}

// Midnight Pantry's Apple ID from App Store Connect (appstoreconnect.apple.com/apps/<id>)
const MIDNIGHT_PANTRY_APP_STORE_ID = '6836689640';

// Please Stand By's two store pages, out on both since 24 Dec 2026. The buttons on the game's page, its card on
// the home page and the redirect at /psb read them from here.
export const PLEASE_STAND_BY_STORES = {
  apple: 'https://apps.apple.com/app/id6851085226',
  play: 'https://play.google.com/store/apps/details?id=com.arturwitkowski.pleasestandby',
};
const pleaseStandByStores: NonNullable<Project['stores']> = [];
if (PLEASE_STAND_BY_STORES.apple) pleaseStandByStores.push({ label: 'iPhone', url: PLEASE_STAND_BY_STORES.apple, icon: 'apple' });
if (PLEASE_STAND_BY_STORES.play) pleaseStandByStores.push({ label: 'Android', url: PLEASE_STAND_BY_STORES.play, icon: 'play' });

export const projects: Project[] = [
  {
    slug: 'lockabulary',
    name: 'Lockabulary',
    description: {
      pl: 'Aplikacja na telefon i Maca do nauki portugalskich, hiszpańskich, francuskich i niemieckich słówek. Na iPhonie i Androidzie blokuje aplikacje, w których tracisz czas, dopóki nie odpowiesz na kilka pytań. Na Macu co 15 do 70 minut pracy rozmywa ekran na krótki quiz.',
      en: 'Phone and Mac app for learning Portuguese, Spanish, French and German vocabulary. On iPhone and Android it locks the apps you lose time in until you answer a few words. On the Mac it blurs the screen for a short quiz every 15 to 70 minutes of work.',
    },
    stack: ['Swift', 'SwiftUI', 'AppKit', 'Screen Time API', 'CloudKit', 'StoreKit', 'WidgetKit', 'Kotlin', 'Jetpack Compose', 'Python', 'Claude Code'],
    url: '/lockabulary/',
    type: 'solo',
    highlights: ['Screen Time shield on iPhone', 'CloudKit sync with no server', 'FSRS spaced repetition'],
    accent: '#F7B9A0',
    icon: '/projects/icons/lockabulary.webp',
    image: '/projects/lockabulary.webp',
    imageSmall: '/projects/lockabulary-1200.webp',
    backdrop: '#F6CDB8',
    // one app record for both, so one Apple ID
    stores: [
      { label: 'iPhone', url: 'https://apps.apple.com/app/id6827322789?platform=iphone', icon: 'apple' },
      { label: 'Mac', url: 'https://apps.apple.com/app/id6827322789?platform=mac', icon: 'apple' },
      { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.arturwitkowski.lockabulary', icon: 'play' },
    ],
  },
  {
    slug: 'krokiet',
    name: 'Krokiet',
    description: {
      pl: 'Aplikacja na iOS i Androida do oceniania dań ze znajomymi. Jeden telefon zapisuje oceny całego stołu, a z nich powstają listy najlepszych dań, mapa miejsc i rachunek z każdego wyjścia.',
      en: 'iOS and Android app for rating dishes with friends. One phone keeps score for the whole table, and the scores become lists of your best dishes, a map of where you ate and a bill for every meal.',
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'TanStack Query', 'MapLibre', 'Hono', 'Drizzle ORM', 'PostgreSQL', 'PostGIS', 'Bun', 'Claude Code'],
    url: 'https://krokiet.app',
    type: 'solo',
    highlights: ['Offline outbox with ids from the phone', 'Overture Maps import', 'Subscriptions through RevenueCat'],
    accent: '#FFD66E',
    icon: '/projects/icons/krokiet.webp',
    image: '/projects/krokiet.webp',
    imageSmall: '/projects/krokiet-1200.webp',
    backdrop: '#FFD66E',
    stores: [
      { label: 'iPhone', url: 'https://apps.apple.com/app/id6813079137', icon: 'apple' },
      { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.arturwitkowski.krokiet', icon: 'play' },
    ],
  },
  {
    slug: 'get-diet',
    name: 'Get Diet',
    description: {
      pl: 'SaaS do personalizowanych planów dietetycznych. Algorytm generowania diet, eksport PDF, panel admin, integracja Stripe.',
      en: 'SaaS for personalized diet plans. Diet generation algorithm, PDF export, admin panel, Stripe integration.',
    },
    stack: ['React 18', 'TypeScript', 'Vite', 'Material UI', 'TanStack Query', 'React Hook Form', 'Zustand', 'Framer Motion', 'Stripe'],
    url: 'https://get-diet.com',
    type: 'team',
    highlights: ['Stripe subscriptions', 'PDF generation', 'Health survey system'],
    accent: '#4ADE80',
    icon: '/projects/icons/getdiet.webp',
    image: '/projects/getdiet.webp',
    imageSmall: '/projects/getdiet-1200.webp',
    field: 'linear-gradient(135deg, #128a52 0%, #6fdca6 100%)',
  },
  {
    slug: 'please-stand-by',
    name: 'Please Stand By',
    description: {
      pl: 'Roguelike na iOS i Androida. Facet zasnął przed telewizorem i obudził się w środku. Każdy kanał to piętro pokoi z filcowymi pacynkami i bossem, a bronią jest pilot. Znalezione klawisze wkładasz w jego 16 gniazd i o sile strzału decyduje to, które leżą obok siebie.',
      en: 'Roguelike for iOS and Android. A man fell asleep in front of the television and woke up inside it. Every channel is a floor of rooms with felt puppets and a boss, and the weapon is the remote. The keys you find go into its 16 sockets, and which ones sit side by side decides how hard it hits.',
    },
    stack: ['TypeScript', 'Canvas 2D', 'WebGL', 'Vite', 'Capacitor', 'Bun', 'Playwright', 'Claude Code'],
    url: '/please-stand-by/',
    type: 'solo',
    highlights: ['Own 2D engine on canvas, with a WebGL twin for Android', 'Three model players test whole nights in headless Chrome', 'Saves mirrored to the app\'s preferences'],
    accent: '#F8D020',
    icon: '/projects/icons/please-stand-by.webp',
    image: '/projects/please-stand-by.webp',
    imageSmall: '/projects/please-stand-by-1200.webp',
    backdrop: '#0B1330',
    stores: pleaseStandByStores,
  },
  {
    slug: 'midnight-pantry',
    name: 'Midnight Pantry',
    description: {
      pl: 'Gra pixel-art na iOS i Androida, auto-battler na jedną rękę. W dzień kupujesz składniki na półkę lodówki Babci, w nocy same walczą z pleśnią z zamrażalnika. 5 pięter po 4 noce, na końcu każdego boss, a codziennie turniej z tymi samymi dostawami dla wszystkich.',
      en: 'Pixel-art auto-battler for iOS and Android, played with one hand. By day you stock Grandma\'s fridge with ingredients, at night they fight the freezer mold on their own. 5 floors of 4 nights, a boss at the end of each, and a daily contest where everyone gets the same deliveries.',
    },
    stack: ['TypeScript', 'Preact', 'Vite', 'Capacitor', 'Cloudflare Workers', 'D1', 'RevenueCat', 'Playwright', 'Claude Code'],
    url: '/midnight-pantry/',
    type: 'solo',
    highlights: ['Seeded runs replayed from a move log', 'Server checks scores by replaying the run', 'Balance bot plays thousands of runs'],
    accent: '#F59E42',
    icon: '/projects/icons/midnight-pantry.webp',
    image: '/projects/midnight-pantry.webp',
    imageSmall: '/projects/midnight-pantry-1200.webp',
    backdrop: '#4B468C',
    stores: [
      { label: 'iPhone', url: `https://apps.apple.com/app/id${MIDNIGHT_PANTRY_APP_STORE_ID}`, icon: 'apple' },
      { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.arturwitkowski.midnightpantry', icon: 'play' },
    ],
  },
  {
    slug: 'faunarium',
    name: 'Faunarium',
    description: {
      pl: 'Turowa gra strategiczna 1v1 na heksagonalnej planszy 2.5D. Multiplayer real-time, system rankingowy ELO, system frakcji i umiejętności jednostek.',
      en: 'Turn-based 1v1 strategy game on a 2.5D hexagonal board. Real-time multiplayer, ELO ranking system, faction and unit ability system.',
    },
    stack: ['React 19', 'TypeScript', 'PixiJS 8', 'Socket.IO', 'Bun', 'PostgreSQL', 'Capacitor', 'Docker', 'Turborepo', 'GitHub Actions'],
    url: 'https://faunarium.net',
    type: 'solo',
    highlights: ['Monorepo (Turborepo)', 'CI/CD (GitHub Actions)', 'PWA + mobile (Capacitor)'],
    accent: '#D9A066',
    icon: '/projects/icons/faunarium.webp',
    image: '/projects/faunarium.webp',
    field: 'linear-gradient(135deg, #2b1a0f 0%, #74492a 100%)',
  },
];
