import { Users, AlertCircle, Activity, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Admin & Management Panel</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive dashboard for device management, performance tracking, user oversight, and system analytics.
          </p>
        </div>
      </section>

      {/* Dashboard Stats */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8">Key Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Users, label: "Active Users", value: "12,847", change: "+8% this month" },
              { icon: Activity, label: "Active Devices", value: "13,902", change: "+12% this month" },
              { icon: AlertCircle, label: "Alerts Generated", value: "4,293", change: "Last 24 hours" },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="p-6 rounded-lg border border-border bg-card">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-accent mt-2">{stat.change}</p>
                    </div>
                    <Icon className="w-8 h-8 text-primary/50" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Device Management */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Device Management</h2>
            <Button>Add Device</Button>
          </div>

          <div className="space-y-4">
            {[
              { id: "WS-001", user: "John Doe", status: "Active", battery: "87%" },
              { id: "WS-002", user: "Jane Smith", status: "Active", battery: "92%" },
              { id: "WS-003", user: "Mike Johnson", status: "Inactive", battery: "15%" },
              { id: "WS-004", user: "Sarah Wilson", status: "Active", battery: "78%" },
            ].map((device, i) => (
              <div
                key={i}
                className="p-4 rounded-lg border border-border bg-background flex items-center justify-between hover:bg-card transition-colors"
              >
                <div className="flex-1">
                  <p className="font-semibold">{device.id}</p>
                  <p className="text-sm text-muted-foreground">{device.user}</p>
                </div>
                <div className="flex items-center gap-6">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${device.status === "Active" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"}`}
                  >
                    {device.status}
                  </span>
                  <span className="text-sm text-muted-foreground min-w-12">{device.battery}</span>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Data & Analytics */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold mb-8">User Data Review</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Health Metrics Overview",
                items: [
                  "Average Heart Rate: 72 bpm",
                  "Total Steps: 2.3B",
                  "Sleep Average: 7.2 hours",
                  "Calories Burned: 45M",
                ],
              },
              {
                title: "Activity Distribution",
                items: ["Sedentary: 45%", "Light Activity: 30%", "Moderate Activity: 20%", "Vigorous Activity: 5%"],
              },
              {
                title: "Alert Statistics",
                items: ["Critical Alerts: 127", "Warning Alerts: 843", "Info Alerts: 3,323", "Resolved: 98.5%"],
              },
              {
                title: "User Demographics",
                items: ["Age 18-25: 25%", "Age 26-40: 35%", "Age 41-65: 28%", "Age 65+: 12%"],
              },
            ].map((section, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-muted-foreground text-sm flex justify-between">
                      <span>{item.split(":")[0]}:</span>
                      <span className="font-medium text-foreground">{item.split(":")[1]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Privacy Controls */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold mb-8">Security & Privacy</h2>

          <div className="space-y-6">
            {[
              {
                title: "Access Control",
                desc: "Manage user roles and permissions",
                actions: ["Configure Roles", "View Audit Log"],
              },
              {
                title: "Data Encryption",
                desc: "All data encrypted in transit and at rest",
                actions: ["View Status", "Manage Keys"],
              },
              {
                title: "Privacy Compliance",
                desc: "HIPAA, GDPR, and CCPA compliant",
                actions: ["View Reports", "Settings"],
              },
              {
                title: "Backup & Recovery",
                desc: "Automated daily backups with 99.9% recovery rate",
                actions: ["View Backups", "Configure"],
              },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-background">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                  <div className="flex gap-2">
                    {item.actions.map((action, j) => (
                      <Button key={j} variant="outline" size="sm">
                        {action}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Analytics */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            Performance Analytics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold mb-4">System Health</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">API Response Time</p>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-accent" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">120ms Average</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Data Processing</p>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-11/12 bg-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">98% Efficiency</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold mb-4">Recent Activity</h3>
              <ul className="space-y-3">
                {[
                  "New user registered: Sarah Johnson",
                  "Device firmware updated: 150 devices",
                  "Critical alert resolved: Device WS-089",
                  "System backup completed successfully",
                ].map((activity, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex gap-2">
                    <span className="text-primary">→</span>
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
