"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, Share2, BookOpen, Globe, ArrowLeft } from "lucide-react"

export default function CommunityDrivenPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Community Driven</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Built for educational institutions with collaborative features and community engagement
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Educational Focus</h3>
                <p className="text-muted-foreground">
                  Designed specifically for schools and universities to manage student health and wellness programs.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Community Engagement</h3>
                <p className="text-muted-foreground">
                  Foster collaboration between students, educators, parents, and health professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Community Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: "Student Groups", desc: "Organize and manage student health programs" },
              { icon: Share2, title: "Knowledge Sharing", desc: "Share health tips and wellness resources" },
              { icon: BookOpen, title: "Educational Content", desc: "Access curated health education materials" },
              { icon: Globe, title: "Global Community", desc: "Connect with institutions worldwide" },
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

      {/* Collaboration */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Collaborative Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">For Educators</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Monitor student wellness trends</li>
                <li>Plan health initiatives</li>
                <li>Track program effectiveness</li>
                <li>Generate compliance reports</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">For Students</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Learn about personal health</li>
                <li>Access wellness resources</li>
                <li>Participate in challenges</li>
                <li>Connect with peers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Community Impact</h2>
          <div className="space-y-6">
            {[
              {
                title: "Foster Wellness Culture",
                desc: "Create a health-conscious environment where wellness is prioritized",
              },
              { title: "Peer Support", desc: "Enable students to support each other in their health journeys" },
              {
                title: "Institutional Accountability",
                desc: "Meet regulatory requirements for student health and safety",
              },
              {
                title: "Data-Driven Programs",
                desc: "Design health initiatives based on community-wide data insights",
              },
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
          <h2 className="text-3xl md:text-4xl font-bold">Build Your Community Today</h2>
          <p className="text-lg text-muted-foreground">
            Join the growing network of educational institutions using our community-driven platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Join Us <ArrowRight size={18} />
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
