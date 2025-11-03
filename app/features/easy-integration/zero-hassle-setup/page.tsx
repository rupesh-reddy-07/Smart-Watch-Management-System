"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Zap, CheckCircle, Smartphone, Cloud, ArrowLeft, Clock, Rocket } from "lucide-react"

export default function ZeroHassleSetupPage() {
  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link href="/features/easy-integration" className="inline-block">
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Zero Hassle Setup</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Get up and running in minutes with our streamlined setup process
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Quick Start in 5 Steps</h2>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Create Account",
                desc: "Sign up with email or SSO in under 2 minutes",
                time: "2 min",
              },
              { step: "2", title: "Connect Devices", desc: "Select your smartwatch or wearable device", time: "1 min" },
              {
                step: "3",
                title: "Authorize Access",
                desc: "Grant necessary permissions (shown clearly)",
                time: "<1 min",
              },
              { step: "4", title: "Verify Setup", desc: "Confirm data is syncing correctly", time: "2 min" },
              {
                step: "5",
                title: "Start Monitoring",
                desc: "Begin tracking health metrics immediately",
                time: "0 min",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start p-6 rounded-lg bg-card border border-border">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full flex-shrink-0">
                      <Clock size={14} />
                      {item.time}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 rounded-lg bg-accent/10 border border-accent/20 text-center">
            <p className="text-lg font-semibold">
              Total Setup Time: <span className="text-accent">~6 minutes</span>
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Setup is So Easy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Zap, title: "Auto-Detection", desc: "Automatically detects nearby devices and services" },
              { icon: CheckCircle, title: "Smart Guides", desc: "Step-by-step wizards for each setup phase" },
              { icon: Smartphone, title: "Mobile-First", desc: "Optimize setup experience for mobile devices" },
              { icon: Cloud, title: "Cloud Sync", desc: "Instant cloud synchronization after setup" },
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

      {/* Setup Methods */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Multiple Setup Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mobile App",
                desc: "Download our iOS/Android app for guided setup",
                features: ["In-app wizard", "Biometric auth", "Push notifications"],
              },
              {
                title: "Web Platform",
                desc: "Use our web dashboard for desktop setup",
                features: ["Full feature access", "Advanced config", "Account management"],
              },
              {
                title: "Quick Link",
                desc: "Share setup link via SMS or email",
                features: ["Share with others", "No app needed", "Instant access"],
              },
            ].map((method, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card space-y-4">
                <h3 className="text-xl font-semibold">{method.title}</h3>
                <p className="text-muted-foreground text-sm">{method.desc}</p>
                <ul className="space-y-2">
                  {method.features.map((feature, j) => (
                    <li key={j} className="text-sm flex gap-2 items-start text-muted-foreground">
                      <CheckCircle size={14} className="text-primary mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">We're Here to Help</h2>
          <div className="space-y-6">
            {[
              { title: "Live Chat Support", desc: "Real-time help from setup specialists (24/7)" },
              { title: "Video Tutorials", desc: "Step-by-step video guides for each device type" },
              { title: "Knowledge Base", desc: "Comprehensive FAQ and troubleshooting guides" },
              { title: "Email Support", desc: "Technical support team responds within 1 hour" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-4 rounded-lg bg-card border border-border">
                <Rocket className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Success Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { metric: "Setup Time", value: "<6 min" },
              { metric: "Success Rate", value: "99.2%" },
              { metric: "User Rating", value: "4.9/5" },
              { metric: "Support Tickets", value: "0.3%" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-xs text-muted-foreground mb-1">{item.metric}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Start in Minutes</h2>
          <p className="text-lg text-muted-foreground">No technical knowledge required - we make it simple</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/features/easy-integration">
              <Button size="lg" variant="outline">
                Back to Integration
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
