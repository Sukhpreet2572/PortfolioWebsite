"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";

export function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-28 bg-gradient-to-b from-slate-950 to-slate-900 text-slate-50 py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Projects
            </h2>
            <p className="mx-auto max-w-175 text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A showcase of my work across various technologies
            </p>
          </motion.div>
          <div className="grid w-full grid-cols-1 gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="text-foreground"
              >
                <ProjectCard project={project} priority={index === 0} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
