"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download, Moon, Sun, FileText, Award, Code, ExternalLink, Briefcase, BookOpen, Zap, Lightbulb, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type Section = "about" | "education" | "experience" | "skills" | "projects" | "achievements" | "contact"

export function Portfolio() {
  const [activeSection, setActiveSection] = useState<Section>("about")
  const [isDark, setIsDark] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [isDark])

  const education = [
    {
      degree: "B.E. Electronics & Telecommunication Engineering",
      school: "Pune Institute of Computer Technology (PICT)",
      location: "Pune",
      cgpa: "8.32",
      year: "2022 - 2026",
    },
    {
      degree: "H.S.C. (12th)",
      school: "H.P.T. Arts & R.Y.K. Science College",
      cgpa: "83%",
      year: "2021 - 2022",
    },
    {
      degree: "S.S.C. (10th)",
      school: "Nirmala Convent High School",
      cgpa: "90.8%",
      year: "2019 - 2020",
    },
  ]

  const experiences = [
    {
      title: "Associate Consultant",
      company: "Oracle OFSS",
      period: "Aug 2026 - Present",
      description: "Building robust financial solutions and enterprise systems",
    },
    {
      title: "Full Stack Developer Intern",
      company: "Zeptik",
      period: "Feb 2025 - Apr 2025",
      description: "Built secure authentication systems and full-stack features",
    },
    {
      title: "Software Development Intern",
      company: "PICT - EduGenie Platform",
      period: "Jan 2025 - Feb 2025",
      description: "Contributed to educational platform using modern tech stack",
    },
  ]

  const skills = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "QdrantDB",
    "Gemini AI",
    "LangChain",
    "Clerk",
    "Drizzle ORM",
    "RAG Architecture",
    "C++",
  ]

  const projects = [
    {
      title: "AI Mock Interview Platform",
      description: "Full-stack AI-powered mock interview platform with Gemini AI integration, real-time feedback, and performance evaluation",
      tech: ["Next.js", "React", "Clerk", "Gemini AI", "Drizzle ORM"],
      github: "https://github.com/kadamrudraksha/mock-interview-ai",
    },
    {
      title: "AI PDF Chatbot",
      description: "AI-powered chatbot for PDF interactions using RAG architecture, QdrantDB for vector search, and LangChain integration",
      tech: ["Next.js", "QdrantDB", "LangChain", "RAG", "Clerk"],
      github: "https://github.com/kadamrudraksha/ai-pdf-rag",
    },
    {
      title: "AI Invoice Generator",
      description: "Comprehensive invoice generation system with MERN stack, automated data extraction, and Gemini AI-powered features",
      tech: ["React", "Node.js", "MongoDB", "Gemini AI", "Express"],
      github: "https://github.com/kadamrudraksha/ai-invoive-genrator",
    },
  ]

  const achievements = [
    {
      title: "Research Paper",
      description: "Published research on blockchain technology and its applications",
      link: "https://drive.google.com/file/d/17Gdl5ISnuK6l-wNki_oHhtQC5-HERVwa/view",
      icon: Award,
    },
    {
      title: "Pulzion Certificate",
      description: "Completed Pulzion frontend development training",
      link: "https://drive.google.com/file/d/1L9Z-qFvkNXrH2PT1GRBBBPeuN7q9aY24/view",
      icon: FileText,
    },
    {
      title: "LeetCode",
      description: "Active on LeetCode solving complex algorithms and data structure problems",
      link: "https://leetcode.com/u/rudraksha3300/",
      icon: Code,
    },
  ]

  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">About Me</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Profile Photo */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ delay: 0.1 }}
                className="lg:col-span-1 flex justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl blur-2xl opacity-50" />
                  <div className="relative w-56 h-56 rounded-2xl overflow-hidden border-4 border-primary/20 bg-card/50">
                    <img 
                      src="/rudraksha-profile.jpg" 
                      alt="Rudraksha Kadam" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Info Cards */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 space-y-4"
              >
                {/* Quick Info */}
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Full Stack Developer</p>
                    <h3 className="text-2xl font-bold text-foreground mt-1">Rudraksha Kadam</h3>
                    <p className="text-primary font-semibold mt-1">Associate Consultant at Oracle OFSS</p>
                  </div>

                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <Briefcase className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-foreground">Current Role</h4>
                        <p className="text-sm text-muted-foreground">Building robust financial solutions and enterprise systems at Oracle OFSS</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/20 rounded-xl p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-foreground">Expertise</h4>
                        <p className="text-sm text-muted-foreground">Full-stack development, AI/ML technologies, scalable systems, and financial software</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-muted-foreground leading-relaxed text-sm">
                  I&apos;ve developed AI-powered platforms, financial systems, and contributed to cutting-edge research in blockchain technology. I believe in writing clean code, solving complex problems, and continuously learning new technologies.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        )

      case "education":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Education</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative overflow-hidden rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative p-6 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">{edu.degree}</h3>
                        <p className="text-sm text-primary font-medium">{edu.school}</p>
                      </div>
                      <BookOpen className="h-5 w-5 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                    {edu.location && <p className="text-xs text-muted-foreground">{edu.location}</p>}
                    <div className="flex justify-between items-center pt-2 border-t border-border/50">
                      <span className="text-sm"><span className="text-primary font-semibold">{edu.cgpa}</span> <span className="text-muted-foreground">Performance</span></span>
                      <span className="text-xs text-muted-foreground">{edu.year}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )

      case "experience":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">Experience</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-accent to-primary rounded-full" />
            </div>
            <div className="space-y-3">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -left-3 top-1 w-6 h-6 bg-accent rounded-full border-3 border-background z-10 group-hover:scale-110 transition-transform" />
                  <div className={`pt-1 pl-8 pb-3 ${index !== experiences.length - 1 ? "border-l-2 border-accent/30" : ""}`}>
                    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-3 hover:border-accent/50 transition-all duration-300 space-y-2 group-hover:shadow-md group-hover:shadow-accent/10">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-foreground text-sm">{exp.title}</h3>
                          <p className="text-accent font-medium text-xs">{exp.company}</p>
                        </div>
                        <Briefcase className="h-4 w-4 text-accent opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </div>
                      <p className="text-xs text-muted-foreground">{exp.period}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )

      case "skills":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Skills & Technologies</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 blur transition-opacity -z-10" />
                  <div className="px-4 py-2 bg-card border border-primary/30 rounded-full text-sm font-medium text-foreground group-hover:border-primary/50 transition-all duration-300 cursor-pointer">
                    {skill}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )

      case "projects":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Featured Projects</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-xl border border-border/50 bg-gradient-to-r from-card/50 to-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative p-6 space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 space-y-3">
                        <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.tech.map((tech) => (
                            <span key={tech} className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          size="sm"
                          variant="outline"
                          asChild
                          className="shrink-0 border-white hover:bg-primary hover:text-white hover:border-primary"
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )

      case "achievements":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Achievements & Links</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            <div className="space-y-4">
              {/* LeetCode - Featured */}
              <motion.a
                href="https://leetcode.com/u/rudraksha3300/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0 }}
                className="flex items-center gap-4 p-5 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-xl hover:border-primary/50 transition-all group"
              >
                <div className="p-3 bg-primary rounded-lg flex-shrink-0">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">LeetCode</h3>
                  <p className="text-sm text-muted-foreground">Current Rating: <span className="text-primary font-semibold">1500+</span> • Competitive Programmer</p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </motion.a>

              {/* Other Achievements */}
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <motion.a
                    key={index}
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index + 1) * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
                  >
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-sm">{achievement.title}</h3>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        )

      case "contact":
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <h2 className="text-3xl font-bold">Let&apos;s Connect</h2>
            <p className="text-muted-foreground">Feel free to reach out to me on any of these platforms:</p>
            <div className="space-y-3">
              <a
                href="https://github.com/kadamrudraksha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <Github className="h-5 w-5 text-primary" />
                <span className="font-medium">github.com/kadamrudraksha</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rudraksha-kadam-6398b3218/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <Linkedin className="h-5 w-5 text-primary" />
                <span className="font-medium">linkedin.com/in/rudraksha-kadam</span>
              </a>
              <a
                href="mailto:rudrakshakadam04@gmail.com"
                className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <Mail className="h-5 w-5 text-primary" />
                <span className="font-medium">rudrakshakadam04@gmail.com</span>
              </a>
            </div>
          </motion.div>
        )

      case "contact":
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Let's Connect</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              I&apos;m always interested in hearing about new opportunities and connecting with fellow developers. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                href="mailto:rudrakshakadam04@gmail.com"
                className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-primary/50 bg-card/50 hover:bg-card transition-all group"
              >
                <Mail className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">rudrakshakadam04@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                href="https://www.linkedin.com/in/rudraksha-kadam-6398b3218/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-primary/50 bg-card/50 hover:bg-card transition-all group"
              >
                <Linkedin className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-semibold text-foreground">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">linkedin.com/in/rudraksha-kadam-6398b3218</p>
                </div>
              </motion.a>

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                href="https://github.com/kadamrudraksha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-primary/50 bg-card/50 hover:bg-card transition-all group"
              >
                <Github className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-semibold text-foreground">GitHub</p>
                  <p className="text-sm text-muted-foreground">github.com/kadamrudraksha</p>
                </div>
              </motion.a>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  const sections: { id: Section; label: string }[] = [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <div className="h-screen bg-background flex flex-col lg:flex-row overflow-hidden">
      {/* Top Bar with Resume & Theme Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:fixed lg:top-0 lg:right-0 lg:w-[70%] px-4 lg:px-8 py-3 lg:py-4 flex justify-between items-center lg:border-b border-border bg-background/50 backdrop-blur-sm z-50 order-1 h-fit"
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden h-8 w-8 p-0 rounded-full"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        <div />
        <div className="flex items-center gap-2 lg:gap-3">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsDark(!isDark)}
            className="rounded-full h-8 w-8 p-0 hover:bg-muted"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-primary hover:bg-primary/90 text-xs gap-1 h-8"
          >
            <a
              href="https://drive.google.com/drive/u/1/folders/1dXktGQMc86tWmutT8-pfL_YdNOs-waUu"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="h-3 w-3" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isMobileMenuOpen || window.innerWidth >= 1024) && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed lg:static lg:w-[30%] left-0 top-16 bottom-0 w-64 z-40 lg:z-auto lg:border-r border-border bg-card/50 backdrop-blur-sm p-6 lg:p-6 flex flex-col order-2 lg:order-1 overflow-y-auto"
          >
        {/* Name & Title */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold mb-1">Rudraksha Kadam</h1>
          <p className="text-primary font-semibold text-xs uppercase tracking-wider">Associate Consultant</p>
          <p className="text-primary font-semibold text-xs uppercase tracking-wider">Oracle OFSS</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 flex-1 mb-8">
          <div className="space-y-1">
            {sections.map((section, index) => (
              <motion.button
                key={section.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  setActiveSection(section.id)
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs lg:text-sm transition-all duration-300 ${
                  activeSection === section.id
                    ? "bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {section.label}
              </motion.button>
            ))}
          </div>
        </nav>

        {/* Social Links */}
        <div className="flex gap-3">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Button size="sm" variant="ghost" asChild className="rounded-full hover:bg-primary/10">
              <a href="https://github.com/kadamrudraksha" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }}>
            <Button size="sm" variant="ghost" asChild className="rounded-full hover:bg-primary/10">
              <a href="https://www.linkedin.com/in/rudraksha-kadam-6398b3218/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }}>
            <Button size="sm" variant="ghost" asChild className="rounded-full hover:bg-primary/10">
              <a href="mailto:rudrakshakadam04@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </motion.div>
        </div>
      </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="lg:w-[70%] lg:fixed lg:right-0 lg:top-0 lg:h-screen overflow-y-auto order-1 lg:order-2"
      >
        <div className="p-6 lg:p-10 lg:mt-16 h-full">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
