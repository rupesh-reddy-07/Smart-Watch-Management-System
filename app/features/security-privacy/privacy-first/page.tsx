"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, User, Lock, Eye, CheckCircle, ArrowLeft, Shield, Smartphone, Settings } from "lucide-react"

export default function PrivacyFirstPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Privacy First</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Your privacy rights respected with granular controls and full transparency
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Principles */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Core Privacy Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <User className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold">User Control</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ You own your data</li>
                <li>✓ Full export capabilities</li>
                <li>✓ Delete on demand</li>
                <li>✓ Granular consent management</li>
                <li>✓ Transparent data usage</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <Eye className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold">Transparency</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ Clear privacy policies</li>
                <li>✓ Data usage reports</li>
                <li>✓ Access logs visible to you</li>
                <li>✓ No hidden data sharing</li>
                <li>✓ Regular transparency reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Regulations */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Global Privacy Compliance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "GDPR",
                desc: "European data protection",
                features: ["Right to access", "Right to be forgotten", "Data portability", "Consent management"],
              },
              {
                title: "HIPAA",
                desc: "Healthcare privacy",
                features: ["Patient rights", "Breach notification", "Business associate agreements", "Audit controls"],
              },
              {
                title: "FERPA",
                desc: "Education privacy",
                features: ["Student records", "Parental consent", "Directory information", "Disclosure limits"],
              },
            ].map((reg, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card space-y-4">
                <h3 className="text-xl font-semibold">{reg.title}</h3>
                <p className="text-sm text-muted-foreground">{reg.desc}</p>
                <ul className="space-y-2 text-sm">
                  {reg.features.map((feature, j) => (
                    <li key={j} className="flex gap-2 items-start text-muted-foreground">
                      <CheckCircle size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Controls */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Granular Privacy Controls</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Lock, title: "Access Permissions", desc: "Control who can see what data at a granular level" },
              { icon: Smartphone, title: "Data Sharing", desc: "Choose what data can be shared with third parties" },
              { icon: Settings, title: "Privacy Settings", desc: "Customize privacy preferences for your account" },
              { icon: Shield, title: "Activity Logs", desc: "Monitor all access to your personal data" },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="p-6 rounded-lg border border-border bg-card">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Data Minimization */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Data Minimization Strategy</h2>
          <div className="space-y-6">
            {[
              { title: "Purpose Limitation", desc: "Data collected only for specified purposes" },
              { title: "Storage Limitation", desc: "Data deleted after it's no longer needed" },
              { title: "Anonymization", desc: "Data anonymized when possible for analytics" },
              { title: "Pseudo-anonymization", desc: "De-identified data for research purposes" },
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

      {/* User Rights */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Your Privacy Rights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Right to access - Know what data we hold",
              "Right to rectification - Correct inaccurate data",
              "Right to erasure - Delete your data",
              "Right to restrict processing - Limit how we use data",
              "Right to data portability - Export your data",
              "Right to object - Opt out of processing",
              "Right to lodge a complaint - Contact privacy authorities",
              "Right of explanation - Understand automated decisions",
            ].map((right, i) => (
              <div key={i} className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-sm font-medium">{right}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Privacy by Design</h2>
          <p className="text-lg text-muted-foreground">We respect your privacy at every step of the journey</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Contact Us <ArrowRight size={18} />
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
