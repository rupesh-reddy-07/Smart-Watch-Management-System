"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Lock, Shield, Eye, CheckCircle, ArrowLeft, Database, Zap, Brain } from "lucide-react"

export default function DataProtectionPage() {
  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link href="/features/security-privacy" className="inline-block">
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Data Protection</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Military-grade encryption and advanced security protocols for maximum data safety
            </p>
          </div>
        </div>
      </section>

      {/* Encryption Technology */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Encryption Standards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <Lock className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold">At-Rest Encryption</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ AES-256 encryption for all stored data</li>
                <li>✓ Hardware security modules (HSM)</li>
                <li>✓ Key rotation every 90 days</li>
                <li>✓ Secure key management system</li>
                <li>✓ Encrypted backups in geographically distributed locations</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <Zap className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold">In-Transit Encryption</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ TLS 1.3 for all connections</li>
                <li>✓ End-to-end encryption with forward secrecy</li>
                <li>✓ Certificate pinning for mobile apps</li>
                <li>✓ Protection against man-in-the-middle attacks</li>
                <li>✓ Real-time threat detection</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Data Protection Features */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Protection Mechanisms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Shield,
                title: "Multi-Layer Defense",
                desc: "Firewalls, DDoS protection, intrusion detection systems",
              },
              { icon: Database, title: "Data Isolation", desc: "Segregated databases with role-based access controls" },
              { icon: Eye, title: "Audit Trails", desc: "Complete logging of all access and modifications" },
              { icon: CheckCircle, title: "Integrity Checks", desc: "Hash verification and consistency checks" },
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

      {/* AI-Powered Threat Detection */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3">
            <Brain className="w-8 h-8 text-accent" />
            AI-Powered Threat Detection
          </h2>
          <p className="text-muted-foreground mb-8">
            Machine learning algorithms monitor for anomalies and suspicious activity 24/7
          </p>
          <div className="space-y-6">
            {[
              {
                title: "Behavioral Analysis",
                desc: "AI monitors user behavior patterns to detect unauthorized access attempts",
              },
              { title: "Anomaly Detection", desc: "Real-time detection of unusual data access or transfer patterns" },
              { title: "Predictive Security", desc: "Anticipate threats before they occur using predictive models" },
              { title: "Adaptive Protection", desc: "Security measures adapt based on threat intelligence" },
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

      {/* Compliance */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Compliance Certifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "FedRAMP", "PCI DSS", "FISMA", "FERPA"].map((cert, i) => (
              <div key={i} className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="font-semibold text-sm">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Implementation Details</h2>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Data Classification",
                desc: "All data automatically classified by sensitivity level",
              },
              {
                step: "2",
                title: "Encryption Applied",
                desc: "Appropriate encryption applied based on data classification",
              },
              { step: "3", title: "Key Management", desc: "Secure key generation and management via HSM" },
              { step: "4", title: "Continuous Monitoring", desc: "24/7 threat detection and response" },
              { step: "5", title: "Regular Audits", desc: "Quarterly security assessments and penetration testing" },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {item.step}
                </div>
                <div className="flex-1">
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
          <h2 className="text-3xl md:text-4xl font-bold">Your Data is Protected</h2>
          <p className="text-lg text-muted-foreground">Enterprise-grade encryption meets AI-powered threat detection</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Learn More <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/features/security-privacy">
              <Button size="lg" variant="outline">
                Back to Security
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
