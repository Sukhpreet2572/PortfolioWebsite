"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/tech-icon";

const techStack = [
  { name: "JavaScript", logoKey: "javascript" },
  { name: "React.js", logoKey: "react" },
  { name: "Next.js", logoKey: "nextjs" },
  { name: "Node.js", logoKey: "nodejs" },
  { name: "Express.js", logoKey: "express" },
  { name: "MongoDB", logoKey: "mongodb" },
  { name: "Gemini", logoKey: "googlecloud" }, 
  { name: "Vercel", logoKey: "vercel" },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28 bg-linear-to-b from-slate-950 to-slate-900 text-slate-50 py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center justify-center space-y-4 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Industrial Training & Hands-on Experience
          </h2>
          <p className="mx-auto max-w-175 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Comprehensive industrial training overview showcasing full-stack application development
            and modern frameworks.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-5xl"
        >
          <Card className="border-border/60 bg-muted/20 text-foreground">
            <CardContent className="p-6 md:p-8">
              {/* Header Box */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-2xl font-bold">MERN Full Stack Developer</h3>
                  <p className="mt-1 text-primary">Gokboru Tech Pvt. Ltd</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="rounded-full border-primary/20 bg-primary/10 px-3 py-1 font-medium text-primary hover:bg-primary/20">
                    Jun&apos; 25
                  </Badge>
                  <Button variant="outline" size="sm" className="rounded-full" asChild>
                    <a href="https://drive.google.com/file/d/1qjUPaqaQCAiqVdzf4o7iv994H5AjLoWa/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                      Certificate <ExternalLink className="ml-2 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* OVERVIEW */}
              <div className="mt-8">
                <h4 className="mb-4 text-sm font-bold tracking-wider text-muted-foreground uppercase">
                  OVERVIEW
                </h4>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="leading-relaxed">
                      Completed a six-week industrial training program focused on full-stack web
                      development using modern frameworks like React, NextJS, TailwindCSS and best
                      practices with Git & GitHub.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="leading-relaxed">
                      Gained practical experience in building dynamic UIs, developing secure RESTful
                      APIs, and integrating databases using Firebase for end-to-end application
                      development.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="leading-relaxed">
                      Learned deployment workflows, authentication, basic CI/CD setups for
                      production applications.
                    </span>
                  </li>
                </ul>
              </div>

              {/* TECH STACK */}
              <div className="mt-8">
                <h4 className="mb-4 text-sm font-bold tracking-wider text-muted-foreground uppercase">
                  TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <Badge
                      key={tech.name}
                      variant="outline"
                      className="flex items-center gap-2 bg-background/50 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted"
                    >
                      <TechIcon logoKey={tech.logoKey} name={tech.name} className="h-4 w-4" />
                      {tech.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}