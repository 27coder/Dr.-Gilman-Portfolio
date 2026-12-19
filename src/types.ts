export type PageId =
  | 'home'
  | 'vision-plan'
  | 'ai-education'
  | 'works-grants'
  | 'credentials';

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home / Executive Overview', shortLabel: 'Home' },
  { id: 'vision-plan', label: 'Vision & Plan', shortLabel: 'Vision & Plan' },
  { id: 'ai-education', label: 'AI in Education', shortLabel: 'AI in Education' },
  { id: 'works-grants', label: 'Works & Grants', shortLabel: 'Works & Grants' },
  { id: 'credentials', label: 'Credentials', shortLabel: 'Credentials' },
];
