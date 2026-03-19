"use client";

import { motion } from "framer-motion";
import { ContactForm } from "@/components/contact/contact-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-28 text-slate-50 py-8 md:py-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-5 flex flex-col items-center justify-center space-y-2 text-center md:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-[2.6rem]">
              Get In Touch
            </h2>
            <p className="mx-auto mt-2 max-w-175 text-muted-foreground md:text-lg">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you!
            </p>
          </motion.div>
        </div>

        <div className="mx-auto grid max-w-2xl gap-4 md:grid-cols-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-foreground"
          >
            <Card className="border-white/10 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
              <CardHeader className="space-y-1 pb-3">
                <CardTitle>Send me a message</CardTitle>
                <CardDescription>
                  Fill out the form below and I&apos;ll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ContactForm />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
