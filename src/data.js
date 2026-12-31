export const SITE_META = {
  title: "NovaCloud Pricing — Starter and Business Plans",
  description: "Simple transparent pricing for NovaCloud Starter and Business plans.",
};

export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    pricePerSeat: 19,
    tagline: "For individuals and tiny teams",
    features: ["Up to 5 projects", "Email support", "Community templates"],
    cta: "Start free trial",
    href: "/signup?plan=starter",
  },
  {
    id: "business",
    name: "Business",
    pricePerSeat: 99,
    tagline: "For scaling organizations",
    features: ["Unlimited projects", "24/7 priority support", "SSO & Audit logs", "Dedicated account manager"],
    cta: "Contact sales",
    href: "/contact?plan=business",
  },
];
