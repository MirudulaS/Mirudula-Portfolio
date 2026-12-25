export const projects = [
  {
    id: "krikbuzz-live",
    title: "Krikbuzz Live",
    tagline: "Real-Time Cricket Application",
    description:
      "A full-stack, mobile-first cricket application built with React.js, Node.js, Express.js and MongoDB. It brings live scoreboards, ball-by-ball updates, match predictions, leaderboards and real-time chat into one place.",
    stack: [
      "React.js",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "WebSockets",
      "JWT",
      "REST APIs",
      "CSS",
    ],
    highlights: [
      "Live Scoreboards",
      "Ball-by-Ball Updates",
      "WebSocket Architecture",
      "Predictions & Leaderboards",
      "Real-Time Chat",
    ],
    challenges:
      "Building a fault-tolerant WebSocket layer that stays correct when connections drop — with automatic reconnection, exponential backoff, sequence tracking, duplicate detection and REST-based recovery of missed events.",
    impact:
      "Delivered live match data that survives flaky networks, with secure JWT authentication and role-based access control, server-side prediction scoring, paginated leaderboards, persistent moderated chat, API rate limiting and automated testing.",
    featured: true,
    github: "https://github.com/MirudulaS/Krikbuzz-Live",
    live: null,
  },
  {
    id: "engilearn",
    title: "EngiLearn",
    tagline: "Interactive Learning Platform (MERN)",
    description:
      "A full-stack interactive learning platform for ECE, IT and engineering students. It provides learning modules, practice tasks, solution submission and progress tracking for several domains through one web application.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    highlights: [
      "User Management",
      "Task Management",
      "Solution Submission",
      "Progress Tracking",
      "Responsive Design",
    ],
    challenges:
      "Structuring the data model so a single task could carry modules, submissions and per-student progress without the API calls ballooning in number.",
    impact:
      "Built the frontend and backend of the system, implemented user management and task handling features, and developed REST APIs so students can track their own practice progress in one dashboard.",
    featured: false,
    github: "https://github.com/MirudulaS/skillbridge-frontend",
    live: "https://frontend-theta-ten-56.vercel.app/",
  },
  {
    id: "service-management-system",
    title: "Web-Based Service Management System",
    tagline: "MERN Stack",
    description:
      "A MERN stack-based service management system that lets users raise service requests and lets administrators assign, track and manage those requests efficiently.",
    stack: ["React", "Node.js", "Express.js", "SQL", "REST APIs"],
    highlights: [
      "Authentication",
      "REST APIs",
      "Role-Based Access",
      "Request Tracking",
      "Admin Dashboard",
    ],
    challenges:
      "Designing a role-based access layer that kept the same codebase clean for three different dashboard views (user, admin, service provider) without duplicating logic.",
    impact:
      "Built RESTful APIs with Node.js, Express.js and SQL for authentication, service requests, assignment and status updates, and a responsive React frontend with role-based dashboards for users, administrators and service providers.",
    featured: false,
    github: "https://github.com/MirudulaS/New-Service-Portal",
    live: "https://new-service-portal.vercel.app/",
  },
];
