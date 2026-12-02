import {
  Code2,
  Server,
  ShoppingCart,
  Wrench,
  Globe,
  LayoutDashboard,
  Palette,
  Search,
  Package,
  Monitor,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: 7, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "+", label: "Industries Served" },
  { value: 2, suffix: "+", label: "Digital Products" },
] as const;

export const SKILL_CATEGORIES = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      {
        name: "React.js & Next.js",
        description:
          "Building fast, SEO-optimized web applications with server-side rendering, static generation, and the App Router for peak performance.",
      },
      {
        name: "TypeScript",
        description:
          "Type-safe code that scales — reducing runtime bugs, improving refactorability, and enhancing developer experience across teams.",
      },
      {
        name: "Tailwind CSS",
        description:
          "Utility-first styling for rapid, pixel-perfect UI development with consistent design systems and responsive layouts.",
      },
      {
        name: "Framer Motion",
        description:
          "Smooth, performant animations and micro-interactions that elevate user experience without sacrificing load speed.",
      },
      {
        name: "Responsive Design",
        description:
          "Mobile-first layouts that adapt flawlessly across phones, tablets, and desktops — tested on real devices.",
      },
      {
        name: "SEO & Core Web Vitals",
        description:
          "Technical SEO mastery — structured data, semantic HTML, metadata optimization, and Lighthouse-perfect scores.",
      },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        description:
          "Scalable server-side applications, REST APIs, and microservices built for high throughput and reliability.",
      },
      {
        name: "API Architecture",
        description:
          "RESTful API design, third-party integrations, webhook handling, and secure data exchange between systems.",
      },
      {
        name: "Database Design",
        description:
          "MongoDB and MySQL — efficient schema design, indexing strategies, and query optimization for real-world data loads.",
      },
      {
        name: "SSR & ISR Strategies",
        description:
          "Server-Side Rendering, Incremental Static Regeneration, and hybrid rendering strategies for optimal page delivery.",
      },
      {
        name: "Authentication & Security",
        description:
          "JWT-based auth flows, OAuth integration, session management, and security-first development practices.",
      },
    ],
  },
  {
    title: "E-Commerce & Platforms",
    icon: ShoppingCart,
    skills: [
      {
        name: "Shopify Development",
        description:
          "Custom Shopify themes, Liquid templating, Storefront API integration, and headless commerce architectures.",
      },
      {
        name: "B2B E-Commerce Platforms",
        description:
          "Enterprise-grade B2B solutions with procurement workflows, catalog management, and institutional ordering systems.",
      },
      {
        name: "Payment Integration",
        description:
          "Secure payment gateway implementations — Stripe, Razorpay, and custom checkout flows with PCI-compliant handling.",
      },
      {
        name: "Product Catalog Systems",
        description:
          "Complex multi-category inventory management, search/filter systems, and product recommendation engines.",
      },
      {
        name: "Multi-Platform Solutions",
        description:
          "Experience across B2B supply chains, B2C marketplaces, affiliate commerce, and digital product storefronts.",
      },
    ],
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    skills: [
      {
        name: "Git & GitHub",
        description:
          "Version control mastery — branching strategies, pull request workflows, code reviews, and CI/CD pipelines.",
      },
      {
        name: "Vercel & Deployment",
        description:
          "Zero-downtime deployments, edge functions, preview environments, and production infrastructure management.",
      },
      {
        name: "Figma to Code",
        description:
          "Pixel-perfect design implementation — translating Figma mockups into responsive, interactive production interfaces.",
      },
      {
        name: "Digital Products",
        description:
          "Creating and distributing premium templates and UI kits through platforms like Gumroad for the developer community.",
      },
      {
        name: "Performance Optimization",
        description:
          "Lighthouse audits, bundle analysis, image optimization, lazy loading, and Core Web Vitals fine-tuning.",
      },
    ],
  },
] as const;

export interface Project {
  title: string;
  slug: string;
  category: string;
  url: string;
  description: string;
  tech: string[];
  highlights: string[];
  color: string;
}

export const PROJECTS: Project[] = [
  {
    title: "PrimeFit",
    slug: "primefit",
    category: "Fashion Tech",
    url: "https://primefit.live/",
    description:
      "A personalized menswear styling platform that recommends curated fashion based on body type, skin tone, and lifestyle preferences. Features an intelligent recommendation engine processing user profiles against 5,000+ products from top Indian brands like Levi's, Rare Rabbit, and Jack & Jones.",
    tech: ["Next.js", "React", "Tailwind CSS", "API Integration", "SSR"],
    highlights: [
      "Intelligent 4-factor styling engine",
      "5,000+ curated products from premium brands",
      "Occasion-based discovery — Everyday, Work, Date Night, Events",
      "Affiliate commerce model with zero-friction checkout",
      "Comprehensive style guides by body type and skin tone",
    ],
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Prime Source Industries",
    slug: "primesource",
    category: "Manufacturing & Industrial",
    url: "https://primesourcepsi.com/",
    description:
      "Corporate web presence for a precision CNC machining company serving heavy-duty industries. Features service showcases, industry-specific landing pages, blog content, and high-converting lead generation forms targeting oil & gas, mining, and automotive sectors.",
    tech: ["Next.js", "React", "Tailwind CSS", "SEO", "Lead Generation"],
    highlights: [
      "Multi-industry B2B lead generation",
      "Service showcase with technical depth",
      "SEO-optimized content strategy with industry blog",
      "Responsive quote request system",
      "Quality assurance and certification displays",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Janvey & Sons Store",
    slug: "janvey",
    category: "B2B E-Commerce",
    url: "https://store.janvey.com/",
    description:
      "Enterprise B2B e-commerce platform for a century-old facility products company in New York. Built with complex procurement workflows, multi-category product catalogs, bid/contract management, and institutional ordering for healthcare, education, and government clients.",
    tech: ["Next.js", "E-Commerce Platform", "React", "B2B APIs", "Catalog System"],
    highlights: [
      "Institutional procurement workflows",
      "Multi-category product catalog with 98% fill rate",
      "Bids & contracts management system",
      "Role-based access for B2B buyers",
      "Serving healthcare, education, and government sectors",
    ],
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Black Building Academy",
    slug: "blackbuilding-academy",
    category: "Education",
    url: "https://blackbuildingacademy.com/",
    description:
      "Dynamic digital platform for a leading tuition center in Chennai, handling course management, student performance tracking, and parent communication for 500+ active students across classes 5-12. Features a KPI-based performance dashboard and real-time attendance tracking.",
    tech: ["Next.js", "React", "Responsive Design", "SEO", "Performance Tracking"],
    highlights: [
      "3,000+ students trained with 100% pass rate",
      "KPI-based student performance dashboard",
      "Real-time parent communication portal",
      "Foundation and Public Exam program management",
      "ISO-certified operations platform",
    ],
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Volt — Admin Dashboard",
    slug: "volt-dashboard",
    category: "Digital Product",
    url: "https://batmantech.gumroad.com/l/volt-dashboard",
    description:
      "A premium, production-ready admin dashboard template built with HTML and Tailwind CSS. Features modern UI components, multiple layout options, responsive design, and clean architecture — designed for developers building SaaS applications and internal tools.",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "Responsive Design", "UI Components"],
    highlights: [
      "Production-ready component library",
      "Multiple dashboard layout options",
      "Clean, maintainable code architecture",
      "Dark and light theme variants",
      "Optimized for SaaS and internal tools",
    ],
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "Premium Landing Templates",
    slug: "landing-templates",
    category: "Digital Product",
    url: "https://batmantech.gumroad.com/l/landing-templates",
    description:
      "A curated collection of 5 premium landing page templates built with HTML and Tailwind CSS. Each template is conversion-optimized with modern design patterns, smooth CSS animations, and mobile-first responsive layouts — ready for immediate deployment.",
    tech: ["HTML5", "Tailwind CSS", "CSS Animations", "Responsive Design", "Conversion Optimization"],
    highlights: [
      "5 unique, conversion-optimized designs",
      "Smooth CSS animations and micro-interactions",
      "Mobile-first responsive layouts",
      "Clean semantic markup for SEO",
      "Drop-in ready for any project",
    ],
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "Rentalloop",
    slug: "rentalloop",
    category: "IT Services / Rental",
    url: "https://rentallaptop.vercel.app/",
    description:
      "A modern laptop and hardware rental platform serving Chennai businesses with hourly billing, 4-hour delivery SLA, and an interactive pricing calculator. Covers laptops, MacBooks, gaming rigs, workstations, and desktops for IT teams, startups, events, and training centers.",
    tech: ["Next.js", "React", "Tailwind CSS", "Responsive Design", "Conversion Optimization"],
    highlights: [
      "Interactive pricing calculator with hourly/daily/monthly comparison",
      "4-hour delivery SLA with real-time order tracking UI",
      "5 device categories serving 6+ customer segments",
      "B2B-focused with GST invoicing and fleet management",
      "Rent vs. buy comparison tool driving conversions",
    ],
    color: "from-cyan-500 to-sky-500",
  },
];

export const SERVICES = [
  {
    title: "Custom Software Development",
    icon: Globe,
    description:
      "Batman Tech Lab builds customized software solutions for any business need — websites, web applications, internal tools, and enterprise platforms using modern technology.",
  },
  {
    title: "E-Commerce Solutions",
    icon: ShoppingCart,
    description:
      "Complete online store development — B2B platforms, B2C marketplaces, Shopify stores, and payment integration. Everything needed to sell online.",
  },
  {
    title: "SaaS & Dashboard Development",
    icon: LayoutDashboard,
    description:
      "Full SaaS product development with dashboards, user management, analytics, and subscription billing. From idea to launch.",
  },
  {
    title: "UI/UX Design & Development",
    icon: Palette,
    description:
      "Clean, professional interfaces with smooth animations and responsive layouts. Batman Tech Lab turns designs into pixel-perfect, working products.",
  },
  {
    title: "SEO & Performance Optimization",
    icon: Search,
    description:
      "Complete SEO setup, speed optimization, and search ranking improvement. Making sure the right customers find your business online.",
  },
  {
    title: "Digital Products & Templates",
    icon: Package,
    description:
      "Ready-made templates, UI kits, and starter kits for developers and businesses. Production-ready code that saves time and ships faster.",
  },
] as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/sathish-kumar-s-17861425a/",
  whatsapp: "https://wa.me/918190074992",
  email: "batmantechlab@gmail.com",
} as const;
