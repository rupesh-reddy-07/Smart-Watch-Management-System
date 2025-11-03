"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, TrendingUp, BarChart3, PieChart, LineChart, ArrowLeft } from "lucide-react"

export default function DataInsightsPage() {
  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link href="/" className="inline-block">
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Data Insights</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Advanced analytics for health trends and activity patterns
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/features/data-insights/predictive-analytics" className="space-y-4 group cursor-pointer">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Predictive Analytics</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  AI-powered insights to predict health trends before they become critical.
                </p>
              </Link>
              <Link href="/features/data-insights/custom-reports" className="space-y-4 group cursor-pointer">
                <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">Custom Reports</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Generate tailored reports for different stakeholders and needs.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Features */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Analytics Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: LineChart, title: "Trend Analysis", desc: "Track health metrics over time" },
              { icon: BarChart3, title: "Comparative Reports", desc: "Benchmark against population" },
              { icon: PieChart, title: "Distribution Analysis", desc: "Understand data patterns" },
              { icon: TrendingUp, title: "Forecasting", desc: "Predict future health outcomes" },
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

      {/* Data Visualization */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Interactive Dashboards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Individual Dashboards</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Personal health metrics</li>
                <li>Goal tracking and progress</li>
                <li>Personalized recommendations</li>
                <li>Historical data comparison</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Institutional Dashboards</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Population health overview</li>
                <li>Risk stratification</li>
                <li>Program effectiveness metrics</li>
                <li>Budget and resource allocation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Actionable Insights</h2>
          <div className="space-y-6">
            {[
              { title: "Pattern Recognition", desc: "Identify correlations between behaviors and health outcomes" },
              { title: "Anomaly Detection", desc: "Automatically flag unusual patterns for investigation" },
              { title: "Benchmarking", desc: "Compare individual performance against community standards" },
              { title: "Recommendations", desc: "AI-generated actionable recommendations for improvement" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Unlock Data-Driven Decisions</h2>
          <p className="text-lg text-muted-foreground">
            Transform raw data into actionable insights for better health outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/features">
              <Button size="lg" variant="outline">
                View All Features
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
