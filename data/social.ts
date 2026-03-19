export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/Sukhpreet2572/",
    icon: "github",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sukhpreet-kaur25/",
    icon: "linkedin",
  },
  {
    id: "email",
    name: "Email",
    url: "mailto:sukhgill2572@gmail.com",
    icon: "mail",
  },
  {
    id: "phone",
    name: "Phone",
    url: "tel:6283090575",
    icon: "phone",
  },
];
