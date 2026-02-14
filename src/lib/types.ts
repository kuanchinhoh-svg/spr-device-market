export interface Dictionary {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    headlineHighlight: string;
    headlineEnd: string;
    subheadline: string;
    cta: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
    chatNow: string;
  };
  models: {
    title: string;
    subtitle: string;
    startingFrom: string;
    unlockBestPrice: string;
  };
  whyUs: {
    title: string;
    subtitle: string;
    reasons: { title: string; description: string }[];
  };
  process: {
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: { question: string; answer: string }[];
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    description: string;
    contactTitle: string;
    phone: string;
    email: string;
    hours: string;
    policiesTitle: string;
    policies: string[];
    achievementTitle: string;
    hqTitle: string;
    hqAddress: string;
    googleMaps: string;
    branchesTitle: string;
    rights: string;
  };
}
