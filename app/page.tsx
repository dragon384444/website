import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Mail, Phone, Calendar, Download } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <Image
                src="/professional-headshot.png"
                alt="Profile Picture"
                width={128}
                height={128}
                className="rounded-full object-cover border-4 border-white shadow-lg"
              />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">John Doe</h1>
            <p className="text-xl text-gray-300 mb-4">Full Stack Developer & UI/UX Designer</p>
            <div className="flex items-center justify-center gap-4 text-gray-400 mb-6">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>Jakarta, Indonesia</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>5+ Years Experience</span>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <Button asChild>
                <Link href="/contact">Get In Touch</Link>
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>
          </div>

          {/* About Section */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-white">About Me</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Passionate full-stack developer with over 5 years of experience in creating innovative web applications
                and user experiences. I specialize in modern JavaScript frameworks, cloud technologies, and have a keen
                eye for design. I love turning complex problems into simple, beautiful, and intuitive solutions.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 text-white">Personal Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Full Name:</span>
                      <span>John Doe</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Age:</span>
                      <span>28 Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Location:</span>
                      <span>Jakarta, Indonesia</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Languages:</span>
                      <span>Indonesian, English</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-white">Contact Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>john.doe@email.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>+62 812 3456 7890</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Section */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-white">Skills & Technologies</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 text-white">Frontend</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Next.js</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Tailwind CSS</Badge>
                    <Badge variant="secondary">Vue.js</Badge>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-white">Backend</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Node.js</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">PostgreSQL</Badge>
                    <Badge variant="secondary">MongoDB</Badge>
                    <Badge variant="secondary">GraphQL</Badge>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-white">Tools & Others</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Docker</Badge>
                    <Badge variant="secondary">AWS</Badge>
                    <Badge variant="secondary">Git</Badge>
                    <Badge variant="secondary">Figma</Badge>
                    <Badge variant="secondary">Vercel</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2 text-white">Experience</h3>
                <p className="text-gray-300 text-sm mb-4">View my professional journey and work history</p>
                <Button asChild variant="outline" size="sm">
                  <Link href="/experience">View Experience</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2 text-white">Certifications</h3>
                <p className="text-gray-300 text-sm mb-4">Check out my professional certifications</p>
                <Button asChild variant="outline" size="sm">
                  <Link href="/certifications">View Certificates</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2 text-white">Contact</h3>
                <p className="text-gray-300 text-sm mb-4">Get in touch for collaboration opportunities</p>
                <Button asChild variant="outline" size="sm">
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
