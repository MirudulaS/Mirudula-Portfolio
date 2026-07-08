export const projects = [
  {
    id: "service-management-system",
    title: "Web-Based Service Management System",
    description:
      "A MERN-based service request management system where users raise service requests and administrators assign, monitor, and manage them efficiently through role-based dashboards.",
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
      "Gave administrators a single place to track and resolve requests instead of juggling manual logs, cutting down back-and-forth between users and providers.",
    github: "https://github.com/MirudulaS/New-Service-Portal",
    live: "https://new-service-portal.vercel.app/",
  },
  {
    id: "skillbridge",
    title: "SkillBridge — Interactive Learning Platform",
    description:
      "A full-stack MERN platform built for engineering students, providing learning modules, coding tasks, solution submission, and progress tracking in one place.",
    stack: ["React", "Node.js", "Express.js", "SQL", "REST APIs"],
    highlights: [
      "User Management",
      "Task Management",
      "REST APIs",
      "Responsive Design",
    ],
    challenges:
      "Structuring the data model so a single task could carry modules, submissions, and per-student progress without the API calls ballooning in number.",
    impact:
      "Let ECE, IT, and engineering students track their own practice progress in one dashboard instead of across scattered files and sheets.",
    github: "https://github.com/MirudulaS/skillbridge-frontend",
    live: null,
  },
];
