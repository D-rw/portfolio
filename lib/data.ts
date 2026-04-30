export type ProjectDetail = {
  overview: string;
  problem: string;
  solution: string[];
  techRationale?: { tech: string; reason: string }[];
  outcome: string;
  externalHref?: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  description: string;
  year: string;
  category: "Web App" | "Internal Systems" | "Infrastructure";
  tags: string[];
  status: string;
  href?: string;
  detail?: ProjectDetail;
};

export const projects: Project[] = [
  {
    id: "real-estate-platform",
    index: "01",
    title: "Real Estate Platform",
    shortDesc: "Property listing and management platform",
    description:
      "A full-featured real estate platform built for property discovery, listing management, and lead generation. Handles hundreds of active listings with fast search, advanced filtering, and a clean public-facing interface built for conversion — with CRM integration for lead routing and live chat.",
    year: "2026",
    category: "Web App",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    status: "Live",
    href: "https://vartur.ae",
    detail: {
      overview:
        "A public-facing property platform for a Dubai-based real estate company. Designed to handle the full discovery flow — from browsing hundreds of active listings to submitting enquiries — with a fast, polished interface built for conversion, connected to a CRM for lead management and live chat.",
      problem:
        "The company had no centralized digital presence for their property inventory. Listings were managed manually and shared via WhatsApp or static PDFs. There was no way to capture leads, filter by criteria, or give clients a professional browsing experience — and no system to track or follow up on enquiries.",
      solution: [
        "Property listings with advanced filtering by type, area, price range, and status",
        "Fast full-text search across listing titles and descriptions",
        "Contact and enquiry forms integrated with a CRM — leads route directly into the sales pipeline",
        "Live chat widget for real-time client communication",
        "Admin panel for managing listings, images, and enquiries",
        "Optimized image delivery and static generation for performance",
      ],
      techRationale: [
        {
          tech: "Next.js + Supabase",
          reason:
            "Static generation for public listing pages keeps load times fast. Supabase handles the database and auth without the overhead of a separate backend.",
        },
        {
          tech: "CRM Integration",
          reason:
            "The team had an existing CRM pipeline. Connecting the contact forms and adding a live chat widget meant leads flow directly into their workflow — no manual copying, no missed follow-ups.",
        },
        {
          tech: "Tailwind CSS",
          reason:
            "Consistent, responsive design system with minimal CSS footprint — important for a content-heavy page.",
        },
      ],
      outcome:
        "The platform launched in 2026 and is now the primary channel for property enquiries. Leads from the site feed directly into the team's CRM pipeline. Listings are managed by the team via the admin panel with no developer involvement needed for day-to-day updates.",
      externalHref: "https://vartur.ae",
    },
  },
  {
    id: "vartur-hub",
    index: "02",
    title: "Vartur Hub",
    shortDesc: "Internal operations & HR platform",
    description:
      "A real-time operations platform managing vehicle bookings, fleet tracking, HR attendance, leave management, and employee self-service — serving three user groups (public agents, employees, admins) with role-based access and division-gated permissions. Built on Convex for live data sync, with automated email notifications, audit logging, and PDF report generation.",
    year: "2026",
    category: "Internal Systems",
    tags: ["Next.js", "TypeScript", "Convex", "Tailwind CSS", "Shadcn UI"],
    status: "Live",
    detail: {
      overview:
        "Vartur Hub is the internal operating system for a Dubai-based company. It started as a simple vehicle booking tool and grew into a full operations platform — covering fleet management, HR attendance, leave requests, and employee self-service — serving over three distinct user groups simultaneously.",
      problem:
        "Operations were running on a combination of spreadsheets, WhatsApp groups, and verbal confirmations. Vehicle bookings were double-booked. Attendance was tracked manually. There was no way to know who requested what, when, or why — and no audit trail when things went wrong.",
      solution: [
        "Vehicle booking system with real-time conflict detection and fleet availability calendar",
        "HR attendance tracking with daily check-in, late flagging, and monthly summaries",
        "Leave management — submission, approval workflow, balance tracking per employee",
        "Employee self-service portal for viewing payslips, submitting requests, and checking schedules",
        "Role-based access control across three user tiers: public agents, employees, and admins",
        "Division-gated data — employees only see their own division's data by default",
        "Automated email notifications for booking confirmations, leave approvals, and alerts",
        "Audit logging on all sensitive actions for accountability and compliance",
        "PDF report generation for monthly HR summaries and booking records",
      ],
      techRationale: [
        {
          tech: "Convex",
          reason:
            "Real-time data sync without polling. When an admin approves a leave request, the employee's dashboard updates instantly. This was critical for a multi-user system where stale state causes real operational problems.",
        },
        {
          tech: "Next.js App Router",
          reason:
            "Server components for protected dashboard views, client components for interactive booking calendars and live feeds. The split keeps the app fast even with heavy data.",
        },
        {
          tech: "Shadcn UI + Tailwind CSS",
          reason:
            "Internal tools need to be functional and learnable fast. A consistent component system let me ship features quickly without designing every element from scratch.",
        },
      ],
      outcome:
        "Currently in production and used daily by the full team. Eliminated double-bookings on day one. HR processes that took hours of back-and-forth now run through the platform with no manual intervention. The admin team has full visibility across operations from a single dashboard.",
    },
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Systems & Infrastructure",
    items: [
      "Docker",
      "Cloud Deployment",
      "Server Administration",
      "GitHub",
      "Vercel Deployment",
    ],
  },
  {
    category: "Full-Stack Development",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "Server Components",
    ],
  },
  {
    category: "Database & Architecture",
    items: [
      "Convex",
      "PostgreSQL",
      "Supabase",
      "Schema Design",
      "Data Modeling",
    ],
  },
  {
    category: "Frontend & Design",
    items: [
      "Tailwind CSS",
      "Shadcn UI",
      "Responsive Design",
      "Component Architecture",
    ],
  },
  {
    category: "Tooling & Automation",
    items: [
      "Git",
      "Shell Scripting",
      "Process Automation",
      "Internal Tooling",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
};

export const experience: Experience[] = [
  {
    role: "IT Consultant",
    company: "Vartur",
    location: "Dubai, UAE",
    period: "2025 — Present",
    description:
      "Managing enterprise IT infrastructure, server administration, and network operations. Led the development of two production systems: Vartur Hub — a real-time operations platform covering fleet management, HR, and employee self-service across multiple user roles and divisions — and vartur.ae, a public-facing real estate platform handling property listings, search, and lead capture with CRM integration and live chat.",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  year: string;
  /** Optional verify URL — add when you have a credential ID */
  href?: string;
};

// Replace placeholders with your actual certifications when earned.
export const certifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
  },
  {
    name: "CompTIA Network+",
    issuer: "CompTIA",
    year: "2025",
  },
  {
    name: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    year: "2025",
  },
];
