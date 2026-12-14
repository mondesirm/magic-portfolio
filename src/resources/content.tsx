import { Line, Row, Text } from "@once-ui-system/core";
import type { About, Blog, Book, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "Malik",
  lastName: "MONDESIR",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "AI Integration Engineer",
  avatar: "/images/avatar.jpg",
  email: "contact@mondesirm.me",
  location: "Europe/Paris", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["fr", "en"], // optional: Leave the array empty if you don't want to display languages
  locale: "fr", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
  button: "Subscribe",
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/mondesirm",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/mondesirm",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.png",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `${person.name}'s portfolio, showcasing his work as an ${person.role}`,
  headline: <>Streamlining Repetitive Tasks</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Mix Massage Art</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/mixmassage.art",
  },
  subline: (
    <>
      I'm {person.firstName}, an {person.role} in Paris. <br />I integrate digital tools into
      business processes, <br />
      including automation.
    </>
  ),
  latest: "Latest from the blog",
};

const about: About = {
  path: "/about",
  get image() {
    return `/api/og/generate?title=${encodeURIComponent(this.title)}`;
  },
  label: "About",
  title: `About ${person.name}`,
  description: `Meet ${person.name}, an ${person.role} in ${person.location.split("/")[1]?.replace("_", " ")}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    title: "Schedule a call",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm an {person.role} based in {person.location.split("/")[1]?.replace("_", " ")}. I
        integrate digital tools into business processes: automation, and the interfaces around them.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        timeframe: ["2026-12", new Date()],
        company: "_decode pro (decode-pro.fr)",
        role: "AI Integration Engineer",
        achievements: [],
        images: [],
      },
      {
        timeframe: ["2023-08", "2026-12"],
        company: "MALIK MONDESIR (EI) · Drancy (93)",
        role: "Self-employed",
        achievements: [
          <>Redesign of my portfolio website (v2) and development of a CRM</>,
          <>Welcoming an intern and rebranding a company in the wellness sector</>,
          <>
            2 websites in the wellness sector, one of which is for an association for the visually
            impaired
          </>,
          <>3 others in pest control and cleaning, one of which is an e-commerce site</>,
          <>
            Digitalization of a new company specializing in general electrical work and home
            automation
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/mixmassage.art/logo.png",
            alt: "Mix Massage Art",
            width: 3,
            height: 3,
          },
        ],
      },
      {
        timeframe: ["2021-09", "2023-06"],
        company: "Hackers Corporation · Paris 12e",
        role: "Technical Manager / Automation",
        achievements: [
          <>Promotion to team lead and onboarding of new hires</>,
          <>Handling client projects (direct contact and appointment scheduling)</>,
          <>
            Redesign and integration of <b>WooCommerce</b> for <b>ProfilPlus Fabricant</b>
          </>,
          <>
            Partnership request forms for <b>Service Limo Car</b> with <b>Zoho</b>
          </>,
          <>
            Automation of business processes for clients and internal use (<b>Zapier</b> and{" "}
            <b>Zoho</b>) :
          </>,
          <>Daily synchronization of a customer database across two CRMs</>,
          <>Sending emails with employee rankings based on call activity (API)</>,
        ],
        images: [],
      },
      {
        timeframe: ["2021-04", "2021-09"],
        company: "Hackers Corporation · Paris 12e",
        role: "Web & Mobile Application Designer",
        achievements: [
          <>
            One site migration from <b>CakePHP</b> to <b>Laravel</b>
          </>,
          <>
            One application developed with <b>React Native</b>, <b>Expo</b> and <b>Firebase</b>:{" "}
            <b>GMA Adequa</b>
          </>,
          <>
            Three websites developed with <b>Laravel</b>: <b>GMA Adequa</b>, <b>Rentor</b> and{" "}
            <b>Triber</b>
          </>,
          <>
            Two websites developed with <b>WordPress</b>: <b>Vizio</b> and{" "}
            <b>Hackers Corporation</b>
          </>,
        ],
        images: [],
      },
      {
        timeframe: ["2020-01", "2020-08"],
        company: "Hub One · Roissy Charles de Gaulle",
        role: "Office Support Technician Assistant",
        achievements: [
          <>
            Automation using <b>JavaScript</b> and <b>PowerShell</b> for IT asset warranty
          </>,
          <>
            Managing <b>Active Directory</b> accounts across the company's 8 sites
          </>,
          <>
            Configuring mailboxes, <b>MS Exchange</b> distribution lists and <b>MS SharePoint</b>{" "}
            sites
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    courses: [
      {
        timeframe: ["2026", "2027"],
        school: ".decode · Paris 11e",
        degree: "Mastère (5th-year programme)",
      },
      {
        timeframe: ["2020", "2023"],
        school: "École Supérieure du Génie Informatique · Paris 12e",
        degree: "Web engineering programme",
        achievements: [
          <>
            Full-stack development: <b>JS</b> / <b>PHP</b> / <b>Django</b> frameworks, including one
            built from scratch
          </>,
          <>
            Real-time applications: <b>React Native</b>, <b>Flutter</b> / <b>SSE</b>, polling,{" "}
            <b>WebRTC</b> and <b>WebSocket</b>
          </>,
          <>
            DevOps Engineering (environments and cloud): <b>Docker</b>, <b>Kubernetes</b>,{" "}
            <b>Azure</b> and <b>Terraform</b>
          </>,
        ],
      },
      {
        timeframe: ["2016", "2020"],
        school: "Lycée et UFA Robert Schuman · Dugny (93)",
        degree: "BAC STI2D Option SIN + BTS SIO Option SLAM",
        achievements: [
          <>
            Controlling a 3D-printed robotic hand via an <b>Android</b> app, <b>Bluetooth</b>, or
            muscle activity sensors: logic developed with <b>Arduino</b>
          </>,
        ],
      },
    ],
  },
  skills: {
    display: true, // set to false to hide this section
    title: "Skills",
    categories: [
      {
        title: "Technical",
        description: (
          <>
            Digital solutions with <b>Next.js</b> + <b>React</b> / <b>WordPress</b> +{" "}
            <b>Anime.js</b>.
          </>
        ),
        tags: [
          {
            name: "TypeScript",
            icon: "typescript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Prisma",
            icon: "prisma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Visual",
        description: (
          <>
            <b>Canva</b> (logotypes / moodboards / prototypes) and <b>Figma</b> (wireframes / mobile
            application mockups)
          </>
        ),
        tags: [
          {
            name: "Canva",
            icon: "canva",
          },
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/mixmassage.art/og.gif",
            alt: "Mix Massage Art",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const book: Book = {
  path: "/book",
  image: "/images/og/home.png",
  label: "Book",
  title: `Book a call with ${person.name}`,
  description: `Choose the right call type to start the conversation with ${person.name}.`,
  cta: "Book a call",
  section: {
    title: "Choose the right call",
    description: (
      <>Three booking options for the main ways new projects and audits usually begin.</>
    ),
  },
  cards: [
    {
      title: "Discovery Call",
      description: <>Quick intro to see if we are a good fit and what your next step should be.</>,
      duration: "15 min",
      bestFor: "New leads",
      href: "https://cal.eu/mondesirm/discovery-call",
    },
    {
      title: "Project Scoping Call",
      description: (
        <>Review your goals, constraints, timeline, and the systems involved in the project.</>
      ),
      duration: "45 min",
      bestFor: "Project planning",
      href: "https://cal.eu/mondesirm/project-scoping-call",
    },
    {
      title: "Automation / CRM Audit",
      description: (
        <>Audit your automation, CRM, or internal workflow setup to find quick wins and gaps.</>
      ),
      duration: "45 min",
      bestFor: "Existing systems",
      href: "https://cal.eu/mondesirm/automation-crm-audit",
    },
  ],
};

const work: Work = {
  path: "/work",
  get image() {
    return `/api/og/generate?title=${encodeURIComponent(this.title)}`;
  },
  label: "Work",
  title: `${person.name}'s Projects`,
  description: `Design and dev projects by ${person.name}`,
  related: "Related projects",
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const blog: Blog = {
  path: "/blog",
  get image() {
    return `/api/og/generate?title=${encodeURIComponent(this.title)}`;
  },
  label: "Blog",
  title: `${person.name}'s Blog`,
  description: `Read what ${person.name} has been up to recently`,
  recent: "Recent posts",
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const gallery: Gallery = {
  path: "/gallery",
  get image() {
    return `/api/og/generate?title=${encodeURIComponent(this.title)}`;
  },
  label: "Gallery",
  title: `${person.name}'s Gallery`,
  description: `A collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { about, blog, book as booking, gallery, home, newsletter, person, social, work };
