export interface ProjectDetail {
  overview: string;
  features: { title: string; description: string }[];
  results: string[];
}

export const PROJECT_CONTENT: Record<string, ProjectDetail> = {
  "primefit": {
    "overview": "PrimeFit is a first-of-its-kind personalized menswear styling platform designed specifically for Indian men. The core idea is simple yet powerful: answer four questions about yourself — your age, height, body build, and skin tone — and receive a curated wardrobe tailored to your unique profile. No fashion jargon, no guesswork, just clothing that works for you. The platform aggregates over 5,000 products from premium brands including Levi's, Rare Rabbit, Jack & Jones, and Campus, scoring each item against the user's profile and explaining exactly why it was recommended.",
    "features": [
      {
        "title": "4-Factor Styling Engine",
        "description": "The recommendation system processes age, height, body build, and skin tone simultaneously to generate scored product recommendations. Each recommendation includes a plain-English explanation — for example, 'Navy flatters wheatish skin' — removing all fashion jargon from the experience."
      },
      {
        "title": "Occasion-Based Discovery",
        "description": "Users can browse four curated collections — Everyday, Work, Date Night, and Events — each filtered and scored against their personal profile. This ensures every recommendation is contextually appropriate, whether for a Monday meeting or a Saturday wedding."
      },
      {
        "title": "Comprehensive Style Guides",
        "description": "A library of editorial-quality guides covering topics like 'Best Colours for Wheatish Skin Men,' 'How Short Men Should Dress to Look Taller,' and body-type specific styling advice. These guides drive organic SEO traffic while providing genuine value to users."
      },
      {
        "title": "Affiliate Commerce Model",
        "description": "The platform monetizes through affiliate partnerships with premium brands. Users browse and discover on PrimeFit but complete purchases on the brand's own site, ensuring a trusted checkout experience while generating commission revenue."
      },
      {
        "title": "Smart Filtering System",
        "description": "Users can shop by color palette, budget range, occasion, and brand — all personalized to their profile. The filter system dynamically adjusts available options based on what actually suits the user's characteristics."
      }
    ],
    "results": [
      "5,000+ products curated from premium Indian menswear brands",
      "4 occasion-based collections with personalized scoring",
      "20+ SEO-optimized style guides driving organic traffic",
      "Sub-2-second page loads through SSR and ISR optimization",
      "Zero-friction affiliate checkout flow with conversion tracking",
      "Comprehensive coverage of all Indian body types and skin tones"
    ]
  },
  "primesource": {
    "overview": "Prime Source Industries is a precision CNC machining company based in Chennai that serves heavy-duty sectors including oil & gas, mining, automotive, industrial machinery, and heavy engineering. The project involved building a modern corporate web presence that communicates technical credibility to B2B buyers while generating qualified leads through industry-specific landing pages and an optimized quote request system.",
    "features": [
      {
        "title": "Industry-Specific Landing Pages",
        "description": "Five dedicated pages for Oil & Gas, Mining, Automobile, Industrial Machinery, and Heavy Engineering — each with tailored value propositions, relevant service highlights, and industry-specific CTAs that speak directly to decision-makers in that sector."
      },
      {
        "title": "Service Showcase Architecture",
        "description": "Detailed pages for CNC Turning, CNC Milling, Finishing Services, and Custom Components — each explaining capabilities, tolerances, materials, and applications with the technical depth that engineers expect from a machining partner."
      },
      {
        "title": "Quality Assurance Display",
        "description": "A dedicated section showcasing the 4-pillar quality process: in-process inspections, dimensional accuracy checks, material verification, and tolerance alignment — building trust with procurement teams who need certified suppliers."
      },
      {
        "title": "SEO-Optimized Blog",
        "description": "Technical blog covering topics like 5-axis CNC machining advances and quality standards in heavy engineering. Each article targets high-intent B2B search queries and funnels readers to relevant service pages."
      },
      {
        "title": "Smart Quote Request System",
        "description": "A multi-step form that classifies leads by industry, service type, and project specifications before submission — giving the sales team qualified, pre-categorized leads instead of generic contact form submissions."
      }
    ],
    "results": [
      "5 industry-targeted landing pages with dedicated SEO strategies",
      "4 detailed service pages covering full CNC machining capabilities",
      "Structured data markup driving rich search result appearances",
      "Mobile-responsive design for on-site engineers and field teams",
      "Blog content strategy targeting high-intent B2B search queries",
      "Lead qualification system reducing sales team response time"
    ]
  },
  "b2b-ecommerce-store": {
    "overview": "The client is a fourth-generation, family-owned facility products supplier in the United States with over a century in business. The project was building a full B2B e-commerce platform that could handle the complexity of institutional procurement — from product discovery through bid management — while serving healthcare, education, government, and commercial clients. The platform needed to digitize a century of supplier relationships into a modern, searchable catalog with role-based access controls.",
    "features": [
      {
        "title": "Institutional Procurement Workflows",
        "description": "Full procurement lifecycle support including requisition, approval chains, purchase orders, and delivery tracking — designed around how institutional buyers actually purchase, not how consumer e-commerce works."
      },
      {
        "title": "Multi-Category Product Catalog",
        "description": "A comprehensive catalog spanning cleaning chemicals, equipment, PPE, and more — organized by application and industry rather than just product category, making it intuitive for facility managers to find what they need."
      },
      {
        "title": "Bids & Contracts Management",
        "description": "A dedicated system for managing institutional bids, government contracts, and negotiated pricing — supporting the formal procurement processes required by healthcare facilities, schools, and government agencies."
      },
      {
        "title": "Role-Based Access Control",
        "description": "Granular permission systems supporting browse-only accounts, purchasing agents with spending limits, account administrators, and institutional buyers with contract-specific pricing visibility."
      },
      {
        "title": "Sustainability & Compliance",
        "description": "Dedicated sustainability section with product certifications, green alternatives, and compliance documentation — critical for institutional buyers who must meet environmental procurement mandates."
      }
    ],
    "results": [
      "Enterprise B2B platform serving healthcare, education, and government",
      "Multi-category catalog from century-old supplier relationships",
      "Institutional bid and contract management system",
      "Role-based access supporting complex organizational hierarchies",
      "98% order fill rate maintained in the digital platform",
      "Sustainability and compliance documentation integrated into catalog"
    ]
  },
  "blackbuilding-academy": {
    "overview": "Black Building Academy is a premier tuition center in Chennai serving students from classes 5 through 12 on the Tamil Nadu State Board curriculum. The project involved building a comprehensive digital platform that handles course management, student performance tracking, and parent communication — supporting 500+ active students and a track record of 3,000+ students trained with a claimed 100% pass rate.",
    "features": [
      {
        "title": "KPI-Based Performance Dashboard",
        "description": "A data-driven tracking system using the academy's proprietary 'Seal System' and KPI metrics to visualize student progress. Parents can see attendance records, test scores, improvement trends, and comparative performance — all updated in real-time."
      },
      {
        "title": "Program Management",
        "description": "Two distinct academic tracks — Foundation (Classes 6-9) and Public Exam (Classes 10-12) — each with tailored subject offerings across 20+ subjects including Tamil, English, Sciences, Commerce, and Humanities."
      },
      {
        "title": "Parent Communication Portal",
        "description": "Real-time updates on attendance, daily progress, and performance milestones delivered through the platform and WhatsApp integration — giving parents visibility without requiring them to visit the center."
      },
      {
        "title": "Student Gallery & Social Proof",
        "description": "Achievement showcases featuring top scorers, centum marks, and student success stories — building trust with prospective parents through tangible results rather than marketing claims."
      },
      {
        "title": "Local SEO Strategy",
        "description": "Targeted optimization for Chennai-specific education search queries with structured data for local business, educational institution schema, and review aggregation from Google reviews."
      }
    ],
    "results": [
      "Platform supporting 500+ active students across 7 grade levels",
      "Track record display: 3,000+ students trained, 100% pass rate",
      "Real-time performance dashboards for parent engagement",
      "20+ subject coverage across Foundation and Public Exam programs",
      "ISO-certified operations reflected in platform quality",
      "Local SEO positioning for Chennai tuition market"
    ]
  },
  "volt-dashboard": {
    "overview": "Volt is a premium admin dashboard template designed for developers who need a production-ready starting point for SaaS applications, internal tools, and admin panels. Built with clean HTML and Tailwind CSS, it provides a comprehensive component library with multiple layout options, responsive design, and a maintainable architecture that developers can customize and extend without fighting the codebase.",
    "features": [
      {
        "title": "Production-Ready Component Library",
        "description": "A comprehensive set of UI components including data tables, charts, forms, navigation patterns, stat cards, and notification systems — all styled consistently and ready for integration with any JavaScript framework."
      },
      {
        "title": "Multiple Dashboard Layouts",
        "description": "Several layout variants including sidebar navigation, top navigation, and compact views — each fully responsive and independently customizable. Developers can mix and match layouts for different sections of their application."
      },
      {
        "title": "Dark & Light Themes",
        "description": "Complete theme system with both dark and light variants using Tailwind's native dark mode. All components and layouts are tested in both themes with appropriate contrast ratios and visual hierarchy."
      },
      {
        "title": "Clean Code Architecture",
        "description": "Every file follows consistent naming, indentation, and organization patterns. No unnecessary abstractions, no deeply nested structures — just clean, readable HTML that any developer can understand and modify."
      },
      {
        "title": "Responsive Across All Breakpoints",
        "description": "Every component and layout is tested across phone, tablet, and desktop breakpoints. The responsive behavior is predictable and consistent, with no layout breaks or overflow issues at any viewport width."
      }
    ],
    "results": [
      "Complete dashboard template with 30+ UI components",
      "Multiple layout options for different application types",
      "Full dark and light theme support",
      "Framework-agnostic: works with React, Vue, or vanilla JS",
      "Available on Gumroad as a digital product",
      "Clean, documented codebase for rapid customization"
    ]
  },
  "landing-templates": {
    "overview": "A curated collection of 5 premium landing page templates designed for businesses, startups, and developers who need high-converting pages without starting from scratch. Each template is built with clean HTML and Tailwind CSS, featuring modern design patterns, smooth CSS animations, and mobile-first responsive layouts that are ready for immediate deployment.",
    "features": [
      {
        "title": "5 Distinct Design Languages",
        "description": "Each template has its own visual identity — from bold SaaS landing pages to elegant portfolio styles — ensuring the right aesthetic for different business types and industries."
      },
      {
        "title": "Conversion-Optimized Structure",
        "description": "Every template follows proven landing page psychology: clear above-the-fold value proposition, trust indicators, feature grids, testimonial sections, and strategically placed call-to-action buttons."
      },
      {
        "title": "Smooth CSS Animations",
        "description": "Scroll-triggered animations, hover effects, and micro-interactions that add polish without hurting performance. All animations use CSS transforms and opacity for 60fps rendering on all devices."
      },
      {
        "title": "Mobile-First Responsive",
        "description": "Every template starts from the mobile layout and scales up. Navigation, hero sections, feature grids, and CTAs are all designed to work perfectly on the smallest screens first."
      },
      {
        "title": "Clean Semantic Markup",
        "description": "Proper heading hierarchy, landmark elements, alt attributes, and ARIA labels baked into every template — giving a strong SEO foundation and accessibility baseline out of the box."
      }
    ],
    "results": [
      "5 unique templates covering different business verticals",
      "Conversion-optimized layouts based on landing page best practices",
      "Zero-dependency: no build tools, no frameworks, just open and edit",
      "Consistent 60fps animations across all devices",
      "Available on Gumroad as a digital product",
      "Mobile-first responsive design for all templates"
    ]
  },
  "rentalloop": {
    "overview": "Rentalloop is a modern laptop and IT hardware rental platform serving Chennai's business community. The platform enables companies to rent laptops, MacBooks, gaming machines, workstations, and desktops on flexible terms — hourly, daily, weekly, or monthly — with a 4-hour delivery SLA. The site features an interactive pricing calculator, real-time order tracking UI, and a comprehensive comparison tool that helps businesses evaluate renting versus buying.",
    "features": [
      {
        "title": "Interactive Pricing Calculator",
        "description": "A dynamic tool where users select device specifications, enter daily usage hours and rental duration, and instantly see cost comparisons across hourly, weekly, and monthly billing. The calculator automatically highlights the cheapest option for the user's specific pattern."
      },
      {
        "title": "Rent vs. Buy Comparison",
        "description": "A data-driven comparison showing the total cost of purchasing 25 laptops versus renting them — including hidden costs like IT setup time, repair management, and depreciation — making the financial case for rental crystal clear."
      },
      {
        "title": "4-Hour Delivery SLA Tracking",
        "description": "A visual order tracking interface showing real-time delivery status with stages from order confirmation through imaging, dispatch, and desk-level setup — demonstrating the operational promise before the customer commits."
      },
      {
        "title": "Segment-Specific Messaging",
        "description": "Tailored value propositions for 6 customer segments: IT teams, startups, events, training centers, BPOs, and students — each highlighting the specific benefits and pricing that matter most to that audience."
      },
      {
        "title": "Trust & Certification Displays",
        "description": "ISO 9001:2015 certification, NIST 800-88 data wipe compliance, device insurance coverage, and a 42-point quality checklist — all prominently displayed to address the trust concerns of B2B decision-makers."
      }
    ],
    "results": [
      "5 device categories: Laptops, MacBooks, Gaming, Workstations, Desktops",
      "Hourly pricing starting from Rs. 69/hour for business laptops",
      "Interactive calculator driving pricing transparency and conversions",
      "6 customer segments with tailored messaging and pricing",
      "4-hour delivery SLA with visual tracking interface",
      "B2B compliance: GST invoicing, ISO certification, insured devices"
    ]
  }
};
