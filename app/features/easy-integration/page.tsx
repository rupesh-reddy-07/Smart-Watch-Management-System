"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Plug, Cable, Package, Zap, ArrowLeft } from "lucide-react"

export default function EasyIntegrationPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Easy Integration</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Seamlessly connect with existing systems and devices
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/features/easy-integration/zero-hassle-setup" className="space-y-4 group cursor-pointer">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Zero Hassle Setup</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Get up and running in minutes with our straightforward integration process.
                </p>
              </Link>
              <Link href="/features/easy-integration/pre-built-connectors" className="space-y-4 group cursor-pointer">
                <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">Pre-built Connectors</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Direct connections to popular platforms and devices out of the box.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Types */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Integration Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Cable, title: "Wearables", desc: "Support for major smartwatch brands" },
              { icon: Plug, title: "APIs", desc: "RESTful and webhooks integration" },
              { icon: Package, title: "SDKs", desc: "Pre-built libraries for developers" },
              { icon: Zap, title: "Plugins", desc: "Easy-to-install platform plugins" },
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

      {/* Supported Systems */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Supported Integrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Wearable Devices</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Apple Watch and Health</li>
                <li>Google Fit</li>
                <li>Fitbit and Garmin</li>
                <li>Suunto and Polar</li>
                <li>WHOOP and Oura</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Enterprise Systems</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Student Information Systems</li>
                <li>EHR and Medical Records</li>
                <li>CRM platforms</li>
                <li>Learning Management Systems</li>
                <li>Emergency Response Systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Experience */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Developer-Friendly</h2>
          <div className="space-y-6">
            {[
              { title: "Comprehensive Documentation", desc: "Complete API docs with examples for all endpoints" },
              { title: "SDKs Available", desc: "Ready-to-use libraries for Python, JavaScript, Go, and more" },
              { title: "Sandbox Environment", desc: "Test your integrations safely before production" },
              { title: "Developer Support", desc: "Active community and dedicated support channels" },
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
          <h2 className="text-3xl md:text-4xl font-bold">Start Integrating Today</h2>
          <p className="text-lg text-muted-foreground">Connect your existing systems and unlock new possibilities.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Get API Access <ArrowRight size={18} />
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
