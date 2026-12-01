export type ServiceNowCapability = {
  name: string;
  desc: string;
  icon:
    | "cert"
    | "itsm"
    | "cmdb"
    | "csdm"
    | "flow"
    | "rules"
    | "catalog"
    | "incident"
    | "change";
};

export const snCapabilities: ServiceNowCapability[] = [
  {
    name: "CSA Certification (2026)",
    desc: "ServiceNow Certified System Administrator — platform administration and core configuration.",
    icon: "cert",
  },
  {
    name: "ITSM Fundamentals",
    desc: "End-to-end IT Service Management processes aligned with enterprise best practices.",
    icon: "itsm",
  },
  {
    name: "Incident Management",
    desc: "Structured incident intake, prioritization, routing, and resolution workflows.",
    icon: "incident",
  },
  {
    name: "Problem Management",
    desc: "Root-cause investigation workflows to prevent recurring service disruptions.",
    icon: "rules",
  },
  {
    name: "Change Management",
    desc: "Controlled change lifecycle processes protecting service stability.",
    icon: "change",
  },
  {
    name: "CMDB Fundamentals",
    desc: "Configuration items modeled with ownership and dependency relationships.",
    icon: "cmdb",
  },
  {
    name: "CSDM Alignment",
    desc: "Common Service Data Model concepts linking technical CIs to business services.",
    icon: "csdm",
  },
  {
    name: "Platform Administration",
    desc: "Tables, forms, users, groups, roles, and core ServiceNow configuration.",
    icon: "catalog",
  },
  {
    name: "Service Workflows",
    desc: "Enterprise service management workflows practiced during UX4MATION ITSM training.",
    icon: "flow",
  },
];

export const snStats = [
  { value: 1, suffix: "", label: "CSA Certified (2026)" },
  { value: 9, suffix: "", label: "Core Focus Areas" },
  { value: 2, suffix: " wks", label: "UX4MATION Bootcamp" },
  { value: 3, suffix: "", label: "ITSM Core Processes" },
];

export const flowSteps = [
  { step: "Intake", desc: "Incident or service request logged with category & priority." },
  { step: "Classify", desc: "Impact, urgency, and affected CMDB CI identified." },
  { step: "Route", desc: "Assigned to the appropriate support group and owner." },
  { step: "Govern", desc: "Problem or Change Management linked when root cause requires action." },
  { step: "Resolve", desc: "Service restored, documented, and closed cleanly." },
];
