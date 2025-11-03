"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Zap, Send, Server, Gauge, ArrowLeft } from "lucide-react"

export default function LightningFastPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Lightning Fast</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Real-time data syncing and instant notifications for critical alerts
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/features/lightning-fast/sub-second-response">
                <div className="space-y-4 cursor-pointer group">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Sub-second Response</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                    Data synchronization happens in milliseconds, ensuring no delay in critical moments.
                  </p>
                  <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-semibold">Learn More</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
              <Link href="/features/lightning-fast/instant-alerts">
                <div className="space-y-4 cursor-pointer group">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Instant Alerts</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                    Push notifications delivered instantly when anomalies are detected.
                  </p>
                  <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-semibold">Learn More</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Gauge, title: "<100ms", desc: "Data sync latency" },
              { icon: Send, title: "99.99%", desc: "Uptime guarantee" },
              { icon: Server, title: "Global CDN", desc: "Content delivery" },
              { icon: Zap, title: "10K+ TPS", desc: "Transaction throughput" },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="p-6 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors text-center"
                >
                  <Icon className="w-8 h-8 text-primary mb-4 mx-auto" />
                  <p className="font-bold text-2xl text-primary mb-2">{item.title}</p>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Backend Infrastructure</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Cloud-native architecture</li>
                <li>Load balancing and auto-scaling</li>
                <li>High-performance databases</li>
                <li>WebSocket for real-time updates</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Frontend Optimization</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Progressive web app technology</li>
                <li>Client-side caching</li>
                <li>Optimized asset delivery</li>
                <li>Responsive UI rendering</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Speed Matters</h2>
          <div className="space-y-6">
            {[
              { title: "Time-Sensitive Alerts", desc: "Every millisecond counts in medical emergencies" },
              { title: "Better User Experience", desc: "Instant feedback creates intuitive, responsive interfaces" },
              { title: "Reliability", desc: "Fast systems are inherently more resilient" },
              { title: "Scalability", desc: "Speed ensures performance under heavy load" },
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
          <h2 className="text-3xl md:text-4xl font-bold">Experience Lightning-Fast Performance</h2>
          <p className="text-lg text-muted-foreground">See for yourself how speed transforms the user experience.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Request Demo <ArrowRight size={18} />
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
