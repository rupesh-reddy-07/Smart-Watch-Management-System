"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, TrendingUp, Brain, BarChart3, Zap, ArrowLeft, LineChart, AlertCircle } from "lucide-react"

export default function PredictiveAnalyticsPage() {
  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link href="/features/data-insights" className="inline-block">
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
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Predictive Analytics</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              AI-powered predictions to anticipate health trends before they become critical
            </p>
          </div>
        </div>
      </section>

      {/* ML Models */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-b border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <Brain className="w-8 h-8 text-accent" />
            Advanced AI/ML Models
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Neural Networks</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ Deep learning architectures</li>
                <li>✓ LSTM for time-series data</li>
                <li>✓ Multi-layer perceptrons</li>
                <li>✓ Real-time inference capability</li>
                <li>✓ &gt;95% accuracy on test data</li>
              </ul>
            </div>
            <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold">Ensemble Methods</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>✓ Gradient boosting models</li>
                <li>✓ Random forests</li>
                <li>✓ Support vector machines</li>
                <li>✓ Hybrid approaches</li>
                <li>✓ Continuous model improvement</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Prediction Capabilities */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Prediction Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: AlertCircle, title: "Health Alerts", desc: "Predict anomalies 7-14 days in advance" },
              { icon: TrendingUp, title: "Trend Forecasting", desc: "Project health metrics over 30/60/90 days" },
              { icon: BarChart3, title: "Risk Scoring", desc: "AI-powered risk assessment scores" },
              { icon: LineChart, title: "Pattern Analysis", desc: "Identify behavioral and health patterns" },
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

      {/* Use Cases */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-primary/5 border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Real-World Applications</h2>
          <div className="space-y-6">
            {[
              { title: "Fall Risk Detection", desc: "Predict fall risk in elderly users 2-3 weeks in advance" },
              { title: "Cardiac Anomalies", desc: "Early detection of irregular heart patterns" },
              { title: "Sleep Quality Issues", desc: "Identify sleep disorders before symptoms worsen" },
              { title: "Activity Decline", desc: "Alert caregivers to unusual activity patterns" },
              { title: "Stress Levels", desc: "Predict stress-induced health impacts" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-4 rounded-lg bg-card border border-border">
                <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Algorithm Details */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Technical Implementation</h2>
          <div className="space-y-6">
            {[
              { step: "1", title: "Data Collection", desc: "Real-time collection from wearables and sensors" },
              { step: "2", title: "Feature Engineering", desc: "Extract relevant signals from raw data streams" },
              { step: "3", title: "Model Training", desc: "Continuous training on historical patterns" },
              { step: "4", title: "Validation", desc: "Cross-validation and backtesting on test data" },
              { step: "5", title: "Deployment", desc: "Real-time predictions on edge devices" },
              { step: "6", title: "Feedback Loop", desc: "Continuous improvement from actual outcomes" },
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

      {/* Performance Metrics */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Model Performance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { metric: "Accuracy", value: "96.2%" },
              { metric: "Sensitivity", value: "94.8%" },
              { metric: "Specificity", value: "97.1%" },
              { metric: "AUC-ROC", value: "0.982" },
              { metric: "Precision", value: "95.3%" },
              { metric: "F1 Score", value: "0.951" },
              { metric: "Response Time", value: "<100ms" },
              { metric: "Uptime", value: "99.99%" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-xs text-muted-foreground mb-1">{item.metric}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Predict and Prevent</h2>
          <p className="text-lg text-muted-foreground">Anticipate health issues before they become critical</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/features/data-insights">
              <Button size="lg" variant="outline">
                Back to Data Insights
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
