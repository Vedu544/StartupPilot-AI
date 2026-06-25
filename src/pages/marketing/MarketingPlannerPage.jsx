import { useState } from "react";
import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import { Tabs } from "../../components/Tabs";
import { AIThinkingLoader } from "../../components/AIThinkingLoader";
import { marketingPlanMockData } from "../../mock/data";
import { Megaphone, Target, DollarSign } from "lucide-react";

const budgets = ["None", "Low (<$500)", "Medium ($500-$2k)", "High ($2k+)"];
const goals = ["Brand awareness", "Lead generation", "Sales", "Community building"];
const channels = ["Instagram", "LinkedIn", "TikTok", "SEO/Blog", "Email", "YouTube", "Twitter"];

export function MarketingPlannerIntakePage({ user, onLogout }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    audience: "",
    budget: "",
    goal: "",
    channels: []
  });

  const toggleChannel = (ch) => {
    setFormData((prev) => ({
      ...prev,
      channels: prev.channels.includes(ch)
        ? prev.channels.filter((c) => c !== ch)
        : [...prev.channels, ch]
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.audience) return;
    setLoading(true);
  };

  const handleComplete = () => {
    setLoading(false);
    navigate("/marketing-planner/1");
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      {loading && <AIThinkingLoader onComplete={handleComplete} />}

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AI Marketing Planner</h1>
          <p className="text-text-muted">Get a personalized content and social media strategy</p>
        </div>

        <Card className="p-8">
          <CardContent className="p-0 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                <Megaphone className="w-4 h-4 inline mr-1" /> Product / Startup Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="My Amazing Product"
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Target className="w-4 h-4 inline mr-1" /> Target Audience
              </label>
              <textarea
                value={formData.audience}
                onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                placeholder="Describe your ideal customer: demographics, interests, pain points..."
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-24"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" /> Marketing Budget
              </label>
              <div className="flex flex-wrap gap-3">
                {budgets.map((b) => (
                  <button
                    key={b}
                    onClick={() => setFormData({ ...formData, budget: b })}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${
                      formData.budget === b
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Primary Goal</label>
              <div className="flex flex-wrap gap-3">
                {goals.map((g) => (
                  <button
                    key={g}
                    onClick={() => setFormData({ ...formData, goal: g })}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${
                      formData.goal === g
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Channels</label>
              <div className="flex flex-wrap gap-3">
                {channels.map((ch) => (
                  <button
                    key={ch}
                    onClick={() => toggleChannel(ch)}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${
                      formData.channels.includes(ch)
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleSubmit}
              disabled={!formData.name || !formData.audience}
            >
              Generate Marketing Plan →
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

const tabs = [
  { value: "content", label: "Content Ideas" },
  { value: "social", label: "Social Strategy" },
  { value: "seo", label: "SEO Suggestions" }
];

export function MarketingPlanResultsPage({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("content");
  const data = marketingPlanMockData;

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">DocuFlow AI — Marketing Plan</h1>
          <p className="text-text-muted">Your personalized marketing strategy for early-stage SaaS</p>
        </div>

        <Card className="mb-6">
          <Tabs tabs={tabs} defaultTab="content" onChange={setActiveTab} />
          <div className="p-6">
            {activeTab === "content" && (
              <div className="grid md:grid-cols-2 gap-4">
                {data.contentIdeas.map((idea, i) => (
                  <Card key={i} className="p-4">
                    <CardContent className="p-0">
                      <div className="flex items-start justify-between mb-3">
                        <Badge variant="primary">{idea.format}</Badge>
                        <span className="text-xs text-text-muted">for {idea.audience}</span>
                      </div>
                      <p className="font-medium">"{idea.hook}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "social" && (
              <div className="space-y-6">
                {Object.entries(data.socialStrategy).map(([platform, strategy]) => (
                  <Card key={platform} className="p-4">
                    <CardContent className="p-0">
                      <h3 className="font-bold text-lg mb-3 capitalize">{platform}</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-text-muted mb-1">Posting Frequency</p>
                          <p className="font-medium">{strategy.frequency}</p>
                        </div>
                        <div>
                          <p className="text-sm text-text-muted mb-1">Tone of Voice</p>
                          <p className="font-medium">{strategy.tone}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-sm text-text-muted mb-2">Content Pillars</p>
                          <div className="flex flex-wrap gap-2">
                            {strategy.pillars.map((p) => (
                              <Badge key={p} variant="gray">{p}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "seo" && (
              <div className="space-y-6">
                <h3 className="font-bold">Keyword Clusters</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-text-muted">Keyword</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-text-muted">Intent</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-text-muted">Difficulty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.seoKeywords.map((kw, i) => (
                        <tr key={i} className="border-t border-border">
                          <td className="px-4 py-3 font-medium">{kw.keyword}</td>
                          <td className="px-4 py-3 text-text-muted">{kw.intent}</td>
                          <td className="px-4 py-3">
                            <Badge variant={kw.difficulty === "High" ? "warning" : kw.difficulty === "Medium" ? "primary" : "success"}>
                              {kw.difficulty}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </Card>

        <div className="flex justify-center gap-4">
          <Button variant="secondary">Save Plan</Button>
          <Button>Add Tasks to Roadmap</Button>
        </div>
      </div>
    </AppLayout>
  );
}
