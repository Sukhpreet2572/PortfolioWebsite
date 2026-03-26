export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  dateRange: string;
  gpa?: string;
  percentage?: string;
  badgeColor: string;
  dotColor: string;
}

export const education: Education[] = [
  {
    id: "lpu",
    degree: "Bachelor of Technology - CSE",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    dateRange: "Apr'23 - Present",
    gpa: "8.45",
    badgeColor:
      "bg-purple-100 border-purple-300 text-purple-900 dark:bg-purple-900/50 dark:border-purple-700 dark:text-purple-200",
    dotColor: "bg-purple-400 dark:bg-purple-500",
  },
  {
    id: "sghps-inter",
    degree: "Intermediate",
    institution: "Sri Guru Harkrishan Sr. Sec. Public School",
    location: "Amritsar, Punjab",
    dateRange: "Apr'22 - May'23",
    percentage: "82.4",
    badgeColor:
      "bg-purple-100 border-purple-300 text-purple-900 dark:bg-purple-900/50 dark:border-purple-700 dark:text-purple-200",
    dotColor: "bg-violet-400 dark:bg-violet-500",
  },
  {
    id: "sghps-matric",
    degree: "Matriculation",
    institution: "Sri Guru Harkrishan Sr. Sec. Public School",
    location: "Amritsar, Punjab",
    dateRange: "Apr'20 - May'21",
    percentage: "92.9",
    badgeColor:
      "bg-purple-100 border-purple-300 text-purple-900 dark:bg-purple-900/50 dark:border-purple-700 dark:text-purple-200",
    dotColor: "bg-indigo-400 dark:bg-indigo-500",
  },
];
