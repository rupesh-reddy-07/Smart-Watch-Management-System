"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Zap, Code, Layers, Lightbulb, ArrowLeft } from "lucide-react"

export default function OpenInnovationPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Open Innovation</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Endless possibilities with scalable architecture and extensible API
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Scalable Architecture</h3>
                <p className="text-muted-foreground">
                  Built to grow with your organization, from single campus to multiple institutions.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Developer Friendly</h3>
                <p className="text-muted-foreground">
                  Comprehensive APIs and documentation for custom integrations and extensions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Pillars */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Innovation Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code, title: "Open API", desc: "RESTful APIs for seamless integrations" },
              { icon: Layers, title: "Modular Design", desc: "Plug-and-play components and modules" },
              { icon: Zap, title: "Performance", desc: "Optimized for speed and reliability" },
              { icon: Lightbulb, title: "Innovation Lab", desc: "Continuous research and development" },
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

      {/* Extensibility */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Extensible Platform</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Custom Integrations</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Third-party wearable devices</li>
                <li>Health monitoring systems</li>
                <li>Student information systems</li>
                <li>Emergency management systems</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Developer Resources</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Complete API documentation</li>
                <li>SDK for multiple languages</li>
                <li>Sample code and tutorials</li>
                <li>Developer support community</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Future Roadmap</h2>
          <div className="space-y-6">
            {[
              { title: "AI-Powered Analytics", desc: "Machine learning models for predictive health insights" },
              { title: "IoT Ecosystem", desc: "Support for emerging wearable technologies and devices" },
              { title: "Blockchain Integration", desc: "Secure data verification and transparency" },
              { title: "Mobile Apps", desc: "Native iOS and Android applications" },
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
          <h2 className="text-3xl md:text-4xl font-bold">Innovate With Us</h2>
          <p className="text-lg text-muted-foreground">Explore the possibilities of our open, scalable platform.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Start Building <ArrowRight size={18} />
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
