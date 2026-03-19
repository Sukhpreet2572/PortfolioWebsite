"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { education, type Education } from "@/data/education";
import { SectionHeader } from "@/components/shared/section-header";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-28 bg-linear-to-b from-slate-950 to-slate-900 text-slate-50 py-12 md:py-24">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeader
          title="Education"
          subtitle="Academic timeline and key milestones."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-xl border border-border/60 bg-background/20 p-5"
            >
              <Badge edu={edu} />
              <div className="mt-4">
                <EduContent edu={edu} compact />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Badge({ edu }: { readonly edu: Education }) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm font-semibold",
        edu.badgeColor
      )}
    >
      {edu.dateRange}
    </div>
  );
}

function EduContent({
  edu,
  compact = false,
}: {
  readonly edu: Education;
  readonly compact?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <h3 className={cn("font-extrabold tracking-tight text-foreground uppercase", compact ? "text-base leading-snug lg:text-lg" : "text-lg sm:text-xl")}>
        {edu.degree}
      </h3>
      <p className={cn("text-muted-foreground", compact ? "mt-2 text-base leading-normal" : "mt-2 leading-relaxed")}>
        <span className="font-semibold text-foreground">{edu.institution}</span>
        <br />
        {edu.location}
      </p>
      <div className="mt-3">
        <span className="inline-flex rounded-md bg-primary/10 px-3 py-1 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/20 ring-inset">
          {edu.gpa ? `CGPA: ${edu.gpa}` : `Percentage: ${edu.percentage}%`}
        </span>
      </div>
    </div>
  );
}
