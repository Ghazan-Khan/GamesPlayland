export const SITE = {
  name: 'GamesPlayLand',
  domain: 'gamesplayland.com',
  url: 'https://gamesplayland.com',
  tagline: 'Free online parking games — built to play, not wait.',
  description:
    'Play free online parking games at GamesPlayLand. Explore car parking, truck parking, bus driving and parking puzzle games directly in your browser.',
  email: 'hello@gamesplayland.com',
  locale: 'en-US',
  ogLocale: 'en_US',
  themeColor: '#0b1020',
  accent: '#ff8a3d',
  launchDate: '2026-11-13',
  updatedDate: '2026-12-24',
  author: 'GamesPlayLand',
  socialProfiles: [],
};

/**
 * Optional analytics and verification placeholders.
 * Leave empty until real IDs are supplied. No third-party scripts load when blank.
 */
export const ANALYTICS = {
  ga4MeasurementId: '', // e.g. 'G-XXXXXXXXXX'
  clarityProjectId: '', // e.g. 'abcdefghij'
  gscVerification: 'OEFWOhvX6Oud3N_2btuvRQH-OGLYkw-TwU3FIXXMWVk',  // Google Search Console meta content token
  bingVerification: 'D6453C964CDF856239883FC6662D42F3', // Bing Webmaster Tools meta content token
  adsenseClientId: 'ca-pub-8529492354927093', // Google AdSense publisher ID
};

export const GAMES_MENU = [
  { label: 'Car Parking Games', desc: '3 games · 30 levels', href: '/car-parking-games/' },
  { label: 'Truck & Bus Parking', desc: '2 games · 10 levels', href: '/truck-parking-games/' },
  { label: 'Parking Puzzle Games', desc: '1 game · 8 puzzles', href: '/parking-puzzle-games/' },
  { label: 'Driving Sandbox', desc: '1 open-lot sandbox', href: '/driving-games/' },
];

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Parking Games', href: '/car-parking-games/', dropdown: GAMES_MENU },
  { label: 'Guides', href: '/guides/' },
  { label: 'About', href: '/about-us/' },
];

export const FOOTER_LINKS = [
  {
    title: 'Play',
    links: [
      { label: 'Parking Fury', href: '/parking-fury/' },
      { label: 'Parking Fury 2', href: '/parking-fury-2/' },
      { label: 'Parking Fury 3', href: '/parking-fury-3/' },
      { label: 'Truck Parking', href: '/truck-parking/' },
      { label: 'Bus Parking', href: '/bus-parking/' },
      { label: 'Parking Jam', href: '/parking-jam/' },
      { label: 'Free Drive', href: '/free-drive/' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { label: 'Car parking games', href: '/car-parking-games/' },
      { label: 'Truck & bus parking', href: '/truck-parking-games/' },
      { label: 'Parking puzzle games', href: '/parking-puzzle-games/' },
      { label: 'Driving games', href: '/driving-games/' },
      { label: 'Best parking games', href: '/best-parking-games/' },
      { label: 'Games like Parking Fury', href: '/games-like-parking-fury/' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'All guides', href: '/guides/' },
      { label: 'Parking Fury controls', href: '/parking-fury-controls/' },
      { label: 'Parking Fury tips', href: '/parking-fury-tips/' },
      { label: 'Parking Fury levels', href: '/parking-fury-levels/' },
      { label: 'Parking Fury walkthrough', href: '/parking-fury-walkthrough/' },
    ],
  },
  {
    title: 'Company & Legal',
    links: [
      { label: 'Search', href: '/search/' },
      { label: 'About us', href: '/about-us/' },
      { label: 'Contact us', href: '/contact-us/' },
      { label: 'Privacy policy', href: '/privacy-policy/' },
      { label: 'Terms of use', href: '/terms-of-use/' },
      { label: 'Disclaimer', href: '/disclaimer/' },
    ],
  },
];
