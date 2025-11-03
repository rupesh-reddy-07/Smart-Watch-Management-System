import { CheckCircle, Heart, Lightbulb } from "lucide-react"

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About the Project</h1>
          <p className="text-xl text-muted-foreground mb-4">
            A community-driven initiative to democratize smart health monitoring and create innovative solutions for
            real-world challenges.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-3xl space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <Heart className="text-primary" />
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To create an open, accessible, and intelligent smart watch management system that empowers individuals and
              organizations to monitor health, ensure safety, and maintain real-time connectivity with loved ones and
              critical services.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <Lightbulb className="text-accent" />
              Our Vision
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A future where smart technology is accessible to everyone, enabling preventive healthcare, emergency
              response, and community well-being through innovative, ethical, and user-centric solutions.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <CheckCircle className="text-primary" />
              Why This Project Matters
            </h2>
            <ul className="space-y-4">
              {[
                "Healthcare providers need real-time patient monitoring for better outcomes",
                "Students and athletes benefit from comprehensive activity tracking and health insights",
                "Elderly individuals gain peace of mind through emergency alert systems and family connectivity",
                "Organizations require centralized platforms to manage distributed health and safety operations",
                "Educational institutions want hands-on learning in IoT and health technology",
                "Communities deserve open-source, ethical alternatives to proprietary solutions",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Future Scope */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Future Scope & Innovation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "AI-Powered Predictions",
                desc: "Machine learning models to predict health trends and anomalies",
              },
              {
                title: "Multi-Device Support",
                desc: "Integration with various wearables and health devices",
              },
              {
                title: "Advanced Analytics",
                desc: "Deep insights into population health and epidemiological trends",
              },
              {
                title: "Telemedicine Integration",
                desc: "Direct connection between users and healthcare providers",
              },
              {
                title: "Global Deployment",
                desc: "Expansion to international markets and healthcare systems",
              },
              {
                title: "Community Features",
                desc: "Peer support networks and health challenge systems",
              },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-background">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8">Social Impact & Benefits</h2>
          <div className="space-y-6">
            {[
              {
                title: "Healthcare Accessibility",
                desc: "Makes advanced monitoring technology available to underserved populations",
              },
              {
                title: "Education & Skill Development",
                desc: "Provides students with real-world IoT and health-tech experience",
              },
              {
                title: "Emergency Response",
                desc: "Enables faster critical interventions and reduces response times",
              },
              {
                title: "Data Privacy",
                desc: "Built on open-source principles with transparent, user-controlled data",
              },
              {
                title: "Economic Opportunity",
                desc: "Creates pathways for innovation and entrepreneurship in health tech",
              },
            ].map((item, i) => (
              <div key={i} className="pb-6 border-b border-border last:border-b-0">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
