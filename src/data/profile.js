/**
 * Single source of truth for every piece of content on the site.
 * Updating the portfolio should only ever mean editing this file.
 */

export const person = {
  name: "Ridhesh Chauhan",
  role: "Backend Engineer · Node.js / TypeScript · Python",
  status: "Open to Full-Time SDE / Backend / AI Engineer roles",
  location: "Bengaluru, India",
  email: "ridheshchauhan7@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1rhPeileloe3LgcIKxFv3MX8zkv-l7ZE_/view?usp=share_link",
};

export const links = {
  github: "https://github.com/Ridhesh05",
  linkedin: "https://linkedin.com/in/ridhesh05",
  leetcode: "https://leetcode.com/u/_Ridhesh_0529",
  codechef: "https://www.codechef.com/users/ridhesh",
  notes: "https://engineering-behind-this.vercel.app",
};

export const nav = [
  { id: "00", label: "EXPERIENCE", type: "scroll", target: "experience" },
  { id: "01", label: "PROJECTS", type: "scroll", target: "projects" },
  { id: "02", label: "RESUME", type: "external", target: person.resumeUrl },
  { id: "03", label: "CONTACT", type: "scroll", target: "contact" },
];

/**
 * Opening statement at the top of the content column. Every figure here is
 * already claimed in `experience` below — keep it that way.
 */
export const highlight = {
  label: "What I actually build",
  lines: [
    "The parts nobody demos: queues, retries, ring timeouts, dead-letter paths. The machinery that decides whether 68.2K+ notifications and 3,950+ calls a month land — or quietly don't.",
    "Lately that means hybrid search, embeddings and LLM-backed pipelines that still have to behave under load.",
  ],
};

export const experience = [
  {
    id: "wiingy",
    company: "Wiingy",
    companyNote: "edtech / tutoring platform",
    title: "Backend Developer",
    type: "Full-Time",
    period: "Jan 2026 – Dec 2026",
    location: "Bengaluru",
    points: [
      "Built a multi-channel Notification Service (Node.js, TypeScript, MySQL) delivering 68.2K+ push notifications/month via FCM and APNs, with UUID-based delivery tracking and audit history.",
      "Built the VoIP call dispatch and ring-timeout pipeline handling 3,950+ calls/month at a 75% call reach rate, using APNs VoIP (PushKit), high-priority FCM, Redis ZSET expiry tracking and LiveKit (WebRTC).",
      "Built a timezone-aware, event-driven 5-step Signup CRM for 1,150+ signups/month with 99.5% email delivery; auto-suppressed 47.8% of redundant follow-ups after trial booking.",
      "Built an Impression Tracking pipeline on Redis Streams consumer groups processing 67.1K+ events/month.",
      "Worked on a distributed event scheduler (BullMQ + Redis, indexed queue scans) and set up centralized Grafana logging across microservices.",
    ],
  },
];

export const featuredProjects = [
  {
    id: "zepkit",
    title: "ZepKit: Multilingual Quick-Commerce Search",
    tech: [
      "Node.js",
      "Express",
      "Kafka",
      "TypeSense",
      "Redis",
      "MongoDB",
      "Ollama",
      "Docker",
      "k6",
      "GitHub Actions",
    ],
    points: [
      "Hybrid BM25 + bge-m3 vector search across 14 Indian languages and 8 dark stores",
      "Kafka ingest with a dead-letter queue and 3 retries",
      "Load-tested with k6 at 50 req/s, p95 under 2 s",
      "Stage-2 LTR reranker with a 1.5 s MongoDB timeout and 60 s cache, so search degrades gracefully when the events DB stalls",
      "GitHub Actions CI running syntax checks, JSON dataset validation and node:test unit tests on every push and PR",
    ],
    link: "https://github.com/Ridhesh05/zepkit",
  },
  {
    id: "sentinel",
    title: "Sentinel: AI Task Processor",
    tech: [
      "Python",
      "FastAPI",
      "Redis Streams",
      "PostgreSQL",
      "Gemini API",
      "Docker",
      "Prometheus",
      "SSE",
    ],
    points: [
      "Async AI task pipeline: tasks queued on Redis Streams, processed by workers calling Gemini, results persisted to Postgres",
      "Live task status streamed to clients over SSE; metrics via Prometheus",
    ],
    link: "https://github.com/Ridhesh05/Sentinel-AI-Task-Processor",
  },
];

export const otherProjects = [
  {
    id: "finance",
    title: "Smart Personal Finance Advisor",
    tech: ["Django", "Docker", "ARIMA", "Chart.js"],
    points: [
      "ML-based financial analysis",
      "Expense forecasting system",
      "Auth + interactive dashboard",
    ],
    link: "https://github.com/Ridhesh05/FJ-BE-R2-Ridhesh-Chauhan-IIIT-Pune",
  },
  {
    id: "chat",
    title: "Real-Time Chat System",
    tech: ["Node.js", "Redis", "TypeScript"],
    points: [
      "WebSocket based messaging",
      "One-to-one & group chat",
      "Multi-server architecture",
    ],
    link: "https://github.com/Ridhesh05/Chat-App",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "SQL"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "FastAPI", "REST", "SSE", "WebRTC"],
  },
  {
    group: "AI / GenAI",
    items: [
      "RAG",
      "Vector Search",
      "Embeddings",
      "LLM APIs",
      "MCP",
      "Ollama",
    ],
  },
  {
    group: "Data / Messaging",
    items: ["MySQL", "MongoDB", "Redis", "Kafka", "BullMQ", "TypeSense"],
  },
  {
    group: "Cloud / Ops",
    items: ["AWS", "Docker", "Grafana", "Prometheus", "Git"],
  },
];

export const achievements = [
  "Top 2.4% in JEE Main 2022",
  "1000+ LeetCode problems; Knight badge; max contest rating 1989",
  "3-Star on CodeChef",
  "5th of 200+ teams, DevStorm Hackathon (DevFest 3.0, BITS Goa)",
  "Top 15 nationally, ULIP Hackathon 2024–25 (NLDS)",
];

export const education = [
  {
    id: "iiit-pune",
    degree: "B.Tech, Computer Science & Engineering",
    school: "IIIT Pune",
    period: "2022–2026",
  },
];

export const contactLinks = [
  { label: "LinkedIn", text: "linkedin.com/in/ridhesh05", href: links.linkedin },
  { label: "GitHub", text: "github.com/Ridhesh05", href: links.github },
  {
    label: "Engineering Notes",
    text: "engineering-behind-this.vercel.app",
    href: links.notes,
  },
];
