// site.config.ts
export const features = {
  workWithMe: true, // homepage section, nav item, and /work-with-me
  shelfPlayer: false, // embedded music player on /outside-work (after launch)
  whatsapp: false, // WhatsApp link in Contact; on once Matthew settles the number
  outsideWorkPage: false, // "take a look" button to /outside-work; on once that page exists
} as const;
