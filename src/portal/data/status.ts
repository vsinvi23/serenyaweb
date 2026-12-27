// Maturity vocabulary used on every product and service page.
// Only use a label that matches the evidence for that capability.
export type Status =
  | "Implemented"
  | "Partial"
  | "Roadmap"
  | "Specified"
  | "To be confirmed"
  | "Not yet"
  | "In development"
  | "To be launched";

export const statusStyle: Record<Status, string> = {
  Implemented: "bg-olive/15 text-olive border-olive/40",
  Partial: "bg-terracotta/10 text-terracotta border-terracotta/40",
  Roadmap: "bg-mutedblue/15 text-mutedblue border-mutedblue/40",
  Specified: "bg-softgrey text-charcoal border-charcoal/20",
  "To be confirmed": "bg-cream text-charcoal/70 border-charcoal/20",
  "Not yet": "bg-white text-charcoal/50 border-charcoal/15",
  "In development": "bg-terracotta/10 text-terracotta border-terracotta/40",
  "To be launched": "bg-mutedblue/15 text-mutedblue border-mutedblue/40",
};
