"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, FileText, Users, Settings, DownloadCloud, ArrowLeft, BarChart3, PieChart } from "lucide-react"

export default function CustomReportsPage() {
  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link href="/features/data-insights" className="inline-block">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft size={18} />
              Back
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Custom Reports</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Generate tailored reports for different stakeholders with professional formatting
            </p>
          </div>
        </div>
      </section>

      {/* Report Types */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Report Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <FileText className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold">Individual Reports</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ Personal health summaries</li>
                <li>✓ Goal progress tracking</li>
                <li>✓ Lifestyle recommendations</li>
                <li>✓ Shareable with healthcare providers</li>
                <li>✓ Exportable in multiple formats</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <Users className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold">Institutional Reports</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ Population health analytics</li>
                <li>✓ Compliance and auditing</li>
                <li>✓ Risk stratification reports</li>
                <li>✓ Program effectiveness metrics</li>
                <li>✓ Resource allocation insights</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Full Customization</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Settings, title: "Report Builder", desc: "Drag-and-drop interface to create custom reports" },
              { icon: BarChart3, title: "Data Selection", desc: "Choose specific metrics and date ranges" },
              { icon: PieChart, title: "Visualization", desc: "Multiple chart types and visualization options" },
              { icon: DownloadCloud, title: "Export Formats", desc: "PDF, Excel, PNG, and interactive HTML" },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="p-6 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
                >
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Report Templates */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Pre-Built Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: "Weekly Health Summary", users: "Individual users" },
              { name: "Monthly Trends Report", users: "Family caregivers" },
              { name: "Annual Health Review", users: "Healthcare providers" },
              { name: "Population Analytics", users: "Institutions" },
              { name: "Compliance Report", users: "Auditors" },
              { name: "Research Dataset", users: "Researchers" },
              { name: "Emergency Report", users: "Medical staff" },
              { name: "Insurance Claim", users: "Insurance companies" },
            ].map((template, i) => (
              <div key={i} className="p-4 rounded-lg bg-card border border-border">
                <p className="font-semibold">{template.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{template.users}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Features */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Advanced Features</h2>
          <div className="space-y-6">
            {[
              { title: "Scheduling", desc: "Set up automatic report generation on daily, weekly, or monthly basis" },
              { title: "Distribution", desc: "Auto-email reports to multiple recipients at specified times" },
              { title: "Annotations", desc: "Add notes and comments to reports for better context" },
              { title: "Benchmarking", desc: "Compare against similar users or population averages" },
              { title: "Trend Analysis", desc: "Highlight trends and anomalies with visual indicators" },
              { title: "Predictive Insights", desc: "Include AI-generated forecasts and recommendations" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-4 rounded-lg bg-card border border-border">
                <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Real-World Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { category: "Individual Users", use: "Track daily health trends and share with providers" },
              { category: "Caregivers", use: "Monitor elderly relatives and receive alerts" },
              { category: "Hospitals", use: "Assess patient population health and resource needs" },
              { category: "Researchers", use: "Analyze de-identified datasets for studies" },
              { category: "Insurance", use: "Risk assessment and wellness program evaluation" },
              { category: "Employers", use: "Employee wellness program ROI measurement" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="font-semibold text-sm text-primary mb-2">{item.category}</p>
                <p className="text-sm text-muted-foreground">{item.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Generate Reports Instantly</h2>
          <p className="text-lg text-muted-foreground">Professional reports tailored to your specific needs</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Try Now <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/features/data-insights">
              <Button size="lg" variant="outline">
                Back to Data Insights
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
