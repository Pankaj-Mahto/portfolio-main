export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  src: string;
  color: string;
  githubLink: string;
  liveLink: string;
}

export const projects: Project[] = [
  {
    id: "docs-lite",
    title: "Docs-lite",
    subtitle: "Collaborative Text Editor",
    description:
      "A robust, feature-rich collaborative text editor built with the MERN stack. Supports real-time updates via Socket.IO, image uploads, and persistent storage with MongoDB.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    src: "/images/Docs-Lite.jpg",
    color: "#5196fd",
    githubLink: "https://github.com/Pankaj-Mahto/Docs-lite",
    liveLink: "https://docs-lite.onrender.com/",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    subtitle: "This very site — evolved",
    description:
      "A sleek portfolio built with React and Tailwind CSS to showcase skills, projects, and experience in a modern design.",
    tech: ["React", "Tailwind CSS", "Vite"],
    src: "/images/portfolio.png",
    color: "#8f89ff",
    githubLink: "https://github.com/Pankaj-Mahto/portfolio-main",
    liveLink: "https://pankajmahto.onrender.com",
  },
  {
    id: "nextgen-nexus",
    title: "Nextgen-Nexus",
    subtitle: "Job Search Platform",
    description:
      "A full-stack application built with the MERN stack. Users can search and apply for jobs, create professional resumes using the built-in resume builder, and track their applications.",
    tech: ["MERN Stack", "Resume Builder", "Job Portal"],
    src: "/images/nextgen-nexus.png",
    color: "#22d3ee",
    githubLink: "https://github.com/Pankaj-Mahto/nextgen-nexus-prod",
    liveLink: "https://nextgen-nexus-prod.onrender.com/",
  },
  {
    id: "restaurant-app",
    title: "Restaurant App",
    subtitle: "UI Clone",
    description:
      "A beautifully designed restaurant app UI clone built using React. This project focuses on UI/UX design, showcasing a modern restaurant interface including menus, reservations, and homepage layouts.",
    tech: ["React", "UI/UX", "Responsive Design"],
    src: "/images/resturent.png",
    color: "#ed649e",
    githubLink: "https://github.com/Pankaj-Mahto/Resturent_app-UI_clone",
    liveLink: "https://resturent-app-ui-clone.onrender.com/",
  },
  {
    id: "finsight",
    title: "FinSight Dashboard",
    subtitle: "Finance Analytics",
    description:
      "A high-fidelity finance dashboard built with React + JavaScript featuring transaction management, smart financial insights, role-based access control, interactive charts, dark mode, and responsive UI.",
    tech: ["React", "JavaScript", "Charts", "RBAC"],
    src: "/images/finance.png",
    color: "#34d399",
    githubLink: "https://github.com/Pankaj-Mahto/finance-dashboard",
    liveLink: "https://finance-dashboard-qoyf.onrender.com/",
  },
  {
    id: "hackernews",
    title: "HackerNews Story Hub",
    subtitle: "News Aggregator",
    description:
      "A full-stack MERN application that scrapes top news.ycombinator stories, stores them in MongoDB, and allows authenticated users to bookmark and manage stories with secure JWT authentication and responsive UI.",
    tech: ["MERN Stack", "Web Scraping", "JWT Auth", "MongoDB"],
    src: "/images/web_scraper.png",
    color: "#fbbf24",
    githubLink: "https://github.com/Pankaj-Mahto/hacknews-story-hub",
    liveLink: "https://hacknews-story-hub.onrender.com/",
  },
];
