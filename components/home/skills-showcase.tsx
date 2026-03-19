"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Ear, Lightbulb, Rocket, CircleDot } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TechIcon } from "@/components/tech-icon";
import { Badge } from "@/components/ui/badge";
import {
  skills,
  allSkills,
  skillCategories,
  type SkillCategory,
} from "@/data/skills";

function SoftSkillIcon({ iconKey }: { readonly iconKey?: "listener" | "solver" | "learner" | "consistent" }) {
  switch (iconKey) {
    case "listener":
      return (
        <span className="inline-flex items-center justify-center rounded-full bg-cyan-500/15 p-1 text-cyan-400 ring-1 ring-cyan-500/30">
          <Ear className="h-3.5 w-3.5" />
        </span>
      );
    case "solver":
      return (
        <span className="inline-flex items-center justify-center rounded-full bg-amber-500/15 p-1 text-amber-400 ring-1 ring-amber-500/30">
          <Lightbulb className="h-3.5 w-3.5" />
        </span>
      );
    case "learner":
      return (
        <span className="inline-flex items-center justify-center rounded-full bg-emerald-500/15 p-1 text-emerald-400 ring-1 ring-emerald-500/30">
          <Rocket className="h-3.5 w-3.5" />
        </span>
      );
    case "consistent":
      return (
        <span className="inline-flex items-center justify-center rounded-full bg-fuchsia-500/15 p-1 text-fuchsia-400 ring-1 ring-fuchsia-500/30">
          <CircleDot className="h-3.5 w-3.5" />
        </span>
      );
    default:
      return null;
  }
}

export function SkillsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("All");

  return (
    <section id="skills" className="scroll-mt-28 bg-linear-to-b from-slate-950 to-slate-900 text-slate-50 py-12 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 text-center md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center space-y-4 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Technical Skills
          </h2>
          <p className="mx-auto max-w-175 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            My expertise across various technologies and tools
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 md:mt-12"
        >
          <Tabs
            defaultValue="All"
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value as SkillCategory)}
            className="w-full"
          >
            <div className="mb-8 flex justify-center">
              <TabsList className="flex h-auto flex-wrap gap-2">
                {skillCategories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* All Tab */}
            <TabsContent key="All" value="All" className="w-full">
              <div className="rounded-lg bg-muted/50 p-6">
                <div className="flex flex-wrap justify-center gap-3">
                  {allSkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9, y: 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        y: [0, -10, 0]
                      }}
                      transition={{ 
                        opacity: { duration: 0.3, delay: index * 0.05 },
                        scale: { duration: 0.3, delay: index * 0.05 },
                        y: {
                          duration: 3 + (index % 3) * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.1,
                        }
                      }}
                    >
                      <Badge
                        variant="outline"
                        className="flex items-center gap-2 bg-background px-4 py-2 text-sm transition-colors hover:bg-accent"
                      >
                        {skill.category === "Soft Skills" && <SoftSkillIcon iconKey={skill.iconKey} />}
                        {skill.logoKey && (
                          <TechIcon logoKey={skill.logoKey} name={skill.name} className="h-5 w-5" />
                        )}
                        {skill.name}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Other Category Tabs */}
            {(Object.keys(skills) as Exclude<SkillCategory, "All">[]).map((category) => (
              <TabsContent key={category} value={category} className="w-full">
                <div className="rounded-lg bg-muted/50 p-6">
                  <div className="flex flex-wrap justify-center gap-3">
                    {skills[category].map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9, y: 0 }}
                        animate={{ 
                          opacity: 1, 
                          scale: 1,
                          y: [0, -10, 0]
                        }}
                        transition={{ 
                          opacity: { duration: 0.3, delay: index * 0.05 },
                          scale: { duration: 0.3, delay: index * 0.05 },
                          y: {
                            duration: 3 + (index % 3) * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.1,
                          }
                        }}
                      >
                        <Badge
                          variant="outline"
                          className="flex items-center gap-2 bg-background px-4 py-2 text-sm transition-colors hover:bg-accent"
                        >
                          {skill.category === "Soft Skills" && <SoftSkillIcon iconKey={skill.iconKey} />}
                          {skill.logoKey && (
                            <TechIcon logoKey={skill.logoKey} name={skill.name} className="h-5 w-5" />
                          )}
                          {skill.name}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
