export const profile = {
  name: "Adarsh Kumar Upadhyay",
  role: "ECE Student | Backend & Cloud Enthusiast",
  location: "NIT Hamirpur",
  email: "23bec003@nith.ac.in",
  phone: "+91-7355396176",
  resume: "/Adarsh_Resume.pdf",
  summary:
    "I am a 6th semester Electronics and Communication Engineering student at NIT Hamirpur focused on backend development, cloud computing, DSA, and applied GenAI systems.",
  links: {
    github: "https://github.com/adarshupadhyay06",
    linkedin: "https://linkedin.com/in/adarsh-upadhyay-10550a280",
    leetcode: "https://leetcode.com/u/Adarsh%20Kuamr%20Upadhyay"
  }
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "DSA", href: "#achievements" },
  { label: "Contact", href: "#contact" }
];

export const skills = [
  {
    group: "Languages",
    items: ["C++", "Python", "JavaScript", "SQL"]
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"]
  },
  {
    group: "Frontend",
    items: ["React.js", "HTML", "CSS", "Streamlit"]
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "SQLite", "MySQL"]
  },
  {
    group: "AI/ML",
    items: ["LangChain", "RAG", "Hugging Face", "LLM APIs", "Prompt Engineering"]
  },
  {
    group: "Tools",
    items: ["Git", "Docker", "Postman", "VS Code"]
  }
];

export const projects = [
  {
    title: "AI Job Application Copilot",
    category: "Featured · GenAI · Backend",
    description:
      "Built an AI workflow that analyzes job descriptions, compares them with a resume, detects skill gaps, and generates tailored application materials with human approval.",
    highlights: [
      "Designed a multi-step application pipeline for JD analysis and resume optimization",
      "Generated resumes, cover letters, and application answers using LLM APIs",
      "Added PDF upload, job parsing, approval flow, and application history tracking"
    ],
    stack: ["LangGraph", "FastAPI", "SQLite", "Streamlit", "LLM APIs"],
    github: "https://github.com/adarshupadhyay06/AI_job_Application_Copilot",
    live: "https://aijobapplicationcopilot-sblumrc42ozpenwlgyftud.streamlit.app/"
  },
  {
    title: "AI SQL Assistant",
    category: "AI · Database Tooling",
    description:
      "Natural-language SQL assistant that helps users query structured data without writing SQL manually.",
    highlights: [
      "Converted user questions into executable SQL using schema-aware prompting",
      "Reduced hallucinated columns by grounding prompts in database metadata",
      "Added query validation before execution"
    ],
    stack: ["Python", "SQL", "Groq", "LLM APIs"],
    github: "https://github.com/adarshupadhyay06/Sql_query_using_groq",
    live: ""
  },
  {
    title: "AI Career Pilot",
    category: "GenAI · Career Tools",
    description:
      "Career-focused AI project for guiding users through job preparation and application workflows.",
    highlights: [
      "Structured career guidance around user inputs and goals",
      "Explored prompt-driven flows for practical user assistance",
      "Organized AI features into a focused application experience"
    ],
    stack: ["JavaScript", "AI APIs", "Prompt Engineering"],
    github: "https://github.com/adarshupadhyay06/Ai_career_pilot",
    live: "https://ai-career-pilot-bpd9.onrender.com/"
  },
  {
    title: "Purchase Order Management System",
    category: "Backend · APIs",
    description:
      "Backend system for purchase order creation, tax calculation, order tracking, protected endpoints, and AI-assisted product descriptions.",
    highlights: [
      "Modeled purchase order workflows and relational data",
      "Implemented authentication and protected API endpoints",
      "Added order tracking and tax calculation logic"
    ],
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "JWT"],
    github: "https://github.com/adarshupadhyay06/PO_system",
    live: ""
  },
  {
    title: "Medical Chatbot",
    category: "AI · Healthcare",
    description:
      "Medical chatbot project focused on conversational assistance and health-related question handling.",
    highlights: [
      "Built a chat-style interaction flow for user questions",
      "Organized responses around medical assistance use cases",
      "Practiced AI integration in a domain-specific app"
    ],
    stack: ["Python", "AI APIs", "Chatbot", "Prompting"],
    github: "https://github.com/adarshupadhyay06/Medical_chatbot",
    live: ""
  },
  {
    title: "LeetCode Learning and Solutions",
    category: "DSA · Problem Solving",
    description:
      "Repository for tracking DSA learning, solved problems, and implementation patterns across common interview topics.",
    highlights: [
      "Organized practice across graphs, dynamic programming, trees, and patterns",
      "Supports consistent revision and problem-solving discipline",
      "Connects portfolio achievements with visible code practice"
    ],
    stack: ["C++", "DSA", "Algorithms", "Problem Solving"],
    github: "https://github.com/adarshupadhyay06/leetcode_learning_and_solutions",
    live: profile.links.leetcode
  }
];

export const achievements = [
  "Solved 600+ DSA problems across graphs, dynamic programming, trees, and advanced patterns on LeetCode.",
  "Built multiple GenAI applications integrating LLM APIs, RAG pipelines, and backend services.",
  "Maintaining an 8.79 CGPA in B.Tech ECE at National Institute of Technology, Hamirpur."
];
