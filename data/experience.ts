export type TimelineCategory =
  | "Education"
  | "Experience"
  | "Training"
  | "Certification"
  | "Projects";

export type TimelineStatus = "Completed" | "Certified" | "In Progress";

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  type: "Professional Experience" | "Training / Bootcamp" | "Education";
  status: TimelineStatus;
  description: string;
  highlights?: string[];
  tags: string[];
  icon: "building" | "school" | "training";
};

export type EducationItem = {
  period: string;
  title: string;
  institution: string;
  location: string;
  status: TimelineStatus;
  description: string;
};

export type TimelineEntry = {
  date: string;
  title: string;
  organization: string;
  category: TimelineCategory;
  status: TimelineStatus;
  desc: string;
};

export const education: EducationItem[] = [
  {
    period: "2024",
    title: "Baccalauréat – Physical Sciences (PC)",
    institution: "High School Diploma",
    location: "Morocco",
    status: "Completed",
    description:
      "Obtained my Baccalauréat in Physical Sciences, developing a strong foundation in scientific reasoning and analytical thinking.",
  },
  {
    period: "2024 – 2025",
    title: "University Studies in MIP (Mathematics, Computer Science and Physics)",
    institution: "Faculté des Sciences Semlalia – Université Cadi Ayyad",
    location: "Marrakech, Morocco",
    status: "Completed",
    description:
      "Completed one year of university studies in MIP (Mathematics, Computer Science and Physics).",
  },
  {
    period: "2025 – Present",
    title: "Web Development Training",
    institution: "YouCode (UM6P) – Youssoufia",
    location: "Youssoufia, Morocco",
    status: "In Progress",
    description:
      "Currently pursuing technical training focused on software development, programming, Full-Stack development, databases, and modern web technologies.",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Developer Intern",
    company: "C-Digital",
    period: "11 May 2026 – 11 August 2026",
    location: "Marrakech, Morocco",
    type: "Professional Experience",
    status: "Completed",
    description:
      "Worked on CARFORFAR, a premium car rental platform, contributing to frontend and backend development.",
    highlights: [
      "Developing modern and responsive interfaces.",
      "Implementing backend functionalities and REST APIs.",
      "Working with databases and application architecture.",
      "Integrating frontend and backend services.",
      "Developing administrative functionalities.",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "PHP",
      "MySQL",
    ],
    icon: "building",
  },
  {
    role: "ServiceNow ITSM Training",
    company: "UX4MATION",
    period: "03 August 2026 – 14 August 2026",
    location: "Morocco",
    type: "Training / Bootcamp",
    status: "Completed",
    description:
      "Participated in an intensive ServiceNow ITSM training program focused on enterprise service management, ITSM processes, and the ServiceNow platform.",
    highlights: [
      "ServiceNow ITSM fundamentals.",
      "Incident, Problem and Change Management.",
      "CMDB fundamentals.",
      "Configuration and administration of the ServiceNow platform.",
      "Enterprise service management workflows.",
    ],
    tags: [
      "ServiceNow",
      "ITSM",
      "Incident Management",
      "Problem Management",
      "Change Management",
      "CMDB",
    ],
    icon: "training",
  },
];

export const journey: TimelineEntry[] = [
  {
    date: "2024",
    title: "Baccalauréat – Physical Sciences (PC)",
    organization: "Morocco",
    category: "Education",
    status: "Completed",
    desc: "Obtained my Baccalauréat in Physical Sciences, developing a strong foundation in scientific reasoning and analytical thinking.",
  },
  {
    date: "2024 – 2025",
    title: "University Studies in MIP",
    organization: "Faculté des Sciences Semlalia – Université Cadi Ayyad, Marrakech",
    category: "Education",
    status: "Completed",
    desc: "Completed one year of university studies in MIP (Mathematics, Computer Science and Physics).",
  },
  {
    date: "2025 – Present",
    title: "Web Development Training",
    organization: "YouCode (UM6P) – Youssoufia",
    category: "Education",
    status: "In Progress",
    desc: "Currently pursuing technical training focused on software development, programming, Full-Stack development, databases, and modern web technologies.",
  },
  {
    date: "11 May – 11 Aug 2026",
    title: "Full-Stack Developer Internship",
    organization: "C-Digital · Marrakech, Morocco",
    category: "Experience",
    status: "Completed",
    desc: "Worked on CARFORFAR, a premium car rental platform, building responsive Next.js/React interfaces, Laravel REST APIs, database architecture, and administrative features.",
  },
  {
    date: "03 – 14 Aug 2026",
    title: "ServiceNow ITSM Bootcamp",
    organization: "UX4MATION · Completed Training",
    category: "Training",
    status: "Completed",
    desc: "Completed intensive ServiceNow ITSM training covering Incident, Problem and Change Management, CMDB fundamentals, and platform configuration.",
  },
  {
    date: "2026",
    title: "ServiceNow Certified System Administrator (CSA)",
    organization: "ServiceNow",
    category: "Certification",
    status: "Certified",
    desc: "Passed the ServiceNow Certified System Administrator (CSA) certification, validating platform administration and core configuration skills.",
  },
  {
    date: "2026",
    title: "AI, Machine Learning, NLP & Computer Vision Projects",
    organization: "Personal & Academic Projects",
    category: "Projects",
    status: "Completed",
    desc: "Built MindScope (ML), RoadVision AI (YOLOv9), AG News (NLP), Electricity Consumption Forecasting (Azure + ML), and ChestScan AI (CNN / MobileNetV2).",
  },
];

export const aboutStats = [
  { value: 6, suffix: "+", label: "Featured Projects" },
  { value: 7, suffix: "", label: "Skill Categories" },
  { value: 1, suffix: "", label: "ServiceNow CSA" },
  { value: 3, suffix: "", label: "Languages Spoken" },
];
