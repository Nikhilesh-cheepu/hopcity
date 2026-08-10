export const SITE = {
  name: "Hopcity Brew.co",
  legalName: "Hopcity Brew Co.",
  domain: "https://hopcitybrew.co",
  tagline: "Hyderabad’s Largest Rooftop Microbrewery",
  supportingLine: "8 Fresh Beers • Crafted In-House",
  address: {
    line1: "5th Floor",
    line2: "Sarath City Capital Mall",
    city: "Hyderabad",
    region: "Telangana",
    country: "IN",
    full: "5th Floor • Sarath City Capital Mall • Hyderabad",
  },
  beers: [
    "Belgian Witbier",
    "German Hefeweizen",
    "Mexican Lager",
    "English IPA",
    "Scottish Scotch Ale",
    "Italian Grape Ale",
    "Irish Dry Stout",
    "French Berry Fruit Cider",
  ],
  inspirations: [
    "Belgium",
    "Germany",
    "Mexico",
    "England",
    "Scotland",
    "Italy",
    "Ireland",
    "France",
  ],
  social: {
    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
      "https://www.instagram.com/hopcitybrewco",
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ??
      "https://www.facebook.com/hopcitybrewco",
    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL ??
      "https://www.youtube.com/@hopcitybrewco",
    threads:
      process.env.NEXT_PUBLIC_THREADS_URL ??
      "https://www.threads.net/@hopcitybrewco",
    whatsappChannel:
      process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL ??
      "https://www.whatsapp.com/channel/hopcitybrewco",
  },
  contact: {
    name: "Anil Pavuluri",
    mobile: "7073456789",
  },
} as const;
