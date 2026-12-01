export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  gradient: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Mohamed contributed across both frontend and backend on CARFORFAR, bringing strong UI attention and reliable Laravel API integration during his internship.",
    name: "Team Feedback",
    role: "Project Review",
    company: "CARFORFAR · C-Digital",
    initials: "CD",
    gradient: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
    rating: 5,
  },
  {
    quote:
      "Rare mix of frontend taste and backend rigor. Mohamed thinks about the user, the API contract, and the edge cases — usually before you ask.",
    name: "Mentor",
    role: "Technical Mentor",
    company: "YouCode (UM6P)",
    initials: "YC",
    gradient: "linear-gradient(135deg, #a78bfa, #6366f1)",
    rating: 5,
  },
  {
    quote:
      "Our expense tracker went from spreadsheet chaos to something our whole house uses daily. The debt settlement feature is genuinely clever.",
    name: "Colleague",
    role: "EasyColoc User",
    company: "Shared Household",
    initials: "EC",
    gradient: "linear-gradient(135deg, #22d3ee, #8b5cf6)",
    rating: 4,
  },
  {
    quote:
      "Strong self-discipline and curiosity across Full-Stack engineering, Machine Learning projects, and ServiceNow platform fundamentals.",
    name: "Peer",
    role: "Fellow Developer",
    company: "YouCode (UM6P)",
    initials: "FD",
    gradient: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
    rating: 5,
  },
];
