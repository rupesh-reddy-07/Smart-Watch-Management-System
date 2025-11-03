import Link from "next/link"
import { Mail, Linkedin, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground font-bold">
                ⌚
              </div>
              <span className="font-bold text-foreground">Smart Watch</span>
            </div>
            <p className="text-sm text-muted-foreground">Empowering health and safety through smart innovation.</p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-2">
              {["Features", "How It Works", "Use Cases", "Gallery"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Community</h3>
            <ul className="space-y-2">
              {["About", "Team", "Contact", "Contribute"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-3">
              <a
                href="mailto:info@smartwatch.edu"
                className="p-2 rounded hover:bg-muted transition-colors"
                title="Email"
              >
                <Mail size={18} className="text-muted-foreground hover:text-foreground" />
              </a>
              <a href="#" className="p-2 rounded hover:bg-muted transition-colors" title="LinkedIn">
                <Linkedin size={18} className="text-muted-foreground hover:text-foreground" />
              </a>
              <a href="#" className="p-2 rounded hover:bg-muted transition-colors" title="GitHub">
                <Github size={18} className="text-muted-foreground hover:text-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; 2025 Smart Watch Management System. Community Project Initiative.
          </p>
          <div className="flex gap-4 text-xs">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Credits
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
