"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";

import { StarHeader } from "@/components/shared/star-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ResumePage() {
  const resumeUrl = "/resume.pdf?v=20260320";

  return (
    <>
      <StarHeader>
        <div className="container mx-auto px-4 py-12 md:px-6 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center space-y-4 text-center"
          >
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Resume
            </h1>
            <p className="mx-auto max-w-175 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A quick look at my profile, experience, projects, and achievements.
            </p>
          </motion.div>
        </div>
      </StarHeader>

      <section className="pb-12 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-6xl"
          >
            <Card className="overflow-hidden border-border/60 bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-col gap-4 border-b border-border/50 bg-muted/30 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <FileText className="h-6 w-6 text-primary" />
                    Resume Preview
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Preview directly in the portfolio or open it in a new tab for full-screen view.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline">
                    <Link href={resumeUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Open Full
                    </Link>
                  </Button>
                  <Button asChild>
                    <a href={resumeUrl} download="Sukhpreet_Resume.pdf">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </a>
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-4 md:p-6">
                <div className="overflow-hidden rounded-xl border border-border/60 bg-background shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)]">
                  <iframe
                    src={`${resumeUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                    title="Resume preview"
                    className="h-[70vh] w-full md:h-[85vh]"
                  />
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  If preview is not available on your browser, use Open Full or Download.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
}
