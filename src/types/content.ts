export type NavigationItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteContent = {
  name: string;
  title: string;
  description: string;
  url: string;
  navigation: NavigationItem[];
  social: SocialLink[];
  contactEmail: string;
};
