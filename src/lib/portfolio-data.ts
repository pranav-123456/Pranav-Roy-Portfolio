// Centralized portfolio data for Pranav Roy

export const profile = {
  name: "Pranav Roy",
  title: "AI & ML Engineer",
  tagline:
    "Building practical, scalable AI solutions across machine learning, NLP, computer vision, and large language models.",
  summary:
    "B.Tech student in Artificial Intelligence & Machine Learning with hands-on experience in machine learning, NLP, and computer vision. Built real-world projects in brain-computer interfaces, RAG-based applications, and AI-led recruitment systems. Skilled in Python, TensorFlow, and LLM frameworks with a strong focus on building practical, scalable AI solutions.",
  email: "thisispranavroy@gmail.com",
  phone: "+91 93000 56041",
  location: "Mhow, Indore, India",
  linkedin: "https://linkedin.com/in/roypranav",
  github: "https://github.com/Code-with-pranav",
};

export const skills = [
  {
    category: "Programming Languages",
    icon: "Code2",
    items: ["Python", "C", "C++", "SQL", "HTML", "CSS"],
  },
  {
    category: "ML & Deep Learning",
    icon: "BrainCircuit",
    items: [
      "Supervised & Unsupervised Learning",
      "Regression",
      "Classification",
      "Clustering",
      "CNN",
      "RNN",
      "LSTM",
    ],
  },
  {
    category: "Frameworks & Libraries",
    icon: "Layers",
    items: [
      "TensorFlow",
      "PyTorch",
      "Keras",
      "Scikit-learn",
      "OpenCV",
      "NLTK",
      "Flask",
      "FastAPI",
      "LangChain",
    ],
  },
  {
    category: "NLP & Computer Vision",
    icon: "ScanEye",
    items: [
      "YOLO",
      "Image Processing",
      "Sentiment Analysis",
      "Text Classification",
      "NER",
      "RAG",
      "LLMs",
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "Wrench",
    items: ["Jupyter Notebook", "VS Code", "PyCharm", "Power BI"],
  },
  {
    category: "Soft Skills",
    icon: "Users",
    items: ["Teamwork", "Leadership", "Problem-Solving"],
  },
];

export const experience = [
  {
    role: "President — AI Club",
    org: "Indore Institute of Science and Technology",
    location: "Indore, India",
    period: "Jan 2025 — Present",
    current: true,
    points: [
      "Leading campus-wide AI initiatives, organizing workshops, hackathons and mentoring peers in AI/ML technologies and real-world project development.",
    ],
  },
  {
    role: "Core Team Member — Brain-Computer Interface (BCI) Team",
    org: "Indore Institute of Science and Technology",
    location: "Indore, India",
    period: "Aug 2023 — Apr 2025",
    current: false,
    points: [
      "Built RNN and LSTM models for brainwave classification and optimized them using PyTorch & TensorFlow.",
    ],
  },
  {
    role: "Science Teacher",
    org: "Maa Sharda Academy",
    location: "Mhow, India",
    period: "Apr 2022 — Mar 2025",
    current: false,
    points: [
      "Taught Physics and Chemistry to 100+ secondary students.",
    ],
  },
];

export const internship = {
  role: "Trainee Software Engineer — AI Engineer",
  org: "Kadel Labs",
  location: "Bhopal, Madhya Pradesh",
  period: "Jul 2025 — Present",
  current: true,
  points: [
    "Integrated LLM APIs and trained ML models, actively managing GitHub repositories and resolving bugs during AI-assisted development.",
  ],
};

export const projects = [
  {
    title: "Multi-Agent AI Recruitment Assistant",
    period: "Jun 2025 — Jul 2025",
    description:
      "Created an agentic AI-based recruitment platform using LLaMA-3, LangChain, and BERT; deployed modular agents for JD parsing, resume matching, and AI-led interviews.",
    tech: [
      "Python",
      "LLaMA 3 (Groq API)",
      "BERT",
      "LangChain",
      "Sentence-BERT",
      "FastAPI",
      "Streamlit",
    ],
    highlight: "Agentic Multi-Agent System",
  },
  {
    title: "Real-Time ESG RAG Application",
    period: "Mar 2025 — Apr 2025",
    description:
      "Developed a real-time Retrieval-Augmented Generation (RAG) app for ESG data in finance, securing 3rd place among 463 teams.",
    tech: ["Python", "Pathway", "FastAPI", "Streamlit", "Ollama LLaMA 3"],
    highlight: "3rd Place — 463 Teams",
  },
  {
    title: "Inventory Management & Security Monitoring System",
    period: "Dec 2024 — Feb 2025",
    description:
      "Built a real-time inventory and theft detection system using YOLOv11, OpenCV, and Flask.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Flask", "OpenCV", "YOLOv11"],
    highlight: "Real-Time Computer Vision",
  },
];

export const certifications = [
  { name: "AI for Everyone: Master the Basics", issuer: "IBM" },
  { name: "Python Basics for Data Science", issuer: "IBM" },
  { name: "Python Essentials 1", issuer: "Cisco" },
  { name: "Networking Basics", issuer: "Cisco" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte" },
];

export const achievements = [
  {
    title: "3rd Place — Generative AI Hackathon",
    org: "IIT Jammu & Pathway",
    date: "Apr 2025",
  },
  {
    title: "Best Paper Presentation Award",
    org: "IIST '24 Internal Research Conference",
    date: "Oct 2024",
  },
  {
    title: "1st Prize — ML Model Competition",
    org: "IIST, Indore",
    date: "Jul 2024",
  },
  {
    title: "3rd Prize — Internal Hackathon",
    org: "IIST, Indore",
    date: "Mar 2024",
  },
];

export const education = [
  {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    org: "Indore Institute of Science and Technology (IIST)",
    location: "Indore, India",
    period: "Aug 2022 — May 2026",
    score: "CGPA: 8.49 / 10",
  },
  {
    degree: "Higher Secondary Education",
    org: "Excellence Higher Secondary School",
    location: "Mhow, India",
    period: "Apr 2020 — Apr 2022",
    score: "Percentage: 85.4%",
  },
  {
    degree: "Secondary Education",
    org: "Rishi Valley Academy",
    location: "Mhow, India",
    period: "Mar 2019 — Mar 2020",
    score: "Percentage: 98% — 3rd Rank in District",
  },
];

export const stats = [
  { label: "CGPA", value: "8.49", suffix: "/10" },
  { label: "Hackathon Wins", value: "4", suffix: "" },
  { label: "Projects Built", value: "3", suffix: "+" },
  { label: "Students Mentored", value: "100", suffix: "+" },
];
