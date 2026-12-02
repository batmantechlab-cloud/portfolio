export interface ProjectBlog {
  overview: string;
  challenge: string;
  approach: string;
  techArchitecture: string;
  features: { title: string; description: string }[];
  results: string[];
  lessonsLearned: string;
}

export const PROJECT_CONTENT: Record<string, ProjectBlog> = {
  primefit: {
    overview:
      "PrimeFit is a first-of-its-kind personalized menswear styling platform designed specifically for Indian men. The core idea is simple yet powerful: answer four questions about yourself — your age, height, body build, and skin tone — and receive a curated wardrobe tailored to your unique profile. No fashion jargon, no guesswork, just clothing that works for you. The platform aggregates over 5,000 products from premium brands including Levi's, Rare Rabbit, Jack & Jones, and Campus, scoring each item against the user's profile and explaining exactly why it was recommended.",

    challenge:
      "The Indian menswear market is enormous but underserved when it comes to personalized styling. Most men want to dress well but are overwhelmed by the sheer volume of choices and unfamiliar fashion terminology. The challenge was to build a system that could process multiple body and skin parameters simultaneously, map them to curated product recommendations, and deliver the results in plain language that anyone could understand — all while maintaining a smooth, fast user experience across devices. Additionally, the affiliate commerce model required seamless redirects to brand checkout pages without disrupting the user journey.",

    approach:
      "Batman Tech Lab built PrimeFit using Next.js with server-side rendering for maximum SEO performance — critical for a consumer platform that relies on organic search traffic. The recommendation engine works by cross-referencing user profile data against a product database tagged with compatibility scores for different body types, skin tones, and occasions. Tailwind CSS powers the responsive UI with a clean, editorial design language that feels premium without being intimidating. The affiliate integration required building custom redirect flows that track referral sources while keeping the user experience frictionless.",

    techArchitecture:
      "The frontend is built with Next.js App Router leveraging both SSR and SSG strategies. Product pages use Incremental Static Regeneration to stay fresh without rebuilding the entire site. The recommendation engine runs server-side, processing user profiles against indexed product data to generate personalized feeds. API routes handle affiliate link tracking and analytics. Tailwind CSS with custom design tokens ensures visual consistency across the 20+ page types including style guides, occasion pages, and product discovery flows.",

    features: [
      {
        title: "4-Factor Styling Engine",
        description:
          "The recommendation system processes age, height, body build, and skin tone simultaneously to generate scored product recommendations. Each recommendation includes a plain-English explanation — for example, 'Navy flatters wheatish skin' — removing all fashion jargon from the experience.",
      },
      {
        title: "Occasion-Based Discovery",
        description:
          "Users can browse four curated collections — Everyday, Work, Date Night, and Events — each filtered and scored against their personal profile. This ensures every recommendation is contextually appropriate, whether for a Monday meeting or a Saturday wedding.",
      },
      {
        title: "Comprehensive Style Guides",
        description:
          "A library of editorial-quality guides covering topics like 'Best Colours for Wheatish Skin Men,' 'How Short Men Should Dress to Look Taller,' and body-type specific styling advice. These guides drive organic SEO traffic while providing genuine value to users.",
      },
      {
        title: "Affiliate Commerce Model",
        description:
          "The platform monetizes through affiliate partnerships with premium brands. Users browse and discover on PrimeFit but complete purchases on the brand's own site, ensuring a trusted checkout experience while generating commission revenue.",
      },
      {
        title: "Smart Filtering System",
        description:
          "Users can shop by color palette, budget range, occasion, and brand — all personalized to their profile. The filter system dynamically adjusts available options based on what actually suits the user's characteristics.",
      },
    ],

    results: [
      "5,000+ products curated from premium Indian menswear brands",
      "4 occasion-based collections with personalized scoring",
      "20+ SEO-optimized style guides driving organic traffic",
      "Sub-2-second page loads through SSR and ISR optimization",
      "Zero-friction affiliate checkout flow with conversion tracking",
      "Comprehensive coverage of all Indian body types and skin tones",
    ],

    lessonsLearned:
      "The biggest insight from PrimeFit was that simplification is harder than complexity. Reducing the styling input to just four questions required extensive research into which factors actually matter most for clothing recommendations. The temptation to add more parameters was strong, but each additional question would have reduced conversion rates. The 4-factor model strikes the right balance between personalization accuracy and user effort.",
  },

  primesource: {
    overview:
      "Prime Source Industries is a precision CNC machining company based in Chennai that serves heavy-duty sectors including oil & gas, mining, automotive, industrial machinery, and heavy engineering. The project involved building a modern corporate web presence that communicates technical credibility to B2B buyers while generating qualified leads through industry-specific landing pages and an optimized quote request system.",

    challenge:
      "Manufacturing companies often struggle with their digital presence. The challenge was twofold: first, translating highly technical CNC machining capabilities into web content that decision-makers across five different industries could understand and trust; second, building a lead generation system that qualifies prospects by industry, service type, and project scope before they reach the sales team. The site needed to rank for competitive B2B search terms while maintaining the technical depth that engineers and procurement managers expect.",

    approach:
      "Batman Tech Lab designed the architecture around industry-specific landing pages, each targeting a distinct sector with tailored messaging, service highlights, and social proof. The site uses Next.js for server-side rendering — critical for B2B SEO where search rankings directly impact lead volume. The content strategy balances technical accuracy with accessibility, using service-specific pages (CNC Turning, CNC Milling, Finishing, Custom Components) that double as educational resources and lead generation funnels.",

    techArchitecture:
      "Built on Next.js with the App Router for optimal SEO performance. Each industry page and service page is statically generated with structured data markup for rich search results. The quote request system uses server-side form handling with input validation and industry classification. The blog section implements ISR for fresh content without full rebuilds. Performance optimization includes image lazy-loading, font subsetting, and prefetching for internal navigation.",

    features: [
      {
        title: "Industry-Specific Landing Pages",
        description:
          "Five dedicated pages for Oil & Gas, Mining, Automobile, Industrial Machinery, and Heavy Engineering — each with tailored value propositions, relevant service highlights, and industry-specific CTAs that speak directly to decision-makers in that sector.",
      },
      {
        title: "Service Showcase Architecture",
        description:
          "Detailed pages for CNC Turning, CNC Milling, Finishing Services, and Custom Components — each explaining capabilities, tolerances, materials, and applications with the technical depth that engineers expect from a machining partner.",
      },
      {
        title: "Quality Assurance Display",
        description:
          "A dedicated section showcasing the 4-pillar quality process: in-process inspections, dimensional accuracy checks, material verification, and tolerance alignment — building trust with procurement teams who need certified suppliers.",
      },
      {
        title: "SEO-Optimized Blog",
        description:
          "Technical blog covering topics like 5-axis CNC machining advances and quality standards in heavy engineering. Each article targets high-intent B2B search queries and funnels readers to relevant service pages.",
      },
      {
        title: "Smart Quote Request System",
        description:
          "A multi-step form that classifies leads by industry, service type, and project specifications before submission — giving the sales team qualified, pre-categorized leads instead of generic contact form submissions.",
      },
    ],

    results: [
      "5 industry-targeted landing pages with dedicated SEO strategies",
      "4 detailed service pages covering full CNC machining capabilities",
      "Structured data markup driving rich search result appearances",
      "Mobile-responsive design for on-site engineers and field teams",
      "Blog content strategy targeting high-intent B2B search queries",
      "Lead qualification system reducing sales team response time",
    ],

    lessonsLearned:
      "B2B manufacturing websites require a different content strategy than consumer products. Decision-makers want technical specifications and process documentation, not marketing fluff. The key was building pages that serve dual purposes — educating prospects about capabilities while simultaneously qualifying them as leads through strategic CTA placement and progressive form design.",
  },

  janvey: {
    overview:
      "I. Janvey & Sons is a fourth-generation, family-owned facility products company operating since 1913 in New York. The project was building a full B2B e-commerce platform that could handle the complexity of institutional procurement — from product discovery through bid management — while serving healthcare, education, government, and commercial clients. The platform needed to digitize a century of supplier relationships into a modern, searchable catalog with role-based access controls.",

    challenge:
      "B2B e-commerce is fundamentally different from B2C. Buyers need approval workflows, bid/contract pricing, and institutional purchasing terms that consumer platforms simply do not support. The challenge was building a system that could serve a diverse catalog spanning cleaning supplies, equipment, training services, and more — while supporting multiple user roles, negotiated pricing, and compliance requirements across healthcare, education, and government sectors. The platform also needed to maintain the company's 98% order fill rate promise in a digital context.",

    approach:
      "Batman Tech Lab built the platform on a modern e-commerce stack with Next.js powering the storefront. The architecture separates the presentation layer from the commerce engine, allowing the catalog, pricing, and order management to be managed independently. The product taxonomy was designed around institutional buyer workflows rather than traditional e-commerce categories, with bid/contract sections, sustainability filters, and industry-specific product groupings.",

    techArchitecture:
      "The frontend uses Next.js with dynamic rendering for personalized catalog views based on user role and account type. The e-commerce APIs handle complex pricing logic including contract rates, volume discounts, and institutional terms. Product search uses faceted filtering across multiple dimensions (manufacturer, category, application, certification). The bid management system supports multi-round negotiations with document attachment capabilities. Role-based access controls manage everything from browse-only accounts to purchasing authority hierarchies.",

    features: [
      {
        title: "Institutional Procurement Workflows",
        description:
          "Full procurement lifecycle support including requisition, approval chains, purchase orders, and delivery tracking — designed around how institutional buyers actually purchase, not how consumer e-commerce works.",
      },
      {
        title: "Multi-Category Product Catalog",
        description:
          "A comprehensive catalog spanning cleaning chemicals, equipment, PPE, and more — organized by application and industry rather than just product category, making it intuitive for facility managers to find what they need.",
      },
      {
        title: "Bids & Contracts Management",
        description:
          "A dedicated system for managing institutional bids, government contracts, and negotiated pricing — supporting the formal procurement processes required by healthcare facilities, schools, and government agencies.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Granular permission systems supporting browse-only accounts, purchasing agents with spending limits, account administrators, and institutional buyers with contract-specific pricing visibility.",
      },
      {
        title: "Sustainability & Compliance",
        description:
          "Dedicated sustainability section with product certifications, green alternatives, and compliance documentation — critical for institutional buyers who must meet environmental procurement mandates.",
      },
    ],

    results: [
      "Enterprise B2B platform serving healthcare, education, and government",
      "Multi-category catalog from century-old supplier relationships",
      "Institutional bid and contract management system",
      "Role-based access supporting complex organizational hierarchies",
      "98% order fill rate maintained in the digital platform",
      "Sustainability and compliance documentation integrated into catalog",
    ],

    lessonsLearned:
      "The most important lesson from this project was that B2B e-commerce success depends on understanding the buyer's organizational context, not just their product needs. Features like approval workflows and spending limits exist because B2B purchases involve multiple stakeholders, budgets, and compliance requirements. Building the system around these organizational realities rather than trying to adapt a B2C template made the platform genuinely useful for institutional buyers.",
  },

  "blackbuilding-academy": {
    overview:
      "Black Building Academy is a premier tuition center in Chennai serving students from classes 5 through 12 on the Tamil Nadu State Board curriculum. The project involved building a comprehensive digital platform that handles course management, student performance tracking, and parent communication — supporting 500+ active students and a track record of 3,000+ students trained with a claimed 100% pass rate.",

    challenge:
      "Education platforms face a unique challenge: they must serve three distinct audiences simultaneously — students who need learning resources, parents who need progress visibility, and administrators who need operational tools. The site needed to communicate the academy's value proposition to prospective parents, provide actionable performance data for enrolled families, and support the administrative backbone of a growing institution with ISO-certified processes.",

    approach:
      "Batman Tech Lab built the platform with a clear information architecture that serves each audience through dedicated pathways. The public-facing site focuses on trust-building through results data, student testimonials, and program details. The performance tracking layer uses a KPI system with visual dashboards that make complex academic data accessible to parents. The responsive design was critical — most parent engagement happens on mobile devices during commute times.",

    techArchitecture:
      "The site uses Next.js for optimal performance and SEO — critical for local search visibility in Chennai's competitive tuition market. Static pages for program information and results load instantly, while dynamic dashboards for performance tracking use client-side data fetching. The attendance tracking system integrates with WhatsApp for instant parent notifications. Structured data markup targets local education search queries.",

    features: [
      {
        title: "KPI-Based Performance Dashboard",
        description:
          "A data-driven tracking system using the academy's proprietary 'Seal System' and KPI metrics to visualize student progress. Parents can see attendance records, test scores, improvement trends, and comparative performance — all updated in real-time.",
      },
      {
        title: "Program Management",
        description:
          "Two distinct academic tracks — Foundation (Classes 6-9) and Public Exam (Classes 10-12) — each with tailored subject offerings across 20+ subjects including Tamil, English, Sciences, Commerce, and Humanities.",
      },
      {
        title: "Parent Communication Portal",
        description:
          "Real-time updates on attendance, daily progress, and performance milestones delivered through the platform and WhatsApp integration — giving parents visibility without requiring them to visit the center.",
      },
      {
        title: "Student Gallery & Social Proof",
        description:
          "Achievement showcases featuring top scorers, centum marks, and student success stories — building trust with prospective parents through tangible results rather than marketing claims.",
      },
      {
        title: "Local SEO Strategy",
        description:
          "Targeted optimization for Chennai-specific education search queries with structured data for local business, educational institution schema, and review aggregation from Google reviews.",
      },
    ],

    results: [
      "Platform supporting 500+ active students across 7 grade levels",
      "Track record display: 3,000+ students trained, 100% pass rate",
      "Real-time performance dashboards for parent engagement",
      "20+ subject coverage across Foundation and Public Exam programs",
      "ISO-certified operations reflected in platform quality",
      "Local SEO positioning for Chennai tuition market",
    ],

    lessonsLearned:
      "The key insight from this project was that education platforms succeed when they reduce anxiety. Parents enrolling children in tuition centers are anxious about results and their child's progress. Every feature — from the KPI dashboards to the WhatsApp notifications — was designed to provide reassurance through transparency. The 100% pass rate and student achievements are not just marketing; they are trust signals that the platform surfaces at every opportunity.",
  },

  "volt-dashboard": {
    overview:
      "Volt is a premium admin dashboard template designed for developers who need a production-ready starting point for SaaS applications, internal tools, and admin panels. Built with clean HTML and Tailwind CSS, it provides a comprehensive component library with multiple layout options, responsive design, and a maintainable architecture that developers can customize and extend without fighting the codebase.",

    challenge:
      "Most dashboard templates are either too opinionated (locked into a specific framework or design system) or too bare-bones (requiring significant work to become production-ready). The challenge was creating a template that hits the sweet spot: comprehensive enough to be useful out of the box, but flexible enough to adapt to any project's unique requirements. The code quality had to be high enough that developers would want to build on it rather than replace it.",

    approach:
      "Batman Tech Lab designed Volt with separation of concerns as the core principle. The layout system is independent of the component library, which is independent of the styling. This means developers can swap layouts without rebuilding components, or restyle components without touching the layout. Tailwind CSS was chosen specifically because it allows this kind of modular customization — utility classes can be changed without cascading side effects.",

    techArchitecture:
      "Pure HTML5 and Tailwind CSS with no JavaScript framework dependency — maximizing compatibility with React, Vue, Angular, or any other framework. The CSS architecture uses Tailwind's layer system for organized utility composition. Components follow a consistent naming convention and file structure for easy discovery. Responsive breakpoints use Tailwind's mobile-first approach with consistent tablet and desktop overrides. Dark mode uses Tailwind's built-in dark variant for automatic theme switching.",

    features: [
      {
        title: "Production-Ready Component Library",
        description:
          "A comprehensive set of UI components including data tables, charts, forms, navigation patterns, stat cards, and notification systems — all styled consistently and ready for integration with any JavaScript framework.",
      },
      {
        title: "Multiple Dashboard Layouts",
        description:
          "Several layout variants including sidebar navigation, top navigation, and compact views — each fully responsive and independently customizable. Developers can mix and match layouts for different sections of their application.",
      },
      {
        title: "Dark & Light Themes",
        description:
          "Complete theme system with both dark and light variants using Tailwind's native dark mode. All components and layouts are tested in both themes with appropriate contrast ratios and visual hierarchy.",
      },
      {
        title: "Clean Code Architecture",
        description:
          "Every file follows consistent naming, indentation, and organization patterns. No unnecessary abstractions, no deeply nested structures — just clean, readable HTML that any developer can understand and modify.",
      },
      {
        title: "Responsive Across All Breakpoints",
        description:
          "Every component and layout is tested across phone, tablet, and desktop breakpoints. The responsive behavior is predictable and consistent, with no layout breaks or overflow issues at any viewport width.",
      },
    ],

    results: [
      "Complete dashboard template with 30+ UI components",
      "Multiple layout options for different application types",
      "Full dark and light theme support",
      "Framework-agnostic: works with React, Vue, or vanilla JS",
      "Available on Gumroad as a digital product",
      "Clean, documented codebase for rapid customization",
    ],

    lessonsLearned:
      "Building a template that other developers will use teaches you discipline. Every shortcut you take becomes someone else's technical debt. The biggest lesson was that code readability matters more than cleverness — a template that's easy to understand gets adopted; one that's impressively abstract gets abandoned.",
  },

  "landing-templates": {
    overview:
      "A curated collection of 5 premium landing page templates designed for businesses, startups, and developers who need high-converting pages without starting from scratch. Each template is built with clean HTML and Tailwind CSS, featuring modern design patterns, smooth CSS animations, and mobile-first responsive layouts that are ready for immediate deployment.",

    challenge:
      "Landing pages need to balance aesthetics with conversion psychology. The challenge was creating templates that look premium enough for brand-conscious businesses while being structured for conversion — clear value propositions, strategic CTA placement, social proof sections, and optimized forms. Each template also needed to be different enough to serve distinct use cases while maintaining consistent code quality.",

    approach:
      "Batman Tech Lab started each template with the conversion funnel in mind: hero with value proposition, social proof, features/benefits, pricing or CTA, and footer. Within that framework, each template explores a different visual language — from bold and geometric to clean and minimal. The CSS animations are subtle and purposeful, drawing attention to CTAs and engagement points rather than decorating for decoration's sake.",

    techArchitecture:
      "Pure HTML5 and Tailwind CSS with vanilla JavaScript for interactive elements. No build step required — developers can open the files and start customizing immediately. CSS animations use the intersection observer pattern for scroll-triggered reveals. The semantic HTML structure ensures good baseline SEO without additional configuration. Each template is a self-contained file set with no shared dependencies, allowing developers to pick and deploy individually.",

    features: [
      {
        title: "5 Distinct Design Languages",
        description:
          "Each template has its own visual identity — from bold SaaS landing pages to elegant portfolio styles — ensuring the right aesthetic for different business types and industries.",
      },
      {
        title: "Conversion-Optimized Structure",
        description:
          "Every template follows proven landing page psychology: clear above-the-fold value proposition, trust indicators, feature grids, testimonial sections, and strategically placed call-to-action buttons.",
      },
      {
        title: "Smooth CSS Animations",
        description:
          "Scroll-triggered animations, hover effects, and micro-interactions that add polish without hurting performance. All animations use CSS transforms and opacity for 60fps rendering on all devices.",
      },
      {
        title: "Mobile-First Responsive",
        description:
          "Every template starts from the mobile layout and scales up. Navigation, hero sections, feature grids, and CTAs are all designed to work perfectly on the smallest screens first.",
      },
      {
        title: "Clean Semantic Markup",
        description:
          "Proper heading hierarchy, landmark elements, alt attributes, and ARIA labels baked into every template — giving a strong SEO foundation and accessibility baseline out of the box.",
      },
    ],

    results: [
      "5 unique templates covering different business verticals",
      "Conversion-optimized layouts based on landing page best practices",
      "Zero-dependency: no build tools, no frameworks, just open and edit",
      "Consistent 60fps animations across all devices",
      "Available on Gumroad as a digital product",
      "Mobile-first responsive design for all templates",
    ],

    lessonsLearned:
      "The most valuable lesson from creating landing templates was that constraints drive creativity. Working within the landing page conversion framework — hero, proof, features, CTA — might seem limiting, but it forced me to find visual differentiation within a proven structure. The result is templates that look creative while actually being structured for results.",
  },

  rentalloop: {
    overview:
      "Rentalloop is a modern laptop and IT hardware rental platform serving Chennai's business community. The platform enables companies to rent laptops, MacBooks, gaming machines, workstations, and desktops on flexible terms — hourly, daily, weekly, or monthly — with a 4-hour delivery SLA. The site features an interactive pricing calculator, real-time order tracking UI, and a comprehensive comparison tool that helps businesses evaluate renting versus buying.",

    challenge:
      "The IT hardware rental market in Chennai needed a digital-first platform that could communicate a complex pricing model (hourly billing is unusual for hardware rentals), build trust with B2B buyers who need reliability guarantees, and convert visitors who are comparing renting against traditional purchasing. The challenge was designing a platform that makes an unconventional pricing model feel straightforward while addressing the specific concerns of IT managers, event organizers, and training coordinators.",

    approach:
      "Batman Tech Lab built the platform around its strongest differentiator: hourly billing transparency. The interactive pricing calculator sits at the center of the user experience, letting visitors configure devices, input their usage patterns, and see real-time cost comparisons across billing intervals. The site structure follows the visitor's decision journey — from understanding the service, through pricing exploration, to quote request — with strategic conversion points at each stage.",

    techArchitecture:
      "Built with Next.js for performance and SEO — critical for capturing search traffic from businesses looking for laptop rentals in Chennai. The pricing calculator uses client-side state management for instant feedback as users adjust configurations. The order tracking UI mock demonstrates the operational transparency that B2B clients expect. Responsive design ensures the platform works for IT managers on desktops planning fleet rentals and executives on phones approving quotes.",

    features: [
      {
        title: "Interactive Pricing Calculator",
        description:
          "A dynamic tool where users select device specifications, enter daily usage hours and rental duration, and instantly see cost comparisons across hourly, weekly, and monthly billing. The calculator automatically highlights the cheapest option for the user's specific pattern.",
      },
      {
        title: "Rent vs. Buy Comparison",
        description:
          "A data-driven comparison showing the total cost of purchasing 25 laptops versus renting them — including hidden costs like IT setup time, repair management, and depreciation — making the financial case for rental crystal clear.",
      },
      {
        title: "4-Hour Delivery SLA Tracking",
        description:
          "A visual order tracking interface showing real-time delivery status with stages from order confirmation through imaging, dispatch, and desk-level setup — demonstrating the operational promise before the customer commits.",
      },
      {
        title: "Segment-Specific Messaging",
        description:
          "Tailored value propositions for 6 customer segments: IT teams, startups, events, training centers, BPOs, and students — each highlighting the specific benefits and pricing that matter most to that audience.",
      },
      {
        title: "Trust & Certification Displays",
        description:
          "ISO 9001:2015 certification, NIST 800-88 data wipe compliance, device insurance coverage, and a 42-point quality checklist — all prominently displayed to address the trust concerns of B2B decision-makers.",
      },
    ],

    results: [
      "5 device categories: Laptops, MacBooks, Gaming, Workstations, Desktops",
      "Hourly pricing starting from Rs. 69/hour for business laptops",
      "Interactive calculator driving pricing transparency and conversions",
      "6 customer segments with tailored messaging and pricing",
      "4-hour delivery SLA with visual tracking interface",
      "B2B compliance: GST invoicing, ISO certification, insured devices",
    ],

    lessonsLearned:
      "Rentalloop taught me that in B2B services, the biggest conversion barrier is usually uncertainty, not price. The interactive pricing calculator, the rent-vs-buy comparison, and the visual SLA tracking all serve the same purpose: eliminating unknowns. When businesses can see exactly what they will pay, exactly when they will receive their equipment, and exactly what happens if something goes wrong — the decision to rent becomes straightforward.",
  },
};
