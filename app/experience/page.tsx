import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, ExternalLink } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"

export default function ExperiencePage() {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Solutions Inc.",
      location: "Jakarta, Indonesia",
      period: "2022 - Present",
      type: "Full-time",
      description:
        "Leading development of enterprise web applications using React, Node.js, and cloud technologies. Mentoring junior developers and architecting scalable solutions.",
      technologies: ["React", "Node.js", "TypeScript", "AWS", "PostgreSQL"],
      achievements: [
        "Increased application performance by 40% through optimization",
        "Led a team of 5 developers on multiple projects",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Digital Agency Pro",
      location: "Jakarta, Indonesia",
      period: "2020 - 2022",
      type: "Full-time",
      description:
        "Developed and maintained multiple client websites and web applications. Collaborated with design teams to implement pixel-perfect UI/UX designs.",
      technologies: ["Vue.js", "Laravel", "MySQL", "Docker"],
      achievements: [
        "Successfully delivered 15+ client projects on time",
        "Improved code quality by implementing automated testing",
        "Reduced bug reports by 50% through better QA processes",
      ],
    },
    {
      title: "Frontend Developer",
      company: "StartupXYZ",
      location: "Jakarta, Indonesia",
      period: "2019 - 2020",
      type: "Full-time",
      description:
        "Built responsive web applications and landing pages. Worked closely with UX designers to create intuitive user interfaces.",
      technologies: ["JavaScript", "React", "SASS", "Bootstrap"],
      achievements: [
        "Developed company's main product interface",
        "Increased user engagement by 35% through UI improvements",
        "Collaborated with cross-functional teams of 10+ members",
      ],
    },
    {
      title: "Junior Web Developer",
      company: "WebDev Studio",
      location: "Jakarta, Indonesia",
      period: "2018 - 2019",
      type: "Full-time",
      description:
        "Started my professional journey developing websites using HTML, CSS, JavaScript, and PHP. Learned best practices and modern development workflows.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
      achievements: [
        "Built 20+ WordPress websites for small businesses",
        "Learned modern development practices and tools",
        "Received 'Best Newcomer' award in first year",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h1>
            <p className="text-xl text-gray-600">My journey in software development</p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl mb-2">{exp.title}</CardTitle>
                      <div className="flex items-center gap-4 text-gray-600">
                        <span className="font-semibold">{exp.company}</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                      <Badge variant="outline">{exp.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{exp.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Achievements:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm">
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Want to know more about my work?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold"
            >
              Let's discuss opportunities <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
