// data/skills.ts
export type SkillCategory =
  | "All"
  | "Languages"
  | "Frameworks/Libraries"
  | "ML/Data"
  | "Tools/Platforms"
  | "Soft Skills"

export interface Skill {
  name: string;
  category: Exclude<SkillCategory, "All">;
  logoKey?: string; // Used to generate the CDN URL (optional for soft skills)
  iconKey?: "listener" | "solver" | "learner" | "consistent";
}

export const skills: Record<Exclude<SkillCategory, "All">, Skill[]> = {
  Languages: [
    { name: "C++", category: "Languages", logoKey: "cplusplus" },
    { name: "Java", category: "Languages", logoKey: "java" },
    { name: "Python", category: "Languages", logoKey: "python" },
    { name: "JavaScript", category: "Languages", logoKey: "javascript" },
    { name: "SQL", category: "Languages", logoKey: "mysql" },
  ],
  "Frameworks/Libraries": [
    { name: "React.js", category: "Frameworks/Libraries", logoKey: "react" },
    { name: "Node.js", category: "Frameworks/Libraries", logoKey: "nodejs" },
    { name: "Next.js", category: "Frameworks/Libraries", logoKey: "nextjs" },
    { name: "Express.js", category: "Frameworks/Libraries", logoKey: "express" },
    { name: "Tailwind CSS", category: "Frameworks/Libraries", logoKey: "tailwindcss" },
  ],
  "ML/Data": [
    { name: "TensorFlow", category: "ML/Data", logoKey: "tensorflow" },
    { name: "PyTorch", category: "ML/Data", logoKey: "pytorch" },
    { name: "Supervised Learning", category: "ML/Data", logoKey: "python" },
    { name: "Deep Learning", category: "ML/Data", logoKey: "tensorflow" },
    { name: "pandas", category: "ML/Data", logoKey: "pandas" },
    { name: "scikit-learn", category: "ML/Data", logoKey: "python" },
    { name: "Data Visualization", category: "ML/Data", logoKey: "jupyter" },
  ],
  "Tools/Platforms": [
    { name: "MongoDB", category: "Tools/Platforms", logoKey: "mongodb" },
    { name: "Supabase", category: "Tools/Platforms", logoKey: "supabase" },
    { name: "Git", category: "Tools/Platforms", logoKey: "git" },
    { name: "GitHub", category: "Tools/Platforms", logoKey: "github" },
    { name: "Docker", category: "Tools/Platforms", logoKey: "docker" },
  ],
  "Soft Skills": [
    { name: "Active Listener", category: "Soft Skills", iconKey: "listener" },
    { name: "Problem Solver", category: "Soft Skills", iconKey: "solver" },
    { name: "Fast Learner", category: "Soft Skills", iconKey: "learner" },
    { name: "Consistent", category: "Soft Skills", iconKey: "consistent" },
  ],
};

export const allSkills: Skill[] = Object.values(skills).flat();

export const skillCategories: SkillCategory[] = [
  "All",
  "Languages",
  "Frameworks/Libraries",
  "ML/Data",
  "Tools/Platforms",
  "Soft Skills",
];
