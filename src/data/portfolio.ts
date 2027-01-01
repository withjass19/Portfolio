export interface AgileSprint {
  sprint: string;
  title: string;
  focus: string;
  feedbackLoop: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  domain: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  agileProcess: string;
  sprints: AgileSprint[];
  metrics: { label: string; value: string }[];
  repoUrl: string;
  liveUrl?: string;
}

export interface StackGroup {
  index: string;
  label: string;
  description: string;
  items: string[];
}

export const DEVELOPER_PROFILE = {
  name: "Jaspreet Singh",
  shortName: "JS",
  role: "Full Stack Web Developer",
  specialization: "MERN Stack",
  location: "Chandigarh, India",
  timezone: "Asia/Kolkata",
  availability: "Available for Full Stack roles — Chandigarh / Remote",
  availabilityDetail:
    "Open to entry-level full-time roles and internships across Chandigarh, Mohali, Panchkula, or Remote.",
  education: [
    {
      degree: "MSc Information Technology",
      status: "Pursuing",
      institution: "Post Graduate Government College, Sector 11 (PGGC-11)",
      location: "Chandigarh",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      status: "Graduate",
      institution: "Post Graduate Government College, Sector 11 (PGGC-11)",
      location: "Chandigarh",
    },
  ],
  experience: {
    role: "Web Development Intern",
    company: "Skillenhance",
    summary:
      "Built responsive interfaces, shipped iterative sprint features, and tightened API integration workflows using modern JavaScript tooling.",
  },
  methodology: {
    name: "Agile Delivery",
    summary:
      "Iterative sprints grounded in real-world user feedback, clean milestones, and continuous testing before every release.",
  },
  links: {
    github: "https://github.com/withjass19",
    linkedin: "https://linkedin.com/in/jaspreet-s-2227a6226",
    email: "mailto:jaspreetmehra185@gmail.com",
    emailDisplay: "jaspreetmehra185@gmail.com",
  },
} as const;

export const MARQUEE_ITEMS = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Socket.io",
  "SQL",
  "Supabase",
  "REST APIs",
  "TypeScript",
];

export const STACK_GROUPS: StackGroup[] = [
  {
    index: "01",
    label: "Frontend",
    description: "Accessible, responsive interfaces engineered for speed and tactile feedback.",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js"],
  },
  {
    index: "02",
    label: "Backend",
    description: "Predictable RESTful architectures and low-latency real-time event pipelines.",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
  },
  {
    index: "03",
    label: "Database",
    description: "Structured relational schemas and flexible document modeling.",
    items: ["MongoDB (Mongoose)", "SQL", "Supabase"],
  },
  {
    index: "04",
    label: "Tools",
    description: "Lean local workflows, version control, debugging, and database inspection.",
    items: ["Git", "VS Code", "Vite", "Chrome DevTools", "MongoDB Compass"],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "reread",
    index: "01",
    title: "ReRead",
    subtitle: "Peer-to-Peer Textbook Reselling Platform",
    category: "Full Stack Marketplace",
    year: "2025",
    domain: "re-read.vercel.app",
    image: "/images/reRead.png",
    imageAlt: "Browser mockup showcase of the live ReRead peer-to-peer textbook reselling platform",
    problem:
      "College students spend heavily on new semester textbooks every six months, while previous batches leave usable books sitting idle without a trusted campus-level exchange.",
    solution:
      "A peer-to-peer marketplace where students discover, list, and resell semester textbooks directly with verified peers — eliminating middlemen and streamlining campus handoffs.",
    features: [
      "User authentication & protected student listing dashboards",
      "Create, edit, and manage semester textbook listings with condition tags",
      "Fast search & multi-filter discovery by course, subject, and price",
      "Real-time buyer–seller messaging powered by Socket.io",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    agileProcess:
      "Built iteratively — starting from core auth & listings, then search/filters, followed by real-time chat driven directly by student usability feedback.",
    sprints: [
      {
        sprint: "Sprint 01",
        title: "Foundation & Auth",
        focus: "JWT authentication flows, MongoDB book schema, and core listing CRUD APIs.",
        feedbackLoop: "Validated signup friction with classmates and trimmed redundant profile fields.",
      },
      {
        sprint: "Sprint 02",
        title: "Discovery & Filters",
        focus: "Responsive catalog grid, keyword search, and subject/semester filtering.",
        feedbackLoop: "Students requested quick price/condition scanning before opening details.",
      },
      {
        sprint: "Sprint 03",
        title: "Real-Time Chat",
        focus: "Bi-directional Socket.io messaging rooms tied directly to individual listings.",
        feedbackLoop: "Replaced slow phone-number sharing with instant in-app pickup coordination.",
      },
    ],
    metrics: [
      { label: "Architecture", value: "MERN + Socket.io" },
      { label: "Sprints", value: "03 Iterative Cycles" },
      { label: "Core Focus", value: "Zero-Friction Trade" },
    ],
    repoUrl: "https://github.com/withjass19",
    liveUrl: "https://re-read.vercel.app/",
  },
  {
    id: "choice-tailor",
    index: "02",
    title: "Choice Tailor",
    subtitle: "Custom Uniform E-Commerce Web App",
    category: "Client Commerce Platform",
    year: "2025",
    domain: "choice-tailor.vercel.app",
    image: "/images/choice-tailor.png",
    imageAlt: "Browser mockup showcase of the live Choice Tailor custom uniform e-commerce web app",
    problem:
      "Army and Air Force personnel posted to distant locations struggled to order accurately fitted, regulation uniforms from their trusted local tailor in Chandigarh without visiting in person.",
    solution:
      "A bespoke e-commerce web platform built for Choice Tailor (Behlana Road, Chandigarh), digitizing remote uniform ordering, reusable measurement profiles, and transparent order tracking.",
    features: [
      "Remote custom uniform ordering tailored for posted defence personnel",
      "Saved measurement profiles for effortless repeat re-orders",
      "End-to-end order status & stitching progress tracking flow",
      "Product catalog & optimized image management via ImageKit and Supabase",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "Supabase", "ImageKit"],
    agileProcess:
      "Shipped in tight sprints with hands-on feedback from the shop owner to simplify measurement entry and clarify order tracking stages.",
    sprints: [
      {
        sprint: "Sprint 01",
        title: "Catalog & Media Pipeline",
        focus: "Uniform categories, ImageKit asset optimization, and Supabase schema setup.",
        feedbackLoop: "Streamlined photo uploads so the shop owner could add garments quickly.",
      },
      {
        sprint: "Sprint 02",
        title: "Measurement Profiles",
        focus: "Structured custom-fit inputs with validation and reusable customer profiles.",
        feedbackLoop: "Simplified technical tailoring terms into clear, guided fields.",
      },
      {
        sprint: "Sprint 03",
        title: "Order Tracking Flow",
        focus: "Clear status transitions from order placement through stitching to dispatch.",
        feedbackLoop: "Removed status ambiguity so posted buyers always know delivery stage.",
      },
    ],
    metrics: [
      { label: "Client", value: "Behlana Rd, CHD" },
      { label: "Media & DB", value: "Supabase + ImageKit" },
      { label: "Delivery", value: "Owner-Validated" },
    ],
    repoUrl: "https://github.com/withjass19/choice-tailor",
    liveUrl: "https://choice-tailor.vercel.app/",
  },
];

export const AGILE_PHASES = [
  {
    id: "plan",
    step: "01",
    label: "Plan",
    title: "Scope lean, real-world milestones",
    detail:
      "Break user problems into focused sprint tickets — prioritizing the core user journey first instead of over-building unused features.",
    artifact: "Backlog · User Stories · DB Schema",
  },
  {
    id: "build",
    step: "02",
    label: "Build",
    title: "Ship vertical full-stack slices",
    detail:
      "Connect React/Next.js UI, Express API routes, and MongoDB/Supabase models in working increments that can be tested immediately.",
    artifact: "Git Branches · REST API · Responsive UI",
  },
  {
    id: "test",
    step: "03",
    label: "Test",
    title: "Verify edge cases & responsiveness",
    detail:
      "Audit forms, API error states, real-time socket sync, and mobile viewports using Chrome DevTools and MongoDB Compass.",
    artifact: "DevTools · Edge States · QA Pass",
  },
  {
    id: "iterate",
    step: "04",
    label: "Iterate",
    title: "Refine from actual user feedback",
    detail:
      "Sit with students or the shop owner, spot friction points immediately, and tighten copy, flows, and speed in the next sprint.",
    artifact: "Usability Notes · Sprint Retro · Release",
  },
];
