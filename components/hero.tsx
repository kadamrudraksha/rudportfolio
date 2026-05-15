"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ExternalLink, Download, FileText } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  const name = "Rudraksha Kadam"
  const title = "Associate Consultant at Oracle OFSS"

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-40 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          {/* Left Navigation Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 lg:col-span-1"
          >
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">{name}</h1>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">{title}</p>
            </div>

            <nav className="space-y-3">
              {["About", "Experience", "Projects", "Skills", "Contact"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 block py-2 border-l-2 border-transparent hover:border-primary pl-3"
                  >
                    {item.toUpperCase()}
                  </a>
                </motion.div>
              ))}
            </nav>

            {/* Social Links */}
            <motion.div
              className="flex gap-3 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {[
                { href: "https://github.com/kadamrudraksha", icon: Github, label: "GitHub" },
                { href: "https://www.linkedin.com/in/rudraksha-kadam-6398b3218/", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:rudrakshakadam04@gmail.com", icon: Mail, label: "Email" },
              ].map((social) => (
                <Button key={social.label} variant="ghost" size="sm" asChild className="hover:bg-primary/10">
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </motion.div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-12"
          >
            {/* Intro */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-foreground">
                I&apos;m an <span className="font-semibold text-primary">Associate Consultant at Oracle OFSS</span>, 
                building robust financial solutions and enterprise systems. With a passion for full-stack development 
                and AI/ML technologies, I create scalable applications that solve real-world problems.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                My expertise spans from <span className="text-foreground font-medium">secure backend systems</span> to 
                <span className="text-foreground font-medium"> intelligent frontend experiences</span>. I've developed 
                AI-powered platforms, financial systems, and contributed to cutting-edge research in blockchain technology.
              </p>
            </div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-card border border-border rounded-lg p-6 space-y-3"
            >
              <h3 className="font-semibold text-foreground">Education</h3>
              <div className="space-y-2 text-sm">
                <p className="font-medium">Electronics & Telecommunication Engineering</p>
                <p className="text-muted-foreground">Pune Institute of Computer Technology (PICT), Pune</p>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="text-muted-foreground">CGPA: <span className="text-foreground font-medium">8.32</span></span>
                  <span className="text-muted-foreground">2022 - 2026</span>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button asChild className="bg-primary hover:bg-primary/90">
                <a href="#contact">
                  Get In Touch
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <Button variant="outline" asChild>
                <a
                  href="https://drive.google.com/drive/u/1/folders/1dXktGQMc86tWmutT8-pfL_YdNOs-waUu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Resume
                  <Download className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
