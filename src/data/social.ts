export interface SocialLink {
  id: string;
  platform: "instagram" | "youtube";
  label: string;
  handle: string;
  url: string;
  ariaLabel: string;
  displayName?: string;
}

export const SOCIAL_LINKS = {
  instagram: [
    {
      id: "instagram-primary",
      platform: "instagram" as const,
      label: "Instagram",
      handle: "@priyanka__makeover____",
      url: "https://www.instagram.com/priyanka__makeover____/",
      ariaLabel: "Priyanka Makeover on Instagram (@priyanka__makeover____)",
    },
    {
      id: "instagram-secondary",
      platform: "instagram" as const,
      label: "Instagram",
      handle: "@priyanka_beauty_parl",
      url: "https://instagram.com/priyanka_beauty_parl",
      ariaLabel: "Priyanka Makeover on Instagram (@priyanka_beauty_parl)",
    },
  ],
  youtube: {
    id: "youtube",
    platform: "youtube" as const,
    label: "YouTube",
    displayName: "Priyanka Makeover & Makeup Artist",
    handle: "@PriyankaMakeover96",
    url: "https://www.youtube.com/@PriyankaMakeover96",
    ariaLabel: "Priyanka Makeover on YouTube (Priyanka Makeover & Makeup Artist)",
  },
} as const;

export const ALL_SOCIAL_LINKS: SocialLink[] = [
  ...SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.youtube,
];

export const SOCIAL_SAME_AS_URLS: string[] = ALL_SOCIAL_LINKS.map((link) => link.url);
