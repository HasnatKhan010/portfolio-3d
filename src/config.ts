/** The filter groups projects by discipline. */
export type Accent = "ml" | "systems" | "security" | "web";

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
  technologies: string;
  description: string;
  image?: string;
  preview?: "camera" | "forecast" | "brief" | "design";
  demo?: string;
  /** Public GitHub repository. */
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
    title: "Machine Learning Engineer",
    disciplines: ["Retrieval", "MLOps", "Applied ML"],
    description:
      "I build search tools that cite their sources, turn photos into 3D models and predict when machines need maintenance.",
    resumeUrl: "/HasnatKhan_CV.pdf",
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
    title: "About me",
    /** Set in very large type — one paragraph is the design, not a limit
     *  to work around. Keep it under ~60 words. */
    description:
      "I like working on the parts of a problem that a single accuracy score can hide. Did the search engine find the latest revision? Does the 3D model hold up from a new angle? Is a small model fast enough to change which one we ship? Those questions shape how I build and test software.",
    facts: [
      { value: "2", label: "machine learning internships" },
      { value: "10M", label: "rows processed with a Rust data cleaner" },
      { value: "6", label: "models compared for predictive maintenance" },
      { value: "867", label: "price series in one forecasting pipeline" },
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
      year: "2026",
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
        url: "https://github.com/HasnatKhan010/koha-plugin-opac-ai-assistant",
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
        "Studying computer science with a focus on machine learning, databases and systems programming.",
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
  /** Projects with a live preview also appear on the homepage. */
  projects: [
    {
      id: 16,
      title: "VeriView3D",
      category: "Computer vision",
      technologies: "Python, Three.js, Gaussian splatting",
      description: "I built a tool for reconstructing objects from four or five photos. The studio lets you inspect the shape from a new angle and spot gaps in the scan.",
      link: "https://github.com/HasnatKhan010/veriview3d",
      demo: "https://hasnatkhan010.github.io/veriview3d/",
      preview: "camera",
      image: "/images/work/veriview.webp",
      accent: "ml",
      metric: {
        value: "4–5",
        label: "Views of a stationary object",
        caveat: "The browser simulates depth. Reconstructing an object from your own photos requires the GPU notebook.",
      },
    },
    {
      id: 17,
      title: "Bhao",
      category: "Forecasting",
      technologies: "Python, LightGBM, time series",
      description: "I compared five forecasting methods across 867 weekly price series. Carrying forward the last price beat the more complex models on this dataset.",
      link: "https://github.com/HasnatKhan010/bhao",
      preview: "forecast",
      image: "/images/work/bhao.webp",
      accent: "ml",
      metric: {
        value: "867",
        label: "Price series across 17 cities and 51 goods",
        caveat: "Across five backtest folds, using last week’s price gave a lower mean absolute error than LightGBM (Rs 10.74 versus Rs 20.62).",
      },
    },
    {
      id: 18,
      title: "BriefShelf",
      category: "Document search",
      technologies: "Python, SQLite, MiniLM, JavaScript",
      description: "When a deadline changes, an old brief can still rank first. BriefShelf tracks revisions and links every decision to the exact passage that supports it.",
      link: "https://github.com/HasnatKhan010/briefshelf-search",
      demo: "https://hasnatkhan010.github.io/briefshelf-search/",
      preview: "brief",
      image: "/images/work/briefshelf.webp",
      accent: "web",
      metric: {
        value: "40",
        label: "Text or Markdown files per import",
        caveat: "The public demo resets on reload. Its keyword suggestions need human review.",
      },
    },
    {
      id: 19,
      title: "Design Pick",
      category: "Preference learning",
      technologies: "Python, Pillow, NumPy",
      description: "Compare two covers at a time to build a shortlist for a design brief. Then see how your picks compare with an independent review.",
      link: "https://github.com/HasnatKhan010/design-pick-ranker",
      demo: "https://hasnatkhan010.github.io/design-pick-ranker/",
      preview: "design",
      image: "/images/work/designpick.webp",
      accent: "ml",
      metric: {
        value: "2",
        label: "Designs per comparison",
        caveat: "The demo keeps choices in the current tab. Reloading clears the session.",
      },
    },
    {
      id: 1,
      title: "Raabta",
      category: "Retrieval and NLP",
      technologies: "Python, FastAPI, React, BM25, dense retrieval",
      description: "Ask a question in Roman Urdu and find the answer in Urdu script. Raabta combines keyword, title and semantic search, then ranks passages and cites the evidence.",
      link: "https://github.com/HasnatKhan010/raabta",
      demo: "https://hasnatkhan010.github.io/raabta/",
      accent: "ml",
      metric: {
        value: "4,000",
        label: "Urdu Wikipedia articles",
        caveat: "Coverage depends on the collection. Raabta can decline to answer when the passages offer too little support.",
      },
    },
    {
      id: 4,
      title: "Sadi for Koha",
      category: "Library search",
      technologies: "Koha, JavaScript, Perl",
      description: "Help readers find books in their library catalogue and let staff compare reading lists against local holdings. The plugin runs inside Koha and exports results as CSV.",
      link: "https://github.com/HasnatKhan010/koha-plugin-opac-ai-assistant",
      accent: "web",
      metric: {
        value: "7",
        label: "Sample file formats tested",
        caveat: "Local checks used Koha 26.05.02 with Zebra. Chat needs the library’s own provider key.",
      },
    },
    {
      id: 20,
      title: "DataPrep Studio",
      category: "Desktop tools",
      technologies: "Rust, CSV, Excel, JSON, MARC",
      description: "Clean spreadsheets and library records locally on Windows. Preserving values as text keeps leading zeros in IDs and prevents long account numbers from changing.",
      link: "https://github.com/HasnatKhan010/dataprep-studio",
      accent: "systems",
    },
    {
      id: 3,
      title: "Prognostix",
      category: "MLOps",
      technologies: "PyTorch, FastAPI, Docker, pytest",
      description: "Estimate how long a turbofan engine can keep running from its sensor readings. An API and dashboard surface predictions, flag drift and support retraining.",
      link: "https://github.com/HasnatKhan010/prognostix-ml",
      accent: "ml",
      metric: {
        value: "6",
        label: "Models for remaining useful life",
        caveat: "The project uses NASA’s simulated C-MAPSS engine data. Field performance needs separate evaluation.",
      },
    },
    {
      id: 2,
      title: "ITSimplera ML projects",
      category: "Applied machine learning",
      technologies: "PyTorch, Hugging Face, scikit-learn, spaCy, Streamlit, FastAPI",
      description: "Six internship projects spanning retail data analysis, energy forecasting, clustering and news classification. I compared fine-tuned DistilBERT with three cheaper alternatives.",
      link: "https://github.com/HasnatKhan010/ITSimplera_Institute_AI-ML_internship",
      accent: "ml",
      metric: {
        value: "98.33%",
        label: "Accuracy on 419 held-out BBC articles",
        baseline: "96.42% with TF-IDF and logistic regression",
        caveat: "Fine-tuning took roughly 1,700 times as long as training the linear model.",
      },
    },
    {
      id: 21,
      title: "InferRoute",
      category: "Inference infrastructure",
      technologies: "Go, HTTP, OpenAI-compatible API",
      description: "A local gateway for testing model discovery, chat request validation and structured API errors. The current build uses a static catalogue. Live provider routing is still on the roadmap.",
      link: "https://github.com/HasnatKhan010/inferroute-oss",
      accent: "systems",
    },
    {
      id: 22,
      title: "Tradeoff Lab",
      category: "Preference learning",
      technologies: "Python, scikit-learn",
      description: "Predict a choice between two options before you answer, then inspect the factors behind it. You decide which choices the next forecast should learn from.",
      link: "https://github.com/HasnatKhan010/tradeoff-lab",
      demo: "https://hasnatkhan010.github.io/tradeoff-lab/",
      accent: "ml",
    },
    {
      id: 23,
      title: "DeskFlow",
      category: "Support software",
      technologies: "Next.js, TypeScript, Express, SQLite",
      description: "A support desk for multiple organisations. Staff can follow ticket changes as they happen through server-sent events.",
      link: "https://github.com/HasnatKhan010/deskflow-web",
      accent: "web",
    },
    {
      id: 24,
      title: "Study Buddy",
      category: "Productivity",
      technologies: "Flutter, Dart",
      description: "Plan assignments, save notes and set a daily goal. A focus timer and session history help students see where their study time goes.",
      link: "https://github.com/HasnatKhan010/study-buddy",
      demo: "https://hasnatkhan010.github.io/study-buddy/",
      accent: "web",
    },
    {
      id: 6,
      title: "Diabetes Risk, From Scratch",
      category: "ML From Scratch",
      technologies: "NumPy, Pandas, Jupyter",
      description:
        "I implemented a decision tree, naive Bayes, nearest neighbours and a neural network in NumPy, then tested them on the CDC Diabetes Health Indicators dataset.",
      link: "https://github.com/HasnatKhan010/Manual-classification-project-on-the-CDC-Diabetes-Health-Indicators-dataset",
      accent: "ml",
      metric: {
        value: "4",
        label: "Models, zero ML libraries",
        caveat:
          "This exercise covers entropy, class probabilities, distance metrics and backpropagation. It has no clinical validation.",
      },
    },
    {
      id: 7,
      title: "HousePricePredictor PK",
      category: "Data Pipeline / ML",
      technologies: "Python, scikit-learn, BeautifulSoup, CustomTkinter",
      description:
        "A desktop tool that estimates asking prices from property listings. It collects data from Zameen.com and converts different area measurements into a common unit.",
      link: "https://github.com/HasnatKhan010/HousePricePredictor-Pk",
      accent: "ml",
      metric: {
        value: "End-to-end",
        label: "Scrape → model → GUI",
        caveat:
          "The model learns from advertised prices. Final sale prices can differ. The pipeline handles marla, kanal and square feet.",
      },
    },
    {
      id: 8,
      title: "AegisChain",
      category: "Security / Cryptography",
      technologies: "Python, RSA, AES-256, Diffie–Hellman, Proof of Work",
      description:
        "A banking simulation that signs each transaction and links it to the previous record. The project explores how a change to one entry affects verification of the transaction history.",
      link: "https://github.com/HasnatKhan010/AegisChain-Banking-System",
      accent: "security",
      metric: {
        value: "6",
        label: "Crypto primitives implemented",
        caveat:
          "A learning exercise in cryptography. The implementation has no independent security audit and is unsuitable for real transactions.",
      },
    },
    {
      id: 9,
      title: "GenAI Suite",
      category: "Generative AI",
      technologies: "Python, Streamlit, LLMs",
      description:
        "A collection of Streamlit interfaces for generative models. Each app gives users a single task they can complete without writing code.",
      link: "https://github.com/HasnatKhan010/genai-streamlit-suite",
      accent: "ml",
      metric: {
        value: "Streamlit",
        label: "One app per task",
        caveat:
          "Each app runs separately and depends on the selected model provider.",
      },
    },
    {
      id: 10,
      title: "Virtual File System",
      category: "Systems / C",
      technologies: "C, Systems programming, Python",
      description:
        "I built a shell and a virtual file system in C to follow a command from the terminal through a POSIX-style system call to memory allocation.",
      link: "https://github.com/HasnatKhan010/Virtual-File-System-With-the-manual-System-calls-with-memory-with-basic-shell-implementation",
      accent: "systems",
      metric: {
        value: "Manual",
        label: "Syscalls and allocator",
        caveat:
          "The implementation covers single-user operations. Journalling, concurrency control and crash recovery are outside its scope.",
      },
    },
    {
      id: 11,
      title: "NovaCare",
      category: "Full-Stack",
      technologies: "React 18, Node.js, MongoDB, Docker, Tailwind",
      description:
        "Staff can schedule appointments and manage records through a hospital dashboard. A separate patient portal uses the same API to retrieve individual care information.",
      link: "https://github.com/HasnatKhan010/NovaCare-Hospital-System",
      accent: "web",
      metric: {
        value: "2",
        label: "Roles over one API",
        caveat:
          "The API checks permissions for each role. This prototype has not undergone a security review.",
      },
    },
    {
      id: 12,
      title: "Hotel & Delivery Routing",
      category: "Algorithms / C++",
      technologies: "C++, Graphs, AVL trees, Dijkstra",
      description:
        "I modelled delivery routes as a graph and used Dijkstra’s algorithm to find the shortest path. Search trees index records and linked lists track the order queue.",
      link: "https://github.com/HasnatKhan010/Hotel-and-Delivery-Management-System-Using-Data-Structures",
      accent: "systems",
      metric: {
        value: "O(E log V)",
        label: "Route solving",
        caveat:
          "The graph contains more than 50 nodes. Routes assume fixed travel times and exclude delivery windows.",
      },
    },
    {
      id: 13,
      title: "Sequence Models",
      category: "Deep Learning",
      technologies: "TensorFlow, NLP, Jupyter",
      description:
        "These notebooks show how recurrent networks retain information across a sequence. I derived the update equations by hand and implemented the models in TensorFlow.",
      link: "https://github.com/HasnatKhan010/Sequence-Models-RNN-LSTM-GRU",
      accent: "ml",
      metric: {
        value: "3",
        label: "Architectures, gate by gate",
        caveat:
          "The notebooks cover RNN, LSTM and GRU architectures. They focus on how each model works and include no benchmark comparisons.",
      },
    },
    {
      id: 14,
      title: "RLE Compression Engine",
      category: "x86 Assembly",
      technologies: "x86 Assembly, MASM",
      description:
        "A 32-bit assembly program compresses repeated bytes, reports the size change and checks that decoding restores every byte of the input.",
      link: "https://github.com/HasnatKhan010/-RLE-Compression-Engine-x86.",
      accent: "systems",
      metric: {
        value: "Lossless",
        label: "Verified round-trip",
        caveat:
          "Run-length encoding works best with repeated values. It can increase file size when runs are short.",
      },
    },
    {
      id: 15,
      title: "SkyCaster",
      category: "Full-Stack",
      technologies: "React, FastAPI, Python, REST",
      description:
        "Search for a city to see current conditions and a five-day outlook. A FastAPI service supplies the forecast data to a React dashboard.",
      link: "https://github.com/HasnatKhan010/SkyCaster-Dashboard",
      accent: "web",
      metric: {
        value: "5-day",
        label: "Forecast horizon",
        caveat:
          "An external weather provider supplies the forecasts. The project handles retrieval and presentation.",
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
    ],
    availability: {
      status: "Open to roles",
      detail:
        "Available for remote work worldwide and open to relocation.",
    },
  },

  /* ───────────────────────  WHAT I DO  ─────────────────────── */
  skills: {
    engineering: {
      title: "Search and machine learning",
      details:
        "I combine keyword and semantic search to find passages across scripts. For classification, I test a simple model alongside a fine-tuned transformer and compare accuracy, training time and size.",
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
      title: "MLOps and systems",
      details:
        "I turn experiments into APIs and dashboards. I use Docker for repeatable deployments, track prediction drift and build data tools in Rust when memory is tight.",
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
  techStack: [
    "Python", "C++", "C", "Rust", "JavaScript", "TypeScript",
    "HTML", "CSS", "Bash", "React", "Next.js", "Node.js",
    "PyTorch", "TensorFlow", "Keras", "scikit-learn", "NumPy", "Pandas",
    "spaCy", "XGBoost", "OpenCV", "Hugging Face", "FastAPI", "Matplotlib",
    "Streamlit", "MongoDB", "MariaDB", "Vite", "Express", "Tailwind",
    "Docker", "GitHub Actions", "Git", "GitHub", "Linux", "Vercel",
    "Jupyter", "VS Code", "Postman", "pytest", "LaTeX", "Kaggle",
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
    shirt: "#354763",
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
      "Hi, I’m an AI assistant answering questions about Hasnat’s work. Ask me about computer vision, search, forecasting or his internships.",
  },
};
