"use client"

import type React from "react"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, Bot, Vote, FileText, Receipt } from "lucide-react"
import { useState } from "react"

const projects = [
  {
    title: "AI Mock Interview Platform",
    description:
      "Engineered a full-stack AI-powered mock interview platform with secure authentication via Clerk, enabling personalized user sessions. Integrated Gemini AI for automated interview question generation, real-time feedback, and performance evaluation.",
    image: "/ai-interview-platform-dashboard-with-webcam-record.jpg",
    technologies: ["Next.js", "React", "Drizzle ORM", "Gemini AI", "Clerk"],
    github: "https://github.com/kadamrudraksha/mock-interview-ai",
    icon: Bot,
    features: [
      "Webcam and microphone input for recording user responses",
      "Interactive user dashboard to review interview history",
      "AI feedback and performance tracking",
      "Realistic interview simulation experience",
    ],
  },
  {
    title: "AI PDF Chatbot",
    description:
      "Developed an AI-powered chatbot to interact with PDF documents using Retrieval Augmented Generation (RAG). Utilized QdrantDB for efficient vector search and semantic document retrieval, enhancing contextual accuracy.",
    image: "/ai-chatbot-interface-with-pdf-document-viewer-and-.jpg",
    technologies: ["Clerk", "Next.js", "QdrantDB", "LangChain", "RAG Architecture"],
    github: "https://github.com/kadamrudraksha/ai-pdf-rag",
    icon: FileText,
    features: [
      "RAG architecture for context-aware responses",
      "Vector search with QdrantDB for semantic retrieval",
      "LangChain integration with LLMs",
      "Secure document uploads with Clerk authentication",
    ],
  },
  {
    title: "AI Invoice Generator",
    description:
      "Built a comprehensive invoice generation system powered by AI using the MERN stack and Gemini AI. Features automated invoice creation, client management, and intelligent data extraction for streamlined business operations.",
    image: "/ai-invoice-generator-dashboard-with-automated-billing.jpg",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini AI"],
    github: "https://github.com/kadamrudraksha/ai-invoive-genrator",
    icon: Receipt,
    features: [
      "AI-powered invoice generation with Gemini integration",
      "Client and product management system",
      "Automated data extraction and processing",
      "PDF generation and email delivery",
    ],
  },
]

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]))
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]))

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set((e.clientX - centerX) / rect.width)
    mouseY.set((e.clientY - centerY) / rect.height)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="group perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card className="h-full hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 hover:border-primary/20">
          <div className="relative overflow-hidden">
            <motion.img
              src={project.image || "/placeholder.svg?height=200&width=400"}
              alt={project.title}
              className="w-full h-48 object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute top-4 left-4 p-3 bg-primary/20 backdrop-blur-md rounded-xl border border-primary/30"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <project.icon className="h-6 w-6 text-primary" />
            </motion.div>
          </div>

          <CardHeader>
            <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
              {project.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed text-sm">{project.description}</p>

            <div className="space-y-3">
              <h4 className="font-medium text-sm">Key Features:</h4>
              <ul className="space-y-2">
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 text-xs text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.span
                      className="text-accent mt-1 font-bold"
                      whileHover={{ scale: 1.5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      •
                    </motion.span>
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.map((tech, i) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Badge variant="secondary" className="text-xs hover:bg-primary/20 transition-colors">
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <motion.div className="w-full" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="w-full group bg-transparent border-white hover:bg-white hover:text-black"
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
                    Code
                  </a>
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="gradient-text">Featured Projects</span>
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A showcase of my work in AI-powered applications, full-stack development, and innovative solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
