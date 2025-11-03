export default function Gallery() {
  const galleryItems = [
    { category: "UI Mockups", title: "Dashboard Interface", description: "User dashboard for health monitoring" },
    { category: "UI Mockups", title: "Mobile Application", description: "Responsive mobile app interface" },
    { category: "UI Mockups", title: "Admin Panel", description: "Management and analytics dashboard" },
    { category: "Smartwatch Screens", title: "Health Metrics", description: "Real-time health display" },
    { category: "Smartwatch Screens", title: "Notifications", description: "Alert and notification screen" },
    { category: "Smartwatch Screens", title: "Activity Tracking", description: "Step and activity counter" },
    { category: "Data Visualization", title: "Health Charts", description: "Historical health data graphs" },
    { category: "Data Visualization", title: "Analytics Insights", description: "Trend analysis and predictions" },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Gallery & Prototypes</h1>
          <p className="text-xl text-muted-foreground">
            Explore our UI mockups, smartwatch interfaces, and data visualization designs.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className="group rounded-lg border border-border overflow-hidden bg-card hover:border-primary/50 transition-all cursor-pointer"
              >
                {/* Image Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📱</div>
                    <p className="text-sm text-muted-foreground px-4">{item.category}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design System */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Design System</h2>

          <div className="space-y-8">
            {/* Color Palette */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Color Palette</h3>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {[
                  { name: "Primary", color: "bg-primary" },
                  { name: "Accent", color: "bg-accent" },
                  { name: "Secondary", color: "bg-secondary" },
                  { name: "Muted", color: "bg-muted" },
                  { name: "Background", color: "bg-background border border-border" },
                  { name: "Foreground", color: "bg-foreground" },
                ].map((palette, i) => (
                  <div key={i} className="text-center">
                    <div className={`h-20 rounded-lg mb-2 ${palette.color}`} />
                    <p className="text-xs text-muted-foreground">{palette.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Typography</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Display / 5XL</p>
                  <h1 className="text-5xl font-bold">Smart Watch System</h1>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Heading / 3XL</p>
                  <h2 className="text-3xl font-bold">Key Features</h2>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Body / Default</p>
                  <p className="text-base">This is the default body text used throughout the application.</p>
                </div>
              </div>
            </div>

            {/* Components */}
            <div>
              <h3 className="font-semibold text-lg mb-4">UI Components</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-border bg-card flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-primary" />
                  Card Component with icon
                </div>
                <div className="p-4 rounded-lg border-2 border-primary bg-primary/5">Active / Focused State</div>
                <div className="p-4 rounded-lg border border-border bg-muted text-muted-foreground">
                  Disabled / Inactive State
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prototype Resources */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Prototype Resources</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Figma Design Files", desc: "Complete design system and component library" },
              { title: "Wireframes", desc: "Low-fidelity user flow and interaction diagrams" },
              { title: "API Documentation", desc: "Detailed API specs for integration" },
              { title: "GitHub Repository", desc: "Open-source code and implementations" },
              { title: "Presentation Slides", desc: "Project overview and pitch materials" },
              { title: "Video Demo", desc: "System walkthrough and feature highlights" },
            ].map((resource, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-border bg-background hover:bg-card transition-colors cursor-pointer"
              >
                <h3 className="font-semibold text-lg mb-2">{resource.title}</h3>
                <p className="text-muted-foreground text-sm">{resource.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
