export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "Passed" | "Completed";
  description: string;
  verificationUrl?: string | null;
  image: string;
  skill: string;
};

export const certifications: Certification[] = [
  {
    id: "csa",
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    year: "2026",
    status: "Passed",
    description:
      "Successfully obtained the ServiceNow Certified System Administrator certification, demonstrating knowledge of ServiceNow platform administration and core configuration.",
    verificationUrl: null,
    image: "/images/csa-cert.jpg",
    skill: "Platform Administration & Core Configuration",
  },
];

export const certificationsStats = [
  { value: 1, suffix: "", label: "Verified Certification" },
  { value: 2026, suffix: "", label: "CSA Passed" },
  { value: 1, suffix: "", label: "Enterprise Platform" },
];
