export const PROFILE = {
  name: "Asad Khan",
  title: "Full Stack & Backend Engineer",
  location: "Karachi, Pakistan",
  experienceYears: "3+ years",
  email: "asadklm30@gmail.com",
  phone: "+92 348 2237240",
  resumeUrl: "/Asad_Khan_Resume.pdf",
  resumeFileName: "Asad_Khan_Resume.pdf",
  summary:
    "Full Stack Developer with 3+ years of experience building web applications, REST APIs and database-driven systems with the MERN stack and PHP/Laravel. Currently working as a Full Stack Engineer and teaching MERN and Laravel at Aptech, writing production code daily while explaining how and why things work.",
  philosophy: [
    {
      title: "Clarity Through Teaching",
      detail:
        "Writing production code daily while teaching MERN and Laravel reinforces clean, readable abstractions—if an architecture cannot be explained clearly, it can be simplified.",
    },
    {
      title: "API & Data-First Engineering",
      detail:
        "Strong backends start with intentional MongoDB/MySQL schema design, predictable REST API contracts, and query optimization before UI polish.",
    },
    {
      title: "Pragmatic Full-Stack Delivery",
      detail:
        "Choosing the right tool for the product—whether MERN with shadcn/ui for reactive dashboards or PHP/Laravel for structured server-rendered & API systems.",
    },
  ],
  interests: [
    "REST API Design & Backend Architecture",
    "Workforce Intelligence & ERP Systems",
    "Database Schema Design([" + "MongoDB, MySQL" + "])",
    "Developer Mentorship & Technical Teaching",
  ].map((item) => item.replace("([", " (").replace("])", ")")),
  socials: {
    github: "https://github.com/akapexion",
    linkedin: "https://linkedin.com/in/asadklm",
    instagram: "https://instagram.com/asadklm",
  },
};

export const EXPERIENCE = [
  {
    id: "mhs",
    role: "Full Stack Engineer",
    company: "MHS Corporation",
    period: "August 2026 – Present",
    current: true,
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "PHP", "Laravel", "MySQL"],
    highlights: [
      "Develop and maintain full-stack web applications using MERN and PHP/Laravel.",
      "Build REST APIs, backend services and database integrations.",
      "Work across frontend and backend development, debugging and application improvements.",
    ],
  },
  {
    id: "aptech",
    role: "Associate Faculty Member",
    company: "Aptech Learning, Shahrah-e-Faisal",
    period: "June 2024 – Present",
    current: true,
    stack: ["MERN Stack", "PHP", "Laravel", "JavaScript ES6+", "MySQL", "MongoDB"],
    highlights: [
      "Teach web development and programming technologies, primarily the MERN stack and Laravel.",
      "Conduct practical sessions and guide students through hands-on projects.",
      "Mentor students and help them build practical software development skills.",
    ],
  },
  {
    id: "time-global",
    role: "Software Engineer",
    company: "Time Global Tech",
    period: "November 2023 – June 2024",
    current: false,
    stack: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Built and maintained web applications using JavaScript and the MERN stack.",
      "Developed frontend components and backend functionality.",
      "Collaborated with team members to deliver client-oriented software solutions.",
    ],
  },
  {
    id: "hebe",
    role: "PHP Developer",
    company: "Hebe Inc",
    period: "February 2023 – October 2023",
    current: false,
    stack: ["PHP", "MySQL", "REST APIs", "JavaScript"],
    highlights: [
      "Developed and maintained PHP-based web applications.",
      "Worked on backend functionality, API integrations and MySQL databases.",
      "Supported application development and maintenance.",
    ],
  },
];

export const SKILLS = [
  {
    category: "Frontend",
    description: "Component-driven interfaces, utility-first styling, and accessible UI primitives.",
    items: [
      { name: "React.js", note: "SPA architecture, hooks, state & routing" },
      { name: "JavaScript ES6+", note: "Async workflows, modular patterns, DOM & APIs" },
      { name: "Tailwind CSS", note: "Responsive layouts & design systems" },
      { name: "shadcn/ui", note: "Accessible dashboard & form components" },
      { name: "DaisyUI", note: "Rapid Tailwind component theming" },
    ],
  },
  {
    category: "Backend",
    description: "Server-side services, RESTful APIs, and full-stack MVC/Node applications.",
    items: [
      { name: "Node.js", note: "Runtime, async I/O & service layer" },
      { name: "Express.js", note: "Middleware, routing & REST endpoints" },
      { name: "PHP", note: "Server-side web applications & integrations" },
      { name: "Laravel", note: "MVC, Eloquent ORM, seeders & auth" },
      { name: "REST API Design and Integration", note: "Resource modeling, validation & third-party APIs" },
    ],
  },
  {
    category: "Databases",
    description: "Relational and document data modeling tuned for real-world workloads.",
    items: [
      { name: "MongoDB", note: "Document modeling & aggregation pipelines" },
      { name: "MySQL", note: "Relational tables, joins & transactions" },
      { name: "Schema Design", note: "Normalized & embedded data structures" },
      { name: "Query Optimization", note: "Indexing & efficient query execution" },
    ],
  },
  {
    category: "Development Tools",
    description: "Version control, API verification, and collaborative engineering workflows.",
    items: [
      { name: "Git", note: "Branching, rebasing & release workflows" },
      { name: "GitHub", note: "Repositories, collaboration & project hosting" },
      { name: "Postman", note: "API collections, auth & endpoint testing" },
      { name: "Thunder Client", note: "In-editor REST request testing" },
    ],
  },
];

export const EDUCATION = {
  degree: {
    title: "BSc Computer Science",
    institution: "University of Karachi",
    period: "2022 – 2024",
    details:
      "Undergraduate studies in Computer Science covering core software engineering, algorithms, data structures, and database systems.",
  },
  certifications: [
    {
      title: "MERN Stack Development",
      issuer: "Aptech Shahrah-e-Faisal Center",
      focus: "MongoDB, Express.js, React.js, Node.js full-stack application development",
    },
    {
      title: "Web Design & Web Engineering",
      issuer: "NAVTTC",
      focus: "Modern frontend web standards, responsive design, and backend web engineering",
    },
  ],
};

export const PROJECTS = [
  {
    id: "strativa-erp",
    title: "Strativa ERP",
    category: "MERN Stack",
    featured: true,
    hasCaseStudy: true,
    tagline: "All-in-one workforce intelligence and HR ERP platform",
    description:
      "All-in-one workforce intelligence and ERP platform that centralizes HR operations and workforce management.",
    liveUrl: "https://strativa-solutions.vercel.app",
    githubUrl: null,
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    features: [
      "Employee Management",
      "Appraisal Automation",
      "Leave Management",
      "Employee Analytics",
      "Payroll and Salary Payslips",
      "Dynamic HR Forms",
    ],
    accent: "from-violet-600 to-indigo-600",
  },
  {
    id: "eliv-store",
    title: "eLiv Store",
    category: "MERN Stack",
    featured: true,
    hasCaseStudy: true,
    tagline: "E-commerce platform with product scraping & AI Instagram generation",
    description:
      "MERN-based e-commerce platform featuring product scraping and AI-powered Instagram post generation with a modern management dashboard.",
    liveUrl: "https://eliv-store.vercel.app",
    githubUrl: null,
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "shadcn/ui"],
    features: [
      "E-commerce functionality",
      "Product scraping",
      "AI-powered Instagram post generation",
      "Modern dashboard built with shadcn/ui",
    ],
    accent: "from-fuchsia-600 to-pink-600",
  },
  {
    id: "wellnex-one",
    title: "Wellnex One",
    category: "React / Frontend",
    featured: true,
    hasCaseStudy: true,
    tagline: "Unified digital HealthTech & fitness ecosystem",
    description:
      "Unified digital ecosystem empowering individuals, gyms, and wellness providers through HealthTech and fitness innovation—showcasing flagship apps SoulWhispers and GymKey.",
    liveUrl: "https://wellnex-one.vercel.app",
    githubUrl: "https://github.com/akapexion/wellnex-system",
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "React Router", "React Hook Form", "Zod"],
    features: [
      "Flagship Apps showcase (SoulWhispers & GymKey)",
      "One-tap gym access & workout analytics overview",
      "Interactive scroll-driven storytelling & animations",
      "Validated contact & onboarding forms with Zod",
    ],
    accent: "from-emerald-600 to-teal-700",
  },
  {
    id: "fitness-tracker",
    title: "Fitness Tracker",
    category: "MERN Stack",
    featured: true,
    hasCaseStudy: false,
    tagline: "Workout, nutrition & goal analytics platform",
    description:
      "Full-stack MERN fitness and nutrition tracking application with workout logging, calorie-based food entries, goal setting, and an interactive statistics dashboard.",
    liveUrl: null,
    githubUrl: "https://github.com/akapexion/fitness-tracker",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    features: [
      "Workout logging & progress monitoring",
      "Goal setting",
      "Nutrition tracking with calorie-based food entries",
      "Interactive fitness statistics dashboard",
    ],
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: "hrms-mern",
    title: "HRMS MERN",
    category: "MERN Stack",
    featured: false,
    hasCaseStudy: false,
    tagline: "Client-server Human Resource Management System",
    description:
      "Full-stack Human Resource Management System structured with separate client and server applications for managing organizational HR workflows.",
    liveUrl: null,
    githubUrl: "https://github.com/akapexion/HRMS-09CMERN",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    features: [
      "Modular client & server MERN architecture",
      "Employee & HR record management",
      "REST API backend integration",
    ],
    accent: "from-sky-500 to-blue-600",
  },
  {
    id: "laravel-lms",
    title: "Laravel LMS",
    category: "PHP / Laravel",
    featured: false,
    hasCaseStudy: false,
    tagline: "Learning Management System in PHP/Laravel",
    description:
      "Full-stack Learning Management System built with PHP/Laravel and Vite for managing courses, educational resources, and student workflows.",
    liveUrl: null,
    githubUrl: "https://github.com/akapexion/laravel-lms",
    tech: ["PHP", "Laravel", "MySQL", "Vite", "JavaScript"],
    features: [
      "Laravel MVC architecture & routing",
      "Relational MySQL database schema & migrations",
      "Vite-bundled frontend assets",
    ],
    accent: "from-rose-500 to-red-600",
  },
  {
    id: "laravel-ecommerce",
    title: "Laravel E-Commerce",
    category: "PHP / Laravel",
    featured: false,
    hasCaseStudy: false,
    tagline: "Full-stack storefront with Laravel & Tailwind CSS",
    description:
      "E-commerce web application built with PHP/Laravel, MySQL, and Tailwind CSS featuring structured backend routes, database models, and storefront views.",
    liveUrl: null,
    githubUrl: "https://github.com/akapexion/a5adkhann-laravel-ecommerce02d",
    tech: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "Vite"],
    features: [
      "Laravel MVC storefront & product management",
      "Tailwind CSS responsive UI",
      "Database migrations & backend validation",
    ],
    accent: "from-indigo-500 to-purple-600",
  },
  {
    id: "paper-sys",
    title: "Paper Submission System",
    category: "React / Frontend",
    featured: false,
    hasCaseStudy: false,
    tagline: "Academic paper submission web interface",
    description:
      "React and Vite web application built for managing academic paper submission requirements and review workflows.",
    liveUrl: "https://paper-sys.vercel.app",
    githubUrl: "https://github.com/akapexion/paper-sys",
    tech: ["React.js", "Vite", "JavaScript ES6+"],
    features: [
      "Structured paper submission workflow",
      "Deployed live on Vercel",
      "Modern React + Vite build",
    ],
    accent: "from-slate-600 to-slate-800",
  },
];

export const CASE_STUDIES = [
  {
    id: "strativa-erp",
    title: "Strativa ERP",
    subtitle: "All-in-One Workforce Intelligence & HR ERP Platform",
    liveUrl: "https://strativa-solutions.vercel.app",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    overview:
      "Strativa ERP is a full-stack workforce intelligence and Enterprise Resource Planning platform designed to centralize human resource operations and workforce management into a single unified web application.",
    problemStatement:
      "Organizations frequently manage employee records, leave requests, performance appraisals, payroll payslips, and custom HR forms across disconnected spreadsheets and standalone tools, leading to fragmented visibility and manual administrative overhead.",
    objectives: [
      "Centralize core HR operations—employee directory, leave tracking, appraisals, and payroll—into one cohesive platform.",
      "Provide actionable workforce visibility through an integrated Employee Analytics module.",
      "Support adaptable organizational workflows via Dynamic HR Forms rather than rigid static templates.",
    ],
    role:
      "Full Stack Engineer responsible for end-to-end MERN stack implementation—designing MongoDB data models, building Express.js/Node.js REST APIs, and developing the React.js operational interface.",
    architecture: {
      verified: [
        "Built on the MERN stack: React.js frontend communicating with a Node.js + Express.js REST API backed by MongoDB.",
        "Modularized by HR domain: Employee Management, Appraisal Automation, Leave Management, Employee Analytics, Payroll & Salary Payslips, and Dynamic HR Forms.",
      ],
      note:
        "Detailed internal deployment topology (e.g., hosting tier, caching, or CI/CD pipeline) is not publicly documented and is omitted rather than assumed.",
    },
    keyFeatures: [
      {
        name: "Employee Management",
        detail: "Centralized lifecycle records and workforce directory.",
      },
      {
        name: "Appraisal Automation",
        detail: "Structured performance review workflows replacing manual evaluation tracking.",
      },
      {
        name: "Leave Management",
        detail: "Request submission, approval tracking, and leave balance visibility.",
      },
      {
        name: "Employee Analytics",
        detail: "Workforce intelligence views surfacing organizational metrics.",
      },
      {
        name: "Payroll & Salary Payslips",
        detail: "Integrated compensation processing and payslip generation.",
      },
      {
        name: "Dynamic HR Forms",
        detail: "Configurable form workflows to accommodate varying HR data collection needs.",
      },
    ],
    challengesAndSolutions: {
      verified: [
        "Coordinating six distinct HR modules (employees, appraisals, leaves, analytics, payroll, dynamic forms) within one coherent React + REST API surface without fragmenting navigation or data models.",
      ],
      note:
        "Specific production incident metrics or internal edge-case benchmarks are not fabricated; architectural decisions reflect the verified module scope.",
    },
    outcome:
      "Delivered a live, deployed workforce intelligence ERP web application (strativa-solutions.vercel.app) unifying six core HR modules on the MERN stack.",
  },
  {
    id: "eliv-store",
    title: "eLiv Store",
    subtitle: "MERN E-Commerce Platform with Product Scraping & AI Social Content",
    liveUrl: "https://eliv-store.vercel.app",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "shadcn/ui"],
    overview:
      "eLiv Store is a MERN-based e-commerce platform that pairs online storefront capabilities with automated product scraping and AI-powered Instagram post generation inside a modern management dashboard.",
    problemStatement:
      "E-commerce operators spend significant manual effort sourcing product catalog data and creating promotional social media posts for each item, slowing down catalog updates and marketing cadence.",
    objectives: [
      "Build a full-stack e-commerce storefront and administrative dashboard on the MERN stack.",
      "Automate product data ingestion through integrated product scraping.",
      "Accelerate social marketing workflows with AI-powered Instagram post generation directly from product data.",
    ],
    role:
      "Full Stack Engineer building the MERN backend services, product scraping pipeline, AI Instagram post generation integration, and modern dashboard UI using shadcn/ui.",
    architecture: {
      verified: [
        "React.js frontend styled with shadcn/ui components for a clean, accessible dashboard and storefront experience.",
        "Node.js + Express.js backend handling catalog APIs, product scraping workflows, and AI post generation endpoints.",
        "MongoDB persistence for products, storefront data, and generated content.",
      ],
      note:
        "Specific third-party AI model provider or scraping target configurations are kept internal to the deployment and not speculated upon.",
    },
    keyFeatures: [
      {
        name: "E-Commerce Functionality",
        detail: "Complete product catalog browsing and store management workflows.",
      },
      {
        name: "Product Scraping",
        detail: "Automated extraction of product details to populate and update the store catalog.",
      },
      {
        name: "AI-Powered Instagram Post Generation",
        detail: "Generates ready-to-use Instagram promotional copy/posts tailored to store products.",
      },
      {
        name: "Modern Dashboard (shadcn/ui)",
        detail: "Consistent, responsive admin interface built with composable shadcn/ui primitives.",
      },
    ],
    challengesAndSolutions: {
      verified: [
        "Bridging automated product scraping and AI content generation with a responsive dashboard UI so non-technical store operators can trigger and review outputs cleanly.",
      ],
      note:
        "Conversion lift or engagement percentages are not fabricated as no analytics telemetry is attached to this portfolio.",
    },
    outcome:
      "Deployed live at eliv-store.vercel.app, demonstrating end-to-end MERN integration combining e-commerce, automation, and AI-assisted marketing.",
  },
  {
    id: "wellnex-one",
    title: "Wellnex One",
    subtitle: "Unified Digital HealthTech & Fitness Ecosystem (Wellnex Systems)",
    liveUrl: "https://wellnex-one.vercel.app",
    githubUrl: "https://github.com/akapexion/wellnex-system",
    stack: ["React.js", "Tailwind CSS", "Framer Motion", "React Router", "React Hook Form", "Zod"],
    overview:
      "Wellnex One (Wellnex Systems) is a unified digital ecosystem empowering individuals, gyms, and wellness providers through HealthTech and fitness innovation—designed around the mission to 'merge wellness with what's next.'",
    problemStatement:
      "Individuals, fitness facilities, and wellness providers often operate across disconnected apps for gym access, workout tracking, mental wellness, and member communication, creating friction for both users and providers.",
    objectives: [
      "Present a cohesive digital ecosystem uniting flagship wellness applications—SoulWhispers and GymKey—under one brand experience.",
      "Deliver an engaging, motion-rich web interface that communicates product value clearly across desktop and mobile devices.",
      "Provide validated onboarding and contact workflows for users and partner gyms.",
    ],
    role:
      "Frontend / Full Stack Engineer implementing the React.js multi-page application, scroll-driven Framer Motion animations, flagship app showcases, and Zod-validated contact workflows.",
    architecture: {
      verified: [
        "React 19 + Vite single-page application with React Router (`Home`, `AboutUs`, `OurApps`, `Contact`).",
        "Tailwind CSS v4 combined with Framer Motion, Lenis smooth scrolling, and TypeAnimation for interactive visual storytelling.",
        "Form state and schema validation powered by React Hook Form and Zod, with toast feedback.",
      ],
      note:
        "Backend mobile app APIs for SoulWhispers and GymKey live outside this web repository (`akapexion/wellnex-system`).",
    },
    keyFeatures: [
      {
        name: "Flagship Apps Showcase (SoulWhispers & GymKey)",
        detail:
          "Highlights GymKey's one-tap gym access, workout analytics dashboard, membership management, and live class scheduling alongside SoulWhispers.",
      },
      {
        name: "Interactive Motion & Scroll Storytelling",
        detail:
          "Custom Loader, ProgressBar, sticky Vision/WhyWellnex sections, ScrollStackSection, FAQSection, and Testimonials.",
      },
      {
        name: "Validated Contact & Partner Onboarding",
        detail: "Schema-validated contact forms using React Hook Form + Zod.",
      },
    ],
    challengesAndSolutions: {
      verified: [
        "Coordinating layered sticky sections (`WhyWellnex` and `OurVision`), smooth scrolling, and multiple Framer Motion animations while keeping mobile and desktop viewports responsive.",
      ],
      note:
        "User metrics shown on the site (e.g., 'Trusted by 10K+ Active Users') reflect the live product copy on wellnex-one.vercel.app.",
    },
    outcome:
      "Live at wellnex-one.vercel.app with open frontend source at github.com/akapexion/wellnex-system.",
  },
];

export const DESKTOP_APPS = [
  { id: "about", title: "About Me", shortTitle: "About Me", color: "from-sky-400 to-blue-600" },
  { id: "projects", title: "Projects", shortTitle: "Projects", color: "from-violet-500 to-purple-700" },
  { id: "casestudies", title: "Case Studies", shortTitle: "Case Studies", color: "from-fuchsia-500 to-rose-600" },
  { id: "experience", title: "Experience", shortTitle: "Experience", color: "from-amber-400 to-orange-600" },
  { id: "skills", title: "Skills", shortTitle: "Skills", color: "from-emerald-400 to-teal-600" },
  { id: "education", title: "Education", shortTitle: "Education", color: "from-indigo-400 to-blue-700" },
  { id: "contact", title: "Contact", shortTitle: "Contact", color: "from-cyan-400 to-sky-600" },
  { id: "resume", title: "Resume", shortTitle: "Resume.pdf", color: "from-rose-500 to-pink-700" },
];
