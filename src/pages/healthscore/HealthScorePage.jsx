import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import { ScoreRing } from "../../components/ScoreRing";
import { AIThinkingLoader } from "../../components/AIThinkingLoader";
import { healthScoreMockData } from "../../mock/data";
import { LineChart, ResponsiveContainer } from "../../components/Charts";
import { TrendingUp, Clock, Lightbulb, Plus } from "lucide-react";

export function HealthScorePage({ user, onLogout }) {
  const [data, setData] = useState(healthScoreMockData);
  const [loading, setLoading] = useState(false);

  const handleRecalculate = () => {
    setLoading(true);
  };

  const handleComplete = () => {
    setLoading(false);
    const variance = () => Math.floor(Math.random() * 10) - 5;
    setData((prev) => ({
      ...prev,
      currentScore: Math.min(100, Math.max(0, prev.currentScore + variance())),
      lastUpdated: "Just now",
      metrics: prev.metrics.map((m) => ({
        ...m,
        score: Math.min(100, Math.max(0, m.score + variance()))
      })),
      history: [
        ...prev.history.slice(1),
        { week: `Week ${prev.history.length + 1}`, score: prev.currentScore + variance() }
      ]
    }));
  };

  const getScoreColor = (score) => {
    if (score >= 70) return "text-accent";
    if (score >= 40) return "text-warning";
    return "text-danger";
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      {loading && <AIThinkingLoader onComplete={handleComplete} />}

      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Startup Health Score</h1>
            <p className="text-text-muted">Track your startup's vitals and identify areas for improvement</p>
          </div>
          <Button onClick={handleRecalculate}>
            <TrendingUp className="w-4 h-4" /> Recalculate Score
          </Button>
        </div>

        {/* Main Score */}
        <Card className="p-8 mb-8">
          <CardContent className="p-0 flex flex-col md:flex-row items-center gap-8">
            <ScoreRing score={data.currentScore} size={200} strokeWidth={12} />
            <div className="text-center md:text-left">
              <Badge variant={data.currentScore >= 70 ? "success" : data.currentScore >= 40 ? "warning" : "danger"} className="mb-2">
                {data.currentScore >= 70 ? "Healthy" : data.currentScore >= 40 ? "Needs Attention" : "At Risk"}
              </Badge>
              <h2 className="text-2xl font-bold mb-2">Your Startup is {data.currentScore >= 70 ? "Thriving" : data.currentScore >= 40 ? "Growing" : "Struggling"}</h2>
              <p className="text-text-muted mb-4">Last updated {data.lastUpdated}</p>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Clock className="w-4 h-4" />
                <span>Updates weekly</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Metrics Breakdown */}
          <Card>
            <CardContent className="p-0">
              <h3 className="font-bold text-lg p-4 border-b border-border">Score Breakdown</h3>
              <div className="p-4 space-y-4">
                {data.metrics.map((metric) => (
                  <div key={metric.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{metric.name}</span>
                      <span className={`font-bold ${getScoreColor(metric.score)}`}>
                        {metric.score}/100
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          metric.score >= 70 ? "bg-accent" : metric.score >= 40 ? "bg-warning" : "bg-danger"
                        }`}
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                    <p className="text-xs text-text-muted mt-1">{metric.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* History Chart */}
          <Card>
            <CardContent className="p-0">
              <h3 className="font-bold text-lg p-4 border-b border-border">Score History</h3>
              <div className="p-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.history.map((h, i) => ({ v: h.score, label: h.week }))} />
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Improvement Suggestions */}
        <Card className="mt-8">
          <CardContent className="p-0">
            <div className="p-4 border-b border-border flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-warning" />
              <h3 className="font-bold text-lg">Improvement Suggestions</h3>
            </div>
            <div className="p-4 grid md:grid-cols-3 gap-4">
              {data.suggestions.map((suggestion, i) => (
                <Card key={i} className="p-4 bg-gray-50">
                  <CardContent className="p-0">
                    <Badge variant="warning" className="mb-2">{suggestion.metric}</Badge>
                    <p className="text-sm text-text-muted mb-3">{suggestion.tip}</p>
                    <Button variant="ghost" size="sm">
                      <Plus className="w-4 h-4" /> Add to Roadmap
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
