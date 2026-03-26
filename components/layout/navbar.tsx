"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeSwitch } from "@/components/theme-switch";
import { cn } from "@/lib/utils";
import { navItems } from "@/data/navigation";
import { CommandPalette } from "@/components/ui/command-palette";
import { ThreeDCard } from "@/components/3d-card";

// ─── Animation variants (hoisted — never recreated) ─────────────────────────

const navbarVariants: Variants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
      mass: 0.5,
      duration: 0.1,
    },
  },
  exit: {
    y: -100,
    opacity: 0,
    transition: { duration: 0.1, ease: "easeInOut" },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.5, ease: "easeOut" as const },
  }),
};

const mobileMenuVariants: Variants = {
  closed: {
    opacity: 0,
    scale: 0.96,
    y: -8,
    transition: { duration: 0.15, ease: "easeIn" },
  },
  open: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};

const isScrolledBgClass =
  "bg-background/65 dark:bg-background/55 backdrop-blur-xl border border-white/20 dark:border-white/12 shadow-[0_10px_34px_rgba(0,0,0,0.2)] dark:shadow-[0_10px_34px_rgba(0,0,0,0.35)]";

const notScrolledBgClass =
  "bg-background/42 backdrop-blur-lg border border-white/15 dark:border-white/10";

// ─── Mobile dropdown menu ────────────────────────────────────────────────────

interface MobileMenuProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly activeSection: string;
  readonly onNavigate: (item: (typeof navItems)[number]) => void;
  readonly toggleButtonRef: React.RefObject<HTMLButtonElement | null>;
}

function MobileMenu({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  toggleButtonRef,
}: MobileMenuProps) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        toggleButtonRef.current &&
        !toggleButtonRef.current.contains(target)
      ) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, toggleButtonRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          />

          {/* Floating dropdown card */}
          <motion.div
            ref={menuRef}
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-20 right-4 left-4 z-50 md:hidden"
          >
            <div className="overflow-hidden rounded-2xl border-[0.5px] border-white/20 bg-background/95 shadow-2xl shadow-black/50 backdrop-blur-xl dark:border-white/10">
              <nav aria-label="Mobile navigation" className="p-3">
                {navItems.map((item) => {
                  const isActive =
                    pathname === "/" && item.sectionId ? activeSection === item.sectionId : false;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(item);
                        onClose();
                      }}
                      className={cn(
                        "block rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                        isActive
                          ? "bg-muted/80 text-primary"
                          : "text-muted-foreground hover:bg-muted/40 hover:text-primary"
                      )}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Main navbar ─────────────────────────────────────────────────────────────

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const router = useRouter();

  const rafRef = useRef<number>(0);
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (pathname !== "/") {
        router.push(`/#${sectionId}`);
        return;
      }

      const sectionEl = document.getElementById(sectionId);
      if (!sectionEl) {
        return;
      }

      setActiveSection(sectionId);
      globalThis.history.pushState(null, "", `/#${sectionId}`);
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [pathname, router]
  );

  const handleNavClick = useCallback(
    (item: (typeof navItems)[number]) => {
      if (item.sectionId) {
        navigateToSection(item.sectionId);
        return;
      }

      router.push(item.href);
    },
    [navigateToSection, router]
  );

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = navItems
      .map((item) => item.sectionId)
      .filter((id): id is string => Boolean(id));

    const syncWithHash = () => {
      const hash = globalThis.location.hash.replace("#", "");
      if (hash && sectionIds.includes(hash)) {
        setActiveSection(hash);
        return;
      }

      if (globalThis.scrollY < 120) {
        setActiveSection("home");
      }
    };

    syncWithHash();

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const sectionEl = document.getElementById(id);
      if (sectionEl) {
        observer.observe(sectionEl);
      }
    });

    globalThis.addEventListener("hashchange", syncWithHash);

    return () => {
      globalThis.removeEventListener("hashchange", syncWithHash);
      observer.disconnect();
    };
  }, [pathname]);

  const handleScroll = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const shouldBeScrolled = globalThis.scrollY > 20;
      setIsScrolled((prev) => {
        return prev === shouldBeScrolled ? prev : shouldBeScrolled;
      });
    });
  }, []);

  useEffect(() => {
    setIsScrolled(globalThis.scrollY > 20);
    setIsMounted(true);

    globalThis.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      globalThis.removeEventListener("scroll", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleScroll]);

  return (
    <>
      {/* Hidden command palette for keyboard shortcuts */}
      <div className="sr-only">
        <CommandPalette />
      </div>

      <AnimatePresence>
        {isMounted && (
          <motion.header
            variants={navbarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed top-3 left-1/2 z-50 w-[95%] max-w-6xl -translate-x-1/2 rounded-xl px-4 py-3 transition-all duration-300",
              isScrolled ? isScrolledBgClass : notScrolledBgClass
            )}
          >
            <ThreeDCard className="w-full">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex-none">
                  <Link
                    href="/#home"
                    className="font-display text-xl font-bold transition-colors hover:text-primary"
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      Sukhpreet Kaur
                    </motion.span>
                  </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden flex-1 justify-end pr-6 md:flex">
                  <nav aria-label="Main navigation" className="flex items-center gap-1">
                    {navItems.map((item, i) => (
                      <motion.div
                        key={item.href}
                        custom={i}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {(() => {
                          const isActive = item.sectionId
                            ? pathname === "/" && activeSection === item.sectionId
                            : pathname === item.href;

                          return (
                            <Link
                              href={item.href}
                              onClick={(event) => {
                                event.preventDefault();
                                handleNavClick(item);
                              }}
                              className={cn(
                                "variable-font relative rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-primary",
                                "after:absolute after:bottom-1 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-primary after:transition-all after:duration-300 hover:after:w-3/4",
                                isActive && "bg-muted/60 text-primary"
                              )}
                            >
                              {item.title}
                            </Link>
                          );
                        })()}
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Right side — theme toggle + mobile hamburger */}
                <div className="flex flex-none items-center justify-end gap-2">
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                  >
                    <ThemeSwitch />
                  </motion.div>

                  {/* Mobile menu toggle */}
                  <motion.button
                    ref={mobileMenuToggleRef}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-primary md:hidden"
                    aria-label="Toggle menu"
                  >
                    {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </motion.button>
                </div>
              </div>
            </ThreeDCard>
          </motion.header>
        )}
      </AnimatePresence>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavClick}
        toggleButtonRef={mobileMenuToggleRef}
      />
    </>
  );
}
