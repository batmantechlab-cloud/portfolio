export const SITE = {
  name: "Batman Tech Lab",
  url: (process.env.SITE_URL || "https://www.batmantechlab.site").replace(/\/$/, ""),
  tagline: "Custom Software & Web Development Company",
  description:
    "Batman Tech Lab is a software development company building custom websites, e-commerce platforms, SaaS products and business software. Clean code, SEO-ready, delivered on time.",
  email: "batmantechlab@gmail.com",
  phone: "+91 81900 74992",
  whatsapp: "https://wa.me/918190074992",
  region: "Tamil Nadu",
  country: "IN",
} as const;

export const WHATSAPP_MESSAGE = `${SITE.whatsapp}?text=${encodeURIComponent(
  "Hi Batman Tech Lab, I visited your website and would like to discuss a project."
)}`;
