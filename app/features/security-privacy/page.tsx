"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Shield, Lock, Eye, CheckCircle, ArrowLeft } from "lucide-react"

export default function SecurityPrivacyPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Security & Privacy</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Enterprise-grade security with comprehensive privacy controls
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/features/security-privacy/data-protection" className="space-y-4 group cursor-pointer">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Data Protection</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Military-grade encryption for all data at rest and in transit.
                </p>
              </Link>
              <Link href="/features/security-privacy/privacy-first" className="space-y-4 group cursor-pointer">
                <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">Privacy First</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Full HIPAA, GDPR, and FERPA compliance with granular access controls.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Security Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lock, title: "Encryption", desc: "AES-256 end-to-end encryption" },
              { icon: Shield, title: "Authentication", desc: "Multi-factor authentication (MFA)" },
              { icon: Eye, title: "Monitoring", desc: "24/7 threat detection" },
              { icon: CheckCircle, title: "Compliance", desc: "SOC 2, ISO 27001 certified" },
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

      {/* Compliance */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Compliance Standards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Healthcare Compliance</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>HIPAA compliant</li>
                <li>Protected health information (PHI) safeguards</li>
                <li>Audit logging and reporting</li>
                <li>Breach notification procedures</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Data Protection</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>GDPR compliant</li>
                <li>FERPA compliant for education</li>
                <li>Data retention policies</li>
                <li>Right to be forgotten</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Controls */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Privacy Controls</h2>
          <div className="space-y-6">
            {[
              {
                title: "Granular Permissions",
                desc: "Role-based access control with customizable permissions for each user",
              },
              { title: "Data Minimization", desc: "Collect only necessary data with transparent data policies" },
              { title: "User Consent", desc: "Explicit opt-in for data collection and processing" },
              { title: "Data Portability", desc: "Export or transfer your data anytime, in standard formats" },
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
          <h2 className="text-3xl md:text-4xl font-bold">Trust Our Security</h2>
          <p className="text-lg text-muted-foreground">Your data security and privacy are our top priority.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Learn More <ArrowRight size={18} />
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
