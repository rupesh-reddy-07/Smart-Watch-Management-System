"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Activity, Clock, AlertCircle, BarChart3, ArrowLeft } from "lucide-react"

export default function RealTimeMonitoringPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Real-time Monitoring</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Track health metrics continuously with instant alerts and comprehensive data collection
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Live Health Tracking</h3>
                <p className="text-muted-foreground">
                  Monitor heart rate, SpO2 levels, temperature, and activity metrics in real-time across all connected
                  devices.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Instant Notifications</h3>
                <p className="text-muted-foreground">
                  Receive immediate alerts when critical thresholds are breached, ensuring rapid response to health
                  emergencies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Monitoring Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Activity, title: "Heart Rate", desc: "Continuous cardiac monitoring with accuracy analysis" },
              { icon: AlertCircle, title: "Health Alerts", desc: "Smart notifications for abnormal readings" },
              { icon: Clock, title: "24/7 Tracking", desc: "Round-the-clock monitoring even during sleep" },
              { icon: BarChart3, title: "Trend Analysis", desc: "Long-term health pattern recognition" },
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

      {/* Data Collection */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Comprehensive Data Collection</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Vital Signs</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Heart Rate & Variability</li>
                <li>Blood Oxygen Levels (SpO2)</li>
                <li>Body Temperature</li>
                <li>Blood Pressure Trends</li>
                <li>Respiratory Rate</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Activity Metrics</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Step Count & Distance</li>
                <li>Calories Burned</li>
                <li>Sleep Duration & Quality</li>
                <li>Exercise Duration</li>
                <li>Movement Patterns</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Benefits</h2>
          <div className="space-y-6">
            {[
              {
                title: "Early Detection",
                desc: "Identify health issues before they become critical through continuous monitoring",
              },
              {
                title: "Personalized Care",
                desc: "Get tailored recommendations based on individual health data and trends",
              },
              { title: "Enhanced Safety", desc: "Ensure wellbeing of students, elderly, and vulnerable populations" },
              { title: "Emergency Response", desc: "Automatic alerts enable faster medical intervention when needed" },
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
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Monitoring?</h2>
          <p className="text-lg text-muted-foreground">
            Implement real-time health monitoring for your organization today.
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
