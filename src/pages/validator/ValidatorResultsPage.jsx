import { useState } from "react";
import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Button } from "../../components/Button";
import { ScoreRing } from "../../components/ScoreRing";
import { Tabs } from "../../components/Tabs";
import { validatorMockData } from "../../mock/data";
import { LineChart, ResponsiveContainer } from "../../components/Charts";
import {
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Bookmark,
  ArrowRight,
  Download,
  RefreshCw
} from "lucide-react";

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "market", label: "Market Analysis" },
  { value: "competitors", label: "Competitors" },
  { value: "audience", label: "Target Audience" },
  { value: "risks", label: "Risks" },
  { value: "revenue", label: "Revenue Model" }
];

export function ValidatorResultsPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const data = validatorMockData;

  const getTierBadge = (score) => {
    if (score >= 70) return <Badge variant="success">Strong Potential</Badge>;
    if (score >= 40) return <Badge variant="warning">Needs Work</Badge>;
    return <Badge variant="danger">High Risk</Badge>;
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-5xl mx-auto">
        {/* Header Card */}
        <Card className="p-8 mb-6">
          <CardContent className="p-0">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <ScoreRing score={data.overview.score} size={180} strokeWidth={12} />
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">DocuFlow AI</h1>
                {getTierBadge(data.overview.score)}
                <p className="mt-4 text-text-muted max-w-lg">
                  {data.overview.summary}
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <Button variant="secondary" size="sm">
                    <Bookmark className="w-4 h-4" /> Save to Notes
                  </Button>
                  <Button size="sm" onClick={() => navigate("/roadmap")}>
                    Generate Roadmap → <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" /> Download PDF
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card className="mb-6">
          <Tabs tabs={tabs} defaultTab="overview" onChange={setActiveTab} />
          <div className="p-6">
            {activeTab === "overview" && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-accent" /> Strengths
                  </h3>
                  <ul className="space-y-3">
                    {data.overview.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-text-muted">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-warning" /> Areas to Improve
                  </h3>
                  <ul className="space-y-3">
                    {data.overview.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
                        <span className="text-text-muted">{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "market" && (
              <div className="space-y-8">
                <div className="grid grid-cols-3 gap-6">
                  <Card className="p-4 text-center">
                    <p className="text-sm text-text-muted mb-1">TAM</p>
                    <p className="text-2xl font-bold text-primary">{data.marketAnalysis.tam}</p>
                  </Card>
                  <Card className="p-4 text-center">
                    <p className="text-sm text-text-muted mb-1">SAM</p>
                    <p className="text-2xl font-bold text-primary">{data.marketAnalysis.sam}</p>
                  </Card>
                  <Card className="p-4 text-center">
                    <p className="text-sm text-text-muted mb-1">SOM</p>
                    <p className="text-2xl font-bold text-primary">{data.marketAnalysis.som}</p>
                  </Card>
                </div>
                <div>
                  <h3 className="font-bold mb-4">Market Growth Trend</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data.marketAnalysis.trend.map((v, i) => ({ v, i }))} />
                    </ResponsiveContainer>
                  </div>
                  <p className="text-center text-accent font-medium mt-2">
                    {data.marketAnalysis.growthRate}% YoY Growth
                  </p>
                </div>
              </div>
            )}

            {activeTab === "competitors" && (
              <div className="grid md:grid-cols-2 gap-4">
                {data.competitors.map((comp) => (
                  <Card key={comp.name} className="p-4">
                    <CardContent className="p-0 flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-lg">
                        {comp.initials}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold">{comp.name}</h3>
                        <Badge variant="gray" className="mt-1">{comp.pricing}</Badge>
                        <div className="mt-3 text-sm">
                          <p className="text-accent">✓ {comp.strength}</p>
                          <p className="text-warning">△ {comp.weakness}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "audience" && (
              <div className="grid md:grid-cols-3 gap-4">
                {data.personas.map((persona) => (
                  <Card key={persona.name} className="p-4">
                    <CardContent className="p-0 text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-3 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">{persona.name[0]}</span>
                      </div>
                      <h3 className="font-bold">{persona.name}</h3>
                      <p className="text-sm text-text-muted">{persona.age} · {persona.role}</p>
                      <div className="mt-4 text-sm text-left space-y-2">
                        <p><span className="text-warning font-medium">Pain Points:</span> {persona.painPoints}</p>
                        <p><span className="text-accent font-medium">Motivations:</span> {persona.motivations}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "risks" && (
              <div className="space-y-4">
                {data.risks.map((risk) => (
                  <Card key={risk.title} className="p-4">
                    <CardContent className="p-0 flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <AlertCircle className={`w-5 h-5 flex-shrink-0 ${
                          risk.severity === "High" ? "text-danger" :
                          risk.severity === "Medium" ? "text-warning" : "text-accent"
                        }`} />
                        <div>
                          <h3 className="font-bold">{risk.title}</h3>
                          <Badge
                            variant={
                              risk.severity === "High" ? "danger" :
                              risk.severity === "Medium" ? "warning" : "success"
                            }
                            className="mt-1"
                          >
                            {risk.severity} Risk
                          </Badge>
                        </div>
                      </div>
                      <div className="text-sm text-text-muted max-w-xs">
                        <span className="font-medium">Mitigation:</span> {risk.mitigation}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "revenue" && (
              <div className="grid md:grid-cols-3 gap-4">
                {data.revenueModels.map((model) => (
                  <Card key={model.name} className="p-4">
                    <CardContent className="p-0">
                      <h3 className="font-bold text-lg mb-3">{model.name}</h3>
                      <div className="space-y-2 text-sm">
                        <p className="text-accent">✓ {model.pros}</p>
                        <p className="text-danger">△ {model.cons}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Bottom Actions */}
        <div className="sticky bottom-4 bg-white border border-border rounded-xl p-4 shadow-lg flex justify-center gap-4">
          <Button variant="secondary">
            <Bookmark className="w-4 h-4" /> Save to Notes
          </Button>
          <Button onClick={() => navigate("/roadmap")}>
            Generate Roadmap from this idea →
          </Button>
          <Button variant="ghost">
            <RefreshCw className="w-4 h-4" /> Re-run Validation
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
