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
    howItWorks: [
      "Students sign in using campus email verification.",
      "Sellers upload product photos, descriptions, and pricing to a category.",
      "Buyers browse, filter by category, or search listings in real time.",
      "Interested buyers message sellers directly through real-time chat."
    ],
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
    role: "Contributed to full-stack web development, Supabase authentication and database integration, and responsive marketplace UI implementation.",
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
    howItWorks: [
      "Capture or upload an image of a handwritten page.",
      "OpenCV cleans noise, adjusts contrast, and deskews text lines.",
      "PaddleOCR detects and isolates text regions.",
      "A CRNN + CTC deep learning model recognizes character sequences and outputs digital text."
    ],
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
    role: "Designed and implemented the image preprocessing pipeline, CRNN+CTC model training/inference workflow, and text output formatting.",
    outcome: "Built an intelligent end-to-end pipeline that transforms raw camera photos of handwritten paper into structured machine-readable text.",
    highlights: ["6-Stage Vision Pipeline", "CRNN + CTC Deep Learning", "Export to Structured JSON"],
    previewType: "ocr"
  },
  {
    id: "cga-guidance",
    title: "Career Guidance Application (CGA)",
    subtitle: "Intelligent Decision Support System for Career Guidance",
    tagline: "AI-powered career exploration and placement support for students.",
    category: "MOBILE",
    description: "An Intelligent Decision Support System for Career Guidance and Placement, designed to help students explore suitable career opportunities and make informed career decisions.",
    longDescription: "CGA is an Android-based career guidance application that uses AI capabilities to assist students in exploring career paths and making better career-related decisions. Built with Kotlin, Jetpack Compose, Material 3, and MVVM architecture, it connects student profiles with AI-driven career assistance.",
    problem: "Students often struggle to identify suitable career paths, understand industry skill expectations, and organize their placement preparation effectively.",
    solution: "A dedicated Android application combining structured student onboarding, career track exploration, progress tracking, and Gemini API-powered career guidance backed by Supabase.",
    howItWorks: [
      "Students complete onboarding and set up their academic profile (college, department, and year).",
      "The app presents structured career tracks, skill tags, and daily preparation goals.",
      "Students interact with AI-powered career assistance via the Gemini API for personalized guidance.",
      "Progress, streaks, and student data are persisted and managed through Supabase."
    ],
    architecture: [
      "Mobile Client: Android (Kotlin, Jetpack Compose, Material 3)",
      "Pattern: MVVM Architecture + Repository Pattern",
      "AI Layer: Gemini API for Career Guidance Assistance",
      "Backend & Storage: Supabase"
    ],
    features: [
      "AI-powered career guidance",
      "Career-related assistance using Gemini API",
      "Student-oriented guidance experience",
      "Modern Android interface with Material 3",
      "Backend integration using Supabase"
    ],
    technologies: ["Android Development", "Kotlin", "MVVM Architecture", "Supabase", "Gemini API", "Material 3"],
    role: "Led Android application development in Kotlin using MVVM and Material 3, integrated Gemini API capabilities for career assistance, and connected backend services via Supabase.",
    outcome: "Gained hands-on experience building a structured multi-screen Android app with MVVM architecture, Material 3 theming, AI API integration, and cloud backend connectivity.",
    highlights: ["Kotlin + Material 3", "Gemini API Guidance", "Supabase Backend"],
    previewType: "cga"
  },
  {
    id: "fake-news-ai",
    title: "Fake News Detection",
    subtitle: "OCR & Live Claim Verification System",
    tagline: "Verifying news claims from images using OCR, NLP, and live sources.",
    category: "AI / ML",
    description: "A machine learning and NLP project focused on identifying potentially fake and genuine news content by extracting text from news images and cross-checking claims against live sources.",
    longDescription: "The project explores the application of machine learning and NLP techniques to classify and verify news content. Users can upload a news image or capture one via camera in Streamlit; PaddleOCR extracts the text, spaCy extracts named entities, SentenceTransformers computes semantic similarity, and the system cross-references claims against Fact Check API, NewsAPI, GDELT, and Wikipedia.",
    problem: "Misleading news screenshots and unverified claims circulate rapidly online, making manual verification slow and difficult for everyday readers.",
    solution: "An automated Streamlit verification pipeline that extracts text from news images with PaddleOCR, analyzes key entities and semantic similarity with NLP models, and checks claims against live news and fact-checking sources.",
    howItWorks: [
      "Upload a news image or capture one using the built-in camera input.",
      "PaddleOCR extracts the headline and article text from the image.",
      "spaCy identifies key people, organizations, locations, and events to form search queries.",
      "SentenceTransformers (PyTorch) compares the claim semantically against live results from Fact Check API, NewsAPI, GDELT, and Wikipedia."
    ],
    architecture: [
      "Frontend UI: Streamlit (Image Upload & Camera Input)",
      "OCR Engine: PaddleOCR + Pillow",
      "NLP & Embeddings: spaCy NER + SentenceTransformers (PyTorch)",
      "Verification Sources: Fact Check API, NewsAPI, GDELT, Wikipedia"
    ],
    features: [
      "Image upload and camera capture for news screenshots",
      "Text extraction from news images using PaddleOCR",
      "Named entity extraction and query building with spaCy",
      "Semantic claim matching via SentenceTransformers and PyTorch",
      "Live cross-verification with Fact Check API, NewsAPI, GDELT, and Wikipedia"
    ],
    technologies: ["Python", "Streamlit", "PaddleOCR", "spaCy", "SentenceTransformers", "PyTorch", "NewsAPI", "GDELT"],
    role: "Built the Streamlit verification interface, integrated PaddleOCR text extraction, and implemented the spaCy + SentenceTransformers claim-matching and multi-source lookup pipeline.",
    outcome: "Explored combining computer vision (OCR), transformer-based semantic similarity, named entity recognition, and live external APIs for practical misinformation verification.",
    highlights: ["PaddleOCR + spaCy", "SentenceTransformers", "Live Fact-Check APIs"],
    previewType: "fakenews"
  },
  {
    id: "packcheck-ai",
    title: "PackCheck AI – AI-Powered Packaged Product Compliance Checker",
    subtitle: "Mobile Label Capture & OCR-to-Excel Pipeline",
    tagline: "Capturing and extracting packaged product label information to Excel.",
    category: "AI / ML",
    description: "An OCR-based solution designed to capture and extract information from packaged product labels.",
    longDescription: "PackCheck AI simplifies the process of extracting information from packaged product labels. Users capture the backside label of a product using an Android mobile application built with Kotlin and CameraX. The image is sent over local Wi-Fi to a Python FastAPI backend, where PaddleOCR extracts the text, parses structured product fields, and exports records and processing logs into Excel workbooks.",
    problem: "Manually reading and transcribing details from packaged product labels into spreadsheets is slow, repetitive, and prone to data-entry mistakes.",
    solution: "A streamlined mobile-to-backend OCR pipeline where a CameraX Android app captures label photos and a FastAPI + PaddleOCR server automatically extracts text and writes structured rows to Excel.",
    howItWorks: [
      "Open the Android app and capture a photo of the product's backside label using CameraX.",
      "The app sends the confirmed image to the Python FastAPI server over local Wi-Fi.",
      "PaddleOCR extracts text from the stored label image and parses product fields.",
      "The backend saves product details into product_details.xlsx and records execution status in processing_logs.xlsx."
    ],
    architecture: [
      "Mobile Capture: Android + Kotlin + CameraX",
      "Backend API: Python + FastAPI + Uvicorn",
      "OCR & Vision: PaddleOCR + OpenCV + Pillow",
      "Output Storage: OpenPyXL (product_details.xlsx & processing_logs.xlsx)"
    ],
    features: [
      "Capture product label images using a mobile camera",
      "Extract text using PaddleOCR",
      "Process extracted information through FastAPI",
      "Export product details into Excel",
      "Maintain processing logs in a separate Excel file"
    ],
    technologies: ["Android", "Kotlin", "CameraX", "Python", "FastAPI", "PaddleOCR", "OpenCV", "Excel"],
    role: "Developed the FastAPI backend service, integrated PaddleOCR text extraction and OpenPyXL Excel logging, and connected the CameraX Android capture flow.",
    outcome: "Learned how to connect an Android CameraX client with a local FastAPI server, tune PaddleOCR for packaging text, and automate structured Excel workbook generation.",
    highlights: ["CameraX Mobile Capture", "PaddleOCR + FastAPI", "Automated Excel Export"],
    previewType: "packcheck"
  },
  {
    id: "clauseguard-ai",
    title: "ClauseGuard AI",
    subtitle: "Tender Evidence Intelligence Agent",
    tagline: "AI-assisted document clause analysis and evidence verification.",
    category: "AI / ML",
    description: "An AI-powered document analysis solution designed to help users understand and analyse important clauses in documents.",
    longDescription: "ClauseGuard AI focuses on AI-assisted document analysis, helping users examine document clauses and obtain contextual insights. It ingests tender PDFs with page-preserving extraction, structures eligibility and risk clauses, verifies uploaded company evidence in an Evidence Vault, and provides a grounded AI Copilot with clickable PDF page citations.",
    problem: "Complex, multi-page tender and compliance documents bury critical eligibility rules and mandatory attachments across dozens of clauses, leading to costly oversights.",
    solution: "An evidence-grounded FastAPI and Gemini API analysis system that extracts page-numbered clauses, matches them against verified Evidence Vault documents, and flags missing or expired proof.",
    howItWorks: [
      "Upload a tender PDF document into the protected workspace.",
      "The backend extracts page-numbered text and structures key requirements, dates, and risk alerts.",
      "Upload supporting company documents to the Evidence Vault for fact and expiry extraction.",
      "Review requirement-to-evidence matches, query the grounded AI Copilot with page citations, and export a Bid Readiness PDF report."
    ],
    architecture: [
      "Frontend: Next.js + TypeScript + Tailwind CSS (HTML/CSS/JS)",
      "Backend API: Python + FastAPI + Pydantic v2",
      "AI Engine: Google GenAI (Gemini API)",
      "Data & Reports: SQLite + pypdf + ReportLab PDF Export"
    ],
    features: [
      "Document analysis with page-preserving PDF extraction",
      "AI-assisted clause examination and risk alerts",
      "Evidence-based analysis via Evidence Vault matching",
      "Interactive web interface with clickable source citations",
      "AI-powered insights using Gemini API and PDF report export"
    ],
    technologies: ["Python", "FastAPI", "Gemini API", "JavaScript", "HTML", "CSS", "SQLite"],
    role: "Built the FastAPI backend pipelines, Gemini API structured extraction and grounded Q&A integration, SQLite persistence, and interactive web interface.",
    outcome: "Explored grounded LLM prompting, anti-hallucination verification guards, page-level citation tracking, and structured PDF report generation.",
    highlights: ["Page-Cited Analysis", "Evidence Vault Matching", "Gemini API Copilot"],
    githubUrl: "https://github.com/janakanniappan1/ClauseGuard-AI",
    previewType: "clauseguard"
  },
  {
    id: "sentinel-disaster",
    title: "SENTINEL – Disaster Intelligence",
    subtitle: "Satellite Analytics & Earth Observation Platform",
    tagline: "Applying satellite data and intelligent systems to disaster intelligence.",
    category: "WEB",
    description: "An intelligent disaster-related project focused on applying technology and AI to disaster intelligence and decision support using real Copernicus satellite observations.",
    longDescription: "SENTINEL (Satellite Analytics) explores how intelligent systems and Earth observation data can support disaster intelligence and environmental decision-making. It connects to Copernicus Data Space Ecosystem (CDSE) and Sentinel Hub APIs to visualize Sentinel-1 (SAR) radar for flood inundation and Sentinel-2 (MSI) optical indices (RGB, False Color, NDVI, NDWI) with before/after temporal comparison.",
    problem: "During floods and environmental disasters, decision-makers need accessible, up-to-date satellite views and water/vegetation indicators rather than raw, hard-to-interpret geospatial files.",
    solution: "A full-stack geospatial web platform with an interactive MapLibre GL map explorer, multispectral index rendering, radar flood detection, and temporal before/after comparison.",
    howItWorks: [
      "Select an area of interest on the interactive MapLibre GL world map.",
      "Choose between Sentinel-2 optical layers (RGB, False Color, NDVI, NDWI) or Sentinel-1 C-SAR radar.",
      "Compare before-and-after satellite observations on the dual-temporal Compare view.",
      "Review observation history and environmental analytics charts in the dashboard."
    ],
    architecture: [
      "Frontend: React + TypeScript + Vite + Tailwind CSS",
      "Mapping & Charts: MapLibre GL + Recharts",
      "Backend: Python + FastAPI + SQLAlchemy + SQLite",
      "Imagery & Processing: Copernicus CDSE / Sentinel Hub APIs + OpenCV + SciPy"
    ],
    features: [
      "Interactive MapLibre GL global satellite explorer",
      "Sentinel-2 optical imagery with RGB, False Color, NDVI, and NDWI layers",
      "Sentinel-1 C-SAR all-weather radar & flood inundation delineation",
      "Before/after temporal change detection comparison view",
      "Observation history tracking and analytical charts"
    ],
    technologies: ["React", "TypeScript", "Python", "FastAPI", "MapLibre GL", "OpenCV", "SQLite"],
    role: "Architected and built the full-stack React/TypeScript frontend, FastAPI geospatial backend, Sentinel Hub API integration, and temporal comparison views.",
    outcome: "Gained practical experience working with Copernicus Sentinel-1/2 satellite APIs, multispectral band indices (NDVI/NDWI), MapLibre GL rendering, and geospatial backends.",
    highlights: ["Sentinel-1 & 2 APIs", "Flood & NDWI Analysis", "Before/After Map View"],
    previewType: "sentinel"
  },
  {
    id: "solarsight-dashboard",
    title: "SolarSight – Sensor Data Visualization Dashboard",
    subtitle: "CSV-Based Solar & Weather Sensor Analytics",
    tagline: "Visualizing and analyzing sensor datasets through interactive charts.",
    category: "WEB",
    description: "A dashboard designed to visualize and analyse sensor data using CSV datasets.",
    longDescription: "SolarSight provides an interactive way to explore solar plant generation and weather sensor data through graphical visualizations, making it easier to understand patterns, anomalies, and variations in collected CSV datasets.",
    problem: "Raw CSV logs from solar generation and weather sensors are difficult to interpret directly when trying to spot performance drops or environmental trends.",
    solution: "A React-based analytics dashboard that parses and joins generation and weather CSV files in the browser with PapaParse and renders interactive Recharts visualizations.",
    howItWorks: [
      "Upload generation data CSV and weather sensor data CSV files in the Data Reports tab.",
      "PapaParse processes and joins the sensor datasets by plant ID and timestamp.",
      "Explore interactive charts across Overview, Plant Monitoring, and Performance Analytics views.",
      "Inspect alerts, diagnostics, and maintenance summaries derived from the readings."
    ],
    architecture: [
      "Frontend: React + Vite + Tailwind CSS",
      "CSV Processing: PapaParse (Client-side Parsing & Joining)",
      "Visualization: Recharts Interactive Graphs",
      "Backend Integration: Supabase"
    ],
    features: [
      "CSV file-based data input for generation and weather sensors",
      "Client-side sensor data parsing and dataset joining",
      "Graphical data visualization with Recharts",
      "Plant monitoring, performance analytics, and alerts views"
    ],
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "Recharts", "PapaParse", "Supabase"],
    role: "Built the React dashboard views, integrated PapaParse CSV ingestion and dataset joining logic, and configured Recharts visualizations.",
    outcome: "Learned how to parse and join multi-file CSV sensor streams on the client side and translate time-series readings into clear visual dashboards.",
    highlights: ["CSV Dataset Joining", "Recharts Visualizations", "Sensor Trend Analytics"],
    previewType: "solarsight"
  },
  {
    id: "ocr-web-extractor",
    title: "OCR-Based Text Extraction Website",
    subtitle: "Old Document Digitizer Web App",
    tagline: "Upload images, extract text locally with OCR, and download results.",
    category: "AI / ML",
    description: "A web application that extracts text from images using Optical Character Recognition (OCR).",
    longDescription: "The application allows users to upload an image (or capture via browser webcam/IP camera) and extract the text present in it using a local OCR pipeline combining PaddleOCR, a TensorFlow CRNN verification pass, and Ollama (Qwen2.5:7b) text correction. The extracted content is displayed directly on the website and can be downloaded as TXT or JSON.",
    problem: "Extracting readable digital text from scanned pages, photos, or older documents often requires manual retyping or sending sensitive images to external cloud tools.",
    solution: "A local Flask web application with a clean HTML/CSS/JavaScript frontend where users upload images, inspect extracted text on-screen, and download the output.",
    howItWorks: [
      "Upload an image file (JPG, PNG, BMP, TIFF, WebP) or capture a frame via webcam.",
      "The Flask backend preprocesses the image with OpenCV and runs PaddleOCR + CRNN.",
      "Optional local LLM correction via Ollama (Qwen2.5:7b) refines the recognized text.",
      "View the extracted text directly on the website and download it as TXT or JSON."
    ],
    architecture: [
      "Frontend: HTML5 + CSS3 + Vanilla JavaScript",
      "Web Server: Python + Flask + Flask-CORS",
      "OCR & ML: PaddleOCR + TensorFlow CRNN + OpenCV",
      "Post-Processing: Ollama (Qwen2.5:7b)"
    ],
    features: [
      "Upload images or capture frames via webcam",
      "Extract text using local PaddleOCR and CRNN pipeline",
      "Display extracted text directly in the web interface",
      "Download extracted text as TXT and JSON files"
    ],
    technologies: ["Python", "Flask", "PaddleOCR", "TensorFlow", "OpenCV", "Ollama", "HTML5", "CSS3", "JavaScript"],
    role: "Built the Flask backend endpoints, integrated the PaddleOCR/CRNN/Ollama extraction pipeline, and created the web upload, preview, and download interface.",
    outcome: "Practiced connecting Python computer vision and OCR pipelines to a responsive web interface with file upload handling and downloadable text exports.",
    highlights: ["Image Upload & Webcam", "Local PaddleOCR Engine", "View & Download Text"],
    previewType: "ocrweb"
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
  },
  {
    id: "homingo-hackathon-2026",
    title: "Homingo Hackathon / Homing Days – Online AI Hackathon 2026",
    issuer: "Homingo",
    date: "2026",
    category: "HACKATHON",
    description: "Participated in the Homing Days Online AI Hackathon 2026 (Agents Track), building ClauseGuard AI for evidence-grounded tender document analysis.",
    skills: ["AI Agents", "FastAPI", "Gemini API"],
    verified: true,
    certificateUrl: "/certificates/homingo-hackathon.pdf"
  },
  {
    id: "tvs-epic-8",
    title: "TVS Credit E.P.I.C 8.0 – IT Challenge",
    issuer: "TVS Credit",
    date: "Participation",
    category: "HACKATHON",
    description: "Certificate of Participation in the TVS Credit E.P.I.C 8.0 – IT Challenge representing Bannari Amman Institute of Technology.",
    skills: ["Problem Solving", "IT Challenge", "Software Engineering"],
    verified: true,
    certificateUrl: "/certificates/tvs-epic-8.pdf"
  },
  {
    id: "hr-sql-advanced",
    title: "SQL (Advanced) – HackerRank",
    issuer: "HackerRank",
    date: "Verified",
    category: "CERTIFICATION",
    description: "Advanced SQL skills certification covering advanced SQL concepts and problem-solving.",
    skills: ["SQL", "Database Queries", "Problem Solving"],
    verified: true,
    certificateUrl: "/certificates/sql-advanced-hackerrank.pdf"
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
