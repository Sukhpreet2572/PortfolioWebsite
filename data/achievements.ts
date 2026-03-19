export interface Achievement {
  id: string;
  title: string;
  icon: string;
  colorClass: string;
}

export const achievements: Achievement[] = [
  {
    id: "gokboru-training",
    title: "Completed MERN Full Stack Industrial Training at Gokboru Tech",
    icon: "award",
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: "aws-badge",
    title: "Earned AWS Academy Graduate badge",
    icon: "medal",
    colorClass: "text-amber-600 dark:text-amber-400",
  },
  {
    id: "gfg-potd",
    title: "Solved GeeksforGeeks 180 Days POTD challenge",
    icon: "zap",
    colorClass: "text-cyan-600 dark:text-cyan-400",
  },
  {
    id: "dark-code",
    title: "Participated in Dark Code coding event",
    icon: "code",
    colorClass: "text-violet-600 dark:text-violet-400",
  },
  {
    id: "cipherthon",
    title: "Participated in Cipherthon hackathon",
    icon: "trophy",
    colorClass: "text-fuchsia-600 dark:text-fuchsia-400",
  },
  {
    id: "ddos-research",
    title: "Built a deep learning based DDoS attack detection project",
    icon: "cpu",
    colorClass: "text-red-600 dark:text-red-400",
  },
  {
    id: "technical-convener",
    title: "Served as Technical Team Convener in Student Council",
    icon: "book-open",
    colorClass: "text-indigo-600 dark:text-indigo-400",
  },
  {
    id: "technical-executive",
    title: "Contributed as Technical Executive for university technical events",
    icon: "zap",
    colorClass: "text-teal-600 dark:text-teal-400",
  },
];

export const achievementTags = ["Technical Leadership", "Hackathon", "Research", "Certification"];
