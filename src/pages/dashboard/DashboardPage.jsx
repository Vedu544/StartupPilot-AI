import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Button } from "../../components/Button";
import { MiniScoreRing } from "../../components/ScoreRing";
import { LiveTickerStrip } from "../../components/LiveTickerStrip";
import {
  CheckCircle,
  Map,
  Presentation,
  Cpu,
  ArrowRight,
  TrendingUp,
  BookOpen,
  Wrench
} from "lucide-react";

const quickActions = [
  { icon: CheckCircle, title: "Validate New Idea", desc: "Get AI-powered validation", color: "bg-primary/10 text-primary", href: "/validator" },
  { icon: Map, title: "Generate Roadmap", desc: "Create your execution plan", color: "bg-accent/10 text-accent", href: "/roadmap" },
  { icon: Presentation, title: "Build Pitch Deck", desc: "Investor-ready presentation", color: "bg-warning/10 text-warning", href: "/pitch-deck" },
  { icon: Cpu, title: "Run Simulation", desc: "Model growth scenarios", color: "bg-blue-500/10 text-blue-500", href: "/simulator" }
];

const inProgress = [
  { title: "SaaS Analytics Idea", subtitle: "Roadmap 60% complete", progress: 60, href: "/roadmap" },
  { title: "E-commerce Store", subtitle: "Validator results ready", progress: 100, href: "/validator/results/1" },
  { title: "AI Writing Tool", subtitle: "Pitch deck in progress", progress: 40, href: "/pitch-deck" }
];

const recentNotes = [
  { id: 1, title: "Key takeaways from Notion story", tag: "Insight" },
  { id: 2, title: "Features for MVP launch", tag: "Action Item" }
];

export default function DashboardPage({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <CardContent className="p-0 flex items-center gap-4">
              <MiniScoreRing score={72} size={64} />
              <div>
                <p className="text-sm text-text-muted">Health Score</p>
                <p className="text-2xl font-bold text-accent">72/100</p>
                <p className="text-xs text-accent">↑ 5 points this week</p>
              </div>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardContent className="p-0 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center">
                <Map className="w-8 h-8 text-accent" />
              </div>
              <div>
                <p className="text-sm text-text-muted">Roadmap Progress</p>
                <p className="text-2xl font-bold">60%</p>
                <p className="text-xs text-text-muted">Phase 2 of 5</p>
              </div>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardContent className="p-0 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-text-muted">Saved Notes</p>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-text-muted">3 this week</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Card
                key={action.title}
                hover
                className="cursor-pointer p-6"
                onClick={() => navigate(action.href)}
              >
                <CardContent className="p-0">
                  <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center mb-4`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold mb-1">{action.title}</h3>
                  <p className="text-sm text-text-muted">{action.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Continue Where You Left Off */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Continue where you left off</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {inProgress.map((item) => (
              <Card
                key={item.title}
                hover
                className="cursor-pointer p-4"
                onClick={() => navigate(item.href)}
              >
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold">{item.title}</h3>
                    <ArrowRight className="w-4 h-4 text-text-muted" />
                  </div>
                  <p className="text-sm text-text-muted mb-3">{item.subtitle}</p>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Live Ticker */}
        <LiveTickerStrip />

        {/* Recommended */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-bold">Trending Stories</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => navigate("/stories")}>
                  View all →
                </Button>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer" onClick={() => navigate("/stories/1")}>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="font-bold text-primary text-sm">N</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">How Notion Became $10M ARR</p>
                    <Badge variant="success" className="mt-1">Success</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer" onClick={() => navigate("/stories/2")}>
                  <div className="w-10 h-10 rounded-lg bg-danger/10 flex items-center justify-center">
                    <span className="font-bold text-danger text-sm">Q</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">The Death of Quibi</p>
                    <Badge variant="danger" className="mt-1">Failure</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-primary" />
                  <h3 className="font-bold">Suggested Tools</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => navigate("/tools")}>
                  View all →
                </Button>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer" onClick={() => window.open("https://figma.com", "_blank")}>
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <span className="font-bold text-purple-500 text-sm">Fi</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Figma</p>
                    <p className="text-xs text-text-muted">Design & Prototype</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer" onClick={() => window.open("https://vercel.com", "_blank")}>
                  <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                    <span className="font-bold text-white text-sm">V</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Vercel</p>
                    <p className="text-xs text-text-muted">Deploy & Host</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Notes */}
        <Card>
          <CardContent className="p-0">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Recent Notes</h3>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate("/notes")}>
                View all →
              </Button>
            </div>
            <div className="p-4">
              {recentNotes.length > 0 ? (
                <div className="space-y-3">
                  {recentNotes.map((note) => (
                    <div key={note.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 cursor-pointer" onClick={() => navigate("/notes")}>
                      <div>
                        <p className="font-medium text-sm">{note.title}</p>
                        <Badge variant="primary" className="mt-1">{note.tag}</Badge>
                      </div>
                      <ArrowRight className="w-4 h-4 text-text-muted" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-text-muted py-8">No notes yet. Start capturing your learnings!</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
