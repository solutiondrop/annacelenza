export interface NavItem {
  label: string;
  href: string;
}

export interface BookCategory {
  id: string;
  title: string;
  description: string;
  accentColor: 'pink' | 'blue' | 'orange';
  ctaText: string;
  coverImage?: string;
}

export interface MediaAppearance {
  id: string;
  outlet: string;
  date: string;
  title: string;
  type: 'Radio' | 'Podcast' | 'TV' | 'Print';
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Books', href: '#books' },
  { label: 'About', href: '#about' },
  { label: 'Media', href: '#media' },
  { label: 'Events', href: '#events' },
];
