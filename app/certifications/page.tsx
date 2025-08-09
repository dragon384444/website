import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Award, ExternalLink, Download } from "lucide-react"
import Navigation from "@/components/navigation"
import Image from "next/image"

export default function CertificationsPage() {
  const certifications = [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      status: "Active",
      credentialId: "AWS-SA-2023-001234",
      description:
        "Validates expertise in designing distributed systems on AWS platform with focus on scalability, security, and cost optimization.",
      skills: ["Cloud Architecture", "AWS Services", "Security", "Cost Optimization"],
      image: "/aws-certification-badge.png",
    },
    {
      title: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2023",
      status: "Active",
      credentialId: "GCP-PD-2023-567890",
      description:
        "Demonstrates ability to build scalable and reliable applications using Google Cloud technologies and best practices.",
      skills: ["Google Cloud Platform", "Kubernetes", "Cloud Functions", "BigQuery"],
      image: "/google-cloud-certification-badge.png",
    },
    {
      title: "Meta React Developer Certificate",
      issuer: "Meta (Facebook)",
      date: "2022",
      status: "Active",
      credentialId: "META-RD-2022-112233",
      description:
        "Professional certificate covering advanced React concepts, state management, and modern development practices.",
      skills: ["React", "Redux", "JavaScript", "Testing"],
      image: "/placeholder-inrw9.png",
    },
    {
      title: "MongoDB Certified Developer",
      issuer: "MongoDB Inc.",
      date: "2022",
      status: "Active",
      credentialId: "MDB-DEV-2022-445566",
      description:
        "Validates skills in MongoDB database design, development, and administration for modern applications.",
      skills: ["MongoDB", "Database Design", "Aggregation", "Indexing"],
      image: "/placeholder-ov3hw.png",
    },
    {
      title: "Docker Certified Associate",
      issuer: "Docker Inc.",
      date: "2021",
      status: "Active",
      credentialId: "DCA-2021-778899",
      description: "Demonstrates proficiency in Docker containerization, orchestration, and deployment strategies.",
      skills: ["Docker", "Containerization", "Docker Compose", "DevOps"],
      image: "/placeholder-my0ft.png",
    },
    {
      title: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2021",
      status: "Expired",
      credentialId: "CKA-2021-334455",
      description: "Validates skills in Kubernetes cluster administration, troubleshooting, and management.",
      skills: ["Kubernetes", "Container Orchestration", "Cluster Management", "Troubleshooting"],
      image: "/kubernetes-certification-badge.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Credentials</h1>
            <p className="text-xl text-gray-600">Professional certifications that validate my expertise</p>
          </div>

          <div className="grid gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <Image
                        src={cert.image || "/placeholder.svg"}
                        alt={`${cert.title} badge`}
                        width={100}
                        height={100}
                        className="rounded-lg border"
                      />
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl mb-2">{cert.title}</CardTitle>
                          <div className="flex items-center gap-4 text-gray-600 mb-2">
                            <span className="font-semibold">{cert.issuer}</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span className="text-sm">{cert.date}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge
                              variant={cert.status === "Active" ? "default" : "secondary"}
                              className={cert.status === "Active" ? "bg-green-100 text-green-800" : ""}
                            >
                              <Award className="w-3 h-3 mr-1" />
                              {cert.status}
                            </Badge>
                            <span className="text-xs text-gray-500">ID: {cert.credentialId}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Verify
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{cert.description}</p>

                  <div>
                    <h4 className="font-semibold mb-2">Skills Validated:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, i) => (
                        <Badge key={i} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Continuous Learning</h3>
                <p className="text-gray-600 mb-4">
                  I'm committed to staying current with the latest technologies and best practices. Currently pursuing
                  additional certifications in AI/ML and advanced cloud architectures.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">In Progress: TensorFlow Developer</Badge>
                  <Badge variant="outline">Planned: Azure Solutions Architect</Badge>
                  <Badge variant="outline">Planned: Certified Ethical Hacker</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
