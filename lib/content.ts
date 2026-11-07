// All portfolio content, organised the way the PSP XMB organises media:
// categories run horizontally, items run vertically, items open either a
// settings-style sub list ("sub"), an information screen ("detail") or a link.

import type { SettingKey } from "./settings";

export type IconName =
  | "toolbox"
  | "person"
  | "briefcase"
  | "gamepad"
  | "chip"
  | "globe"
  | "theme"
  | "sound"
  | "system"
  | "info"
  | "profile"
  | "education"
  | "medal"
  | "trophy"
  | "flask"
  | "book"
  | "mail"
  | "linkedin"
  | "github"
  | "resume"
  | "brain"
  | "code"
  | "database"
  | "kanban"
  | "docs";

export type ProjectArt =
  | "agent"
  | "safelybuild"
  | "factory"
  | "bistro"
  | "rag"
  | "torcs"
  | "treap"
  | "blood";

export type Row = {
  id: string;
  label: string;
  /** right-hand value column */
  value?: string;
  /** line shown under the row while it is selected */
  description?: string;
  /** confirming the row opens the option panel for this setting */
  setting?: SettingKey;
  action?: "replay-boot";
  href?: string;
};

export type DetailBlock =
  | { type: "lead"; text: string }
  | { type: "facts"; rows: [string, string][] }
  | { type: "bullets"; title?: string; items: string[] }
  | { type: "text"; title?: string; text: string }
  | { type: "shots"; title?: string; images: { src: string; alt: string }[] };

export type ItemAction = { label: string; href?: string; copy?: string };

export type Item = {
  id: string;
  label: string;
  sublabel?: string;
  icon?: IconName;
  art?: ProjectArt;
  /** background shown while the item is highlighted, like a game's PIC1 */
  pic?: string;
  kind: "sub" | "detail" | "link";
  rows?: Row[];
  href?: string;
  detail?: {
    title: string;
    subtitle?: string;
    blocks: DetailBlock[];
    primary?: { label: string; href: string };
  };
  /** Triangle (options) menu entries */
  actions?: ItemAction[];
};

export type Category = {
  id: string;
  label: string;
  icon: IconName;
  items: Item[];
  /** items use 16:9-ish thumbnails (like PSP game icons) instead of glyphs */
  thumbs?: boolean;
};

export const PERSON = {
  name: "M. Rayyan Khan",
  shortName: "Rayyan Khan",
  role: "AI/Software Engineer & Technical Project Manager",
  location: "Islamabad, Pakistan",
  email: "rayyankhancontact1@gmail.com",
  linkedin: "https://www.linkedin.com/in/rayyankhan33",
  github: "https://github.com/rayyankhan33",
  resume: "/Rayyan_Khan_Resume.pdf",
  site: "https://portfolio33-sigma.vercel.app",
};

const GH = PERSON.github;

export const CATEGORIES: Category[] = [
  {
    id: "settings",
    label: "Settings",
    icon: "toolbox",
    items: [
      {
        id: "theme-settings",
        label: "Theme Settings",
        icon: "theme",
        kind: "sub",
        rows: [
          {
            id: "theme",
            label: "Theme",
            setting: "theme",
            description: "Background style: the Original waves or the Classic wavy lines.",
          },
          {
            id: "color",
            label: "Color",
            setting: "color",
            description: "By Month changes the color every month, the way the PSP does.",
          },
        ],
      },
      {
        id: "sound-settings",
        label: "Sound Settings",
        icon: "sound",
        kind: "sub",
        rows: [
          {
            id: "keytone",
            label: "Key Tone",
            setting: "keyTone",
            description: "Clicks when you move the cursor and select items.",
          },
          {
            id: "bootsound",
            label: "Start-up Sound",
            setting: "bootSound",
            description: "The chime that plays with the start-up animation.",
          },
          {
            id: "volume",
            label: "Volume",
            setting: "volume",
            description: "Volume of key tones and the start-up sound.",
          },
        ],
      },
      {
        id: "system-settings",
        label: "System Settings",
        icon: "system",
        kind: "sub",
        rows: [
          {
            id: "startup",
            label: "Start-up Screen",
            setting: "startup",
            description: "When the power-on screen and start-up animation appear.",
          },
          {
            id: "clock",
            label: "Time Format",
            setting: "clock",
            description: "Format of the clock in the top-right corner.",
          },
          {
            id: "replay",
            label: "Replay Start-up",
            action: "replay-boot",
            value: "",
            description: "Power cycle and watch the start-up animation again.",
          },
        ],
      },
      {
        id: "system-info",
        label: "System Information",
        icon: "info",
        kind: "sub",
        rows: [
          { id: "nick", label: "Nickname", value: "Rayyan" },
          { id: "sw", label: "System Software", value: "Portfolio 6.61" },
          { id: "loc", label: "Location", value: "Islamabad, PK" },
          { id: "built", label: "Built With", value: "Next.js · WebGL · Web Audio" },
          {
            id: "src",
            label: "Source Code",
            value: "GitHub",
            href: `${GH}/portfolio`,
            description: "Opens this site's repository on GitHub.",
          },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    icon: "person",
    items: [
      {
        id: "profile",
        label: "Rayyan Khan",
        sublabel: "AI/Software Engineer · Technical Project Manager",
        icon: "profile",
        kind: "detail",
        detail: {
          title: "M. Rayyan Khan",
          subtitle: "AI/Software Engineer · Technical Project Manager",
          blocks: [
            {
              type: "lead",
              text: "Computer Science student at FAST-NUCES who builds AI systems and manages the delivery around them — from requirement gathering and technical specs to sprint tracking, stakeholder reporting and the code itself.",
            },
            {
              type: "facts",
              rows: [
                ["Based in", "Islamabad, Pakistan"],
                ["Studying", "BS Computer Science, FAST-NUCES (2023 – 2027)"],
                ["Currently", "AI/Software Intern, Genesys Research Lab"],
                ["Works with", "Python, FastAPI, React, Node.js, LangChain, YOLOv8"],
              ],
            },
            {
              type: "text",
              title: "What I build",
              text: "Computer-vision pipelines that check safety rules on live camera feeds, LLM agents that call tools and reconcile documents, retrieval-augmented assistants, and the full-stack dashboards that make their output readable for people who are not engineers.",
            },
            {
              type: "text",
              title: "How I work",
              text: "Agile and documented: requirements and scope first, a Jira or Trello board for the sprints, design decisions written down for the next person, and honest notes about limits. I am comfortable translating between business discussions and engineering detail.",
            },
          ],
        },
      },
      {
        id: "education",
        label: "Education",
        sublabel: "FAST-NUCES · BS Computer Science",
        icon: "education",
        kind: "detail",
        detail: {
          title: "Education",
          subtitle: "National University of Computing and Emerging Sciences (FAST-NUCES)",
          blocks: [
            {
              type: "facts",
              rows: [
                ["Degree", "Bachelor of Science in Computer Science"],
                ["Campus", "Islamabad, Pakistan"],
                ["Years", "2023 – 2027"],
              ],
            },
            {
              type: "bullets",
              title: "Relevant coursework",
              items: [
                "Software Engineering",
                "Software Project Management",
                "Data Structures & Algorithms",
                "Artificial Intelligence",
                "Database Systems",
                "Operating Systems",
                "Compiler Construction",
              ],
            },
          ],
        },
      },
      {
        id: "certifications",
        label: "Certifications",
        sublabel: "AI for Everyone · DeepLearning.AI",
        icon: "medal",
        kind: "detail",
        detail: {
          title: "Certifications",
          blocks: [
            {
              type: "facts",
              rows: [
                ["Course", "AI for Everyone"],
                ["Issuer", "DeepLearning.AI"],
                ["Year", "2025"],
              ],
            },
            {
              type: "text",
              text: "Covers what AI can and cannot do, how AI projects are scoped and run inside organisations, and how to work with data and engineering teams on them.",
            },
          ],
        },
      },
      {
        id: "activities",
        label: "Activities",
        sublabel: "Speed Programming · University Job Fair",
        icon: "trophy",
        kind: "detail",
        detail: {
          title: "Activities & Leadership",
          blocks: [
            {
              type: "facts",
              rows: [
                ["Competition", "Speed Programming Competition, FAST (2024)"],
                ["Volunteer", "Usher, University Job Fair (2025)"],
              ],
            },
            {
              type: "bullets",
              title: "Speed Programming Competition",
              items: [
                "Solved algorithmic problems under timed conditions as part of a 3-person team.",
              ],
            },
            {
              type: "bullets",
              title: "University Job Fair",
              items: [
                "Primary liaison for visiting hiring companies.",
                "Handled real-time coordination between companies, students and organisers across a large campus event.",
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    icon: "briefcase",
    items: [
      {
        id: "genesys",
        label: "Genesys Research Lab",
        sublabel: "AI/Software Intern · Jul 2026 – Present",
        icon: "flask",
        kind: "detail",
        detail: {
          title: "Genesys Research Lab — FAST-NUCES",
          subtitle: "AI/Software Intern (Technical Project Management & Engineering)",
          blocks: [
            {
              type: "facts",
              rows: [
                ["Period", "July 2026 – Present"],
                ["Location", "Islamabad, Pakistan"],
                ["Project", "Intelligent Invoice Processing system"],
                ["Stack", "Python · LLM API · Tesseract · PaddleOCR · Jira"],
              ],
            },
            {
              type: "bullets",
              title: "What I do",
              items: [
                "Manage the end-to-end lifecycle of the invoice system: lead requirement gathering, define technical specifications, coordinate module-level tasks across the team and track sprint progress on a Jira board.",
                "Translate business requirements into solution architecture and system design documentation that keeps engineering output aligned with stakeholder expectations.",
                "Designed a hybrid discrepancy-resolution engine: rule-based accounting checks handle the clear cases, and an LLM API reasons about ambiguous mismatches — flagging them and suggesting corrections across varied enterprise document layouts.",
                "Built a multi-OCR pipeline (Tesseract, PaddleOCR) and wrote process-improvement proposals that reduced manual data entry; design decisions are documented for review and onboarding.",
              ],
            },
          ],
        },
      },
      {
        id: "tutor",
        label: "Freelance Tutor",
        sublabel: "Physics & Chemistry · 2023 – 2025",
        icon: "book",
        kind: "detail",
        detail: {
          title: "Freelance Tutor — Physics & Chemistry",
          subtitle: "Self-employed · International high-school students",
          blocks: [
            {
              type: "facts",
              rows: [
                ["Period", "2023 – 2025"],
                ["Location", "Remote"],
                ["Students", "10+ across multiple time zones"],
              ],
            },
            {
              type: "bullets",
              items: [
                "Independently managed scheduling, client communication and progress tracking for every student.",
                "Raised average exam scores by 12% with structured, outcome-focused lesson plans.",
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    icon: "gamepad",
    thumbs: true,
    items: [
      {
        id: "jobtracker",
        label: "JobTracker Agent",
        sublabel: "Agentic AI · bounded tool-using agent",
        art: "agent",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/student-agent` },
          { label: "Copy Link", copy: `${GH}/student-agent` },
        ],
        detail: {
          title: "JobTracker — Bounded Job-Application Agent",
          subtitle: "An agent that turns plain-language requests into validated operations on a job-application board — and knows when to stop",
          primary: { label: "View on GitHub", href: `${GH}/student-agent` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2026 · Agentic AI course (Agent Arena)"],
                ["Stack", "Python · FastAPI · LangChain · Gemini (JSON mode) · Pydantic · Docker"],
                ["Interface", "GET /health · GET /arena/manifest · POST /arena/run · chat demo UI"],
                ["Quality", "44 offline tests · 15 public evaluation cases"],
              ],
            },
            {
              type: "lead",
              text: "The model influences the path; the system owns validation, limits and stopping. JobTracker searches, adds, updates and de-duplicates applications and drafts follow-up emails — which are never sent. Missing details trigger a clarifying question, and anything consequential is handed to a human.",
            },
            {
              type: "bullets",
              title: "How it stays bounded",
              items: [
                "Every model reply must parse into a strict AgentDecision schema, then pass semantic checks: the tool exists, its arguments match a typed model, and the target record was actually named by the user or found by a tool — never taken from untrusted pasted text.",
                "A policy gate gives every tool a permission: reading and sandbox edits run automatically; delete, send-email and submit are approval-required and have no implementation at all, so they can never execute.",
                "Budgets on steps, tokens, cost and time; up to two repair attempts with validator feedback; a no-progress loop guard; tool timeouts and retries; and a fallback model if the provider fails.",
                "Every run ends in a typed, machine-readable status — completed, needs_clarification, approval_required, blocked, or a specific failure — with a stop reason.",
              ],
            },
            {
              type: "text",
              title: "Evaluation",
              text: "A model-selection experiment runs the same 15 cases (normal tasks plus adversarial categories such as prompt injection, malformed output and broken tools) against each model, measuring task success, structured-output validity, first-action choice, latency, tokens and cost.",
            },
          ],
        },
      },
      {
        id: "safelybuild",
        label: "SafelyBuild",
        sublabel: "AI site monitoring · Final Year Project",
        art: "safelybuild",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/SafelyBuild` },
          { label: "Copy Link", copy: `${GH}/SafelyBuild` },
        ],
        detail: {
          title: "SafelyBuild",
          subtitle: "Construction progress, cost and safety — measured from fixed cameras nobody on site can edit",
          primary: { label: "View on GitHub", href: `${GH}/SafelyBuild` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2026 · Final Year Project (in progress)"],
                ["Stack", "React + Vite · Node/Express · PostgreSQL · FastAPI + OpenCV"],
                ["AI", "Pluggable model backends · crack-detection CNN (SDNET2018)"],
                ["Quality", "261 automated tests"],
              ],
            },
            {
              type: "lead",
              text: "An engineer enters only the bill of quantities, the crews and the equipment. Everything else — how far each part of the building has got, how much material and money it took, which defects and hazards exist — is measured automatically from camera frames.",
            },
            {
              type: "bullets",
              title: "Highlights",
              items: [
                "Forecasts final cost and finish date with earned-value maths, shown to investors as a plain-language dashboard.",
                "Engineer view with BOQ and ACI 211.1/318 estimates, schedule, risk matrix, hazard categories, ALARP zones and bow-tie analysis.",
                "Tamper resistance: frames are accepted only from registered cameras (secret key, clock check, replay protection), and a hazard closes only after cameras show the area clean on 3 consecutive days.",
                "Trained crack-detection model with a CCTV video monitor that can be switched on as an inference backend.",
              ],
            },
            {
              type: "text",
              title: "Status",
              text: "Sprint 1 (FYP-1 mid evaluation). The platform and pipeline work end to end on synthetic camera frames; accuracy on real site footage has not been measured yet, and the README says so up front.",
            },
          ],
        },
      },
      {
        id: "factory",
        label: "Factory Compliance",
        sublabel: "Computer vision · YOLOv8 + FastAPI",
        art: "factory",
        pic: "/projects/factory-dashboard.webp",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/factory-compliance-system` },
          { label: "Copy Link", copy: `${GH}/factory-compliance-system` },
        ],
        detail: {
          title: "Factory Compliance & Alert Escalation System",
          subtitle: "Real-time unsafe-behaviour detection on factory surveillance video",
          primary: { label: "View on GitHub", href: `${GH}/factory-compliance-system` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2026"],
                ["Stack", "Python · YOLOv8n · OpenCV · FastAPI · SQLite"],
                ["Output", "Live dashboard · alert timeline · CSV/JSON audit log"],
              ],
            },
            {
              type: "lead",
              text: "Ingests factory video, parses a regulatory policy PDF into rules, detects unsafe behaviour as it happens, grades each violation by severity and routes alerts to a live operations dashboard.",
            },
            {
              type: "bullets",
              title: "How it works",
              items: [
                "Five-module pipeline: policy parser → YOLOv8n localisation of people and forklifts → classical CV compliance checks → severity matrix (LOW / MEDIUM / HIGH / CRITICAL) → escalation and report generation.",
                "Classical CV answers the policy questions: HSV floor masks for walkway violations, torso colour for missing vests, Canny edge density for open panels, connected components for forklift overloads.",
                "Analyses every 5th frame and carries annotations forward so playback stays smooth.",
                "FastAPI dashboard with an MJPEG live feed, a server-sent-events alert timeline and a SQLite audit log with CSV export.",
              ],
            },
            {
              type: "shots",
              title: "Screens",
              images: [
                { src: "/projects/factory-dashboard.webp", alt: "Live feed monitor flagging a forklift overload as CRITICAL" },
                { src: "/projects/factory-alerts.webp", alt: "Alert timeline stream with severity, zone and policy section" },
                { src: "/projects/factory-log.webp", alt: "Historical log with filters and CSV/JSON export" },
              ],
            },
          ],
        },
      },
      {
        id: "bistro",
        label: "Bistro Prompt",
        sublabel: "LLM tool calling · LangChain + Gemini",
        art: "bistro",
        pic: "/projects/bistro-prompt.webp",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/Tool-Calling` },
          { label: "Copy Link", copy: `${GH}/Tool-Calling` },
        ],
        detail: {
          title: "Bistro Prompt",
          subtitle: "A restaurant you order from entirely by chat — no buttons",
          primary: { label: "View on GitHub", href: `${GH}/Tool-Calling` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2026"],
                ["Stack", "Express · LangChain · Gemini 2.5 Flash · Zod"],
                ["Tools", "7 functions bound to the model"],
              ],
            },
            {
              type: "lead",
              text: "Browsing the menu, adding and removing items, changing quantities and placing the order all happen through natural language.",
            },
            {
              type: "bullets",
              title: "How it works",
              items: [
                "search_menu, add_to_cart, remove_from_cart, update_quantity, view_cart, clear_cart and place_order are defined with LangChain's tool() helper and bound to Gemini with bindTools().",
                "When Gemini answers with tool calls, the server runs the matching function against the cart, sends the result back and repeats until the model replies in plain text.",
                "The loop is capped at 6 iterations per request as a guard against runaway calls; inputs are validated with Zod schemas.",
              ],
            },
            {
              type: "shots",
              images: [{ src: "/projects/bistro-prompt.webp", alt: "Menu on the left, chat ordering and order ticket on the right" }],
            },
          ],
        },
      },
      {
        id: "rag",
        label: "Personal RAG Assistant",
        sublabel: "Retrieval-augmented chat over PDFs",
        art: "rag",
        pic: "/projects/rag-assistant.webp",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/personal-rag-bot-` },
          { label: "Copy Link", copy: `${GH}/personal-rag-bot-` },
        ],
        detail: {
          title: "Personal RAG Assistant",
          subtitle: "Ask questions about a PDF and get answers grounded in it",
          primary: { label: "View on GitHub", href: `${GH}/personal-rag-bot-` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2026"],
                ["Stack", "Python · LangChain · Gemini 2.5 Flash · Streamlit"],
                ["Retrieval", "text-embedding-004 · DocArray in-memory store"],
              ],
            },
            {
              type: "bullets",
              title: "How it works",
              items: [
                "PDFs are split with RecursiveCharacterTextSplitter into 5,000-character chunks to keep API calls low, embedded, and indexed in memory.",
                "Each question retrieves the two most relevant chunks; Gemini 2.5 Flash answers from that context and keeps the conversation thread for follow-ups.",
                "Session-state caching embeds each PDF only once per upload; sequential batching with a 1.5 s delay keeps usage inside the Gemini free tier with no 429 errors.",
                "Masked key input and .env support so credentials never land in the code.",
              ],
            },
            {
              type: "shots",
              images: [{ src: "/projects/rag-assistant.webp", alt: "Streamlit chat answering a question about an uploaded PDF" }],
            },
          ],
        },
      },
      {
        id: "torcs",
        label: "TORCS Racing Agent",
        sublabel: "Machine-learning driver · XGBoost",
        art: "torcs",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/TORCS-AI-Car-Control` },
          { label: "Copy Link", copy: `${GH}/TORCS-AI-Car-Control` },
        ],
        detail: {
          title: "Autonomous Racing Agent — TORCS",
          subtitle: "A machine-learning driver for The Open Racing Car Simulator",
          primary: { label: "View on GitHub", href: `${GH}/TORCS-AI-Car-Control` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2025"],
                ["Stack", "Python · scikit-learn · XGBoost · Google Colab"],
              ],
            },
            {
              type: "bullets",
              items: [
                "A custom Python client collects real-time telemetry from the simulator.",
                "Engineered driving features and trained multi-output models that predict steering, throttle and braking from the car's sensor state.",
                "The driving agent connects back to TORCS and completes laps on its own.",
              ],
            },
          ],
        },
      },
      {
        id: "treap",
        label: "Treap Feed Engine",
        sublabel: "Randomised BST over 1M+ Reddit posts",
        art: "treap",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/AlgoProjectTreapPart` },
          { label: "Copy Link", copy: `${GH}/AlgoProjectTreapPart` },
        ],
        detail: {
          title: "Social Media Feed Engine — Treap",
          subtitle: "Chronological feeds and popularity ranking in one data structure",
          primary: { label: "View on GitHub", href: `${GH}/AlgoProjectTreapPart` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2025"],
                ["Stack", "Python · Pandas · Matplotlib · Kaggle API"],
                ["Data", "1M+ posts from the Pushshift Reddit dataset"],
              ],
            },
            {
              type: "bullets",
              items: [
                "Treap nodes are keyed by timestamp (BST order for time-ordered feeds) and carry heap priorities, keeping expected O(log n) balance even on sorted, chronological input.",
                "A MultiTreapManager partitions the stream into time windows; split/merge operations fuse the partitions back into a single UnifiedTreap.",
                "Benchmarked against a plain BST with a dashboard of insert/delete latency, tree height, balancing factor and rotation counts.",
              ],
            },
          ],
        },
      },
      {
        id: "blood",
        label: "Blood Donation System",
        sublabel: "MERN stack · Agile team project",
        art: "blood",
        kind: "detail",
        actions: [
          { label: "View on GitHub", href: `${GH}/Blood-Donation-Management-System` },
          { label: "Copy Link", copy: `${GH}/Blood-Donation-Management-System` },
        ],
        detail: {
          title: "Blood Donation Management System",
          subtitle: "Connecting donors, recipients and hospitals",
          primary: { label: "View on GitHub", href: `${GH}/Blood-Donation-Management-System` },
          blocks: [
            {
              type: "facts",
              rows: [
                ["Year", "2025"],
                ["Stack", "MongoDB · Express · React · Node.js"],
                ["Process", "Agile, with a Trello board and GitHub"],
              ],
            },
            {
              type: "bullets",
              items: [
                "Donor registration and login, blood requests, appointment management and notifications.",
                "MongoDB models for users, appointments, blood requests and notifications behind an Express API.",
                "Run as a Software Engineering team project with Agile ceremonies tracked on Trello.",
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: "skills",
    label: "Skills",
    icon: "chip",
    items: [
      {
        id: "skills-ai",
        label: "AI & Machine Learning",
        icon: "brain",
        kind: "sub",
        rows: [
          { id: "llm", label: "LLM Integration", value: "Bistro Prompt · RAG · Genesys", description: "Gemini API through LangChain; an LLM reasoning step inside the invoice engine." },
          { id: "rag", label: "RAG Pipelines", value: "Personal RAG Assistant", description: "Chunking, text-embedding-004, DocArray retrieval, grounded answers." },
          { id: "agents", label: "Agentic AI", value: "JobTracker Agent", description: "Bounded agent loop: schema-validated decisions, policy gate, budgets, typed stops." },
          { id: "tools", label: "Tool Calling", value: "Bistro Prompt · JobTracker", description: "LangChain tools bound to Gemini with a capped agent loop." },
          { id: "cv", label: "Computer Vision", value: "Factory · SafelyBuild", description: "YOLOv8n detection plus classical OpenCV checks; crack-detection CNN." },
          { id: "ocr", label: "OCR", value: "Genesys Lab", description: "Multi-OCR pipeline with Tesseract and PaddleOCR." },
          { id: "ml", label: "Classical ML", value: "TORCS Agent", description: "Multi-output XGBoost and scikit-learn models trained on telemetry." },
        ],
      },
      {
        id: "skills-lang",
        label: "Languages & Frameworks",
        icon: "code",
        kind: "sub",
        rows: [
          { id: "py", label: "Python", value: "SafelyBuild · Factory · RAG · TORCS", description: "Main language for AI, computer vision and data work." },
          { id: "js", label: "JavaScript", value: "SafelyBuild · Bistro Prompt", description: "Front and back end, including this site (TypeScript)." },
          { id: "react", label: "React / Next.js", value: "SafelyBuild · Blood Donation", description: "React + Vite dashboards; Next.js for this portfolio." },
          { id: "node", label: "Node.js / Express", value: "SafelyBuild · Bistro Prompt", description: "REST APIs, domain logic and the LLM agent loop." },
          { id: "fastapi", label: "FastAPI", value: "SafelyBuild · Factory", description: "Inference services, MJPEG streaming and SSE alerts." },
          { id: "streamlit", label: "Streamlit", value: "RAG Assistant", description: "Interactive chat UI with session state." },
        ],
      },
      {
        id: "skills-data",
        label: "Data & Infrastructure",
        icon: "database",
        kind: "sub",
        rows: [
          { id: "pg", label: "PostgreSQL", value: "SafelyBuild", description: "Migrations, reference data and a generated ER diagram." },
          { id: "mongo", label: "MongoDB", value: "Blood Donation", description: "Document models for users, requests and appointments." },
          { id: "sqlite", label: "SQLite", value: "Factory Compliance", description: "Audit log with CSV/JSON export." },
          { id: "sqlserver", label: "SQL Server", value: "", description: "Relational databases and SQL." },
          { id: "docker", label: "Docker", value: "SafelyBuild", description: "Containerised services for local and deployment setups." },
          { id: "linux", label: "Linux · Git", value: "All projects", description: "Ubuntu, Git and GitHub." },
        ],
      },
      {
        id: "skills-pm",
        label: "Project Management",
        icon: "kanban",
        kind: "sub",
        rows: [
          { id: "agile", label: "Agile / Scrum", value: "Genesys · Blood Donation", description: "Sprint planning and tracking on Jira and Trello." },
          { id: "req", label: "Requirements & Scoping", value: "Genesys Lab", description: "Requirement gathering, solution scoping and technical specifications." },
          { id: "risk", label: "Risk Management", value: "SafelyBuild", description: "Risk register, iteration plan and milestone log." },
          { id: "roadmap", label: "Roadmapping", value: "SafelyBuild · Factory", description: "Milestones from concept to working deployment." },
          { id: "stake", label: "Stakeholder Communication", value: "Genesys · Tutoring", description: "Reporting, design decisions and client communication." },
          { id: "resource", label: "Resource Planning", value: "RAG Assistant", description: "Kept API usage 100% inside free-tier limits." },
        ],
      },
      {
        id: "skills-tools",
        label: "Tools & Documentation",
        icon: "docs",
        kind: "sub",
        rows: [
          { id: "jira", label: "Jira · Trello · Notion", value: "Genesys · Blood Donation", description: "Boards for sprints, backlogs and notes." },
          { id: "gws", label: "Google Workspace · MS Office", value: "", description: "Reports, proposals and dashboards." },
          { id: "specs", label: "Technical Specifications", value: "Genesys · SafelyBuild", description: "SRS with numbered requirements and acceptance checks." },
          { id: "proposals", label: "Proposals & Scope of Work", value: "SafelyBuild", description: "Revised proposal with modules, timeline and open decisions." },
          { id: "tests", label: "Test Plans", value: "SafelyBuild", description: "Test strategy, recorded failures and the latest run." },
          { id: "dash", label: "Performance Dashboards", value: "Treap Engine", description: "Latency, balance and rotation metrics." },
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    icon: "globe",
    items: [
      {
        id: "email",
        label: "Email",
        sublabel: PERSON.email,
        icon: "mail",
        kind: "link",
        href: `mailto:${PERSON.email}`,
        actions: [
          { label: "Write an Email", href: `mailto:${PERSON.email}` },
          { label: "Copy Address", copy: PERSON.email },
        ],
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        sublabel: "linkedin.com/in/rayyankhan33",
        icon: "linkedin",
        kind: "link",
        href: PERSON.linkedin,
        actions: [
          { label: "Open Profile", href: PERSON.linkedin },
          { label: "Copy Link", copy: PERSON.linkedin },
        ],
      },
      {
        id: "github",
        label: "GitHub",
        sublabel: "github.com/rayyankhan33",
        icon: "github",
        kind: "link",
        href: PERSON.github,
        actions: [
          { label: "Open Profile", href: PERSON.github },
          { label: "Copy Link", copy: PERSON.github },
        ],
      },
      {
        id: "resume",
        label: "Résumé",
        sublabel: "PDF download",
        icon: "resume",
        kind: "link",
        href: PERSON.resume,
        actions: [{ label: "Open PDF", href: PERSON.resume }],
      },
    ],
  },
];

/** Category and item the XMB opens on after start-up. */
export const START = { category: "about", item: "profile" };
