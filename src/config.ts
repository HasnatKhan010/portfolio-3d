/**
 * ═══════════════════════════════════════════════════════════════════════
 *  SITE CONTENT — EDIT THIS FILE, NOTHING ELSE.
 * ═══════════════════════════════════════════════════════════════════════
 *
 *  Every section reads from here: the landing, About, What I Do, Career,
 *  Work, the Tech Stack pyramid, Contact and the /myworks page.
 *
 *  HOW METRICS WORK — read this, it's the whole idea
 *  ────────────────────────────────────────────────
 *  A `metric` is not a bragging number. It carries `baseline` (what it
 *  beat) and `caveat` (what it cost, or what it doesn't prove). The
 *  project cards render the value; /myworks renders the caveat underneath.
 *  Don't add a metric you can't caveat.
 * ═══════════════════════════════════════════════════════════════════════
 */

/** Drives the project card accent colour. Mirrors the domains used on
 *  hasnat's main site so the two portfolios stay visually consistent. */
export type Accent = "ml" | "systems" | "security" | "web" | "practice";

export const accentColors: Record<Accent, string> = {
  ml: "#35d6c0",
  systems: "#f0a03c",
  security: "#8b7bd8",
  web: "#5fbf6a",
  practice: "#9aa3a8",
};

export interface Metric {
  /** The number itself. */
  value: string;
  /** What it measures. Short — it sits under the value. */
  label: string;
  /** What this beat. */
  baseline?: string;
  /** The honest footnote: what it cost, or what it doesn't prove. */
  caveat?: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  /** Comma-separated — the template renders it as one line. */
  technologies: string;
  description: string;
  /** Optional screenshot. Leave undefined and a generated SVG card is
   *  rendered instead, so a card is never a broken image. */
  image?: string;
  /** Primary link. Internal routes start with "/". */
  link: string;
  accent: Accent;
  metric?: Metric;
}

export interface Experience {
  position: string;
  company: string;
  /** Human range. Used as the fallback for the big year. */
  period: string;
  /** Overrides the big number on the timeline. Use "NOW" for current. */
  year?: string;
  location: string;
  kind: "work" | "programme" | "education";
  description: string;
  /** Outcomes, not duties. Each should survive "and what happened?". */
  responsibilities: string[];
  technologies: string[];
  link?: { label: string; url: string };
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  /** Must resolve without a login — the section's claim is that every one
   *  of these is checkable by the reader. */
  url: string;
  /** "major" = a full programme, rendered as a card. "course" = one
   *  component, folded inside its parent. */
  tier: "major" | "course";
  /** Programmes only: what the programme spans. */
  covers?: string;
  credentialId?: string;
  /** Exact `title` of the programme this course rolls up into. Courses with
   *  no parent render in the standalone group. */
  parent?: string;
  note?: string;
}

/* ───────────────────────────  IDENTITY  ─────────────────────────── */

export const config = {
  developer: {
    name: "Hasnat",
    fullName: "Hasnat Khan",
    initials: "HK",
    title: "AI / ML Engineer",
    /** Shown in the loading marquee. */
    disciplines: ["Retrieval", "MLOps", "Applied ML"],
    /** The landing cycles each pair. Keep every line SHORT — they are set
     *  at up to 75px with `white-space: nowrap` and will overflow. */
    article: "An",
    rolesPrimary: ["AI / ML Engineer", "Applied ML Engineer"],
    rolesSecondary: ["Retrieval & MLOps", "Maths to monitor"],
    /** Doubles as the meta description, so it has to make the claim and
     *  cite it inside ~180 characters. */
    description:
      "I build retrieval systems and the pipelines that keep them alive — including one that answers Roman-Urdu questions from Urdu-script documents at 2.3× the baseline, on no GPU.",
    resumeUrl: "/HasnatKhan_CV.pdf",
    /** Portrait shown at the close of the page, in the Contact section.
     *  Deliberately the black-and-white frame: the page is #0b080c with a
     *  violet accent, and a warm-lit or blue-sky photograph fights it. If the
     *  file is missing the Contact section renders without it rather than
     *  showing a broken image. */
    photo: "/images/hasnat.png",
    photoAlt: "Hasnat Khan",
  },

  social: {
    github: "HasnatKhan010",
    email: "hk5610504@gmail.com",
    location: "Islamabad, Pakistan",
    timezone: "PKT, UTC+5",
    /** The primary portfolio. This site is the second one — a 3D telling of
     *  the same work — so it links out to the main site rather than the other
     *  way round. Not used as this site's canonical origin: that comes from
     *  SITE_URL / Vercel at build time (see vite.config.ts). */
    mainSite: "https://hasnatkhan.tech",
  },

  /* ───────────────────────────  ABOUT  ─────────────────────────── */

  about: {
    title: "About Me",
    /** Set in very large type — one paragraph is the design, not a limit
     *  to work around. Keep it under ~60 words. */
    description:
      "I build retrieval systems and the pipelines that keep them alive. I came at this from underneath — x86 assembly, C, manual system calls, then classifiers in raw NumPy before trusting a framework — which is why I can tell a bad gradient from a container that won't start. Every number on this site carries what it cost, or what it doesn't prove.",
    facts: [
      { value: "3", label: "roles — two internships and a national programme" },
      { value: "14", label: "certifications, all independently verifiable" },
      { value: "23", label: "public repositories" },
      { value: "10M", label: "rows handled by DataPrep, written in Rust" },
    ],
  },

  /* ─────────────────────────  EXPERIENCE  ───────────────────────── */
  /** Reverse-chronological. Education is included so the timeline reads
   *  as one arc rather than three disconnected internships. */

  experiences: [
    {
      position: "AI / ML Intern",
      company: "ITSimplera Solutions",
      period: "Jun 2026 - Aug 2026",
      year: "NOW",
      location: "Remote",
      kind: "work",
      description:
        "Eight weeks of applied ML shipped as six weekly deliverables — each one a repo with a README, notebooks, figures and a running app. From first exploratory analysis to a fine-tuned transformer benchmarked against three cheaper baselines on one held-out split.",
      responsibilities: [
        "Fine-tuned DistilBERT to 98.33% accuracy and 0.9830 macro-F1 on 419 held-out articles — then reported that it cost 1,700× the training time of the linear baseline it beat by two points.",
        "Ran the same backbone frozen and fine-tuned to attribute the gain: frozen embeddings beat TF-IDF by only +0.24 F1, so nearly all the advantage is in fine-tuning, not in the pre-trained weights.",
        "Trained a Random Forest to 1.213 kWh RMSE on a year of 15-minute industrial energy readings (~35,040 records), then priced PCA compression: 11 components at 95% variance raised RMSE by 171%.",
        "Wrote C_NPMI, C_UMass and topic-diversity metrics from their mathematical definitions after gensim wouldn't build on Python 3.14, then swept topic count under a rule declared before results were seen — 89.1% topic purity with no labels ever shown to the model.",
        "Segmented ~9,000 credit-card customers into four behavioural profiles with K-Means, validated by elbow, silhouette and a Ward-linkage dendrogram, and mapped each segment to a retail-banking action.",
        "Shipped every week as something runnable — Streamlit dashboards and a FastAPI service — with one shared clean_text() module so training and live inference could not drift apart.",
      ],
      technologies: [
        "PyTorch",
        "Hugging Face",
        "scikit-learn",
        "spaCy",
        "XGBoost",
        "Streamlit",
        "FastAPI",
      ],
      link: {
        label: "All six weeks",
        url: "https://github.com/HasnatKhan010/ITSimplera_Institute_AI-ML_internship",
      },
    },
    {
      position: "AI / ML Intern",
      company: "COMSATS University Islamabad",
      period: "2026",
      year: "2026",
      location: "Islamabad, Pakistan",
      kind: "work",
      description:
        "Two production tools for the university: a conversational search assistant embedded in the library catalogue, and a Rust data-cleaning engine for datasets too large to hold in a Python dataframe.",
      responsibilities: [
        "Shipped an AI search assistant into the Koha library OPAC as an installable plugin package, replacing traditional search forms with natural-language queries.",
        "Built intent detection across 14 query types with fuzzy fallback for misspellings, backed by FastAPI over Koha's MariaDB schema through parameterised SQL and per-IP rate limiting.",
        "Made the widget keyboard-operable end to end — full Tab/Shift+Tab focus trapping, Escape to close, Enter to send.",
        "Wrote DataPrep in Rust to clean datasets up to 10 million rows, chosen specifically because the Python tooling could not hold the working set in memory.",
      ],
      technologies: ["Rust", "FastAPI", "MariaDB", "Python", "JavaScript", "Koha"],
      link: {
        label: "Koha OPAC plugin",
        url: "https://github.com/justatech-sleepy/koha-opac-ai-plugin",
      },
    },
    {
      position: "Trainee — Cycle 1",
      company: "ACT AI, National AI Training Initiative",
      period: "Jun 2026 - Jul 2026",
      year: "2026",
      location: "Pakistan",
      kind: "programme",
      description:
        "Selected for the first cycle of Pakistan's national AI training initiative — an eight-week government programme covering AI awareness, competency and applied tooling.",
      responsibilities: [
        "Completed Cycle 1, delivered by AI SkillBridge under the Prime Minister's Youth Programme with the Higher Education Commission and NAVTTC.",
        "Certificate ACTAI-C1-2026-00194-EZMB, independently verifiable against the issuing registry.",
      ],
      technologies: ["Applied AI", "AI tooling", "Prompt engineering"],
      link: {
        label: "Verify certificate",
        url: "https://actai.aiskillbridge.pk/v/YAVFR8KV2JRXEF2L",
      },
    },
    {
      position: "BS Computer Science",
      company: "COMSATS University Islamabad",
      period: "2024 - Present",
      year: "2024",
      location: "Islamabad, Pakistan",
      kind: "education",
      description:
        "Final stretch of a BS in Computer Science, currently in the 6th semester, studied alongside full-time work.",
      responsibilities: [
        "AI and data — Artificial Intelligence, Machine Learning, Database Systems, Advanced Database Management.",
        "Core computer science — Programming Fundamentals, Object-Oriented Programming, Data Structures, Design & Analysis of Algorithms, Software Engineering, Web Technologies.",
        "Systems and security — Operating Systems, Computer Organization & Assembly Language, Information Security, Computer Networks.",
        "Foundations — Linear Algebra, Probability & Statistics, Discrete Structures, Introduction to ICT.",
      ],
      technologies: ["Algorithms", "Operating Systems", "Information Security", "Databases"],
    },
    {
      position: "FSc Pre-Medical",
      company: "Tameer-i-Wattan Public College",
      period: "2022 - 2024",
      year: "2022",
      location: "Pakistan",
      kind: "education",
      description:
        "1024 out of 1100 — 93.1%. Finished the pre-medical stream, then chose computer science over medicine.",
      responsibilities: [],
      technologies: [],
    },
    {
      position: "Matriculation",
      company: "Al Quran Beacon School",
      period: "2020 - 2022",
      year: "2020",
      location: "Pakistan",
      kind: "education",
      description: "Grades 9 and 10. 968 out of 1100 — 88.0%.",
      responsibilities: [],
      technologies: [],
    },
  ] as Experience[],

  /* ───────────────────────  CERTIFICATIONS  ─────────────────────── */
  /** Two tiers, deliberately.
   *
   *  A recruiter should read three credentials and stop. An engineer should
   *  be able to expand any one of them and find every component course with
   *  its own verification link. So the three programmes are the cards, and
   *  `tier: "course"` entries are folded inside their parent — matched on
   *  `parent` against the programme's `title`, so a typo shows up as a
   *  course that renders in the standalone group instead of vanishing.
   *
   *  Every `url` is a share link that resolves without a login. If one ever
   *  rots, delete the entry — an unverifiable credential is worse here than
   *  no credential, because the whole section's claim is that you can check
   *  all fourteen yourself. */

  certifications: [
    /* ── the three programmes ── */
    {
      title: "IBM Machine Learning Professional Certificate",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/20aa00ac9bfb497072cb168de6a0b4e7",
      tier: "major",
      covers: "6 courses",
      credentialId: "N33DFX3MDLFD",
      note: "Supervised and unsupervised learning, deep learning and reinforcement learning, through to a capstone.",
    },
    {
      title: "Mathematics for Machine Learning and Data Science",
      issuer: "DeepLearning.AI",
      year: "2026",
      url: "https://coursera.org/share/cad9f1738a338e286bd97213512ec307",
      tier: "major",
      covers: "3 courses",
      credentialId: "MKOA07D3TMA6",
      note: "Linear algebra, calculus and probability — the maths under gradient descent and probabilistic modelling.",
    },
    {
      title: "ACT AI — Awareness, Competency & Tools Training for AI",
      issuer: "National AI Training Initiative, Pakistan",
      year: "2026",
      url: "https://actai.aiskillbridge.pk/v/YAVFR8KV2JRXEF2L",
      tier: "major",
      covers: "8-week programme, Cycle 1",
      credentialId: "ACTAI-C1-2026-00194-EZMB",
      note: "Government of Pakistan initiative under the PM's Youth Programme with HEC and NAVTTC, delivered by AI SkillBridge.",
    },

    /* ── IBM Machine Learning, course by course ── */
    {
      title: "Exploratory Data Analysis for Machine Learning",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/c9f24a434cb3c3a57dd0560d776cd7f4",
      tier: "course",
      parent: "IBM Machine Learning Professional Certificate",
    },
    {
      title: "Supervised Machine Learning: Regression",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/edce70a59df2557aa76f2106aa41f7f5",
      tier: "course",
      parent: "IBM Machine Learning Professional Certificate",
    },
    {
      title: "Supervised Machine Learning: Classification",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/15c982ad6d864e3b5df4c6d2efdaf365",
      tier: "course",
      parent: "IBM Machine Learning Professional Certificate",
    },
    {
      title: "Unsupervised Machine Learning",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/c4e523a42e4426f2c091b68d905cee37",
      tier: "course",
      parent: "IBM Machine Learning Professional Certificate",
    },
    {
      title: "Deep Learning and Reinforcement Learning",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/9f26d551726a27b394ea14af6496892c",
      tier: "course",
      parent: "IBM Machine Learning Professional Certificate",
    },
    {
      title: "Machine Learning Capstone",
      issuer: "IBM",
      year: "2026",
      url: "https://coursera.org/share/2d0a56cdfd529382542a2642f082c602",
      tier: "course",
      parent: "IBM Machine Learning Professional Certificate",
    },

    /* ── DeepLearning.AI mathematics, course by course ── */
    {
      title: "Linear Algebra for Machine Learning and Data Science",
      issuer: "DeepLearning.AI",
      year: "2026",
      url: "https://coursera.org/share/4ba5d65a3df9d87e99e10296a3030624",
      tier: "course",
      parent: "Mathematics for Machine Learning and Data Science",
    },
    {
      title: "Calculus for Machine Learning and Data Science",
      issuer: "DeepLearning.AI",
      year: "2026",
      url: "https://coursera.org/share/0eb4398a2ae0be79a014cccf78cdb366",
      tier: "course",
      parent: "Mathematics for Machine Learning and Data Science",
    },
    {
      title: "Probability & Statistics for Machine Learning & Data Science",
      issuer: "DeepLearning.AI",
      year: "2026",
      url: "https://coursera.org/share/248ecc720118b822e6387bfb044669d8",
      tier: "course",
      parent: "Mathematics for Machine Learning and Data Science",
    },

    /* ── standalone ── */
    {
      title: "Crash Course on Python",
      issuer: "Google",
      year: "2026",
      url: "https://coursera.org/share/3243f9873e6ff135bc89faefdea783c1",
      tier: "course",
      note: "Part of the Google IT Automation with Python programme.",
    },
    {
      title: "Our Earth's Future",
      issuer: "American Museum of Natural History",
      year: "2026",
      url: "https://coursera.org/share/783ee75b79db66b77fd60c86ef53eff1",
      tier: "course",
    },
  ] as Certification[],

  /* ───────────────────────────  WORK  ─────────────────────────── */
  /** Ordered strongest-first. The landing scroller shows the first five;
   *  /myworks shows all of them. */

  projects: [
    {
      id: 1,
      title: "Raabta",
      category: "Retrieval / NLP",
      technologies: "Python, FastAPI, React, sentence-transformers, BM25, RRF",
      description:
        "A retrieval system for a problem most search engines fail at: someone types a question in Roman Urdu, but the documents that answer it are written in Urdu script. Raabta reformulates each question into several script-aware views, retrieves with both keyword and dense search, fuses the rankings, reranks, and returns the passage that answers it — or abstains when the evidence isn't there.",
      link: "https://github.com/HasnatKhan010/raabta",
      accent: "ml",
      metric: {
        value: "0.144",
        label: "MRR@10",
        baseline: "0.062 — direct dense retrieval",
        caveat:
          "2.3× the baseline on 120 development questions. The 60-question test split is locked and unused, and native-speaker review is pending, so treat this as provisional rather than a published result.",
      },
    },
    {
      id: 2,
      title: "ITSimplera Internship",
      category: "Applied ML",
      technologies: "PyTorch, Hugging Face, scikit-learn, spaCy, Streamlit, FastAPI",
      description:
        "Eight weeks of applied ML shipped as six self-contained projects. Each has its own README, notebooks, figures and a running app — the whole arc from exploratory analysis on retail invoices to fine-tuning DistilBERT and benchmarking it honestly against three cheaper baselines.",
      link: "https://github.com/HasnatKhan010/ITSimplera_Institute_AI-ML_internship",
      accent: "ml",
      metric: {
        value: "98.33%",
        label: "Test accuracy, BBC News",
        baseline: "96.42% — TF-IDF + logistic regression",
        caveat:
          "0.9830 macro-F1 on 419 held-out articles. Fine-tuning buys +2.0 macro-F1 for 1,700× the training time and a 268 MB artefact instead of 12 MB. On a latency budget the honest recommendation is the linear model.",
      },
    },
    {
      id: 3,
      title: "Prognostix",
      category: "MLOps",
      technologies: "PyTorch, FastAPI, Docker, pytest",
      description:
        "A predictive-maintenance platform that estimates the remaining useful life of industrial equipment from sensor telemetry, built on NASA's CMAPSS turbofan degradation data. The reason it's here isn't the model — it's everything around it: a feature pipeline, an inference API, drift monitoring, and a Compose stack that brings the whole thing up in one command.",
      link: "https://github.com/HasnatKhan010/prognostix-ml",
      accent: "ml",
      metric: {
        value: "5",
        label: "Lifecycle stages, one repo",
        caveat:
          "Ingest, train, evaluate, serve, monitor — with a drift check and alerting. Model performance numbers aren't published yet; that's the next thing this repo needs.",
      },
    },
    {
      id: 4,
      title: "Koha OPAC AI Assistant",
      category: "AI / Full-Stack",
      technologies: "FastAPI, MariaDB, Vanilla JavaScript, Python",
      description:
        "A conversational search assistant that installs into the Koha library system and replaces its traditional search forms. Patrons type what they actually want — 'books by Eric Matthes', 'anything about history', 'Pyton books' with the typo — and get back covers, availability, branch and call number. Built during my internship at COMSATS University Islamabad.",
      link: "https://github.com/justatech-sleepy/koha-opac-ai-plugin",
      accent: "web",
      metric: {
        value: "14",
        label: "Query intents handled",
        caveat:
          "Title, author, ISBN, publisher, barcode, call number, branch, language, year, subject, recommendation, compound filters and general full-text, plus fuzzy fallback. Intent detection is regex and keyword based, not a learned classifier.",
      },
    },
    {
      id: 5,
      title: "Attention Lab",
      category: "Deep Learning",
      technologies: "PyTorch, Python, Jupyter",
      description:
        "A working repository for understanding attention rather than calling it. Each mechanism goes through the same seven steps — intuition, mathematics, implementation from tensor primitives, verification against a reference, experimentation, then a look at how a real framework does it faster. The roadmap runs from dot-product similarity to the components in current LLMs: RoPE, RMSNorm, SwiGLU, multi-query and grouped-query attention.",
      link: "https://github.com/HasnatKhan010/Attention-Lab",
      accent: "ml",
      metric: {
        value: "7",
        label: "Steps per mechanism",
        caveat:
          "Understand, derive, implement, test, visualise, optimise, reproduce. This is a learning repository in progress, not a finished library — the later stages of the roadmap aren't built yet.",
      },
    },
    {
      id: 6,
      title: "Diabetes Risk, From Scratch",
      category: "ML From Scratch",
      technologies: "NumPy, Pandas, Jupyter",
      description:
        "A diabetes risk predictor on the CDC Health Indicators dataset where every model is implemented by hand: decision tree, naive Bayes, KNN and a feed-forward network, all in NumPy. Written this way on purpose — the point was to own the gradient maths and the splitting criteria rather than call .fit() on them.",
      link: "https://github.com/HasnatKhan010/Manual-classification-project-on-the-CDC-Diabetes-Health-Indicators-dataset",
      accent: "ml",
      metric: {
        value: "4",
        label: "Models, zero ML libraries",
        caveat:
          "90%+ accuracy on the CDC cohort. The point is the derivation, not the score — scikit-learn would beat it in three lines, which is exactly why writing it by hand was worth doing once.",
      },
    },
    {
      id: 7,
      title: "HousePricePredictor PK",
      category: "Data Pipeline / ML",
      technologies: "Python, scikit-learn, BeautifulSoup, CustomTkinter",
      description:
        "An end-to-end pipeline that scrapes live property listings from Zameen.com, cleans the very messy real-world result, and predicts house prices in Islamabad. Wrapped in a desktop app so someone non-technical can actually use it.",
      link: "https://github.com/HasnatKhan010/HousePricePredictor-Pk",
      accent: "ml",
      metric: {
        value: "End-to-end",
        label: "Scrape → model → GUI",
        caveat:
          "Trained on listing asking prices, not sale prices, so it predicts what sellers ask rather than what property fetches. Handles the local market's inconsistent units — marla, kanal, square feet.",
      },
    },
    {
      id: 8,
      title: "AegisChain",
      category: "Security / Cryptography",
      technologies: "Python, RSA, AES-256, Diffie–Hellman, Proof of Work",
      description:
        "A banking platform where every transaction is signed and chained. Implements RSA, AES-256, Diffie–Hellman key exchange, digital signatures, PKI certificates and hybrid encryption on top of a proof-of-work chain, so edits to transaction history are detectable rather than silent.",
      link: "https://github.com/HasnatKhan010/AegisChain-Banking-System",
      accent: "security",
      metric: {
        value: "6",
        label: "Crypto primitives implemented",
        caveat:
          "Implemented from the specifications for learning. Never deploy hand-rolled cryptography — this exists to prove I understand what the audited libraries are doing, not to replace them.",
      },
    },
    {
      id: 9,
      title: "GenAI Suite",
      category: "Generative AI",
      technologies: "Python, Streamlit, LLMs",
      description:
        "A growing set of Streamlit apps that wrap generative models into things a non-technical person can open and use — each one a small tool that does a single job end to end.",
      link: "https://github.com/HasnatKhan010/genai-streamlit-suite",
      accent: "ml",
      metric: {
        value: "Streamlit",
        label: "One app per task",
        caveat:
          "The easiest thing here to put in front of a stranger, and the most obvious gap in this portfolio until it's deployed.",
      },
    },
    {
      id: 10,
      title: "Virtual File System",
      category: "Systems / C",
      technologies: "C, Systems programming, Python",
      description:
        "A virtual file system in C with manually implemented POSIX-style system calls, its own memory management, and a working shell on top. This is the project that taught me what the abstractions above it are hiding.",
      link: "https://github.com/HasnatKhan010/Virtual-File-System-With-the-manual-System-calls-with-memory-with-basic-shell-implementation",
      accent: "systems",
      metric: {
        value: "Manual",
        label: "Syscalls and allocator",
        caveat:
          "Educational build — a real file system needs journalling, concurrency control and crash consistency, none of which this has.",
      },
    },
    {
      id: 11,
      title: "NovaCare",
      category: "Full-Stack",
      technologies: "React 18, Node.js, MongoDB, Docker, Tailwind",
      description:
        "A hospital management system and patient portal on the MERN stack, containerised with Docker. Role-separated: staff manage records and scheduling, patients see only their own care. Started life as MediLink and was rebuilt into this — same problem, second attempt.",
      link: "https://github.com/HasnatKhan010/NovaCare-Hospital-System",
      accent: "web",
      metric: {
        value: "2",
        label: "Roles over one API",
        caveat:
          "Role separation is enforced in the API layer. It hasn't had a security review, so treat the access control as coursework-grade.",
      },
    },
    {
      id: 12,
      title: "Hotel & Delivery Routing",
      category: "Algorithms / C++",
      technologies: "C++, Graphs, AVL trees, Dijkstra",
      description:
        "A C++ management system built directly on the data structures that make it work: graphs for the delivery network with Dijkstra for shortest-path routing, AVL and BST trees for indexed lookups, and linked lists for order queues.",
      link: "https://github.com/HasnatKhan010/Hotel-and-Delivery-Management-System-Using-Data-Structures",
      accent: "systems",
      metric: {
        value: "O(E log V)",
        label: "Route solving",
        caveat:
          "Dijkstra on a static graph across 50+ nodes. Real delivery routing needs live traffic and time windows, which turns it into a different problem entirely.",
      },
    },
    {
      id: 13,
      title: "Sequence Models",
      category: "Deep Learning",
      technologies: "TensorFlow, NLP, Jupyter",
      description:
        "LSTM and GRU worked through from the mathematical foundations to TensorFlow implementations, then applied to real NLP tasks. Derive it, build it, then use it.",
      link: "https://github.com/HasnatKhan010/Sequence-Models-RNN-LSTM-GRU",
      accent: "ml",
      metric: {
        value: "3",
        label: "Architectures, gate by gate",
        caveat:
          "RNN, LSTM and GRU each derived by hand before any framework code, then rebuilt in TensorFlow and applied to NLP tasks. A study repository — no benchmark numbers are published, so there is nothing here to hold against a baseline.",
      },
    },
    {
      id: 14,
      title: "RLE Compression Engine",
      category: "x86 Assembly",
      technologies: "x86 Assembly, MASM",
      description:
        "A run-length encoding compression engine written entirely in MASM 32-bit x86 assembly, with byte-for-byte round-trip verification and per-session compression analytics. The lowest level anything here goes.",
      link: "https://github.com/HasnatKhan010/-RLE-Compression-Engine-x86.",
      accent: "systems",
      metric: {
        value: "Lossless",
        label: "Verified round-trip",
        caveat:
          "RLE only compresses runs — on text or already-compressed data it can produce output larger than the input. It's the right algorithm for the exercise, not for general use.",
      },
    },
    {
      id: 15,
      title: "SkyCaster",
      category: "Full-Stack",
      technologies: "React, FastAPI, Python, REST",
      description:
        "A full-stack weather dashboard: a FastAPI backend serving current conditions and a five-day forecast for any city, with a React frontend rendering it. A clean split between the data layer and the interface.",
      link: "https://github.com/HasnatKhan010/SkyCaster-Dashboard",
      accent: "web",
      metric: {
        value: "5-day",
        label: "Forecast horizon",
        caveat:
          "Forecast accuracy is the upstream provider's; this project owns the pipeline and the interface.",
      },
    },
  ] as Project[],

  /* ─────────────────────────  CONTACT  ───────────────────────── */
  /** Only accounts that actually exist. A dead social link costs more
   *  credibility than a missing one. `icon` maps to SocialIcons.tsx. */

  contact: {
    email: "hk5610504@gmail.com",
    /** `rail: true` puts it in the fixed left-hand icon strip.
     *  Omit `url` for handles that have no linkable profile page — those
     *  render as copyable text instead of a dead link. */
    socials: [
      {
        icon: "github",
        label: "GitHub",
        handle: "HasnatKhan010",
        url: "https://github.com/HasnatKhan010",
        rail: true,
      },
      {
        icon: "linkedin",
        label: "LinkedIn",
        handle: "hasnat-khan",
        url: "https://www.linkedin.com/in/hasnat-khan-8706222b4",
        rail: true,
      },
      {
        icon: "instagram",
        label: "Instagram",
        handle: "@hasnat_._khan",
        url: "https://www.instagram.com/hasnat_._khan",
        rail: true,
      },
      {
        icon: "reddit",
        label: "Reddit",
        handle: "u/Just_Willingness_591",
        url: "https://www.reddit.com/user/Just_Willingness_591/",
        rail: true,
      },
      {
        // No url: Discord profile links need a numeric user ID, not a
        // username, so there is nothing honest to link to.
        icon: "discord",
        label: "Discord",
        handle: "hasnatkhan0850",
        rail: false,
      },
    ],
    /** Second account — the Koha plugin lives here. */
    githubAlt: "https://github.com/justatech-sleepy",
    availability: {
      status: "Open to roles",
      detail:
        "Available immediately — remote, hybrid or on-site, and open to relocating. Internships, part-time, contract or graduate positions.",
    },
  },

  /* ───────────────────────  WHAT I DO  ─────────────────────── */
  /** Exactly two panels — WhatIDo.tsx hardcodes two border treatments. */

  skills: {
    engineering: {
      title: "AI / ML ENGINEER",
      description: "Retrieval, training, and honest evaluation",
      details:
        "Fine-tuning transformers, building hybrid retrieval that survives noisy input, and reporting every result against the baseline it beat and the cost it paid. I derive the maths before I import the framework — attention, backpropagation and topic-coherence metrics written from their definitions.",
      tools: [
        "PyTorch",
        "Hugging Face Transformers",
        "scikit-learn",
        "NumPy",
        "Pandas",
        "XGBoost",
        "spaCy",
        "BM25",
        "Dense retrieval",
        "Reciprocal Rank Fusion",
        "Cross-encoder reranking",
        "LDA / NMF",
      ],
    },
    shipping: {
      title: "MLOPS & SYSTEMS",
      description: "Getting models out of the notebook",
      details:
        "Dockerised training and inference, FastAPI services, drift monitoring that triggers a retrain, and CI that runs the tests on every push. Underneath it: C, Rust and x86 assembly — a virtual file system with its own syscalls, and a data cleaner that holds ten million rows Python couldn't.",
      tools: [
        "Docker & Compose",
        "FastAPI",
        "GitHub Actions",
        "pytest",
        "Drift monitoring",
        "Model registry",
        "Streamlit",
        "Rust",
        "C / C++",
        "MariaDB / MongoDB",
        "React / Next.js",
        "Linux",
      ],
    },
  },

  /* ─────────────────────────  TECH STACK  ───────────────────────── */
  /**
   * Rendered as an inverted pyramid, so the row lengths matter:
   * 12 → 10 → 8 → 6 → 4 → 2. Keep those counts if you edit.
   *
   * Icons come from the devicon CDN. If a slug doesn't exist the
   * component falls back to a text chip, so a wrong guess degrades
   * gracefully instead of showing a broken image.
   */

  techStack: [
    [
      { name: "Python", slug: "python/python-original" },
      { name: "C++", slug: "cplusplus/cplusplus-original" },
      { name: "C", slug: "c/c-original" },
      { name: "Rust", slug: "rust/rust-original" },
      { name: "JavaScript", slug: "javascript/javascript-original" },
      { name: "TypeScript", slug: "typescript/typescript-original" },
      { name: "HTML", slug: "html5/html5-original" },
      { name: "CSS", slug: "css3/css3-original" },
      { name: "Bash", slug: "bash/bash-original" },
      { name: "React", slug: "react/react-original" },
      { name: "Next.js", slug: "nextjs/nextjs-original" },
      { name: "Node.js", slug: "nodejs/nodejs-original" },
    ],
    [
      { name: "PyTorch", slug: "pytorch/pytorch-original" },
      { name: "TensorFlow", slug: "tensorflow/tensorflow-original" },
      { name: "Keras", slug: "keras/keras-original" },
      { name: "scikit-learn", slug: "scikitlearn/scikitlearn-original" },
      { name: "NumPy", slug: "numpy/numpy-original" },
      { name: "Pandas", slug: "pandas/pandas-original" },
      { name: "spaCy", slug: "spacy/spacy-original" },
      { name: "XGBoost", slug: "xgboost/xgboost-original" },
      { name: "OpenCV", slug: "opencv/opencv-original" },
      {
        name: "Hugging Face",
        url: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
        href: "https://huggingface.co",
      },
    ],
    [
      { name: "FastAPI", slug: "fastapi/fastapi-original" },
      { name: "Matplotlib", slug: "matplotlib/matplotlib-original" },
      { name: "Streamlit", slug: "streamlit/streamlit-original" },
      { name: "MongoDB", slug: "mongodb/mongodb-original" },
      { name: "MariaDB", slug: "mariadb/mariadb-original" },
      { name: "Vite", slug: "vitejs/vitejs-original" },
      { name: "Express", slug: "express/express-original" },
      { name: "Tailwind", slug: "tailwindcss/tailwindcss-original" },
    ],
    [
      { name: "Docker", slug: "docker/docker-original" },
      { name: "GitHub Actions", slug: "githubactions/githubactions-original" },
      { name: "Git", slug: "git/git-original" },
      { name: "GitHub", slug: "github/github-original" },
      { name: "Linux", slug: "linux/linux-original" },
      { name: "Vercel", slug: "vercel/vercel-original" },
    ],
    [
      { name: "Jupyter", slug: "jupyter/jupyter-original" },
      { name: "VS Code", slug: "vscode/vscode-original" },
      { name: "Postman", slug: "postman/postman-original" },
      { name: "pytest", slug: "pytest/pytest-original" },
    ],
    [
      { name: "LaTeX", slug: "latex/latex-original" },
      { name: "Kaggle", slug: "kaggle/kaggle-original" },
    ],
  ],

  /* ─────────────────────────  CHARACTER  ───────────────────────── */
  /**
   * The 3D avatar's colouring.
   *
   * Ten meshes in the model share ONE material called "default" at
   * baseColor [0.8, 0.8, 0.8]: head, ears, neck, hands, shirt, pants,
   * shoes and soles, plus the chair and the desk. That is why the
   * untouched character reads as a grey mannequin wearing nothing — the
   * shirt is the same flat grey as the skin, so there is no visible
   * boundary between them. Only the hair, the eyebrows and the eyes carry
   * materials of their own.
   *
   * These values are applied per-mesh at load time in
   * components/Character/utils/character.ts, which clones the shared
   * material so the chair and desk can stay grey. The GLB is not modified,
   * so deleting the block below reverts all of it.
   *
   * The skin and hair tones are sampled from the portrait on the main
   * site (public/portrait.svg), area-weighted over the face region, so the
   * two portfolios show the same person rather than a stock grey figure.
   * All 2047 head vertices carry a white COLOR_0, so these hex values
   * render exactly as written rather than being tinted by vertex colour.
   *
   * This is a colour match, not a likeness: the face GEOMETRY cannot be
   * changed from config, and the eyes and eyebrows are separate meshes in
   * front of the head, so a photo texture would not line up with them
   * either. Getting an actual likeness means replacing the model — see
   * "Swapping the character" in README.md.
   */
  character: {
    /** Sampled mean of the portrait's face region, lifted slightly
     *  because the scene's key light is dim and ACES tone mapping pulls
     *  midtones down further. */
    skin: "#a9764a",
    /** Ears/neck/hands sit in shadow more than the face does. */
    skinShadow: "#96683f",
    /** The hair mesh has its own near-black material already; this only
     *  warms it away from pure black so it reads as hair, not a hole. */
    hair: "#140f0c",
    shirt: "#2b2f3a",
    pants: "#1d2027",
    shoes: "#141519",
    /** Slightly rough, not plastic. 0 = mirror, 1 = chalk. */
    skinRoughness: 0.62,
    clothRoughness: 0.86,
  },

  /* ───────────────────────────  /PLAY  ─────────────────────────── */
  /**
   * IMPORTANT — READ BEFORE EDITING.
   *
   * The engine on this page is Stockfish 10 (GPLv3), served from
   * public/stockfish.wasm.js + .wasm with public/stockfish.js as the asm.js
   * fallback. It is NOT my work, and it is NOT a portfolio project. The
   * template this site is built from shipped those same files renamed to
   * "redoxchess" and advertised them as an original 3640-ELO engine called
   * "RedxChess"; that claim has been removed.
   *
   * Do not describe this engine as mine. See THIRD-PARTY-NOTICES.md.
   */
  play: {
    /** The label on the CTA button and the /play page's heading. It names
     *  both things on that page — a button that only said "Play a game"
     *  hid the assistant behind a word nobody would click for it. */
    title: "Play chess, ask my AI",
    engineName: "Stockfish",
    engineCredit:
      "Stockfish — copyright T. Romstad, M. Costalba, J. Kiiski, G. Linscott and contributors, compiled to WebAssembly by Niklas Fiekas. Licensed under the GNU GPL v3. Not my work.",
    engineUrl: "https://stockfishchess.org/",
    licenseUrl: "https://www.gnu.org/licenses/gpl-3.0.html",
    searchDepth: 12,
    /** Opening line for the assistant. It says what it is. */
    chatGreeting:
      "Hi — I'm an AI assistant answering questions about Hasnat's work. Ask me about Raabta, the internships, the metrics, or anything on this site.",
  },
};
