export const site = {
  name: "Mohamed Ouzzat",
  shortName: "MO.",
  role: "Full-Stack Developer | AI & Machine Learning Enthusiast | ServiceNow Developer",
  url: "https://mohamed-ouzzat.vercel.app",
  location: "Marrakech, Morocco",
  studyLocation: "YouCode (UM6P), Youssoufia",
  nationality: "Moroccan",
  email: "mohamadzat6@gmail.com",
  github: "https://github.com/2003GG",
  linkedin: "https://www.linkedin.com/in/mohamed-ouzzat-0aa656343/",
  cv: "/Mohamed-Ouzzat-CV.pdf",
  tagline:
    "Building impactful digital solutions by combining Full-Stack software engineering, Artificial Intelligence, and ServiceNow.",
  profileParagraphs: [
    "I am a passionate Full-Stack Developer and AI enthusiast from Morocco, currently pursuing my training at YouCode (UM6P), Youssoufia.",
    "My background combines web development, software engineering, Artificial Intelligence, and Machine Learning. I enjoy building modern web applications, developing intelligent solutions, and exploring emerging technologies such as Generative AI, Large Language Models (LLMs), and Agentic AI.",
    "I have hands-on experience with technologies such as React, Next.js, TypeScript, Laravel, Python, and MySQL, alongside professional training and certification in ServiceNow.",
    "My goal is to build impactful digital solutions by combining software development, Artificial Intelligence, and continuous learning.",
  ],
  seoDescription:
    "Mohamed Ouzzat — Full-Stack Developer, AI & Machine Learning Enthusiast, and ServiceNow Developer from Marrakech, Morocco. Training at YouCode (UM6P), Youssoufia. Building modern web apps with Next.js, React, TypeScript, Laravel, Python, and ServiceNow.",
  keywords: [
    "Mohamed Ouzzat",
    "Mohamed Ouzzat Portfolio",
    "Full-Stack Developer Morocco",
    "AI & Machine Learning Enthusiast",
    "Generative AI",
    "LLMs",
    "Agentic AI",
    "ServiceNow Developer",
    "ServiceNow CSA",
    "Next.js Developer",
    "Laravel Developer",
    "TypeScript Developer",
    "Python Machine Learning",
    "YouCode UM6P Youssoufia",
    "Marrakech",
  ],
  available: true,
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "B1" },
  { name: "English", level: "B1" },
] as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "ServiceNow", href: "/servicenow" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Certifications", href: "/certifications" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Email", href: `mailto:${site.email}` },
];

export const heroStats = [
  { value: 6, suffix: "+", label: "Featured Projects" },
  { value: 7, suffix: "", label: "Skill Domains" },
  { value: 1, suffix: "", label: "ServiceNow CSA" },
  { value: 3, suffix: "", label: "Languages" },
];

export const typingWords = [
  "Full-Stack Developer",
  "AI & Machine Learning Enthusiast",
  "ServiceNow Developer",
  "Generative AI & LLMs",
  "Next.js · React · TypeScript",
  "Laravel · PHP · MySQL",
  "Python · Deep Learning",
];

export const bootLines = [
  { prefix: "$", text: "whoami", delay: 0 },
  { prefix: "", text: "Mohamed Ouzzat — Marrakech, Morocco", delay: 450, highlight: true },
  { prefix: "$", text: "cat /etc/specialization.conf", delay: 900 },
  {
    prefix: "",
    text: "fullstack=true | ai_ml=true | servicenow_csa=passed",
    delay: 1350,
    highlight: true,
  },
  { prefix: "$", text: "echo $EDUCATION", delay: 1800 },
  {
    prefix: "",
    text: "YouCode (UM6P), Youssoufia — Web Development (In Progress)",
    delay: 2200,
    highlight: true,
  },
  { prefix: "$", text: "status --available", delay: 2650 },
  {
    prefix: "",
    text: "● Open to collaborations & opportunities",
    delay: 3000,
    highlight: true,
    dot: true,
  },
];

export const expertisePillars = [
  {
    id: "fullstack",
    label: "FULL_STACK",
    title: "Full-Stack Web Development",
    color: "#8b5cf6",
    colorCyan: "#c4b5fd",
    description:
      "Modern, responsive web applications combining polished React/Next.js frontends with structured Laravel REST APIs and MySQL.",
    capabilities: [
      "Next.js & React with TypeScript",
      "Tailwind CSS & shadcn/ui design systems",
      "Laravel & PHP REST APIs and authentication",
      "MySQL relational database design",
      "Frontend–backend integration & admin panels",
    ],
    tools: ["Next.js", "React", "TypeScript", "Laravel", "MySQL"],
    projectCount: 6,
  },
  {
    id: "ai",
    label: "AI_&_ML",
    title: "AI, Machine Learning & LLMs",
    color: "#22d3ee",
    colorCyan: "#22d3ee",
    description:
      "Intelligent solutions spanning Machine Learning, Computer Vision, NLP, Time-Series Forecasting, Generative AI, and Agentic AI.",
    capabilities: [
      "Predictive ML with Python, Pandas, NumPy & Scikit-learn",
      "Computer Vision with CNNs, MobileNetV2 & YOLOv9",
      "NLP text classification with NLTK & TensorFlow",
      "Time-series forecasting with Azure Data Factory",
      "Exploring Generative AI, LLMs & Agentic AI",
    ],
    tools: ["Python", "Scikit-learn", "TensorFlow", "YOLOv9", "LLMs"],
    projectCount: 5,
  },
  {
    id: "servicenow",
    label: "SERVICENOW",
    title: "ServiceNow Platform & ITSM",
    color: "#22d3ee",
    colorCyan: "#67e8f9",
    description:
      "Certified System Administrator (CSA) trained in ITSM processes, CMDB/CSDM fundamentals, and enterprise platform configuration.",
    capabilities: [
      "ServiceNow Certified System Administrator (CSA)",
      "ITSM: Incident, Problem & Change Management",
      "CMDB & CSDM data model fundamentals",
      "Platform administration & core configuration",
      "Enterprise service management workflows",
    ],
    tools: ["ServiceNow", "ITSM", "CMDB", "CSDM", "CSA"],
    projectCount: 1,
  },
];
