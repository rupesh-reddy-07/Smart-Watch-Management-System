import { Mail, Linkedin, Github } from "lucide-react"

const teamMembers = [
  {
    name: "Dr. Rachel Chen",
    role: "Project Lead & Healthcare Specialist",
    bio: "PhD in Health Technology with 10+ years in wearable systems",
    links: { email: "rachel.chen@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "Prof. James Mitchell",
    role: "System Architect",
    bio: "Expert in IoT systems and cloud infrastructure",
    links: { email: "j.mitchell@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "Dr. Aisha Patel",
    role: "Data Science Lead",
    bio: "Specializes in health analytics and machine learning",
    links: { email: "aisha.patel@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "Marcus Johnson",
    role: "Frontend Development Lead",
    bio: "Full-stack developer with focus on user experience",
    links: { email: "marcus.j@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "Dr. Elena Rodriguez",
    role: "Security & Privacy Officer",
    bio: "HIPAA compliance expert and cybersecurity researcher",
    links: { email: "elena.rodriguez@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "David Chen",
    role: "DevOps & Infrastructure",
    bio: "Cloud infrastructure and deployment specialist",
    links: { email: "david.chen@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "Dr. Lisa Wong",
    role: "UX Research Lead",
    bio: "User experience research and accessibility expert",
    links: { email: "lisa.wong@smartwatch.edu", linkedin: "#", github: "#" },
  },
  {
    name: "Ahmed Hassan",
    role: "Community & Operations Manager",
    bio: "Community building and project coordination",
    links: { email: "ahmed.hassan@smartwatch.edu", linkedin: "#", github: "#" },
  },
]

export default function Team() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h1>
          <p className="text-xl text-muted-foreground">
            A dedicated group of experts from academia, healthcare, and technology working together to revolutionize
            smart health monitoring.
          </p>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="rounded-lg border border-border bg-card p-6 hover:bg-primary/5 transition-colors group"
              >
                {/* Avatar Placeholder */}
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl mb-4 group-hover:shadow-lg transition-shadow">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{member.bio}</p>

                <div className="flex gap-2">
                  <a
                    href={`mailto:${member.links.email}`}
                    className="p-2 hover:bg-muted rounded transition-colors"
                    title="Email"
                  >
                    <Mail size={16} className="text-muted-foreground hover:text-primary" />
                  </a>
                  <a
                    href={member.links.linkedin}
                    className="p-2 hover:bg-muted rounded transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin size={16} className="text-muted-foreground hover:text-primary" />
                  </a>
                  <a href={member.links.github} className="p-2 hover:bg-muted rounded transition-colors" title="GitHub">
                    <Github size={16} className="text-muted-foreground hover:text-primary" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Contributors */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Community Initiative</h2>
          <div className="space-y-6">
            <div className="p-6 rounded-lg border border-border bg-background">
              <h3 className="font-semibold text-lg mb-2">Academic Partners</h3>
              <p className="text-muted-foreground">
                Developed in collaboration with leading universities and research institutions focused on health
                technology innovation.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background">
              <h3 className="font-semibold text-lg mb-2">College & Department Credits</h3>
              <p className="text-muted-foreground">
                Department of Computer Science & Engineering, Department of Health Sciences, and Institute of Biomedical
                Technology.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background">
              <h3 className="font-semibold text-lg mb-2">Contribution Opportunities</h3>
              <p className="text-muted-foreground">
                We welcome contributions from students, researchers, and developers. Join us in building the future of
                health technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles & Expertise */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Healthcare & Medical Science",
              "Software Engineering",
              "Data Science & Analytics",
              "Cloud Infrastructure",
              "Cybersecurity & Compliance",
              "User Experience Design",
              "IoT & Embedded Systems",
              "Project Management",
            ].map((expertise, i) => (
              <div key={i} className="p-4 rounded-lg border border-border bg-card flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {expertise}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
