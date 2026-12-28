import { Project, SkillCategory, Certification, Badge } from "../types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Sri Lanka Tour Net (Client-Based Live Project)",
    description:
      "Developed a dynamic tourism website promoting Sri Lanka's attractions, enabling users to explore destinations, book tours, and access travel resources.",
    image: "/projects/Sri-Lanka-Tour-Net.png",
    techStack: [
      "Laravel",
      "MySQL",
      "JavaScript",
      "CSS",
      "PHP",
      "Tailwind CSS",
      "Framer Motion",
    ],
    githubUrl: "https://www.srilankatournet.lk/",
  },
  {
    id: 2,
    title: "MBH POS System (Client-Based Live Project)",
    description:
      "Collaborated within a development team to design, develop, test, and deliver a customised Point of Sale (POS) and Inventory Management System based on real client requirements.",
    image: "/projects/MBH-POS-SYSTEM.png",
    techStack: [
      "Django",
      "SQLite",
      "HTML",
      "JavaScript",
      "CSS",
      "Tailwind CSS",
    ],
    githubUrl: "",
  },
  {
    id: 3,
    title: "TECH ZONE E-Commerce Website",
    description:
      "Developed a responsive full-stack e-commerce application featuring product browsing, search, filtering, shopping cart, and checkout functionality.",
    image: "/projects/TECH-ZONE-E-COMMERCE-WEBSITE.png",
    techStack: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    githubUrl: "https://tech-zone-phi.vercel.app/",
  },
  {
    id: 4,
    title: "Velvet Vogue Clothing Store",
    description:
      "Developed a multi-page online clothing store providing a seamless shopping experience for trendy casualwear and formal wear.",
    image: "/projects/Velvet-Vogue.jpeg",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "jQuery",
      "AJAX",
      "MySQL",
      "PHP",
      "Bootstrap",
    ],
    githubUrl: "https://github.com/Maleeshadil/VelvetVogueWebsite.git",
  },
  {
    id: 5,
    title: "Skills and Resource Management System",
    description:
      "Developed a full-stack web application to manage employee skills and allocate resources to projects efficiently.",
    image: "/projects/Skill-resource-management-system.png",
    techStack: [
      "React",
      "MySQL",
      "Express",
      "Node.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    githubUrl:
      "https://github.com/Maleeshadil/skills-and-resource-managemnt-system.git",
  },
  {
    id: 6,
    title: "Attendance Management System",
    description:
      "Built a web-based attendance system with QR code scanning to track employee attendance, leaves, and working hours.",
    image: "/projects/Attendance-Tracker.png",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "AI Support: Amazon Q",
    ],
    githubUrl:
      "https://github.com/Maleeshadil/attendance-management-system.git",
  },
  {
    id: 7,
    title: "To-Do App",
    description:
      "Developed a full-stack task management application with features for adding, updating, deleting, and tracking tasks.",
    image: "/projects/To-Do-App.jpg",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/Maleeshadil/To-Do-App.git",
  },
  {
    id: 8,
    title: "Payroll Management System",
    description:
      "Developed a Windows Forms application to manage employee payroll and calculate salaries accurately and efficiently.",
    image: "/projects/Payroll-System.jpeg",
    techStack: ["C#", "SQL Server", "Windows Forms"],
    githubUrl:
      "https://github.com/Maleeshadil/GrifindoToysPayrollSystemWinForm.git",
  },
  {
    id: 9,
    title: "Quiet Attic Films Database System",
    description:
      "Developed a Windows Forms application to streamline the management and storage of film production details.",
    image: "/projects/Quiet-Attic-Films.jpeg",
    techStack: ["C#", "SQL Server", "Windows Forms"],
    githubUrl: "https://github.com/Maleeshadil/NewQuiteAtticFilmProduction.git",
  },
  {
    id: 10,
    title: "Simple Billing System",
    description:
      "Developed a web-based billing system that generates bill slips using product IDs and quantities.",
    image: "/projects/Billing-System.png",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "jQuery",
      "AJAX",
      "MySQL",
      "PHP",
      "Bootstrap",
    ],
    githubUrl: "https://github.com/Maleeshadil/BillingSystem.git",
  },
  {
    id: 11,
    title: "My Personal Portfolio Website",
    description:
      "Built a responsive portfolio website to showcase my projects, technical skills, and experience as a software developer.",
    image: "/projects/Portfolio.png",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "EmailJS",
      "Framer Motion",
    ],
    githubUrl: "https://github.com/Maleeshadil/my-portfolio.git",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5/CSS3", category: "frontend", level: 90 },
      { name: "JavaScript", category: "frontend", level: 90 },
      { name: "React", category: "frontend", level: 80 },
      { name: "Tailwind CSS", category: "frontend", level: 75 },
      { name: "Bootstrap", category: "frontend", level: 80 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", category: "backend", level: 85 },
      { name: "Express.js", category: "backend", level: 85 },
      { name: "Laravel", category: "backend", level: 75 },
      { name: "PHP", category: "backend", level: 80 },
      { name: "Java", category: "backend", level: 65 },
      { name: "Python", category: "backend", level: 65 },
      { name: "C#", category: "backend", level: 60 },
      { name: "MongoDB", category: "backend", level: 75 },
      { name: "MySQL", category: "backend", level: 80 },
      { name: "RESTful APIs", category: "backend", level: 80 },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git/GitHub", category: "tools", level: 90 },
      { name: "Visual Studio Code", category: "tools", level: 95 },
      { name: "Postman", category: "tools", level: 90 },
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    year: "2022",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    credentialID: "GEHSesUCk4",
    imageUrl: "/certificates/Web Design for Beginners.jpeg",
  },
  {
    id: 2,
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    year: "2022",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    credentialID: "x3ds8FAZPT",
    imageUrl: "/certificates/Python for Beginners.jpeg",
  },
  {
    id: 3,
    title: "Python Programming",
    issuer: "University of Moratuwa",
    year: "2022",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    credentialID: "mIwJbrjICa",
    imageUrl: "/certificates/Python Programming.jpeg",
  },
  {
    id: 4,
    title: "Front-End Web Development",
    issuer: "University of Moratuwa",
    year: "2022",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    credentialID: "vg0PXyb3Cv",
    imageUrl: "/certificates/Front End Web Development.jpeg",
  },
  {
    id: 5,
    title: "Server-side web programming",
    issuer: "University of Moratuwa",
    year: "2023",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    credentialID: "Tqw6PckyCT",
    imageUrl: "/certificates/Server side Web Programming.jpeg",
  },
  {
    id: 6,
    title: "Professional Practice in Software Development",
    issuer: "University of Moratuwa",
    year: "2023",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    credentialID: "udtMGiOnTq",
    imageUrl:
      "/certificates/Professional Practice in Software Development.jpeg",
  },
  {
    id: 7,
    title: "JavaScript(Basic)",
    issuer: "HackerRank",
    year: "2025",
    verificationUrl: "https://www.hackerrank.com/certificates/d9daa9b61cf1",
    credentialID: "",
    imageUrl: "/certificates/JavaScript(Basic).png",
  },
  {
    id: 8,
    title: "React(Basic)",
    issuer: "HackerRank",
    year: "2025",
    verificationUrl: "https://www.hackerrank.com/certificates/758eb4d56919",
    credentialID: "udtMGiOnTq",
    imageUrl: "/certificates/React(Basic).png",
  },
  {
    id: 9,
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    year: "2025",
    verificationUrl:
      "https://api.badgr.io/public/assertions/yeTFeh1YQTGV1kbJ3S5M2w",
    credentialID: "udtMGiOnTq",
    imageUrl: "/certificates/Postman.png",
  },
  {
    id: 11,
    title: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    year: "2025",
    verificationUrl:
      "https://nextjs.org/learn/certificate?course=dashboard-app&user=132427&certId=dashboard-app-132427-1766569736960",
    credentialID: "dashboard-app",
    imageUrl: "/certificates/Dashborad_app.png",
  },
];

export const badges: Badge[] = [
  {
    id: 1,
    title: "API Learning",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    imageUrl: "/bagets/API-Learning-Maleesha.png",
    description: "Completed API learning and development challenges",
  },
  {
    id: 2,
    title: "GitHub Actions - Workflow",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    imageUrl: "/bagets/Github-Actions-1.png",
    description: "Mastered GitHub Actions workflow automation",
  },
  {
    id: 3,
    title: "GitHub Actions - CI/CD",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    imageUrl: "/bagets/Github-Actions-2.png",
    description: "Implemented continuous integration and deployment",
  },
  {
    id: 4,
    title: "GitHub Actions - Advanced",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    imageUrl: "/bagets/Github-Actions-3.png",
    description: "Advanced GitHub Actions implementation",
  },
  {
    id: 5,
    title: "Docker 101",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    imageUrl: "/bagets/Docker-101.png",
    description: "Completed docker learning and implementation challenges",
  },
  {
    id: 6,
    title: "GitHub Contributor",
    issuer: "Nisal Gunawardhana",
    year: "2025",
    imageUrl: "/bagets/Maleesha.png",
    description: "Active contributor to open source projects",
  },
];
