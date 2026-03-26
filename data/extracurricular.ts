export interface Extracurricular {
  id: string;
  title: string;
  description: string;
  image: string;
  link?: string;
}

export const extracurriculars: Extracurricular[] = [
  {
    id: "gwalior",
    title: "Gwalior Tech Fest",
    description: "Participated in the annual tech fest at Gwalior.",
    image: "/extracurricular/gwalior.png",
  },
  {
    id: "darkcode",
    title: "Dark Code Coding Event",
    description: "Participated in Dark Code as a coding event and solved competitive programming challenges.",
    image: "/extracurricular/darkcode.png",
  },
  {
    id: "cipherthon",
    title: "Cipherthon Hackathon",
    description: "Participated in Cipherthon hackathon and solved complex cryptographic and algorithmic challenges.",
    image: "/extracurricular/cipherthon.png",
  },
  {
    id: "aws-badge",
    title: "AWS Badge",
    description: "Earned an AWS badge for cloud learning and practical foundational knowledge.",
    image: "/extracurricular/awsbadge.png",
  },
  {
    id: "gfg-potd-badge",
    title: "GFG Streak",
    description: "Received the GeeksforGeeks bag by solving the Daily Problem of the Day for 180 consecutive days.",
    image: "/extracurricular/gfg.png",
  },
];