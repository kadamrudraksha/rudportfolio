"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function About() {
  const achievements = [
    {
      title: "LeetCode Rating",
      value: "1495+",
      description: "Peak competitive programming rating",
    },
    {
      title: "Research Publication",
      value: "Springer LNNS",
      description: "Blockchain technology in business management",
    },
    {
      title: "Team Contributions",
      value: "Frontend & Operations",
      description: "Pulzion 2024 and INC event management",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate full-stack developer with a strong foundation in AI/ML technologies and modern web
            development. Currently pursuing Electronics and Telecommunication Engineering at PICT, Pune, with hands-on
            experience in building scalable applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{achievement.value}</div>
                  <h3 className="font-semibold mb-2">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">My Journey</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  My passion for technology began during my engineering studies, where I discovered the exciting
                  intersection of artificial intelligence and web development. This led me to specialize in building
                  AI-powered applications that solve real-world problems.
                </p>
                <p>
                  Through internships at Zeptik and PICT's EduGenie Platform, I've gained valuable experience in
                  full-stack development, working with modern technologies like Next.js, React, Node.js, and various AI
                  APIs. I've also contributed to research in blockchain technology, demonstrating significant
                  improvements in business processes.
                </p>
                <p>
                  When I'm not coding, you can find me solving algorithmic challenges on LeetCode, contributing to
                  open-source projects, or exploring the latest developments in AI and machine learning.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Core Interests</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "AI/ML Applications",
                  "Full-Stack Development",
                  "Blockchain Technology",
                  "System Architecture",
                  "Open Source",
                  "Competitive Programming",
                  "Research & Innovation",
                ].map((interest) => (
                  <Badge key={interest} variant="secondary" className="text-sm">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
