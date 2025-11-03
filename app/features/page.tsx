import { Activity, AlertCircle, BarChart3, Smartphone, Users, Cloud } from "lucide-react"

const features = [
  {
    icon: Activity,
    title: "Health Monitoring",
    description: "Track heart rate, steps, sleep patterns, and other vital health metrics in real-time.",
  },
  {
    icon: AlertCircle,
    title: "Real-time Alerts",
    description: "SOS notifications and emergency contact alerts for critical health events.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "View detailed activity reports, health insights, and trends over time.",
  },
  {
    icon: Smartphone,
    title: "Device Management",
    description: "Smartwatch pairing, firmware updates, and device configurations.",
  },
  {
    icon: Users,
    title: "Parental Control & Profiles",
    description: "Manage multiple users with granular access controls and supervision features.",
  },
  {
    icon: Cloud,
    title: "Data Syncing",
    description: "Real-time syncing to cloud for seamless access across devices and platforms.",
  },
]

export default function Features() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features</h1>
          <p className="text-xl text-muted-foreground">
            A comprehensive suite of tools designed to monitor health, ensure safety, and provide actionable insights
            through intelligent smart watch technology.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="group p-8 rounded-lg border border-border bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="mb-4">
                    <Icon className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Central Monitoring */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Central Monitoring System</h2>
          <p className="text-lg text-muted-foreground mb-8 text-center">
            A unified platform that brings all your health monitoring needs into one dashboard.
          </p>

          <div className="space-y-4">
            {[
              "Device and user performance tracking",
              "Real-time health data aggregation",
              "Automated anomaly detection",
              "Custom reporting and analytics",
              "Role-based access control",
              "Historical data analysis and trends",
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-lg bg-background border border-border">
                <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                <p className="text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smartwatch Data Syncing */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Smartwatch Data Syncing</h2>

          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Continuous Collection",
                desc: "Smartwatch continuously collects health and activity data",
              },
              {
                step: "2",
                title: "Secure Transmission",
                desc: "Data is encrypted and transmitted securely to the cloud",
              },
              {
                step: "3",
                title: "Real-time Processing",
                desc: "Data is processed and analyzed in real-time for alerts",
              },
              {
                step: "4",
                title: "Dashboard Integration",
                desc: "Insights are displayed on the central monitoring dashboard",
              },
            ].map((item, i) => (
              <div key={i} className="relative pl-12">
                <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Capabilities */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-t border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Advanced Capabilities</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Multi-user Management", items: ["Separate profiles", "Access controls", "Activity isolation"] },
              { title: "Emergency Response", items: ["SOS buttons", "Auto-contact", "Location sharing"] },
              { title: "Health Analytics", items: ["Trend analysis", "Predictions", "Comparisons"] },
              { title: "Security & Privacy", items: ["End-to-end encryption", "Data control", "HIPAA ready"] },
            ].map((section, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-background">
                <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex gap-2 text-muted-foreground">
                      <span className="text-primary">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
