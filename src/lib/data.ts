import {
  Code2,
  ShoppingCart,
  LayoutDashboard,
  Palette,
  Search,
  Package,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
] as const;

export const STATS = [
  { value: 7, suffix: "+", label: "Projects delivered" },
  { value: 5, suffix: "+", label: "Industries served" },
  { value: 24, suffix: "h", label: "Response time" },
] as const;

export const INDUSTRIES = [
  "B2B E-Commerce",
  "Manufacturing",
  "Fashion & Retail",
  "Education",
  "IT Services",
  "SaaS Products",
  "Healthcare Supply",
  "Startups",
] as const;

export interface Project {
  title: string;
  slug: string;
  category: string;
  /** Public live URL. Leave out to hide the "Visit live site" link. */
  url?: string;
  /** Cover screenshot in /public */
  image?: string;
  description: string;
  tech: string[];
  highlights: string[];
  /** Accent colour used on the project cover */
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    title: "B2B E-Commerce Store",
    slug: "b2b-ecommerce-store",
    category: "B2B E-Commerce",
    image: "/images/projects/ecommerce-store.jpg",
    description:
      "Enterprise B2B e-commerce platform for a century-old facility products supplier in the United States, with procurement workflows, multi-category catalogs, bid and contract management, and institutional ordering for healthcare, education and government buyers.",
    tech: ["Next.js", "React", "Node.js", "MongoDB"],
    highlights: [
      "Institutional procurement workflows",
      "Bids & contracts management",
      "Role-based access for B2B buyers",
    ],
    accent: "#10b981",
  },
  {
    title: "Prime Source Industries",
    slug: "primesource",
    category: "Manufacturing",
    description:
      "Corporate website for a precision CNC machining company serving oil & gas, mining and automotive sectors, with service showcases, industry landing pages, an SEO content blog and a lead-qualifying quote request system.",
    tech: ["Next.js", "React", "Tailwind CSS", "Technical SEO"],
    highlights: [
      "Industry-specific B2B landing pages",
      "Lead-qualifying quote requests",
      "SEO content strategy",
    ],
    accent: "#3b82f6",
  },
  {
    title: "PrimeFit",
    slug: "primefit",
    image: "/images/projects/primefit.jpg",
    category: "Fashion Tech",
    url: "https://primefit.live/",
    description:
      "Personalized menswear styling platform that recommends outfits by body type, skin tone and occasion, matching user profiles against 5,000+ products from brands like Levi's, Rare Rabbit and Jack & Jones.",
    tech: ["Next.js", "React", "SSR", "API Integration"],
    highlights: [
      "4-factor recommendation engine",
      "5,000+ curated products",
      "Affiliate commerce checkout",
    ],
    accent: "#f43f5e",
  },
  {
    title: "Black Building Academy",
    slug: "blackbuilding-academy",
    image: "/images/projects/blackbuilding-academy.jpg",
    category: "Education",
    url: "https://blackbuildingacademy.com/",
    description:
      "Digital platform for a leading tuition centre in Chennai, handling course information, student performance tracking and parent communication for 500+ active students across classes 5–12.",
    tech: ["Next.js", "React", "Local SEO", "Dashboards"],
    highlights: [
      "KPI-based performance dashboard",
      "Parent communication portal",
      "Program & results showcase",
    ],
    accent: "#f59e0b",
  },
  {
    title: "Rentalloop",
    slug: "rentalloop",
    image: "/images/projects/rentalloop-banner.jpg",
    category: "IT Rental",
    url: "https://rentallaptop.vercel.app/",
    description:
      "Laptop and hardware rental platform for Chennai businesses, with an interactive pricing calculator, 4-hour delivery promise, and rent-vs-buy comparison for IT teams, startups and events.",
    tech: ["Next.js", "React", "Tailwind CSS", "CRO"],
    highlights: [
      "Interactive pricing calculator",
      "Rent vs. buy comparison",
      "B2B GST invoicing flow",
    ],
    accent: "#06b6d4",
  },
  {
    title: "Volt Admin Dashboard",
    slug: "volt-dashboard",
    image: "/images/projects/volt-dashboard.jpg",
    category: "Digital Product",
    url: "https://batmantech.gumroad.com/l/volt-dashboard",
    description:
      "Production-ready admin dashboard template built with HTML and Tailwind CSS, with reusable UI components, multiple layouts and light/dark themes for SaaS products and internal tools.",
    tech: ["HTML5", "Tailwind CSS", "JavaScript"],
    highlights: [
      "Production-ready components",
      "Multiple layout options",
      "Light & dark themes",
    ],
    accent: "#8b5cf6",
  },
  {
    title: "Premium Landing Templates",
    slug: "landing-templates",
    image: "/images/projects/landing-templates.jpg",
    category: "Digital Product",
    url: "https://batmantech.gumroad.com/l/landing-templates",
    description:
      "A collection of five conversion-focused landing page templates built with HTML and Tailwind CSS, with smooth animations, mobile-first layouts and clean semantic markup.",
    tech: ["HTML5", "Tailwind CSS", "CSS Animations"],
    highlights: [
      "5 conversion-focused designs",
      "Mobile-first layouts",
      "SEO-friendly markup",
    ],
    accent: "#6366f1",
  },
];

export interface Service {
  title: string;
  icon: LucideIcon;
  description: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    title: "Custom Software Development",
    icon: Code2,
    description:
      "Web applications, internal tools and business platforms built around how your team actually works.",
    points: ["Web applications", "Business automation", "API integrations"],
  },
  {
    title: "E-Commerce Development",
    icon: ShoppingCart,
    description:
      "B2B and B2C stores with catalogs, secure payments and ordering workflows that scale with you.",
    points: ["B2B procurement", "Shopify & headless", "Payment gateways"],
  },
  {
    title: "SaaS & Dashboards",
    icon: LayoutDashboard,
    description:
      "Subscription products and admin dashboards with user management, analytics and reporting.",
    points: ["MVP to launch", "Admin panels", "Analytics & reports"],
  },
  {
    title: "Business Websites",
    icon: Palette,
    description:
      "Fast, modern company websites designed to build trust and turn visitors into enquiries.",
    points: ["Corporate websites", "Landing pages", "Lead generation"],
  },
  {
    title: "SEO & Performance",
    icon: Search,
    description:
      "Technical SEO, structured data and Core Web Vitals tuning so customers find you on Google.",
    points: ["Technical SEO", "Speed optimisation", "Local search"],
  },
  {
    title: "Templates & UI Kits",
    icon: Package,
    description:
      "Ready-made dashboards and landing page templates that help teams ship faster.",
    points: ["Admin templates", "Landing pages", "UI components"],
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand your business, goals and users, then agree a clear scope, timeline and quote.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes and visual designs you can review and approve before a line of code is written.",
  },
  {
    step: "03",
    title: "Develop",
    description:
      "Built in short milestones with regular demos, so you always see real progress.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We test, deploy and optimise for speed and SEO, then stay on hand after go-live.",
  },
] as const;

export const VALUES = [
  {
    title: "Clear scope & timelines",
    description: "Written scope and milestones agreed upfront — no surprises.",
  },
  {
    title: "Modern, maintainable code",
    description: "Next.js, React, TypeScript and Node.js, built to scale.",
  },
  {
    title: "SEO & speed built in",
    description: "Every site ships with technical SEO and fast load times.",
  },
  {
    title: "Direct communication",
    description: "Talk directly with the people building your product.",
  },
] as const;

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "Shopify",
] as const;
