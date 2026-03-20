export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  link: string;
  image: string;
  bgColor: string;
  textColor: string;
}

export const certifications: Certification[] = [
  {
    id: "gen-ai",
    title: "Generative AI Professional",
    issuer: "Certification Authority",
    description:
      "A comprehensive certification demonstrating proficiency in Generative AI technologies, prompt engineering, and building resilient AI-driven applications.",
    link: "https://drive.google.com/file/d/1UWbacytn3WZbfl_Kj_PInBwlorX6ZGdS/view?usp=sharing",
    image: "/certifications/generative.png", // Assuming pdf or placeholder
    bgColor: "#2d1b4e", // Deep lavender matches dark theme
    textColor: "#e9d5ff",
  },
  {
    id: "ml-cert",
    title: "Machine Learning Certification",
    issuer: "Certification Authority",
    description:
      "Showcasing expertise in fundamental and advanced machine learning algorithms, model evaluation, and practical implementations.",
    link: "https://drive.google.com/file/d/1y7RsIXKnH2d-cRLOWrA7AWbcdRwnLkEv/view?usp=sharing",
    image: "/certifications/ML.png",
    bgColor: "#4c1d95", // Violet
    textColor: "#e0e7ff",
  },
  {
    id: "oracle-associate",
    title: "Oracle Certified Associate",
    issuer: "Oracle",
    description:
      "Validated foundational knowledge of Oracle Cloud technologies, architecture, and core services for efficient enterprise solutions.",
    link: "https://drive.google.com/file/d/12tBUxvo4RiUGm7Wdp6LLfBo6VNaIOlZM/view?usp=sharing",
    image: "/certifications/associate.png",
    bgColor: "#1e1b4b", // Dark indigo
    textColor: "#c4b5fd",
  },
  {
    id: "responsive-web",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    description:
      "Mastered the principles of responsive web design using HTML, CSS, Flexbox, and CSS Grid to create accessible web interfaces.",
    link: "https://drive.google.com/file/d/1Srqyx3luarhzzTwv423yLWW64yHOAuFx/view?usp=sharing",
    image: "/certifications/responsive .png",
    bgColor: "#3b0764", // Deep fuchsia
    textColor: "#f3e8ff",
  },
];
