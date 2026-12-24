import type {
  NavBarLink,
  SocialLink,
  Identity,
  AboutPageContent,
  ProjectPageContent,
  BlogPageContent,
  HomePageContent,
  WorkWithMePageContent,
} from "./types/config";

export const identity: Identity = {
  name: "Ezra Shively Stjärna",
  logo: "/profile.jpg",
  email: "armyofme@ezrashively.com",
};

export const navBarLinks: NavBarLink[] = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "About",
    url: "/about",
  },
  {
    title: "Resume",
    url: "/assets/ezra-shively-stjarna-resume.pdf",
    external: true,
  },
  {
    title: "Work With Me",
    url: "/work-with-me",
  },
  {
    title: "The Lab",
    url: "/lab",
  },
  {
    title: "Thinking",
    url: "/thinking",
  },
];

export const socialLinks: SocialLink[] = [
  {
    title: "Call or Text Ezra",
    url: "tel:+14153359911",
    icon: "mdi:phone",
  },
  {
    title: "GitHub",
    url: "https://github.com/ezrashivelystjarna",
    icon: "mdi:github",
    external: true,
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/eshively/",
    icon: "mdi:linkedin",
    external: true,
  },
  {
    title: "Mail",
    url: "mailto:armyofme@ezrashively.com",
    icon: "mdi:email",
  },
];

// Home (/)
export const homePageContent: HomePageContent = {
  seo: {
    title: "Ezra Shively Stjärna | Co-founder & COO, QED · Seattle",
    description:
      "Co-founder and Chief Operating Officer of QED. Builds AI systems people can trust. Design researcher since 2004, more than six years at Amazon.",
    image: identity.logo,
  },
  role: "Chief Operating Officer at QED · AI, trust and change",
  description:
    "When software gets cheap, value moves to trust, experience and change. I build AI systems people can trust, design them from real human context, and get organizations to adopt them.",
  socialLinks: [],
  links: [],
};

// About (/about)
export const aboutPageContent: AboutPageContent = {
  seo: {
    title: "About | Ezra Shively Stjärna - Co-founder & COO, QED · Seattle",
    description:
      "Co-founder and Chief Operating Officer of QED. Builds AI systems people can trust. Design researcher since 2004, more than six years at Amazon.",
    image: identity.logo,
  },
  subtitle: "Chief Operating Officer at QED · AI, trust and change",
  about: {
    description: `<p>I'm co-founder and Chief Operating Officer of QED.</p>

<p>When software gets cheap, value moves to trust, experience and change. I build AI systems people can trust, design them from real human context, and get organizations to adopt them.</p>

<p>Before QED I spent more than six years at Amazon. I removed 600,000+ labor hours with AI and automation and cut forecasting error from 29% to under 5%. I also founded Associate Idea Share, Amazon's first frontline ethnography program, and grew it from a 2-person pilot to 22 people in 5 regions.</p>

<p>I've been a design researcher since 2004, with studies for Microsoft, Motorola and UPS. Always open to the right conversation.</p>`,
    image_l: {
      url: "/profile.jpg",
      alt: "Ezra Shively Stjärna",
    },
    image_r: {
      url: "/profile.jpg",
      alt: "Ezra Shively Stjärna",
    },
  },
  work: {
    description: `A career built on understanding systems, human and technical, and redesigning them for scale.`,
    items: [
      {
        title: "Co-founder & Chief Operating Officer",
        company: {
          name: "QED (Quantum Evolution Development)",
          image: "/assets/qed-logo.png",
          url: "https://qevo.dev",
        },
        date: "June 2026 - Present",
        description: "Co-founded QED and built its operating foundation, from governance and equity to IP and compensation. Co-developed RACHEL, an evidence-traced design research method, and led client diagnostics with it.",
      },
      {
        title: "Founder & Principal Consultant",
        company: {
          name: "Army of Me LLC",
          url: "#",
          image: "/assets/army-of-me-logo.svg",
          bareLogo: true,
        },
        date: "2025 - Present",
        description: "Independent consulting in AI adoption, operations and design research.",
      },
      {
        title: "Founder",
        company: {
          name: "Tiny Food Foundry",
          image: "/assets/tff-logo.svg",
          url: "#",
        },
        date: "2026 - Present",
        description: "Earrings cast from real coffee beans. Bronze to platinum.",
      },
      {
        title: "Program Manager II, Change Management | Led global technical programs in DevOps",
        company: {
          name: "Amazon",
          image: "/assets/amazon-logo.jpg",
          url: "/work/amazon",
        },
        date: "2020 - May 2026",
      },
      {
        title: "Internet Sales and Digital Operations Manager",
        company: {
          name: "Carter Motors",
          url: "#",
        },
        date: "2016 - 2020",
      },
      {
        title: "Founder / Creative Director",
        company: {
          name: "TFG Label Consulting",
          url: "#",
        },
        date: "2013 - 2016",
      },
      {
        title: "Program Manager, Innovation & Training",
        company: {
          name: "Inspired by Food",
          url: "#",
        },
        date: "2010 - 2013",
      },
      {
        title: "Design Researcher",
        company: {
          name: "NU Research + Design / Lextant / Sonic Rim",
          url: "#",
        },
        date: "2005 - 2011",
      },
    ],
  },
  connect: {
    description: `Building at QED, and always open to the right conversation about AI, trust and change. Reach out at armyofme@ezrashively.com or on LinkedIn.`,
    links: socialLinks,
  },
};

// Lab (/lab)
export const projectsPageContent: ProjectPageContent = {
  seo: {
    title: "The Lab | Ezra Shively Stjärna",
    description: "Things I build to find out.",
    image: identity.logo,
  },
  subtitle: "Things I build to find out.",
  projects: [],
};

// Pugs (/pugs) — hidden from nav, linked via QR code
export const pugsPageContent = {
  seo: {
    title: "Found a Pug? | Ezra Shively Stjärna",
    description: "You found one of Ezra's pugs! Here's everything you need to get them home safely.",
    image: identity.logo,
  },
  owner: {
    name: identity.name,
    phone: "tel:+14153359911",
    phoneDisplay: "(415) 335-9911",
    email: identity.email,
  },
  dogs: [
    {
      name: "Edith",
      breed: "Pug",
      description: "White body, dark brown head and a white stripe down the forehead. Curly white tail. Also called Edie.",
      color: "Dark brown and white",
      notes: "",
      photo: "edith",
      photoAlt: "Edith, a pug with a white body, a dark brown head and a white stripe on the forehead, lying on a mossy tree root",
      photoPosition: "50% 55%",
    },
    {
      name: "Eleanor",
      breed: "Pug",
      description: "Black, with tan spots above the eyes, a white chest and tan front legs. Also called Elle.",
      color: "Black, tan and white",
      notes: "",
      photo: "eleanor",
      photoAlt: "Eleanor, a black pug with tan spots above the eyes and a white chest, lying on grass with tongue out",
      photoPosition: "50% 25%",
    },
  ],
};

// Thinking (/thinking)
export const blogPageContent: BlogPageContent = {
  seo: {
    title: "Thinking | Ezra Shively Stjärna",
    description: "Writing on AI, trust and change.",
    image: identity.logo,
  },
  subtitle: "Writing on AI, trust and change.",
  // Essays that live in full on Substack. The page shows a card and links out.
  essays: [
    {
      title: "Wiring or weather",
      description: "A small brainless animal has a big question for frontier AI.",
      date: "2026-12-12T15:55:49Z",
      url: "https://distmind.substack.com/p/hydra-nerve-net-wiring-or-weather",
      image: "wiring-or-weather.jpg",
      alt: "A crystal jelly glowing blue against black water. Photo by Sierra Blakely, via Wikimedia Commons.",
      credit: "Photo: Sierra Blakely, via Wikimedia Commons",
    },
    {
      title: "Brainless self-indulgence",
      description: "A lab notebook on an animal with no brain, and the experiments I'm building to understand it.",
      date: "2026-12-08T18:34:52Z",
      url: "https://distmind.substack.com/p/hydra-nerve-net-brainless-learning",
      image: "brainless-self-indulgence.jpg",
      alt: "A living Hydra with hundreds of its neurons circled in color by tracking software.",
      credit: "Still: Hanson et al., 2024, Scientific Reports",
    },
  ],
};

// Work With Me (/work-with-me)
export const workWithMePageContent: WorkWithMePageContent = {
  seo: {
    title: "Work With Me | Ezra Shively Stjärna",
    description: "Independent consulting in AI adoption, operations and design research, through Army of Me LLC.",
    image: identity.logo,
  },
  opening: [
    "Great design is invisible.",
    "At Amazon, our own support rules made us wait two days before answering a seller. No document said why. I got the rule taken out, and the seller response rate went from 9% to 88%. That removed more than 200,000 hours of waiting a year.",
    "Start with the real problem.",
    "Include everyone it touches.",
    "Define success.",
    "Measure what changed.",
  ],
  services: [
    {
      title: "AI adoption",
      description: "People use AI they trust. I start with the people doing the work and find where it actually helps. Then I build it with them, and stay until it's part of how they work.",
    },
    {
      title: "Operations",
      description: "I find the constraint and fix it at the source. I did that at Amazon for more than six years, in a 2,200-person organization serving more than a million sellers.",
    },
    {
      title: "Design research",
      description: "Most product problems are definition problems. Something gets built before anyone asks the right questions. That's where I start. I've done that for Microsoft, Motorola and UPS, among others.",
    },
  ],
  background: "I've spent twenty years in design research and operations. More than six of those were at Amazon, where I removed 600,000+ labor hours with AI and automation. Now I'm COO of QED, and I consult through Army of Me.",
  cta: {
    phone: "(415) 335-9911",
    phoneHref: "tel:+14153359911",
    label: "Call or text",
  },
};
