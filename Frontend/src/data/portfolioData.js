export const PROFILE = {
  name: "Sumedha Chitranshi",
  brand: "YourName",
  tagline: "Turning complex data into intelligent, real-world solutions.",
  summary:
    "AI Software Engineer with 2 years of hands-on experience, progressing from an engineering intern to a full-time role by shipping production web applications. I build end-to-end AI-driven and full-stack systems—combining interactive React frontends, scalable Java and Python backends, and intelligent model workflows from initial architecture to deployment. I focus on clarifying edge cases early and taking full ownership until every release is reliable.",
  location: "Lucknow, India (Open to Relocation / Remote)",
  availability: "Open to Software Engineering Opportunities",
  linkedin: "https://www.linkedin.com/in/sumedha-chitranshi/",
  github: "https://github.com/sumedhachitranshi",
  email: "sumedhachitranshi1909@gmail.com",
  highlights: [
    { metric: "Agentic AI", label: "LLM-driven automation that solves real problems" },
    { metric: "80%", label: "Accuracy Achieved in Energy Forecasting Model" },
    { metric: "Full-Stack", label: "From data and APIs to polished interfaces and deployment" },
  ],
};

export const EXPERIENCE = [
  {
    role: "AI Software Engineer",
    company: "GeoWGS84 Corp",
    logo: "/logos/GeoWGS84.png",
    period: "Sept 2025 – Present",
    location: "Remote",
points: [
  "Designed agentic AI workflows powered by Large Language Models to automate intelligent analytics across multi-source imagery.",
  "Developed and optimized geospatial information systems using Python, ArcGIS, and QGIS, applying vector data handling techniques to accelerate spatial query processing.",
  "Built scalable full-stack features with React and Node.js, and maintained cloud-native infrastructure and backend API automation to power streamlined remote sensing data pipelines.",
],
  },
  {
    role: "AI Software Engineer Intern",
    company: "GeoWGS84 Corp",
    logo: "/logos/GeoWGS84.png",
    period: "Feb 2025 – Aug 2025",
    location: "Remote",
    // AI Software Engineer Intern (Feb 2025 – Aug 2025)
points: [
  "Trained AI models for geospatial object detection using ArcGIS, integrating remote sensing data to improve analytical accuracy.",
  "Built responsive, intuitive front-end interfaces with React for complex geospatial platforms.",
  "Managed high-volume spatial datasets with MongoDB, and validated backend APIs with Postman to ensure low-latency performance.",
],
  },
];

export const PROJECTS = [
 {
  title: "Energy Consumption Forecast",
  category: "Machine Learning",
  summary:
    "Predictive ML model built from scratch to forecast household energy usage from historical consumption data, helping smart homes plan usage and reduce costs.",
  architecture:
    "Custom-built Python pipeline covering data preprocessing with Pandas, model design and hyper-tuning with Scikit-learn, and a dynamic React dashboard that visualizes energy trends.",
  impact:
    "Designed, trained, and tuned the model end to end, achieving 80% forecast accuracy across 10,000+ data points and turning raw usage data into clear, actionable insights for cost optimization.",
  tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "React.js"],
  githubUrl: "https://github.com/sumedhachitranshi/Energy-Consumption-Forecast",
  
},
{
  title: "EduTriGen: AI-Based Examination Management & Evaluation System",
  category: "AI / Full-Stack",
  summary:
    "End-to-end examination platform that uses AI to automate grading and evaluation, reducing manual effort for educators while keeping results consistent.",
  architecture:
    "Next.js full-stack application with secure Role-Based Access Control (RBAC), Gemini API integration for automated evaluation, and an analytics dashboard for performance insights.",
  impact:
    "Automates grading with minimal human intervention and surfaces student performance trends. Presented as research and recognized with the Best Research Paper Presentation award at ICRAME 2026.",
  tech: ["Next.js", "Gemini API", "RBAC", "Node.js", "MongoDB"],
  githubUrl: "https://github.com/sumedhachitranshi",
  
},
{
  title: "AI Voice Virtual Assistant",
  category: "AI / Full-Stack",
  summary:
    "Voice-enabled AI assistant that converts spoken queries to text in real time and responds through a clean, interactive interface with secure user accounts.",
  architecture:
    "Node.js and Express backend with MongoDB persistence, JWT-based authentication with bcryptjs password hashing, and Cloudinary and Multer powering secure media uploads.",
  impact:
    "Delivers a secure, production-style experience with real-time voice interaction, protected user data, and efficient media handling.",
  tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
  githubUrl: "https://github.com/sumedhachitranshi",
  
},
];

export const SKILL_CATEGORIES = {
  "AI & Machine Learning": [
  "Large Language Models",
  "Agentic AI Workflows",
  "Computer Vision (YOLO, SAM, OWLv2)",
  "OpenCV",
  "Scikit-learn",
  "Predictive Modeling",
  "Pandas & NumPy",
],
"Geospatial & Remote Sensing": [
  "ArcGIS",
  "QGIS",
  "Geospatial Object Detection",
  "Remote Sensing Data Pipelines",
  "Vector Data Handling",
  "Spatial Query Optimization",
],
"Backend & Full-Stack": [
  "Python",
  "Java",
  "Node.js & Express.js",
  "Flask",
  "Next.js",
  "RESTful API Development",
  "JWT Authentication & RBAC",
],
"Frontend & Databases": [
  "React.js",
  "JavaScript",
  "MongoDB",
  "MySQL",
  "SQL",
],
"Cloud & Engineering Tools": [
  "GCP",
  "Git & Version Control",
  "Postman (API Testing)",
],
};

export const LEADERSHIP = [
  {
  title: "Event Team Lead",
  context: "Binary Brains",
  description:
    "Led the events team for a full year (Oct 2024 – Sep 2025), planning and running technical events end to end: coordinating team members, managing schedules, and making sure every session ran smoothly.",
  trait: "Ownership & Team Leadership",
},
{
  title: "Best Research Paper Presentation",
  context: "International Conference of Research Advances in Multidisciplinary Engineering (ICRAME), 2026",
  description:
    "Recognized for presenting EduTriGen, an AI-based examination management and evaluation system that automates grading using the Gemini API.",
  trait: "Research & Innovation",
},
{
  title: "Event Anchor & Host",
  context: "BBDITM Campus Events",
  description:
    "Anchored multiple campus and technical events. Kept programs engaging and on schedule while connecting speakers, guests, and audiences.",
  trait: "Public Speaking & Confidence",
},
];

export const EDUCATION = [
  {
  degree: "Bachelor of Technology (B.Tech) in Computer Science (Data Science)",
  institution: "BBDITM, AKTU University",
  logo: "/logos/BBDITM.jpg",
  period: "2022 – 2026", 
  score: "CGPA: 8.0 / 10.0",
},
{
  degree: "Senior Secondary Education (ISC)",
  institution: "SKD Academy",
  logo: "/logos/SKD.jpg",
  period: "2022",
  score: "85%",
},
{
  degree: "Secondary Education (ICSE)",
  institution: "St. Mary's Convent Inter College",
  logo: "/logos/SMCIC.jpg",
  period: "2020",
  score: "94%",
},
];

export const CERTIFICATIONS = [
  {
  title: "Software Engineering Job Simulation",
  issuer: "JPMorgan Chase & Co.",
  logo: "/logos/JPMC.jpg",
  date: "2026",
},
{
  title: "Data Analytics Job Simulation",
  issuer: "Deloitte",
  logo: "/logos/Deloitte.png",
  date: "2026",
},
{
  title: "Data Visualisation Certification",
  issuer: "Tata Consultancy Services (TCS)",
  logo: "/logos/TCS.jpg",
  date: "2026",
},
{
  title: "Summer Internship Certification: Face Identification Software",
  issuer: "Northern Railway",
  logo: "/logos/NR.webp",
  date: "2025",
},
{
  title: "Full Stack Web Development Workshop",
  issuer: "SoftPro",
  logo: "/logos/SoftPro.png",
  date: "2024",
},
];