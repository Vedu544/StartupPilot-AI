import { useState } from "react";
import { useNavigate } from "../../router";
import { MarketingLayout } from "../../layouts/MarketingLayout";
import { LiveTickerStrip } from "../../components/LiveTickerStrip";
import { Button } from "../../components/Button";
import { Card, CardContent } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { ScoreRing } from "../../components/ScoreRing";
import {
  CheckCircle,
  TrendingUp,
  Target,
  Zap,
  ChevronRight,
  Star,
  ArrowRight,
  Play,
  Wrench,
  Map,
  Megaphone,
  BookOpen,
  StickyNote,
  Users,
  Presentation,
  Activity,
  Cpu
} from "lucide-react";

const features = [
  { icon: CheckCircle, title: "AI Startup Validator", desc: "Validate your idea with data-driven insights", href: "/validator" },
  { icon: Map, title: "Roadmap Generator", desc: "Get a personalized execution roadmap", href: "/roadmap", Map: true },
  { icon: Wrench, title: "Tool Recommendations", desc: "Find the best free tools for your startup", href: "/tools", Wrench: true },
  { icon: Megaphone, title: "Marketing Planner", desc: "AI-generated content and social strategies", href: "/marketing-planner" },
  { icon: BookOpen, title: "Startup Stories", desc: "Learn from real founder journeys", href: "/stories" },
  { icon: StickyNote, title: "Smart Notes", desc: "Capture and organize your learnings", href: "/notes" },
  { icon: Users, title: "Investor Discovery", desc: "Find the right investors for your stage", href: "/investors" },
  { icon: Presentation, title: "Pitch Deck Generator", desc: "Create investor-ready pitch decks", href: "/pitch-deck" },
  { icon: Activity, title: "Health Score", desc: "Track your startup's vitals", href: "/health-score" },
  { icon: Cpu, title: "Growth Simulator", desc: "Model different growth scenarios", href: "/simulator" }
];

const stats = [
  { value: "12,400+", label: "Ideas Validated" },
  { value: "3,200+", label: "Roadmaps Generated" },
  { value: "850+", label: "Pitch Decks Built" },
  { value: "4.8★", label: "Founder Rating" }
];

const testimonials = [
  {
    quote: "StartupPilot helped me validate my SaaS idea in 30 minutes instead of weeks. The detailed market analysis was incredibly valuable.",
    name: "Alex Thompson",
    role: "Founder, TechFlow"
  },
  {
    quote: "The roadmap generator saved me months of planning. I could focus on building while having a clear path forward.",
    name: "Sarah Chen",
    role: "Co-founder, DataSync"
  },
  {
    quote: "Best investment for a first-time founder. The investor discovery tool connected me with my perfect seed investor.",
    name: "Marcus Williams",
    role: "Founder, GreenOps"
  }
];

const steps = [
  { num: 1, title: "Describe your idea", desc: "Tell us about your startup concept in plain language" },
  { num: 2, title: "Get AI Validation", desc: "Receive comprehensive analysis of market fit and potential" },
  { num: 3, title: "Generate Roadmap", desc: "Get a customized execution plan with milestones" },
  { num: 4, title: "Track & Improve", desc: "Monitor your health score and simulate growth" }
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  return (
    <MarketingLayout>
      <LiveTickerStrip />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="primary" className="mb-4">
                🚀 Launching Founders' Favorite Tool
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Turn Your Idea Into a{" "}
                <span className="text-primary">Real Startup</span> — With AI
              </h1>
              <p className="text-xl text-text-muted mb-8 leading-relaxed">
                Validate ideas, generate roadmaps, build pitch decks, and track your startup's health — all in one AI-powered platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => navigate("/validator")}>
                  Validate My Idea →
                </Button>
                <Button variant="secondary" size="lg">
                  <Play className="w-5 h-5" /> Watch Demo
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-border">
                <div className="text-center mb-6">
                  <p className="text-sm text-text-muted mb-2">Your Startup Health Score</p>
                  <ScoreRing score={82} size={160} strokeWidth={10} />
                  <p className="mt-4 text-sm text-accent font-medium">Strong Potential</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Market Fit</span>
                    <span className="text-sm font-semibold text-accent">85/100</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: "85%" }} />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Execution Readiness</span>
                    <span className="text-sm font-semibold text-warning">72/100</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-warning rounded-full" style={{ width: "72%" }} />
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-12 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Build Your Startup
            </h2>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              10 AI-powered tools designed specifically for early-stage founders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                hover
                className="cursor-pointer group"
                onClick={() => navigate(feature.href)}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-text-muted text-sm mb-4">{feature.desc}</p>
                  <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-text-muted">Get from idea to execution in 4 simple steps</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="text-center relative">
                <div className="w-16 h-16 rounded-full bg-primary text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-text-muted text-sm">{step.desc}</p>
                {step.num < 4 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Validator Teaser */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Quick Idea Validator</h3>
              <p className="text-text-muted">Describe your startup idea and get an instant AI analysis</p>
            </div>
            <div className="space-y-4">
              <textarea
                placeholder="e.g., An AI-powered tool that helps small businesses automate their customer support..."
                className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-28"
              />
              <Button className="w-full" size="lg" onClick={() => navigate("/validator")}>
                Score My Idea →
              </Button>
              <p className="text-xs text-center text-text-muted">
                Takes ~30 seconds · Free · No signup required
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by First-Time Founders
            </h2>
            <p className="text-xl text-text-muted">See what founders are saying about StartupPilot</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="p-6">
                <CardContent className="p-0">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-text-muted mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-semibold text-primary">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-text-muted">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="primary" className="mb-4">Built for Founders</Badge>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            The Platform First-Time Founders Trust
          </h2>
          <p className="text-text-muted mb-8">
            Join thousands of founders who've used StartupPilot to turn their ideas into successful businesses.
          </p>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            <div className="px-6 py-3 bg-white rounded-xl border border-border">
              <span className="font-bold">Product Hunt</span>
              <span className="ml-2 text-warning">★★★★★</span>
              <span className="text-text-muted text-sm ml-1">4.8</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl border border-border">
              <span className="text-accent font-bold">▲ #1 Product</span>
              <span className="text-text-muted text-sm ml-1">of the week</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl border border-border">
              <span className="font-bold">500+</span>
              <span className="text-text-muted text-sm ml-1">5-star reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-primary-light">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start Building Your Startup Today
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Get free weekly insights on startup building, funding, and growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-6 py-4 rounded-xl text-gray-900 w-full sm:w-80 focus:ring-2 focus:ring-white"
            />
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100 whitespace-nowrap">
              Get Started Free
            </Button>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
