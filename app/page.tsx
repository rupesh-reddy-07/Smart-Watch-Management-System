import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Smart Watch Management System</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Empowering health, safety, and real-time connectivity through smart innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/features">
                <Button size="lg" className="gap-2">
                  Learn More
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 md:p-12 flex items-center justify-center min-h-80 overflow-hidden">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/smart%20watch%20img-IidhfOXURJ7b1xAXZgTi63R07KostX.png"
              alt="Smart Watch Management System - Real-time health monitoring with analytics, SOS alerts, location tracking, and performance insights"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                label: "Real-time Monitoring",
                desc: "Track health metrics continuously",
                href: "/features/real-time-monitoring",
              },
              {
                label: "Community Driven",
                desc: "Built for educational institutions",
                href: "/features/community-driven",
              },
              {
                label: "Open Innovation",
                desc: "Endless possibilities and scalability",
                href: "/features/open-innovation",
              },
            ].map((item, i) => (
              <Link key={i} href={item.href}>
                <div className="text-center space-y-2 cursor-pointer hover:opacity-80 transition-opacity">
                  <h3 className="font-semibold text-lg text-foreground">{item.label}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Our System?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Real-time data syncing and instant notifications for critical alerts",
                href: "/features/lightning-fast",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                desc: "Enterprise-grade security with comprehensive privacy controls",
                href: "/features/security-privacy",
              },
              {
                icon: TrendingUp,
                title: "Data Insights",
                desc: "Advanced analytics for health trends and activity patterns",
                href: "/features/data-insights",
              },
              {
                icon: Shield,
                title: "Easy Integration",
                desc: "Seamlessly connect with existing systems and devices",
                href: "/features/easy-integration",
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <Link key={i} href={item.href}>
                  <div className="p-6 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors cursor-pointer">
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground">
            Explore our comprehensive system or contact us to learn how we can support your health and safety
            initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/features">
              <Button>Explore Features</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
