"use client";

import { motion } from "framer-motion";
import { ContactForm } from "@/components/contact/contact-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-28 bg-linear-to-b from-slate-950 to-slate-900 text-slate-50 py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8 flex flex-col items-center justify-center space-y-3 text-center md:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Get In Touch
            </h2>
            <p className="mx-auto mt-4 max-w-175 text-muted-foreground md:text-xl">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you!
            </p>
          </motion.div>
        </div>

        <div className="mx-auto grid max-w-2xl gap-6 md:grid-cols-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-foreground"
          >
            <Card className="border-white/10 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
              <CardHeader>
                <CardTitle>Send me a message</CardTitle>
                <CardDescription>
                  Fill out the form below and I&apos;ll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
