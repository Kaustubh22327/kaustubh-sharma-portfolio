import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "culinda",
    companyName: "Culinda Inc.",
    companyLogo: "https://pbs.twimg.com/media/D3UbmVcWwAI3Nef.jpg",
    positions: [
      {
        id: "culinda-intern",
        title: "Full Stack Web Development Intern",
        employmentPeriod: {
          start: "04.2025",
        },
        employmentType: "Full-time",
        icon: "code",
        description: `- Improved and maintained job listing platform RecroidBot and MagixDB using Node.js, Supabase and FAST APIs, improving performance optimization, and user experience for 1000+ daily active users.
- Implemented web design features and resolved critical bugs across backend systems and refactored 4000+ lines code to 650 lines of code, reducing main file code size by 84%, ensuring cross-browser compatibility and 90% uptime.
- Facilitated daily scrum meetings with a team of 7 developers, utilizing Jira to track progress.`,
        skills: [
          "Node.js",
          "Supabase",
          "FastAPI",
          "React.js",
          "JavaScript",
          "Agile",
          "Scrum",
          "Jira",
          "Performance Optimization",
          "Code Refactoring",
          "Team Collaboration",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "country-nutrition",
    companyName: "Country Nutrition",
    companyLogo: "https://countrynutrition.in/assets/logorbg-B_DK5YUy.png",
    positions: [
      {
        id: "country-nutrition-intern",
        title: "Full Stack Developer Intern",
        employmentPeriod: {
          start: "10.2024",
          end: "12.2024",
        },
        employmentType: "Full-time",
        icon: "code",
        description: `- Designed and developed a full-stack web application using the MERN stack, deploying the frontend on AWS S3 and the backend on AWS EC2, ensuring modular and scalable architecture.
- Collaborated in an agile team environment to integrate product listings, user authentication, and order management features for enhanced performance and scalability.`,
        skills: [
          "MERN Stack",
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "AWS S3",
          "AWS EC2",
          "User Authentication",
          "Order Management",
          "Agile Development",
          "Team Collaboration",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: false,
  },
  {
    id: "education",
    companyName: "Education",
    positions: [
      {
        id: "iiit-una",
        title: "Indian Institute of Information Technology, Una",
        employmentPeriod: {
          start: "08.2022",
        },
        icon: "education",
        description: `- Currently pursuing B.Tech in Information Technology
- Current CGPA: 7.84
- Key courses: Computer Networks, Computer Organisation, Operating Systems, Data Structures and Algorithms, Design and Analysis of Algorithms, Object Oriented Programming, Database Management Systems
- Mathematics: Linear Algebra, Basic Calculus, Discrete Mathematics, Probability & Random Processes`,
        skills: [
          "Information Technology",
          "Computer Networks",
          "Operating Systems",
          "Data Structures",
          "Algorithms",
          "Object Oriented Programming",
          "Database Management",
          "Mathematics",
          "Problem Solving",
        ],
        isExpanded: true,
      },
      {
        id: "mahaveer-school-12",
        title: "Mahaveer Public School, Jodhpur (CBSE)",
        employmentPeriod: {
          start: "04.2020",
          end: "03.2021",
        },
        icon: "education",
        description: `- Senior Secondary (Class 12) - 85.8%
- Science Stream with Mathematics and Computer Science
- Active participation in school activities and competitions`,
        skills: [
          "Science",
          "Mathematics",
          "Computer Science",
          "CBSE Curriculum",
          "Academic Excellence",
        ],
      },
      {
        id: "mahaveer-school-10",
        title: "Mahaveer Public School, Jodhpur (CBSE)",
        employmentPeriod: {
          start: "04.2018",
          end: "03.2019",
        },
        icon: "education",
        description: `- Secondary (Class 10) - 93%
- Strong foundation in core subjects
- Outstanding academic performance`,
        skills: [
          "Core Subjects",
          "CBSE Curriculum",
          "Academic Excellence",
          "Foundation Studies",
        ],
      },
    ],
  },
];
