// components/home/hero.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "@/data/social";
import { getIconComponent } from "@/lib/icons";

const displayedSkills = [
  "Aspiring Software Developer",
  "Data Science Enthusiast",
  "Problem Solver",
];

export function Hero() {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);

  // Parallax effect setup
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 40]);
  const y2 = useTransform(scrollY, [0, 800], [0, 60]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkillIndex((prevIndex) => (prevIndex + 1) % displayedSkills.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] scroll-mt-28 items-center py-10 md:py-14"
    >
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)] lg:gap-14 xl:gap-20">
          <motion.div
            className="mx-auto flex w-full max-w-2xl flex-col justify-center space-y-5 text-center lg:mx-0 lg:text-left"
            style={{ y: y1 }}
          >
              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl/none">
                    Hi, I&apos;m Sukhpreet Kaur
                  </h1>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="h-14"
                >
                  <div className="relative flex h-full items-center overflow-hidden">
                    {displayedSkills.map((skill, index) => (
                      <div
                        key={skill}
                        className={`absolute transform transition-all duration-500 ${
                          index === currentSkillIndex
                            ? "translate-y-0 opacity-100"
                            : "translate-y-8 opacity-0"
                        }`}
                      >
                        <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{skill}</h2>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mx-auto max-w-xl leading-relaxed text-foreground/80 md:text-lg md:leading-8 lg:mx-0 lg:text-xl"
                >
                   Building real-world projects and continuously enhancing skills in programming, data analysis, and modern technologies to deliver impactful solutions.
                </motion.p>
              </div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap justify-center gap-3 lg:justify-start"
              >
                <Button
                  asChild
                  size="lg"
                  className="group hover:scale-105 hover:shadow-[0_0_36px_-14px_rgba(167,139,250,0.95)]"
                >
                  <Link href="/#projects">
                    View My Work
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="hover:scale-105 hover:shadow-[0_0_30px_-16px_rgba(167,139,250,0.9)]"
                >
                  <a
                    href="/resume.pdf"
                    download="Sukhpreet_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </motion.div>

              {/* Social Links - Added here from navbar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex justify-center gap-3 pt-2 lg:justify-start"
              >
                {socialLinks.map((social) => (
                  <motion.div
                    key={social.id}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      asChild
                      className="rounded-full bg-muted/50 hover:bg-primary/10"
                    >
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                      >
                        {getIconComponent(social.icon)}
                      </a>
                    </Button>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="mx-auto flex w-full max-w-xs items-center justify-center md:max-w-sm lg:mx-0 lg:max-w-md"
              style={{ y: y2 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.div
                className="relative aspect-square w-full max-w-sm -translate-y-2"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="absolute inset-4 rounded-full bg-primary/25 blur-3xl" />
                <div className="absolute -inset-2 rounded-full bg-linear-to-br from-primary/30 via-indigo-400/25 to-transparent blur-xl" />
                <div className="absolute inset-0 rounded-full border border-primary/35 bg-muted/30 shadow-[0_0_100px_-20px_rgba(167,139,250,0.95)]" />
                <div className="absolute inset-2 overflow-hidden rounded-full shadow-[0_30px_60px_-35px_rgba(0,0,0,0.85)]">
                  <Image
                    src="/images/image.png"
                    alt="Sukhpreet Kaur"
                    fill
                    className="rounded-full object-cover object-[center_32%]"
                    priority
                    sizes="(max-width: 768px) 64vw, (max-width: 1200px) 32vw, 420px"
                  />
                </div>
              </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
