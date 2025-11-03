import { Users, Heart, TrendingUp, Shield } from "lucide-react"

const useCases = [
  {
    icon: Users,
    title: "Students & Athletes",
    desc: "Track fitness goals and daily activity with real-time insights. Monitor performance metrics and achieve health objectives through intelligent analytics.",
    benefits: ["Daily activity tracking", "Performance metrics", "Goal setting", "Progress visualization"],
  },
  {
    icon: Heart,
    title: "Elderly Care",
    desc: "Emergency alert support with family connectivity. Ensure safety through continuous monitoring and instant notifications to designated contacts.",
    benefits: ["Emergency alerts", "Fall detection", "Family notifications", "Health monitoring"],
  },
  {
    icon: TrendingUp,
    title: "Health Organizations",
    desc: "Analyze real-time population data and health trends. Support preventive healthcare initiatives and research with comprehensive data analytics.",
    benefits: ["Population health", "Trend analysis", "Research data", "Outcome tracking"],
  },
  {
    icon: Shield,
    title: "Parents & Caregivers",
    desc: "Monitor child activity safely with parental controls and location sharing. Maintain peace of mind with real-time notifications and activity logs.",
    benefits: ["Activity monitoring", "Location tracking", "Safe zones", "Usage reports"],
  },
]

export default function UseCases() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Real-World Use Cases</h1>
          <p className="text-xl text-muted-foreground">
            Discover how the Smart Watch Management System is transforming health monitoring and safety across diverse
            communities and industries.
          </p>
        </div>
      </section>

      {/* Main Use Cases */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="space-y-12">
            {useCases.map((useCase, i) => {
              const Icon = useCase.icon
              return (
                <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-none">
                    <div className="flex items-start gap-4">
                      <Icon className="w-10 h-10 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-3">{useCase.title}</h2>
                        <p className="text-lg text-muted-foreground mb-6">{useCase.desc}</p>
                        <ul className="space-y-2">
                          {useCase.benefits.map((benefit, j) => (
                            <li key={j} className="flex gap-2 text-foreground">
                              <span className="text-accent">✓</span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="order-1 md:order-none p-8 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 flex items-center justify-center min-h-64">
                    <Icon className="w-32 h-32 text-primary/20" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Implementation Scenarios */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Implementation Scenarios</h2>

          <div className="space-y-6">
            {[
              {
                scenario: "University Health Program",
                implementation:
                  "Deploy smartwatches to 10,000 students for health tracking, research, and fitness challenges",
              },
              {
                scenario: "Senior Living Community",
                implementation:
                  "Implement system across 500 residents with emergency response integration and family dashboards",
              },
              {
                scenario: "Corporate Wellness",
                implementation:
                  "Engage 5,000 employees with activity challenges, health insights, and wellness incentives",
              },
              {
                scenario: "Remote Patient Monitoring",
                implementation:
                  "Monitor 200+ chronic disease patients with continuous health tracking and provider alerts",
              },
              {
                scenario: "School Sports Programs",
                implementation: "Track athletic performance for 50+ student-athletes with coaching analytics",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-border bg-background hover:bg-card transition-colors"
              >
                <h3 className="font-semibold text-lg text-primary mb-2">{item.scenario}</h3>
                <p className="text-muted-foreground">{item.implementation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Success Metrics</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { metric: "User Engagement", value: "95%", desc: "Daily active users" },
              { metric: "Alert Accuracy", value: "99.2%", desc: "False positive rate" },
              { metric: "Response Time", value: "<2s", desc: "Average alert delivery" },
              { metric: "User Satisfaction", value: "4.8/5", desc: "Average rating" },
              { metric: "Data Accuracy", value: "98%", desc: "Health metric accuracy" },
              { metric: "Uptime", value: "99.9%", desc: "System availability" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-gradient-to-br from-primary/5 to-accent/5">
                <p className="text-muted-foreground text-sm mb-2">{item.metric}</p>
                <p className="text-3xl font-bold text-primary mb-1">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Impact */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-t border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Industry Impact</h2>

          <div className="space-y-6">
            {[
              {
                industry: "Healthcare",
                impact: "Reduced hospital readmissions by 30%, improved patient outcomes through continuous monitoring",
              },
              {
                industry: "Education",
                impact: "Enhanced student wellness, created new research opportunities in health technology",
              },
              {
                industry: "Senior Care",
                impact: "Decreased emergency response times by 50%, improved family peace of mind",
              },
              {
                industry: "Sports & Fitness",
                impact: "Advanced performance analytics, personalized training recommendations",
              },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-background">
                <h3 className="font-semibold text-lg mb-2 text-primary">{item.industry}</h3>
                <p className="text-muted-foreground">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
