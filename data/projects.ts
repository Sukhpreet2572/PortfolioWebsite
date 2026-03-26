export interface Project {
  id: string;
  title: string;
  duration?: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  achievements: string[];
  image: string;
  github?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  // ── Featured Projects ──────────────────────────────────────────────
  {
    id: "real-time chat and calling app",
    title: "Real-Time Video Calling App",
    duration: "Jun'25 - Aug'25",
    description:
      "A real-time communication platform that enables users to send instant messages and conduct video calls with a seamless and responsive user experience.",
    longDescription:
      "RealTime Chat & Video Call App",
    technologies: ["React", "Node.js", "WebRTC", "Socket.io"],
    achievements: [
      "Implemented real-time messaging using WebSockets for instant communication",
      "Integrated WebRTC to enable peer-to-peer video calling functionality",
    ],
    image: "/projects/videoapp.png",
    github: "https://github.com/Sukhpreet2572/Streaming",
    featured: true,
  },
  {
    id: "movieland",
    title: "MovieLand WebApp",
    duration: "Mar'25 - Apr'25",
    description:
      "A movie discovery web application that allows users to search for films and explore details such as ratings, posters, and release information using a real-time movie API.",
    longDescription:
      "MovieLand provides a clean, responsive interface for quickly finding and browsing movies. Users can search in real time, view posters, and check key movie information through API-powered results.",
    technologies: ["React", "JavaScript", "REST API", "Tailwind CSS"],
    achievements: [
      "Implemented real-time movie search with API-powered results",
      "Built a clean, responsive UI optimized for quick browsing",
      "Displayed rich movie details including posters, ratings, and release information",
    ],
    image: "/projects/movieLand.png",
    github: "https://github.com/Sukhpreet2572/MoviesLand",
    liveUrl: "https://moviesmatrix.netlify.app/",
    featured: true,
  },
  {
    id: "toxicity-guardian",
    title: "Toxicity Guardian",
    duration: "Feb'25 - Feb'25",
    description:
      "An AI-powered text moderation tool that detects and filters toxic or harmful language in online conversations to promote safer digital communication.",
    longDescription:
      "Toxicity Guardian",
    technologies: ["Python", "Machine Learning", "NLP"],
    achievements: [
      "Built a machine learning model to classify toxic and non-toxic text",
      "Implemented automated moderation to flag harmful messages in real time",
    ],
    image: "/projects/toxicity.png",
    github: "https://github.com/Sukhpreet2572/Toxicity-Guardian-Content-Moderation",
    featured: true,
  },

  // ── Other Projects ─────────────────────────────────────────────────
  {
    id: "payguard-ai",
    title: "Gesture Controlled Game Input System",
    description:
      "A computer vision–based system that allows users to control games using hand gestures instead of traditional keyboard inputs.",
    longDescription:
      "Hand Gesture Controlled Game System",
    technologies: ["Python", "OpenCV", "MediaPipe"],
    achievements: [
      "Detected and tracked hand gestures using MediaPipe and OpenCV",
      "Mapped gesture movements to keyboard controls for touchless gameplay",
    ],
    image: "/images/projects/payguard-ai/payguard-ai.webp",
    featured: false,
  },
  {
    id: "collaborative-docs",
    title: "Banking Management System",
    description:
      "A console-based banking application that simulates essential banking operations such as account creation, deposits, withdrawals, and balance inquiries through a structured command-line interface.",
    longDescription:
      "Banking Management System",
    technologies: ["C++", "Object-Oriented Programming", "File Handling"],
    achievements: [
      "Implemented account management system with deposit and withdrawal functionality",
      "Stored and managed account information using file handling for persistent data",
    ],
    image: "/images/projects/collaborative-docs/collaborative-docs.webp",
    featured: false,
  },
];
