"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, MapPin } from "lucide-react"

const experiences = [
  {
    title: "Associate Consultant",
    company: "Oracle OFSS",
    location: "Pune, Maharashtra",
    period: "Aug 2026 – Present",
    description: [
      "Working as an Associate Consultant on Oracle's Financial Service System platform",
      "Contributing to building robust financial solutions and enterprise tools",
      "Collaborating with cross-functional teams to deliver enterprise-grade financial software",
    ],
    technologies: ["Oracle OFSS", "Financial Systems", "Enterprise Development"],
  },
  {
    title: "Full Stack Developer Intern",
    company: "Zeptik",
    location: "Remote",
    period: "Feb 2025 – Apr 2025",
    description: [
      "Built secure authentication system with JWT, password hashing, and email notifications using Node.js, Express.js, MongoDB, and Nodemailer",
      "Developed full-stack features with React, TailwindCSS, and integrated MongoDB for data persistence",
      "Collaborated with design and backend teams to align features with product goals",
    ],
    technologies: ["Node.js", "Express.js", "React", "MongoDB", "TailwindCSS", "JWT", "Nodemailer"],
  },
  {
    title: "Software Development Intern",
    company: "PICT – EduGenie Platform",
    location: "Pune, Maharashtra",
    period: "Jan 2025 – Feb 2025",
    description: [
      "Contributed using Next.js, React, TailwindCSS, PostgreSQL, and Drizzle ORM",
      "Integrated Clerk for authentication and Gemini API for AI content generation",
      "Collaborated with faculty and dev team for scalable features for students and educators",
    ],
    technologies: ["Next.js", "React", "TailwindCSS", "PostgreSQL", "Drizzle ORM", "Clerk", "Gemini API"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My professional journey in full-stack development and AI-powered applications
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl mb-2">{experience.title}</CardTitle>
                      <div className="space-y-2">
                        <div className="flex items-center text-primary font-medium">
                          <span className="text-lg">{experience.company}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <CalendarDays className="h-4 w-4" />
                            {experience.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {experience.location}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {experience.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <span className="text-primary mt-1.5 text-sm">•</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {experience.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
