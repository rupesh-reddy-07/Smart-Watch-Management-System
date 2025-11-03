"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact & Support</h1>
          <p className="text-xl text-muted-foreground">
            Have questions or feedback? We'd love to hear from you. Reach out to us directly or check our FAQs.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-3xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Mail,
                title: "Email",
                detail: "info@smartwatch.edu",
                desc: "For general inquiries",
              },
              {
                icon: Phone,
                title: "Phone",
                detail: "+1 (555) 123-4567",
                desc: "Available 9 AM - 5 PM EST",
              },
              {
                icon: MapPin,
                title: "Office",
                detail: "University Campus",
                desc: "Dept. of Computer Science",
              },
            ].map((contact, i) => {
              const Icon = contact.icon
              return (
                <div key={i} className="text-center">
                  <Icon className="w-10 h-10 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-1">{contact.title}</h3>
                  <p className="text-primary font-medium mb-1">{contact.detail}</p>
                  <p className="text-muted-foreground text-sm">{contact.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Send us a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-6 bg-background border border-border rounded-lg p-8">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Tell us how we can help..."
              />
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full gap-2" disabled={submitted}>
              <Send size={18} />
              {submitted ? "Message Sent!" : "Send Message"}
            </Button>
          </form>

          {submitted && (
            <div className="mt-4 p-4 rounded-lg border border-accent bg-accent/10 text-accent text-center text-sm">
              Thank you for your message. We'll get back to you soon!
            </div>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "What is the Smart Watch Management System?",
                a: "A comprehensive platform for monitoring health metrics, ensuring safety, and managing smartwatch devices with real-time analytics and reporting capabilities.",
              },
              {
                q: "Is the system open-source?",
                a: "Yes! The project is community-driven with code available on GitHub. We welcome contributions and collaborative development.",
              },
              {
                q: "What devices are supported?",
                a: "Currently supports major smartwatch platforms. Integration with additional devices is ongoing. Check our documentation for the latest supported models.",
              },
              {
                q: "How is user data protected?",
                a: "We implement end-to-end encryption, comply with HIPAA and GDPR regulations, and give users complete control over their data.",
              },
              {
                q: "Can I integrate with existing systems?",
                a: "Yes, our API enables integration with electronic health records, emergency services, and other healthcare systems. See our API documentation.",
              },
              {
                q: "How can I contribute to the project?",
                a: "Visit our GitHub repository and follow the contribution guidelines. We welcome developers, designers, researchers, and other specialists.",
              },
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-semibold text-lg mb-3 text-primary">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Resources */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Support Resources</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Documentation", desc: "Comprehensive guides and API reference" },
              { title: "GitHub Issues", desc: "Report bugs and request features" },
              { title: "Community Forum", desc: "Connect with other users and developers" },
              { title: "Video Tutorials", desc: "Step-by-step setup and usage guides" },
            ].map((resource, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-border bg-background hover:bg-card transition-colors cursor-pointer"
              >
                <h3 className="font-semibold text-lg mb-2">{resource.title}</h3>
                <p className="text-muted-foreground">{resource.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
