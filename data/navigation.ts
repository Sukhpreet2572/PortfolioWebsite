export interface NavItem {
  title: string;
  href: string;
  sectionId?: string;
}

export const navItems: NavItem[] = [
  { title: "Home", href: "/#home", sectionId: "home" },
  { title: "Projects", href: "/#projects", sectionId: "projects" },
  { title: "Certifications", href: "/#certifications", sectionId: "certifications" },
  { title: "Resume", href: "/resume" },
  { title: "Contact", href: "/#contact", sectionId: "contact" },
];
