import type { PortfolioData } from "@/types/portfolio";

/**
 * Central portfolio content configuration for Bojja Alekhya.
 * Edit this file to update personal info, skills, projects, experience,
 * education, and certifications across the entire website.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: "Bojja Alekhya",
    initials: "BA",
    role: "Aspiring Data Analyst & AI / Python Developer",
    tagline:
      "MCA candidate with a strong foundation in Python, SQL, MySQL, Data Analytics, and NLP—plus certified MERN full-stack training.",
    careerObjective:
      "To secure a challenging entry-level position as a Data Analyst where I can utilize my technical skills, analytical thinking, and passion for learning to develop efficient and innovative solutions.",
    aboutParagraphs: [
      "I am currently pursuing my Master of Computer Applications (MCA) at Rise Krishna Sai Prakasam Group of Institutions (2024–2026, CGPA 8.11), building upon a Bachelor of Science (B.Sc) from Sri Harshini Degree College, Ongole (CGPA 7.50).",
      "My core focus lies in transforming raw data and complex workflows into reliable, actionable insights using Python, SQL, MySQL, and Data Preprocessing & Visualization techniques. Alongside my analytics and AI/NLP project work, I completed a Full Stack Development (MERN) certification through SmartBridge Educational Services Pvt. Ltd.",
    ],
    location: "Andhra Pradesh, India",
    availability: "Open to Entry-Level Data Analyst & Developer Roles",
    email: "bojjaalekhya12@gmail.com",
    phone: "+91 6309081957",
    resumeUrl: "/Bojja_Alekhya_Resume.pdf",
    profileImage: "/images/profile-avatar.jpg",
    profileImageAlt:
      "Stylized developer and data analyst portrait illustration for Bojja Alekhya",
  },
  seo: {
    title: "Bojja Alekhya | Data Analyst & AI / Python Developer Portfolio",
    description:
      "Portfolio of Bojja Alekhya — MCA candidate, aspiring Data Analyst, Python & SQL developer, and MERN certified graduate showcasing AI/NLP projects, technical skills, and education.",
    keywords: [
      "Bojja Alekhya",
      "Data Analyst Portfolio",
      "Python Developer",
      "SQL",
      "MySQL",
      "NLP",
      "Machine Learning",
      "MCA Graduate",
      "MERN Full Stack",
    ],
  },
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/BojjaAlekhya",
      label: "github.com/BojjaAlekhya",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/bojja-alekhya",
      label: "linkedin.com/in/bojja-alekhya",
    },
    {
      name: "Email",
      href: "mailto:bojjaalekhya12@gmail.com",
      label: "bojjaalekhya12@gmail.com",
    },
    {
      name: "Phone",
      href: "tel:+916309081957",
      label: "+91 6309081957",
    },
  ],
  softSkills: [
    "Analytical Thinking & Problem-Solving",
    "Communication & Teamwork",
    "Time Management",
    "Adaptability & Quick Learning",
    "Interpersonal Skills",
  ],
  skills: [
    // Frontend (grounded in SmartBridge MERN Full Stack certification)
    {
      name: "React.js",
      category: "Frontend",
      context: "MERN Certified",
      description:
        "Component-based UI development covered during SmartBridge Full Stack (MERN) training.",
    },
    {
      name: "HTML5 & CSS3",
      category: "Frontend",
      context: "MERN Certified",
      description:
        "Semantic markup, responsive layouts, and modern styling foundations.",
    },
    {
      name: "JavaScript (ES6+)",
      category: "Frontend",
      context: "MERN Certified",
      description:
        "Interactive client-side logic and asynchronous data handling in web applications.",
    },
    // Backend & Data/AI
    {
      name: "Python",
      category: "Backend",
      context: "Core Skill",
      description:
        "Primary language for data preprocessing, analytics, AI/NLP workflows, and automation.",
    },
    {
      name: "SQL",
      category: "Backend",
      context: "Core Skill",
      description:
        "Structured querying, aggregations, joins, and analytical data extraction.",
    },
    {
      name: "AI, NLP & Machine Learning",
      category: "Backend",
      context: "Project Focus",
      description:
        "Applied natural language processing and ML models for automated exam evaluation.",
    },
    {
      name: "Data Analytics & Preprocessing",
      category: "Backend",
      context: "Area of Interest",
      description:
        "Data cleaning, transformation, exploratory analysis, and data visualization.",
    },
    {
      name: "Data Structures & Algorithms",
      category: "Backend",
      context: "Area of Interest",
      description:
        "Algorithmic problem-solving and foundational computer science logic.",
    },
    {
      name: "Node.js & Express.js",
      category: "Backend",
      context: "MERN Certified",
      description:
        "REST API and server-side fundamentals from SmartBridge MERN certification.",
    },
    // Database
    {
      name: "MySQL",
      category: "Database",
      context: "Core Skill",
      description:
        "Relational schema design, SQL querying, and structured dataset management.",
    },
    {
      name: "MongoDB",
      category: "Database",
      context: "MERN Certified",
      description:
        "Document-oriented NoSQL storage concepts from MERN full-stack coursework.",
    },
    // Tools
    {
      name: "Jupyter Notebook",
      category: "Tools",
      context: "Daily Workflow",
      description:
        "Interactive Python notebooks for data science, NLP experiments, and visualization.",
    },
    {
      name: "VS Code",
      category: "Tools",
      context: "Daily Workflow",
      description:
        "Primary code editor for Python, SQL scripts, and web development.",
    },
    {
      name: "MySQL Workbench",
      category: "Tools",
      context: "Daily Workflow",
      description:
        "Visual database design, query execution, and schema inspection.",
    },
    {
      name: "Git & GitHub",
      category: "Tools",
      context: "Version Control",
      description:
        "Source control, repository hosting, and project collaboration.",
    },
  ],
  projects: [
    {
      id: "automated-examination-system",
      title: "Automated Examination System for Subjective & MCQ Evaluation",
      subtitle: "AI & NLP Academic Capstone Project",
      summary:
        "An AI-powered evaluation system engineered to automate grading for both subjective descriptive answers and objective Multiple-Choice Question (MCQ) examination papers.",
      highlights: [
        "Developed an AI-powered pipeline to automate the evaluation of both subjective and MCQ-based examination papers.",
        "Applied AI and Natural Language Processing (NLP) techniques to analyze subjective student answers and automatically match MCQ responses with predefined answer keys.",
        "Reduced manual grading effort, improved evaluation consistency and accuracy, and streamlined the overall examination workflow.",
      ],
      technologies: ["Python", "AI", "NLP", "Machine Learning"],
      image: "/images/project-exam-system.jpg",
      imageAlt:
        "Conceptual dashboard UI visualization for the Automated Examination Evaluation System using AI and NLP",
      githubUrl: "https://github.com/BojjaAlekhya",
      status: "Academic Project",
      architectureNotes: {
        problem:
          "Manual grading of mixed examination papers—especially subjective written responses—is time-consuming, repetitive, and prone to human inconsistency.",
        approach:
          "Combined rule-based automated key matching for MCQ sections with Python-based NLP and Machine Learning text analysis to evaluate subjective responses against reference answers.",
        impact:
          "Significantly minimized manual evaluation workload while delivering faster, more consistent, and streamlined assessment results.",
      },
    },
  ],
  experience: [
    {
      id: "smartbridge-mern-training",
      role: "Full Stack Development (MERN) Trainee",
      organization: "SmartBridge Educational Services Pvt. Ltd.",
      period: "Certified Training Program",
      type: "Training",
      description: [
        "Completed structured hands-on training in full-stack web development using the MERN stack (MongoDB, Express.js, React, and Node.js).",
        "Built foundational fluency connecting frontend interfaces with backend APIs and database persistence.",
      ],
      skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
      credentialUrl: "https://tinyurl.com/4cakaky6",
    },
    {
      id: "mca-capstone-research",
      role: "MCA Project Developer — AI & NLP Systems",
      organization: "Rise Krishna Sai Prakasam Group of Institutions",
      period: "August 2024 – May 2026",
      type: "Academic",
      location: "Valluru, India",
      description: [
        "Designed and implemented the Automated Examination System for evaluating subjective and MCQ papers using Python, AI, NLP, and Machine Learning.",
        "Practiced data preprocessing, structured database querying in MySQL, and exploratory data analysis workflows in Jupyter Notebook.",
      ],
      skills: ["Python", "AI & NLP", "Machine Learning", "MySQL", "Jupyter Notebook"],
    },
  ],
  education: [
    {
      id: "mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "Rise Krishna Sai Prakasam Group of Institutions",
      location: "Valluru",
      period: "August 2024 – May 2026",
      scoreLabel: "CGPA",
      scoreValue: "8.11",
      highlights: [
        "Focus on Data Analytics, Data Science, Data Structures & Algorithms, and AI/NLP applications.",
      ],
    },
    {
      id: "bsc",
      degree: "Bachelor of Science (B.Sc)",
      institution: "Sri Harshini Degree College",
      location: "Ongole",
      period: "September 2021 – May 2024",
      scoreLabel: "CGPA",
      scoreValue: "7.50",
      highlights: [
        "Built strong quantitative, analytical, and foundational computing skills.",
      ],
    },
  ],
  certifications: [
    {
      id: "smartbridge-mern",
      title: "Full Stack Development (MERN)",
      issuer: "SmartBridge Educational Services Pvt. Ltd.",
      credentialUrl: "https://tinyurl.com/4cakaky6",
      description:
        "Verified certification covering end-to-end web application development with MongoDB, Express.js, React, and Node.js.",
      tags: ["MERN Stack", "Full Stack", "Verified Credential"],
    },
  ],
};
