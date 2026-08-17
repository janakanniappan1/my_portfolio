import type { Project, SkillCategory, Achievement, Education } from '../types';

export const PERSONAL_INFO = {
  name: "Jana Kanniappan",
  title: "AI / Machine Learning & Java Developer",
  taglines: [
    "AI / Machine Learning",
    "Java Developer",
    "Full-Stack Web Developer",
    "Freelance Builder",
    "Problem Solver"
  ],
  heroHeadline: "BUILDING IDEAS INTO INTELLIGENT EXPERIENCES.",
  heroSubtext: "Hi, I'm Jana Kanniappan. I build intelligent applications, full-stack websites, and real-world digital experiences. Available for freelance projects.",
  status: "Available for Freelance & Full-Stack Projects",
  email: "janak.al24@bitsathy.ac.in",
  linkedin: "https://linkedin.com/in/jana-k-007736359",
  github: "https://github.com",
  location: "Tamil Nadu, India",
  cgpa: 7.92,
  college: "Bannari Amman Institute of Technology",
  degree: "B.Tech in Artificial Intelligence & Machine Learning",
  period: "2024 – 2028",
  story: "Passionate about Artificial Intelligence, Machine Learning, Java development, and modern web engineering. Driven by strong analytical problem-solving skills, data structures, and continuous learning. Currently building intelligent applications and full-stack websites for clients and communities.",
  freelance: {
    available: true,
    badge: "READY FOR FREELANCE",
    title: "Full-Stack Website & Web App Development",
    tagline: "Need a modern, lightning-fast full-stack website or MVP? Let's build it together.",
    services: [
      {
        title: "Full-Stack Web Applications",
        desc: "End-to-end web apps with React, TypeScript, APIs, and scalable databases (PostgreSQL/Supabase/MySQL)."
      },
      {
        title: "Modern Websites & UI",
        desc: "Pixel-perfect, highly responsive, high-converting websites with silky fluid animations."
      },
      {
        title: "AI & ML Model Integrations",
        desc: "Embedding computer vision, OCR, and NLP intelligent models directly into interactive web dashboards."
      }
    ]
  }
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    description: "Core languages used for backend logic, data structures, and algorithms.",
    skills: [
      { name: "Java", level: "Advanced", icon: "Coffee", highlight: true },
      { name: "Python", level: "Advanced", icon: "FileCode", highlight: true },
      { name: "C++", level: "Intermediate", icon: "Code", highlight: false },
      { name: "C", level: "Intermediate", icon: "Terminal", highlight: false }
    ]
  },
  {
    title: "AI & Machine Learning",
    description: "Computer vision, deep learning, NLP, text recognition, and neural network frameworks.",
    skills: [
      { name: "TensorFlow", level: "Intermediate", icon: "Cpu", highlight: true },
      { name: "Keras", level: "Intermediate", icon: "Layers", highlight: true },
      { name: "OpenCV", level: "Intermediate", icon: "Eye", highlight: true },
      { name: "PaddleOCR", level: "Intermediate", icon: "ScanText", highlight: true },
      { name: "PyTorch", level: "Foundational", icon: "Flame", highlight: false }
    ]
  },
  {
    title: "Web & Full-Stack Development",
    description: "Modern frontend frameworks, responsive UI systems, and API integration.",
    skills: [
      { name: "React", level: "Intermediate", icon: "Atom", highlight: true },
      { name: "JavaScript", level: "Intermediate", icon: "Braces", highlight: true },
      { name: "HTML5 / CSS3", level: "Advanced", icon: "Layout", highlight: false },
      { name: "Vite", level: "Intermediate", icon: "Zap", highlight: false },
      { name: "Supabase", level: "Intermediate", icon: "Database", highlight: true }
    ]
  },
  {
    title: "Databases & Tools",
    description: "Relational data stores, version control, and developer environments.",
    skills: [
      { name: "MySQL", level: "Intermediate", icon: "Database", highlight: true },
      { name: "Git & GitHub", level: "Intermediate", icon: "GitBranch", highlight: true },
      { name: "FastAPI / Flask", level: "Foundational", icon: "Server", highlight: false }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "uniswap",
    title: "UniSwap",
    subtitle: "Campus Marketplace Platform",
    tagline: "Campus Marketplace, built for students.",
    category: "WEB",
    description: "A campus-focused marketplace inspired by OLX, designed specifically for students and faculty to buy, sell, and trade products within their college ecosystem.",
    longDescription: "UniSwap solves the hassle of peer-to-peer campus trading by establishing a verified, closed-loop student marketplace. It features real-time search, category filtering, instant messaging, and direct listing management designed for academic communities.",
    problem: "Students frequently sell textbooks, electronics, and dorm gear through disorganized WhatsApp groups or external public platforms with zero safety verification.",
    solution: "A localized campus platform providing authenticated user accounts, organized listing categories, instant item search, and seamless buyer-seller communication.",
    architecture: [
      "Frontend: React + Vite + CSS Glassmorphism",
      "Backend & Auth: Supabase Auth (Campus Email Verification)",
      "Database: Supabase PostgreSQL with RLS Policies",
      "Realtime Chat: Supabase Realtime Channels"
    ],
    features: [
      "Verified Student/Faculty Authentication",
      "Product Listing Upload with Image Previews",
      "Instant Keyword Search & Dynamic Category Filtering",
      "Real-time Buyer-Seller Chat Messaging",
      "User Profile & Listing Status Management"
    ],
    technologies: ["React", "Vite", "JavaScript", "HTML/CSS", "Supabase", "Supabase Realtime", "Lucide React"],
    outcome: "Created an intuitive student-centered web app with instant sub-100ms search filtering and real-time listing updates.",
    highlights: ["Campus Email Verification", "Real-time Messaging", "Responsive Glass UI"],
    previewType: "uniswap"
  },
  {
    id: "ocr-digitization",
    title: "Handwritten OCR Digitization",
    subtitle: "From Paper to Digital",
    tagline: "AI-powered handwritten document digitization.",
    category: "AI / ML",
    description: "An OCR-based computer vision system designed to convert handwritten documents captured via camera into machine-readable digital content.",
    longDescription: "Extracting handwritten text accurately from paper images is a complex challenge due to varying handwriting styles, line angles, and paper noise. This project implements an end-to-end ML pipeline utilizing OpenCV image preprocessing and CRNN+CTC models for accurate sequence recognition.",
    problem: "Manual digitization of handwritten notes, forms, and handwritten exam sheets is extremely tedious and prone to human transcription errors.",
    solution: "An automated multi-stage computer vision workflow that cleans source camera images, isolates text bounding boxes, decodes sequential characters using CRNN, and exports structured digital text.",
    architecture: [
      "Stage 1: Camera/Image Ingestion & Binarization",
      "Stage 2: Adaptive Thresholding & Deskew (OpenCV)",
      "Stage 3: Text Detection & Segment Isolation (PaddleOCR)",
      "Stage 4: CRNN Character Sequence Recognition",
      "Stage 5: Connectionist Temporal Classification (CTC) Decoding",
      "Stage 6: Post-processing to Clean Text / JSON Output"
    ],
    features: [
      "Noise Reduction & Adaptive Thresholding Filters",
      "Automatic Bounding Box Line & Word Segmentation",
      "Deep Learning CRNN Model for Sequence Recognition",
      "CTC Loss Decoding for Variable Length Words",
      "Exportable JSON & Clean Text Format"
    ],
    technologies: ["Python", "TensorFlow", "Keras", "CRNN", "CTC", "OpenCV", "PaddleOCR"],
    outcome: "Built an intelligent end-to-end pipeline that transforms raw camera photos of handwritten paper into structured machine-readable text.",
    highlights: ["6-Stage Vision Pipeline", "CRNN + CTC Deep Learning", "Export to Structured JSON"],
    previewType: "ocr"
  },
  {
    id: "cga-guidance",
    title: "Career Guidance Application (CGA)",
    subtitle: "Placement & Skill Support System",
    tagline: "An intelligent career guidance and placement support application.",
    category: "MOBILE",
    description: "A mobile application centered on career exploration, placement preparation, personalized skill recommendations, and academic progress tracking.",
    longDescription: "CGA guides engineering students through structured career roadmaps, identifying skill gaps based on target industry roles, recommending preparation tracks, and monitoring placement readiness metrics.",
    problem: "Students often struggle to identify exact industry skill requirements and lack structured tracking for placement preparation.",
    solution: "A mobile-first application offering personalized career tracks, skill gap analysis, interview preparation modules, and progress visualization.",
    architecture: [
      "UI Layer: Mobile Responsive UI Mockup Engine",
      "State Management: Modular Local & Remote State Store",
      "Recommendation Logic: Skill Alignment & Track Mapper",
      "Progress Tracker: Analytics & Score Engine"
    ],
    features: [
      "Personalized Career Track Discovery",
      "Targeted Skill Gap Analysis Dashboard",
      "Placement Preparation Modules & Quiz Tracker",
      "Interactive Progress Tracking Radar",
      "Resource Recommendations based on CGPA & Specialization"
    ],
    technologies: ["React", "JavaScript", "HTML5/CSS3", "Mobile UI Architecture", "Lucide React"],
    outcome: "Engineered an intuitive mobile application layout facilitating structured placement prep for college undergraduates.",
    highlights: ["Mobile First Design", "Skill Gap Analytics", "Structured Preparation Tracks"],
    previewType: "cga"
  },
  {
    id: "fake-news-ai",
    title: "Fake News AI Detection",
    subtitle: "Misinformation & Credibility Classifier",
    tagline: "AI-driven NLP system for detecting online fake news.",
    category: "AI / ML",
    description: "An AI-powered natural language processing system that analyzes news articles, claims, and headlines to classify authenticity and compute credibility scores.",
    longDescription: "With the rapid propagation of sensationalized and fabricated news online, automated verification tools are vital. This AI system analyzes textual patterns, linguistic cues, sentiment bias, and TF-IDF / BERT representations to detect misleading articles with high confidence.",
    problem: "Unverified viral articles and fake news spread rapidly on social media, making manual fact-checking insufficient for real-time information verification.",
    solution: "An intelligent machine learning pipeline that parses headline and body text, runs n-gram TF-IDF and transformer embeddings, and outputs a detailed authenticity score with highlighted suspicious phrases.",
    architecture: [
      "Data Processing: Text Normalization, Tokenization & Stop-word Removal",
      "Feature Extraction: TF-IDF Vectorization & Sentence Embeddings",
      "Classification Engine: Logistic Regression / BERT Sequence Classifier",
      "Scoring Module: Confidence Matrix & Linguistic Bias Detection",
      "Dashboard UI: Interactive Analysis Console"
    ],
    features: [
      "Instant Text & Headline Authenticity Scoring",
      "Sensationalism & Clickbait Sentiment Analysis",
      "Linguistic Pattern & Entity Extraction",
      "Visual Confidence Gauge & Explanation Metrics",
      "Interactive Web Console for Real-time Claim Verification"
    ],
    technologies: ["Python", "TensorFlow", "Scikit-Learn", "NLTK", "React", "FastAPI"],
    outcome: "Developed an interactive NLP engine that provides clear, metric-backed news credibility evaluations.",
    highlights: ["NLP Text Analysis", "Authenticity Score Gauge", "Linguistic Bias Detection"],
    previewType: "fakenews"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "hr-java",
    title: "HackerRank Silver Level — Java",
    issuer: "HackerRank",
    date: "2025",
    category: "BADGE",
    description: "Demonstrated strong core Java programming proficiency, object-oriented concepts, and problem solving skills.",
    skills: ["Java", "OOP", "Data Structures"],
    verified: true
  },
  {
    id: "hr-python",
    title: "HackerRank Silver Level — Python",
    issuer: "HackerRank",
    date: "2025",
    category: "BADGE",
    description: "Earned Silver level status in Python programming challenges, string manipulation, and list comprehension.",
    skills: ["Python", "Algorithms", "Data Processing"],
    verified: true
  },
  {
    id: "hr-c",
    title: "HackerRank Silver Level — C",
    issuer: "HackerRank",
    date: "2025",
    category: "BADGE",
    description: "Verified problem-solving skills in low-level memory management, pointers, and memory control in C.",
    skills: ["C", "Pointers", "Memory Management"],
    verified: true
  },
  {
    id: "oracle-java",
    title: "Oracle Certified Java SE 17",
    issuer: "Oracle",
    date: "2025",
    category: "CERTIFICATION",
    description: "Official certification covering Java 17 features, standard API libraries, concurrency, and OOP architecture.",
    skills: ["Java SE 17", "Standard Library", "JVM"],
    verified: true
  },
  {
    id: "oracle-oci",
    title: "Oracle Cloud Infrastructure 2025",
    issuer: "Oracle Cloud",
    date: "2025",
    category: "CERTIFICATION",
    description: "Foundational cloud infrastructure certification encompassing compute, networking, cloud storage, and security concepts.",
    skills: ["Cloud Computing", "OCI", "Networking"],
    verified: true
  },
  {
    id: "nptel-java",
    title: "NPTEL Programming in Java",
    issuer: "NPTEL / IIT",
    date: "2024",
    category: "CERTIFICATION",
    description: "Completed rigorous academic coursework in Java programming methodology, multi-threading, and package architecture.",
    skills: ["Java Architecture", "Multithreading", "Data Structures"],
    verified: true
  },
  {
    id: "bit-hackathon",
    title: "BIT Hackathon Participant",
    issuer: "Bannari Amman Institute of Technology",
    date: "2025",
    category: "HACKATHON",
    description: "Participated in competitive intra-college hackathon building real-time software prototypes under strict deadlines.",
    skills: ["Rapid Prototyping", "Teamwork", "Full Stack"],
    verified: true
  },
  {
    id: "guidewire-hackathon",
    title: "Guidewire DEVTrails University Hackathon",
    issuer: "Guidewire Software",
    date: "2025",
    category: "HACKATHON",
    description: "Engaged in nation-wide developer competition building digital solutions for real-world industry use cases.",
    skills: ["Problem Solving", "Software Architecture", "API Integration"],
    verified: true
  }
];

export const EDUCATION: Education = {
  institution: "Bannari Amman Institute of Technology",
  degree: "B.Tech in Artificial Intelligence and Machine Learning",
  period: "2024 – 2028",
  cgpa: "7.92 / 10",
  highlights: [
    "Specializing in AI algorithms, computer vision, data structures & Java software systems.",
    "Active participant in technical hackathons, coding contests, and campus tech groups.",
    "Strong foundational coursework in OOP, Java, Discrete Mathematics, and Database Management."
  ]
};

export const PROCESS_STEPS = [
  { step: "01", name: "IDEA", desc: "Identify key real-world user friction points & define core technical value proposition." },
  { step: "02", name: "RESEARCH", desc: "Analyze domain frameworks, existing system benchmarks, and algorithm feasibility." },
  { step: "03", name: "DESIGN", desc: "Structure clean database models, API specs, component visual hierarchies, and UI wireframes." },
  { step: "04", name: "BUILD", desc: "Write clean, modular code with strict typing, efficient data pipelines, and responsive components." },
  { step: "05", name: "TEST", desc: "Verify edge cases, validate UI performance across devices, and test model output accuracy." },
  { step: "06", name: "ITERATE", desc: "Refine based on usage metrics, micro-interaction feel, and code optimization." },
  { step: "07", name: "SHIP", desc: "Deploy working solution, establish versioning, and document architecture for future expansion." }
];

export const INTERESTS = [
  {
    id: "photography",
    title: "Photography",
    tag: "Visual Composition",
    description: "Capturing perspective, contrast, and framing in natural and industrial environments.",
    icon: "Camera"
  },
  {
    id: "music",
    title: "Music",
    tag: "Sound & Rhythm",
    description: "Exploring diverse musical genres that fuel focus, creativity, and structural rhythm during deep coding sessions.",
    icon: "Headphones"
  },
  {
    id: "esports",
    title: "E-Sports",
    tag: "Tactical Execution",
    description: "Engaging in competitive gaming that sharpens split-second reaction speed, situational awareness, and strategy.",
    icon: "Gamepad2"
  },
  {
    id: "challenges",
    title: "Coding Challenges",
    tag: "Algorithmic Thinking",
    description: "Solving algorithmic puzzles on HackerRank and competitive coding platforms to refine memory and time complexity logic.",
    icon: "Code2"
  }
];
