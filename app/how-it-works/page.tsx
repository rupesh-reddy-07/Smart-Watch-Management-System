import { Watch, Cloud, Smartphone, BarChart3 } from "lucide-react"

export default function HowItWorks() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h1>
          <p className="text-xl text-muted-foreground">
            Understanding the flow of data from your smartwatch to actionable health insights.
          </p>
        </div>
      </section>

      {/* Main Flow */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">The Complete Data Flow</h2>

          {/* Desktop Flow */}
          <div className="hidden md:block space-y-8 mb-16">
            {[
              {
                icon: Watch,
                title: "Smartwatch Collection",
                desc: "Your smartwatch continuously monitors vital signs, activity, and environmental data",
              },
              {
                icon: Cloud,
                title: "Secure Transmission",
                desc: "Data is encrypted and sent securely to our cloud servers",
              },
              {
                icon: BarChart3,
                title: "Real-time Processing",
                desc: "Advanced algorithms analyze data and detect anomalies",
              },
              {
                icon: Smartphone,
                title: "Dashboard Access",
                desc: "View insights, alerts, and analytics on your personal dashboard",
              },
            ].map((step, i) => (
              <div key={i}>
                <div className="flex gap-6 items-start mb-8">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground">
                      <step.icon className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-lg text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
                {i < 3 && <div className="ml-8 h-12 border-l-2 border-primary/30 mb-4" />}
              </div>
            ))}
          </div>

          {/* Mobile Flow */}
          <div className="md:hidden space-y-6 mb-16">
            {[
              { icon: Watch, title: "Smartwatch Collection", desc: "Continuous monitoring" },
              { icon: Cloud, title: "Secure Transmission", desc: "Encrypted data transfer" },
              { icon: BarChart3, title: "Real-time Processing", desc: "Advanced analysis" },
              { icon: Smartphone, title: "Dashboard Access", desc: "View your insights" },
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground">
                    <step.icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Breakdown */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Detailed Breakdown</h2>

          <div className="space-y-8">
            {[
              {
                title: "Watch Level - Data Collection",
                items: [
                  "Heart rate monitoring",
                  "Step counting",
                  "Sleep tracking",
                  "Activity classification",
                  "Environmental sensors",
                ],
              },
              {
                title: "Cloud Level - Processing",
                items: [
                  "Real-time data aggregation",
                  "Anomaly detection",
                  "Trend analysis",
                  "User segmentation",
                  "Alert generation",
                ],
              },
              {
                title: "Dashboard Level - Insights",
                items: [
                  "Personal health dashboard",
                  "Activity reports",
                  "Health recommendations",
                  "Family/guardian notifications",
                  "Emergency alerts",
                ],
              },
            ].map((section, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-background">
                <h3 className="text-xl font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">▪</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Points */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Integration Points</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Wearables", desc: "Multiple smartwatch platforms" },
              { title: "Healthcare Providers", desc: "Direct provider integration" },
              { title: "Emergency Services", desc: "SOS and alert routing" },
              { title: "Third-party Apps", desc: "API for extensions" },
              { title: "Family Network", desc: "Guardian notifications" },
              { title: "Analytics Tools", desc: "Data export and analysis" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border hover:bg-primary/5 transition-colors">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-t border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Real-time Processing Timeline</h2>

          <div className="space-y-4">
            {[
              { time: "0ms", event: "Sensor reading" },
              { time: "100ms", event: "Data buffering" },
              { time: "1000ms", event: "Cloud transmission" },
              { time: "1500ms", event: "Data processing" },
              { time: "2000ms", event: "Alert generation" },
              { time: "2500ms", event: "Notification sent" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6">
                <div className="min-w-16 font-mono font-bold text-primary">{item.time}</div>
                <div className="h-0.5 flex-1 bg-border" />
                <div className="text-foreground">{item.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
