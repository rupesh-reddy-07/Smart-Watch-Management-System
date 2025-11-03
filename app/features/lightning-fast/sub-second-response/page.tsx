"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Zap, Gauge, Server, Shield, TrendingUp, Database, Cpu, Network } from "lucide-react"

export default function SubSecondResponsePage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Sub-Second Response</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Lightning-fast data synchronization with millisecond-level latency across all devices
            </p>
            <div className="inline-block bg-primary/20 border border-primary/50 rounded-full px-4 py-2 text-sm font-semibold text-primary">
              &lt;100ms Guaranteed Latency
            </div>
          </div>
        </div>
      </section>

      {/* Core Technology */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">AI-Powered Response Engine</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <Cpu className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Predictive Processing</h3>
              <p className="text-muted-foreground">
                Machine learning algorithms predict data requests and pre-process them before queries arrive, reducing
                response time to sub-100ms.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <Database className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Intelligent Caching</h3>
              <p className="text-muted-foreground">
                Multi-tier caching with AI-driven cache invalidation ensures frequently accessed data is always
                available at edge servers.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <Network className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Distributed Architecture</h3>
              <p className="text-muted-foreground">
                Global edge network with intelligent routing delivers content from the nearest server, minimizing
                network latency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Breakdown */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Performance Breakdown</h2>
          <div className="space-y-6">
            {[
              { metric: "Database Query", time: "10-15ms", desc: "Optimized indexing and query planning" },
              { metric: "Network Transfer", time: "20-30ms", desc: "Global CDN optimization" },
              { metric: "API Processing", time: "15-20ms", desc: "Lightweight microservices" },
              { metric: "Data Serialization", time: "10-15ms", desc: "Optimized binary protocols" },
              { metric: "Client Rendering", time: "20-25ms", desc: "Efficient UI updates" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card/50">
                <div className="flex-1">
                  <h3 className="font-semibold">{item.metric}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                <div className="text-2xl font-bold text-primary">{item.time}</div>
              </div>
            ))}
            <div className="mt-8 p-6 rounded-lg bg-primary/10 border border-primary/50">
              <p className="text-center">
                <span className="text-3xl font-bold text-primary">TOTAL RESPONSE TIME: &lt;100ms</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Technology Stack */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Advanced AI Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <div className="flex items-center gap-3">
                <Gauge className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">Real-Time Analytics Engine</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground ml-9">
                <li>• Continuous performance monitoring</li>
                <li>• Anomaly detection using neural networks</li>
                <li>• Automatic bottleneck identification</li>
                <li>• Self-healing optimization</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">Adaptive Load Balancing</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground ml-9">
                <li>• ML-driven request routing</li>
                <li>• Predictive traffic allocation</li>
                <li>• Dynamic resource scaling</li>
                <li>• Zero downtime deployment</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <div className="flex items-center gap-3">
                <Server className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">Edge Computing</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground ml-9">
                <li>• Distributed processing nodes</li>
                <li>• Local data processing</li>
                <li>• Reduced bandwidth usage</li>
                <li>• Lower latency guarantee</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">Predictive Optimization</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground ml-9">
                <li>• Forecasting data patterns</li>
                <li>• Pre-computation of results</li>
                <li>• Cache warming strategies</li>
                <li>• Proactive scaling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Impact */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Real-World Impact</h2>
          <div className="space-y-6">
            {[
              { scenario: "Emergency Response", impact: "Every ms saves lives - immediate critical alert delivery" },
              { scenario: "Student Health Monitoring", impact: "Real-time vitals tracking prevents health crises" },
              { scenario: "Elderly Care", impact: "Instant fall detection and emergency notifications" },
              { scenario: "Hospital Operations", impact: "Seamless patient data access for medical staff" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border-l-4 border-primary bg-card">
                <h3 className="font-semibold text-lg mb-2">{item.scenario}</h3>
                <p className="text-muted-foreground">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmarks */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Performance Benchmarks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-lg border border-border bg-card text-center">
              <Gauge className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold text-primary mb-2">99.99%</p>
              <p className="text-muted-foreground">Latency Consistency</p>
              <p className="text-xs text-muted-foreground mt-2">Sub-100ms guaranteed response</p>
            </div>
            <div className="p-8 rounded-lg border border-border bg-card text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold text-primary mb-2">10K+</p>
              <p className="text-muted-foreground">Transactions Per Second</p>
              <p className="text-xs text-muted-foreground mt-2">Tested under peak load</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Experience Sub-Second Response</h2>
          <p className="text-lg text-muted-foreground">Join organizations that demand lightning-fast performance.</p>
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
