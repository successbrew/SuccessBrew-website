/**
 * Founders and leaders we've built with — shown as the portrait wall on
 * /personal-branding. `work` is what Successbrew actually did for them.
 *
 * Photos: drop a square headshot at public/founder-branding/people/<slug>.png
 * (a background-removed PNG gives the cleanest result — every portrait then
 * sits on the same brand backdrop) and set `photo` to that path. Until then the
 * card shows a monogram on the same backdrop.
 */
export type FounderClient = {
  slug: string;
  name: string;
  linkedin: string;
  /** Optional one-liner, only where we know it for sure. */
  role?: string;
  work: string[];
  photo?: string;
};

export const FOUNDER_CLIENTS: FounderClient[] = [
  {
    slug: "aaira-kaurr",
    name: "Aaira Kaurr",
    linkedin: "https://www.linkedin.com/in/aairakaurr/",
    role: "Founder, SelfLove Jewels",
    photo: "/founder-branding/people/aaira-kaurr.png",
    work: ["Content shoots", "Editing", "Content management", "LinkedIn · Instagram · YouTube · Facebook"],
  },
  {
    slug: "geetanjali-gupta",
    name: "Geetanjali Gupta",
    linkedin: "https://www.linkedin.com/in/geetanjalig/",
    photo: "/founder-branding/people/geetanjali-gupta.png",
    work: ["Profile design", "Content management"],
  },
  {
    slug: "dr-satyen-sharma", photo: "/founder-branding/people/dr-satyen-sharma.png",
    name: "Dr. Satyen Sharma",
    linkedin: "https://www.linkedin.com/in/dr-satyen-sharma-166328139/",
    work: ["LinkedIn + Instagram", "Content shoots", "Social media management"],
  },
  {
    slug: "prabhat-gupta", photo: "/founder-branding/people/prabhat-gupta.png",
    name: "Prabhat Gupta",
    linkedin: "https://www.linkedin.com/in/prabhat7gupta/",
    work: ["LinkedIn profile optimisation", "Content management"],
  },
  {
    slug: "pia-singh", photo: "/founder-branding/people/pia-singh.png",
    name: "Pia Singh",
    linkedin: "https://www.linkedin.com/in/pia-singh/",
    work: ["Profile redesign", "Content consulting"],
  },
  {
    slug: "rahul-soni", photo: "/founder-branding/people/rahul-soni.png",
    name: "Rahul Soni",
    linkedin: "https://www.linkedin.com/in/thisisrahulsoni/",
    work: ["LinkedIn optimisation", "Content consulting"],
  },
  {
    slug: "harsh-purwar", photo: "/founder-branding/people/harsh-purwar.png",
    name: "Harsh Purwar",
    linkedin: "https://www.linkedin.com/in/harshsagarbio/",
    work: ["LinkedIn profile optimisation"],
  },
  {
    slug: "dillesh-kumar", photo: "/founder-branding/people/dillesh-kumar.png",
    name: "Dillesh Kumar",
    linkedin: "https://www.linkedin.com/in/dilleshkumar/",
    work: ["Profile redesign"],
  },
  {
    slug: "john-alex",
    name: "John Alex",
    linkedin: "https://www.linkedin.com/in/john-alex-myaltid/",
    work: ["Profile redesign"],
  },
  { slug: "deepesh-naini", photo: "/founder-branding/people/deepesh-naini.png", name: "Deepesh Naini", linkedin: "https://www.linkedin.com/in/deepeshnaini/", work: ["Founder-led growth"] },
  { slug: "sanyukt-sekhri", photo: "/founder-branding/people/sanyukt-sekhri.png", name: "Sanyukt Sekhri", linkedin: "https://www.linkedin.com/in/sanyuktsekhri-talkeasio/", work: ["Founder-led growth"] },
  { slug: "ritin-agarwal", photo: "/founder-branding/people/ritin-agarwal.png", name: "Ritin Agarwal", linkedin: "https://www.linkedin.com/in/ritin-agarwal/", work: ["Founder-led growth"] },
  { slug: "heena-arora", photo: "/founder-branding/people/heena-arora.png", name: "Heena Arora", linkedin: "https://www.linkedin.com/in/heena-arora-fundvice/", work: ["Founder-led growth"] },
  { slug: "sumit-agarwal", photo: "/founder-branding/people/sumit-agarwal.png", name: "Sumit Agarwal", linkedin: "https://www.linkedin.com/in/sumit-agarwal-fractional-cfo/", work: ["Founder-led growth"] },
];
