"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionHeader } from "@/components/shared/section-header";

const Card = ({
  i,
  title,
  description,
  link,
  image,
  bgColor,
  textColor,
  progress,
  range,
  targetScale,
}: {
  i: number;
  title: string;
  description: string;
  link: string;
  image: string;
  bgColor: string;
  textColor: string;
  progress: any;
  range: number[];
  targetScale: number;
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="sticky top-24 flex min-h-[70vh] items-center justify-center pt-8"
      style={{ top: `calc(10vh + ${i * 25}px)` }}
    >
      <motion.div
        style={{
          backgroundColor: bgColor,
          scale,
        }}
        className="relative flex w-[90vw] max-w-5xl flex-col overflow-hidden rounded-[40px] shadow-2xl origin-top sm:flex-row h-auto sm:h-[450px]"
      >
        <div className="relative z-10 flex w-full flex-col justify-between p-8 md:p-14 sm:w-1/2">
          <div>
            <div className="flex items-center gap-3">
              <Award style={{ color: textColor }} className="h-8 w-8 shrink-0" />
              <h3 
                className="text-2xl md:text-3xl font-black uppercase tracking-widest line-clamp-3" 
                style={{ color: textColor }}
              >
                {title}
              </h3>
            </div>
          </div>
          
          <div className="mt-8 relative z-20">
            <p 
              className="text-sm md:text-lg font-medium leading-relaxed" 
              style={{ color: textColor }}
            >
              {description}
            </p>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm md:text-base font-bold transition-transform hover:scale-105"
              style={{ backgroundColor: textColor, color: bgColor }}
            >
              View Certificate
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative w-full h-[300px] sm:h-full sm:w-1/2 bg-black/20 dark:bg-black/40">
          <motion.div
            className="h-full w-full flex items-center justify-center p-4 md:p-8"
            style={{ scale: imageScale }}
          >
            <div className="w-full h-full relative flex items-center justify-center">
               {/* For PDF links/images, we will show an object or iframe if not a direct image */}
              {image.endsWith(".png") || image.endsWith(".jpg") ? (
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              ) : (
                <div className="text-white text-center flex flex-col items-center">
                  <Award className="h-24 w-24 mb-4 text-white/50" />
                  <span className="text-xl font-bold text-white/50">PDF Document</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export function CertificationsSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section id="certifications" className="relative bg-gradient-to-b from-slate-950 to-slate-900 text-slate-50 py-24">
      <SectionHeader 
        title="Certifications" 
        subtitle="Professional credentials and learning achievements." 
      />
      <div ref={container} className="relative mt-12 pb-[10vh]">
        {certifications.map((cert, i) => {
          const targetScale = 1 - (certifications.length - i) * 0.05;
          return (
            <Card
              key={cert.id}
              i={i}
              {...cert}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
