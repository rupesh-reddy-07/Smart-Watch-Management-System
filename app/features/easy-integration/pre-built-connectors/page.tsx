"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Cable, Package, Plug, Settings, ArrowLeft, Database, Code } from "lucide-react"

export default function PreBuiltConnectorsPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Pre-Built Connectors</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Direct connections to popular platforms and devices - ready to use out of the box
            </p>
          </div>
        </div>
      </section>

      {/* Connector Categories */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Available Connectors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <Cable className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold">Wearable Devices (20+)</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>✓ Apple Watch & Health</li>
                <li>✓ Google Fit</li>
                <li>✓ Fitbit</li>
                <li>✓ Garmin</li>
                <li>✓ Samsung Health</li>
                <li>✓ Oura Ring</li>
                <li>✓ WHOOP Band</li>
                <li>✓ Suunto</li>
                <li>✓ Polar Sports</li>
                <li>✓ And 11 more...</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <Database className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold">Enterprise Systems (15+)</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>✓ Student Info Systems</li>
                <li>✓ EHR Platforms</li>
                <li>✓ Electronic Health Records</li>
                <li>✓ CRM Systems</li>
                <li>✓ Learning Management</li>
                <li>✓ Calendar Systems</li>
                <li>✓ Email Services</li>
                <li>✓ Cloud Storage</li>
                <li>✓ Messaging Apps</li>
                <li>✓ And 6 more...</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Connector Features */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">What's Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Plug, title: "One-Click Install", desc: "Install any connector with a single click" },
              { icon: Code, title: "Auto Authentication", desc: "OAuth/API key management handled automatically" },
              { icon: Settings, title: "Data Mapping", desc: "Smart auto-mapping of data fields" },
              { icon: Package, title: "Regular Updates", desc: "Connectors updated as platforms change" },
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

      {/* Connector Management */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Easy Management</h2>
          <div className="space-y-6">
            {[
              { title: "Enable/Disable", desc: "Toggle connectors on/off without reinstalling" },
              { title: "Sync Control", desc: "Schedule automatic syncs or trigger manually" },
              { title: "Data Filtering", desc: "Choose which data fields to sync from each connector" },
              { title: "Conflict Resolution", desc: "Auto-handle duplicate data from multiple sources" },
              { title: "Error Handling", desc: "Automatic retry logic for failed connections" },
              { title: "Activity Logs", desc: "Full audit trail of all connector activities" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-4 rounded-lg bg-card border border-border">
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

      {/* Integration Performance */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Performance Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { metric: "Sync Speed", value: "<5s" },
              { metric: "Success Rate", value: "99.8%" },
              { metric: "Data Accuracy", value: "100%" },
              { metric: "Uptime SLA", value: "99.99%" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-xs text-muted-foreground mb-1">{item.metric}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Connectors */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Need Something Else?</h2>
          <div className="space-y-6">
            {[
              { title: "Custom Connector Development", desc: "We can build custom connectors for your specific needs" },
              { title: "API Access", desc: "Full REST API for building your own integrations" },
              { title: "Webhook Support", desc: "Real-time event notifications via webhooks" },
              { title: "SDK Libraries", desc: "Pre-built SDKs for Python, JavaScript, Go, and Java" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-4 rounded-lg bg-card border border-border">
                <Code className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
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
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Connect Everything</h2>
          <p className="text-lg text-muted-foreground">35+ connectors ready to use right now</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Explore Connectors <ArrowRight size={18} />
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
