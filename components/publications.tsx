"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, ExternalLink, Award } from "lucide-react"

export function Publications() {
  return (
    <section id="publications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Publications & Achievements</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Research contributions and notable achievements in technology and innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">
                      Leveraging Blockchain Technology in Business Management
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Badge variant="secondary">Springer LNNS</Badge>
                      <Badge variant="outline">ICCCN 2025</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Co-authored research demonstrating significant improvements in business processes using blockchain
                  frameworks. Presented at the International Conference on Computer Communication and Networks (ICCCN)
                  2025.
                </p>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Key Findings:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">30%</div>
                      <div className="text-xs text-muted-foreground">Cost Reduction</div>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-accent">90%</div>
                      <div className="text-xs text-muted-foreground">Traceability Improvement</div>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">50%</div>
                      <div className="text-xs text-muted-foreground">Faster Claim Processing</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Research Highlights:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="text-primary mt-1.5 text-sm">•</span>
                      <span>
                        Analyzed applications across finance (85% adoption), healthcare (75%), and supply chain (90%)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary mt-1.5 text-sm">•</span>
                      <span>
                        Addressed scalability challenges (7 TPS vs. 3,000 TPS) and energy efficiency via Proof-of-Stake
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary mt-1.5 text-sm">•</span>
                      <span>
                        Highlighted blockchain's convergence with AI/IoT and projected $1.76T GDP contribution by 2030
                      </span>
                    </li>
                  </ul>
                </div>

                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a
                    href="https://drive.google.com/file/d/17Gdl5ISnuK6l-wNki_oHhtQC5-HERVwa/view"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Research Paper
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Award className="h-6 w-6 text-primary" />
                  <CardTitle className="text-lg">LeetCode Achievement</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary">1495+</div>
                    <div className="text-sm text-muted-foreground">Peak Rating</div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://leetcode.com/u/rudraksha3300/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Profile
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Team Contributions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Frontend Team - Pulzion 2024</h4>
                      <p className="text-sm text-muted-foreground">Contributed to event platform UI development</p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href="https://drive.google.com/file/d/1L9Z-qFvkNXrH2PT1GRBBBPeuN7q9aY24/view"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Certificate
                      </a>
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Operations Team - INC</h4>
                      <p className="text-sm text-muted-foreground">Managed logistics and event execution</p>
                    </div>
                    <Badge variant="secondary">Team Lead</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
