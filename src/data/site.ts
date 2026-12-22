export const INSTAGRAM_URL =
  "https://www.instagram.com/main_street_sites?knvt=MWQ0ajZ4NWo4c2Nodw%3D%3D&utm_source=qr";
export const INSTAGRAM_HANDLE = "@main_street_sites";
export const EMAIL = "hello.mainstreetsites@gmail.com";
export const EMAIL_URL = `mailto:${EMAIL}`;

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Why Us", href: "#why-us" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export type Package = {
  name: string;
  price: string;
  description: string;
  features: string[];
  checkoutUrl: string;
  popular?: boolean;
};

export const PACKAGES: Package[] = [
  {
    name: "Essential Landing Page",
    price: "$250",
    description: "Ideal for solo pros & simple local shops.",
    features: [
      "Clean 1-page mobile-ready site",
      "Click-to-call & WhatsApp/booking button",
      "Google Maps location & hours",
      "Fast 5-day delivery",
    ],
    checkoutUrl: "https://mainstreet7.gumroad.com/l/eojfqo",
  },
  {
    name: "Standard Business Site",
    price: "$500",
    description: "Ideal for established barbershops, cafes & local shops.",
    features: [
      "Multi-section custom layout",
      "Services/Menu & photo gallery",
      "Online booking or order integration",
      "Basic local SEO + 14 days free support",
    ],
    checkoutUrl: "https://mainstreet7.gumroad.com/l/hjibzx",
    popular: true,
  },
  {
    name: "Growth & Research Site",
    price: "$1,200",
    description: "For clinics & restaurants ready to dominate local search.",
    features: [
      "Competitor & local keyword research",
      "Persuasive custom copywriting",
      "Advanced booking/menu workflows",
      "Full local SEO setup + 14 days support",
    ],
    checkoutUrl: "https://mainstreet7.gumroad.com/l/hhmtzi",
  },
  {
    name: "Full Custom Flagship",
    price: "$3,000",
    description: "For multi-location brands & high-volume practices.",
    features: [
      "Deep market & audience research",
      "Full multi-page custom architecture",
      "Custom interactive features & integrations",
      "Priority launch + 14 days free support",
    ],
    checkoutUrl: "https://mainstreet7.gumroad.com/l/djpgk",
  },
];

export const FAQS = [
  {
    question: "Why do prices range from $250 to $3,000?",
    answer:
      "The price follows the scope. $250 gets you one clean page with your hours, your location and a way to book or call. $3,000 covers market research, a full multi-page build and custom features. You pay for the site your business needs right now, and nothing on top.",
  },
  {
    question: "Why do I need a website if I have Instagram?",
    answer:
      "Instagram is where people find you. Your website is where they check prices, see your hours and book, without scrolling through posts or waiting for a reply. It also gives Google something to show when people nearby search for what you do.",
  },
  {
    question: "How fast will my website be ready?",
    answer:
      "The Essential Landing Page is delivered in 5 days. Bigger packages depend on how much research, writing and building is involved. If you have a date in mind, message us before you order and we’ll tell you what’s realistic.",
  },
  {
    question: "What happens after I pay?",
    answer:
      "You check out securely by card on Gumroad and get a confirmation receipt right away. Then we contact you to finalize your launch details and start building. When the site is finished it’s fully yours, with 14 days of free support after launch.",
  },
];
