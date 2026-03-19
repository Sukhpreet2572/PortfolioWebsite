"use client";

import { motion } from "framer-motion";
import { Code2, BrainCircuit, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 bg-gradient-to-b from-slate-950 to-slate-900 text-slate-50 py-12 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center justify-center space-y-4 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            About Me
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Building practical digital solutions with purpose
          </p>
        </motion.div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.25fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center rounded-2xl border bg-background/80 p-6 shadow-sm md:p-8 text-foreground"
          >
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              I am currently pursuing a Bachelor of Technology in Computer Science Engineering, with a growing interest in data science and software development. I enjoy understanding how technology works and applying it to solve real-world problems through practical implementations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Through hands-on projects, I have gained experience in web development, API integration, data analysis, and computer vision, which has helped me strengthen my problem-solving and analytical skills. I focus on building projects that are not only functional but also meaningful and impactful.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid gap-4 text-foreground"
          >
            <Card className="h-full border-primary/20 bg-background/80 from-primary/10 to-transparent">
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-full bg-primary/15 p-2 text-primary">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Development First</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Turning concepts into reliable and user-focused applications.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full border-primary/20 bg-background/80 from-primary/10 to-transparent">
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-full bg-primary/15 p-2 text-primary">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Data-Driven Mindset</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Using analytical thinking to design smarter technical solutions.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full border-primary/20 bg-background/80 from-primary/10 to-transparent">
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-full bg-primary/15 p-2 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Always Learning</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Exploring new tools and ideas to keep improving as a developer.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}