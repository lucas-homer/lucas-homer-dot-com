export interface Role {
  id: string;
  title: string;
  company: string;
  dates: string;
  navLabel: string;
  group?: string;
  category: "professional" | "personal";
  bullets: string[];
  tags: string[];
  links?: { label: string; url: string }[];
}

export interface CourseItem {
  title: string;
  instructor: string;
  type: string;
  dates: string;
  url: string;
  bullets: string[];
}

export const courses: CourseItem[] = [
  {
    title: "Build Your Own Personal AI Assistant",
    instructor: "Matt Pocock",
    type: "Cohort-based Course",
    dates: "December 2025",
    url: "https://www.aihero.dev/cohorts/build-your-own-ai-personal-assistant-in-typescript",
    bullets: [
      "Implemented retrieval techniques (BM25, embeddings, RRF, chunking, reranking), semantic and episodic memory systems, and evaluations",
      "Built tool-calling agents with human-in-the-loop approval, MCP server integration, and deterministic workflows",
      "Vercel AI SDK, Evalite, Langfuse",
    ],
  },
  {
    title: "Advanced MCP",
    instructor: "Kent C. Dodds",
    type: "Workshop",
    dates: "July 2025",
    url: "https://www.epicai.pro/events/workshop-advanced-mcp-features-2025-07-30",
    bullets: [
      "Learned to build real-world AI integrations using MCP SDK features: structured output, sampling, elicitation, progress notifications, cancellation, and dynamic subscriptions",
      "Hands-on debugging and tool design patterns for production MCP integrations",
    ],
  },
];

export interface CompanyGroupInfo {
  company: string;
  description?: string;
}

export const companyGroups: Record<string, CompanyGroupInfo> = {
  rostr: {
    company: "ROSTR",
    description:
      "Music-industry data and intelligence startup. First engineering hire, promoted from Senior to Staff.",
  },
  selectquote: {
    company: "SelectQuote Insurance Services",
    description:
      "National insurance company. ~25-engineer org alongside dedicated DevOps, data, UX, product, and business analyst teams.",
  },
};

export const experience: Role[] = [
  {
    id: "rostr-staff",
    title: "Staff Software Engineer & Lead of Product Engineering",
    company: "ROSTR",
    dates: "Sep 2025 – Present",
    navLabel: "ROSTR",
    group: "rostr",
    category: "professional",
    bullets: [
      "Lead product engineering under the CTO, hands-on across web, iOS, backend, and infrastructure; manage and mentor one engineer, and interviewed and onboarded two more",
      "Led the team's shift to agent-first development: adopted agents first, became the team's top contributor, then moved the whole team over",
      "Built an agent delivery pipeline that scales my own output: agents implement issues on sandboxed cloud VMs and verify changes in preview environments, and agent traces feed self-improvement cycles",
      "Co-built and launched ROSTR's first production MCP server, so customers' AI assistants can query ROSTR data directly: designed the tools, OAuth, per-user and team quotas, and in-tool feedback on top of the partner API's authorization layer, and ran the rollout",
      "Led the web platform rewrite from architecture through launch on Expo and React Native for Web; web and iOS are two apps in one monorepo sharing a stack and design system",
      "Grew the iOS app into the company's first self-serve revenue funnel: native sign-up, in-app trials and purchases, and the Ruby subscription backend",
    ],
    tags: [
      "Technical Leadership",
      "Agentic Development",
      "MCP",
      "TypeScript",
      "React Native",
      "Expo",
      "Ruby",
    ],
  },
  {
    id: "rostr-senior",
    title: "Senior Software Engineer",
    company: "ROSTR",
    dates: "Sep 2023 – Sep 2025",
    navLabel: "ROSTR Senior",
    group: "rostr",
    category: "professional",
    bullets: [
      "Joined as the first engineering hire after the CTO and co-founder",
      "Built and shipped the company's first iOS app as sole engineer, from MVP through App Store releases, on React Native and Expo",
      "Built a HashiCorp Vault cluster on GKE (Terraform, Helm, least-privilege RBAC) with OIDC-based authentication, wired into CI/CD to end secrets sprawl",
      "Modernized CI/CD on GitHub Actions with end-to-end suites in Maestro (iOS) and Playwright (web)",
    ],
    tags: [
      "Full-Stack Development",
      "React Native",
      "Google Cloud Platform",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
    ],
  },
  {
    id: "docketclock",
    title: "Creator & Developer",
    company: "DocketClock",
    dates: "Jun 2026 – Present",
    navLabel: "DocketClock",
    category: "personal",
    bullets: [
      "Tracks federal public-comment deadlines: ingests Federal Register and Regulations.gov notices, which often conflict, and reconciles them into confidence-scored comment windows over an append-only observation log",
      "A deterministic rules engine links extensions, corrections, reopenings, and withdrawals across notices; a narrowly scoped LLM adjudicator decides only the borderline links, with verdict caching and call budgets",
      "Gold-corpus eval suite of 50 human-reviewed notice pairs, gated in CI; a 10-model comparison moved production to a smaller model that scored higher (98% vs 96%) at about a quarter of the latency",
      "A post-close accuracy loop grades every published deadline after its comment period ends, with paging alerts and a dead-man's switch",
      "Structured logs, metrics, dashboards, and LLM tracing (Langfuse, OpenTelemetry GenAI spans) throughout",
      "Started self-hosted on Kubernetes with GitOps (Argo CD, CloudNativePG, Vault, point-in-time backups, rehearsed restore drills), then moved to Cloudflare Containers and Neon Postgres, declared in code with Alchemy",
      "Built agent-first: coding agents implement components against a frozen shared contract, and a separate adversarial agent tries to break each one before it merges",
    ],
    tags: [
      "TypeScript",
      "LLM Evals",
      "LLM Observability",
      "Effect",
      "Postgres",
      "Kubernetes",
      "Cloudflare",
    ],
    links: [{ label: "GitHub", url: "https://github.com/lucas-homer/yokel" }],
  },
  {
    id: "lontano",
    title: "Creator & Developer",
    company: "Lontano",
    dates: "Oct 2026 – Present",
    navLabel: "Lontano",
    category: "personal",
    bullets: [
      "Personal agentic development platform that scales my own output across projects",
      "Labeling a GitHub or Linear issue starts a local orchestrator agent that handles intake and owner approval, then dispatches the work to sandboxed cloud VMs for implementation, testing, and verification",
      "Agents verify every change in preview environments before it reaches review, and agent traces feed self-improvement cycles",
      "Ships continuously: dozens of releases since October",
    ],
    tags: ["Agents", "Agent Verification", "TypeScript", "Cloud VMs"],
  },
  {
    id: "chefdeparty",
    title: "Creator & Developer",
    company: "Chef De Party",
    dates: "Jan 2026 – Present",
    navLabel: "Chef De Party",
    category: "personal",
    bullets: [
      "Built a dinner party planning app to help hosts manage ambitious menus with multi-step preparations, from building a recipe collection through day-of cooking execution",
      "Designed a conversational party wizard using Vercel AI SDK with tool-calling agents for complex tasks like recipe generation and timeline planning, and deterministic regex-based workflows for structured inputs to reduce latency and API costs",
      "Recipes can be generated with AI via Google Gemini, extracted from URLs or photos, or entered manually -- all stored as structured data for reuse across parties",
      "AI-generated cooking timeline works backwards from party time to schedule phased reminders (advance prep, day-before, day-of) delivered via email or synced to Google Calendar",
      "Guest management with shareable invite links, personalized guest links, and email invitations, plus RSVP tracking and potluck-style contribution coordination",
      "Deployed on Cloudflare Workers with D1, Durable Objects for scheduled reminders, and Langfuse for LLM observability",
    ],
    tags: [
      "TypeScript",
      "React",
      "Hono",
      "Cloudflare Workers",
      "Vercel AI SDK",
      "Google Gemini",
      "Drizzle ORM",
    ],
    links: [
      { label: "chefde.party", url: "https://chefde.party" },
      { label: "GitHub", url: "https://github.com/lucas-homer/chefdeparty" },
    ],
  },
  {
    id: "optum",
    title: "Lead Software Engineer",
    company: "Optum",
    dates: "Jan 2023 – Sep 2023",
    navLabel: "Optum",
    category: "professional",
    bullets: [
      "Technical lead for 6 product engineers on the UnitedHealthcare Medicare benefits portal (Next.js, React Native, GraphQL): high traffic, regulated, and reliability-critical",
      "Maintained high stability, availability, and ultimately NPS scores, with automated tests using Playwright, Testing Library, and Jest",
      "Served as the team's DevOps lead, picking up GitHub Actions, Kubernetes (AWS EKS), Helm, and observability with Datadog and Splunk",
      "Mentored other engineers through 1:1s, pair programming, code reviews, and writing documentation",
      "Implemented feature flag and canary release systems with LaunchDarkly and Argo Rollouts to increase rate and stability of production releases",
    ],
    tags: [
      "Full-Stack Development",
      "TypeScript",
      "AWS",
      "Kubernetes",
      "Technical Leadership",
    ],
  },
  {
    id: "utopia",
    title: "Senior Software Engineer",
    company: "Utopia Music",
    dates: "Oct 2022 – Dec 2022",
    navLabel: "Utopia Music",
    category: "professional",
    bullets: [
      "Worked on a team of 5 engineers building a social network for music industry professionals, using TypeScript, Remix, MongoDB, Docker, and GCP",
    ],
    tags: ["TypeScript", "React", "Google Cloud Platform", "Node.js", "Docker"],
  },
  {
    id: "sq-supervisor",
    title: "Application Development Supervisor",
    company: "SelectQuote Insurance Services",
    dates: "Sep 2021 – Oct 2022",
    navLabel: "SQ Supervisor",
    group: "selectquote",
    category: "professional",
    bullets: [
      "Architected a multi-tenant admin dashboard platform (Next.js, Node.js, MariaDB, AWS) that replaced separate per-team dashboards with one configurable codebase, so every line of business shipped features faster",
      "Worked with stakeholders across lines of business to translate business problems into technical requirements",
      "Managed 7 TypeScript engineers, including regular 1:1s, code reviews, and performance evaluations",
    ],
    tags: ["REST APIs", "TypeScript", "Node.js", "AWS", "Next.js"],
  },
  {
    id: "sq-senior",
    title: "Senior Software Engineer",
    company: "SelectQuote Insurance Services",
    dates: "Apr 2020 – Sep 2021",
    navLabel: "SQ Senior",
    group: "selectquote",
    category: "professional",
    bullets: [
      "Built shared design tokens and a React component library adopted across frontend teams, plus form abstractions and custom hooks",
      "Championed frontend chapter's adoption of TypeScript, React-Query, and Next.js through knowledge-transfer talks, writing documentation, and code review feedback",
    ],
    tags: ["REST APIs", "TypeScript", "Storybook", "GitHub", "Next.js"],
  },
  {
    id: "sq-engineer",
    title: "Software Engineer",
    company: "SelectQuote Insurance Services",
    dates: "Sep 2018 – Mar 2020",
    navLabel: "SQ Engineer",
    group: "selectquote",
    category: "professional",
    bullets: [
      "Worked on team of 4 full-stack engineers building cloud-first insurance sales software including CRM and quote tools using React, Redux, Node, and AWS",
    ],
    tags: ["React", "Node.js", "Redux", "Sequelize.js", "AWS"],
  },
  {
    id: "hackforla",
    title: "Software Engineer (Volunteer)",
    company: "Hack for LA",
    dates: "Sep 2019 – Apr 2020",
    navLabel: "Hack for LA",
    category: "personal",
    bullets: [
      "Led frontend development of foodoasis.la, a tool to locate free food in LA metro",
    ],
    tags: [],
  },
  {
    id: "epiq",
    title: "Software Development Apprentice",
    company: "Epiq",
    dates: "May 2018 – Aug 2018",
    navLabel: "Epiq",
    category: "professional",
    bullets: [
      "Shipped React and C#/.NET features to production on the interface that manages data ingestion and processing for a leading e-Discovery platform",
      "Quickly learned new languages and frameworks (C#, .NET) to become valuable contributor to software team",
    ],
    tags: ["JavaScript", "React", "Node.js", "C#", "MSSQL"],
  },
  {
    id: "launchcode",
    title: "Web Development Certificate",
    company: "Launchcode",
    dates: "2017 – 2018",
    navLabel: "Launchcode",
    category: "personal",
    bullets: [],
    tags: [],
  },
  {
    id: "stueve",
    title: "Staff Attorney",
    company: "Stueve Siegel Hanson LLP",
    dates: "Jun 2015 – Nov 2017",
    navLabel: "Stueve Siegel",
    category: "professional",
    bullets: [
      "Worked primarily on the firm's Fair Labor and Standards Act litigation against DIRECTV, managing the third party production practice for hundreds of individual FLSA cases in over 35 federal courts",
      "Worked directly with collective action and individual case plaintiffs across the country, conducting interviews, explaining the law, overseeing production efforts, and drafting discovery pleadings",
      "Drafted briefs and motions at the discovery stage and prepared witnesses, both clients and defense witnesses, for depositions",
    ],
    tags: [],
  },
  {
    id: "hodges",
    title: "Attorney",
    company: "Hodges Law Chartered",
    dates: "Dec 2014 – Jun 2015",
    navLabel: "Hodges Law",
    category: "professional",
    bullets: [
      "Represented plaintiffs in mass-tort product liability litigation against transvaginal mesh manufacturers: client relations, discovery, document review, interrogatories, and motions",
    ],
    tags: [],
  },
  {
    id: "mobar",
    title: "Member, Missouri Bar Association",
    company: "",
    dates: "October 2014",
    navLabel: "MO Bar",
    category: "personal",
    bullets: [],
    tags: [],
  },
  {
    id: "ku-law",
    title: "Juris Doctor",
    company: "University of Kansas School of Law",
    dates: "2011 – 2014",
    navLabel: "KU Law",
    category: "personal",
    bullets: ["Media Law and Technology Certificate"],
    tags: [],
  },
  {
    id: "ku",
    title: "Bachelor of Arts, American Studies",
    company: "University of Kansas",
    dates: "2007 – 2011",
    navLabel: "KU",
    category: "personal",
    bullets: [
      "University Honors Program",
      "Music Minor, Business Minor",
    ],
    tags: [],
  },
];
