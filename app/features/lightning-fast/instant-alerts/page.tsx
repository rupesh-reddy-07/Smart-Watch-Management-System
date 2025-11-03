"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Send,
  Zap,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  Smartphone,
  Clock,
} from "lucide-react"

export default function InstantAlertsPage() {
  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link href="/features/lightning-fast" className="inline-block">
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Instant Alerts</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              AI-powered anomaly detection with instantaneous notifications when critical events occur
            </p>
            <div className="inline-block bg-primary/20 border border-primary/50 rounded-full px-4 py-2 text-sm font-semibold text-primary">
              Delivered in Real-Time
            </div>
          </div>
        </div>
      </section>

      {/* AI Anomaly Detection */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Intelligent Anomaly Detection</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <AlertCircle className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Neural Network Analysis</h3>
              <p className="text-muted-foreground">
                Deep learning models analyze vital signs in real-time, identifying subtle patterns that indicate health
                anomalies before they become critical.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <Send className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Multi-Channel Delivery</h3>
              <p className="text-muted-foreground">
                Push notifications, SMS, email, and in-app alerts ensure critical information reaches the right person
                through their preferred channel instantly.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <Smartphone className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Contextual Information</h3>
              <p className="text-muted-foreground">
                Each alert includes detailed context, historical trends, and recommended actions for faster
                decision-making by healthcare professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alert Types */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Alert Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Critical Alerts",
                icon: AlertCircle,
                color: "text-red-500",
                examples: ["Abnormal heart rate", "Extreme temperature", "Fall detection"],
              },
              {
                title: "Warning Alerts",
                icon: Zap,
                color: "text-orange-500",
                examples: ["Irregular patterns", "Trend changes", "Medication reminders"],
              },
              {
                title: "Informational Alerts",
                icon: MessageSquare,
                color: "text-blue-500",
                examples: ["Daily summaries", "Achievements", "Health insights"],
              },
              {
                title: "Confirmation Alerts",
                icon: CheckCircle,
                color: "text-green-500",
                examples: ["Data synced", "Action completed", "Verification success"],
              },
            ].map((cat, i) => {
              const Icon = cat.icon
              return (
                <div key={i} className="p-6 rounded-xl border border-border bg-card">
                  <Icon className={`w-10 h-10 ${cat.color} mb-4`} />
                  <h3 className="text-lg font-semibold mb-3">{cat.title}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {cat.examples.map((ex, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Alert Workflow */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Alert Processing Pipeline</h2>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: "Data Collection",
                desc: "Real-time data from smartwatch sensors",
              },
              {
                step: 2,
                title: "AI Analysis",
                desc: "Machine learning models process and analyze patterns",
              },
              {
                step: 3,
                title: "Anomaly Detection",
                desc: "Neural networks identify deviations from normal baselines",
              },
              {
                step: 4,
                title: "Risk Assessment",
                desc: "System evaluates severity and urgency level",
              },
              {
                step: 5,
                title: "Alert Generation",
                desc: "Appropriate alert type is created with context",
              },
              {
                step: 6,
                title: "Multi-Channel Delivery",
                desc: "Instant notification across all preferred channels",
              },
              {
                step: 7,
                title: "Response Tracking",
                desc: "System monitors acknowledgment and follow-up actions",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Channels */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Multi-Channel Notification System</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Push Notifications",
                desc: "Instant delivery to mobile devices",
                time: "< 50ms",
              },
              {
                title: "SMS Alerts",
                desc: "Critical alerts via text message",
                time: "< 100ms",
              },
              {
                title: "Email Notifications",
                desc: "Detailed alert reports and summaries",
                time: "< 200ms",
              },
              {
                title: "In-App Notifications",
                desc: "Real-time dashboard alerts and logs",
                time: "< 50ms",
              },
            ].map((channel, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card text-center">
                <Bell className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{channel.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{channel.desc}</p>
                <p className="text-lg font-bold text-primary">{channel.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-World Scenarios */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Real-World Scenarios</h2>
          <div className="space-y-6">
            {[
              {
                scenario: "Emergency Fall Detection",
                time: "Detection: < 100ms | Alert Delivery: < 200ms",
                impact: "Elderly care facility receives instant alert, emergency response initiated within seconds",
              },
              {
                scenario: "Abnormal Heart Rate",
                time: "Detection: < 150ms | Alert Delivery: < 250ms",
                impact: "Hospital notifies cardiologist immediately, allowing preventive intervention",
              },
              {
                scenario: "Temperature Spike",
                time: "Detection: < 120ms | Alert Delivery: < 220ms",
                impact: "Student health center alerted, student directed to medical attention promptly",
              },
              {
                scenario: "Medication Reminder",
                time: "Detection: < 200ms | Alert Delivery: < 300ms",
                impact: "Patient receives timely reminder, improving medication adherence and health outcomes",
              },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border-l-4 border-primary bg-card">
                <h3 className="font-semibold text-lg mb-2">{item.scenario}</h3>
                <p className="text-sm text-primary mb-2 flex items-center gap-2">
                  <Clock size={16} />
                  {item.time}
                </p>
                <p className="text-muted-foreground">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">System Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-lg border border-border bg-card text-center">
              <Send className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold text-primary mb-2">99.99%</p>
              <p className="text-muted-foreground">Delivery Success Rate</p>
            </div>
            <div className="p-8 rounded-lg border border-border bg-card text-center">
              <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold text-primary mb-2">&lt;250ms</p>
              <p className="text-muted-foreground">Average End-to-End Latency</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Never Miss a Critical Alert Again</h2>
          <p className="text-lg text-muted-foreground">
            Empower your organization with instant, intelligent notifications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Request Demo <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/features/lightning-fast">
              <Button size="lg" variant="outline">
                Back to Lightning Fast
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
