import { useState } from "react";
import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { AIThinkingLoader } from "../../components/AIThinkingLoader";
import { Rocket, Clock, DollarSign } from "lucide-react";

const stages = ["Just an idea", "Building MVP", "Already launched", "Scaling"];
const timelines = ["3 months", "6 months", "1 year", "2 years"];
const budgets = [
  { label: "Bootstrapped", desc: "$0 budget" },
  { label: "Under $5k", desc: "Minimal investment" },
  { label: "$5k - $50k", desc: "Moderate budget" },
  { label: "$50k+", desc: "Well-funded" }
];

export function RoadmapIntakePage({ user, onLogout }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    stage: "",
    timeline: "",
    budget: ""
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.stage || !formData.timeline) return;
    setLoading(true);
  };

  const handleComplete = () => {
    setLoading(false);
    navigate("/roadmap/1");
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      {loading && <AIThinkingLoader onComplete={handleComplete} />}

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AI Roadmap Generator</h1>
          <p className="text-text-muted">Get a personalized execution roadmap for your startup</p>
        </div>

        <Card className="p-8">
          <CardContent className="p-0 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                <Rocket className="w-4 h-4 inline mr-1" /> Startup Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="My Amazing Startup"
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Current Stage</label>
              <div className="grid grid-cols-2 gap-3">
                {stages.map((stage) => (
                  <button
                    key={stage}
                    onClick={() => setFormData({ ...formData, stage })}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      formData.stage === stage
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="font-medium text-sm">{stage}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Clock className="w-4 h-4 inline mr-1" /> Timeline Goal
              </label>
              <div className="flex flex-wrap gap-3">
                {timelines.map((tl) => (
                  <button
                    key={tl}
                    onClick={() => setFormData({ ...formData, timeline: tl })}
                    className={`px-5 py-2.5 rounded-full border-2 transition-all ${
                      formData.timeline === tl
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {tl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" /> Available Budget
              </label>
              <div className="grid grid-cols-2 gap-3">
                {budgets.map((b) => (
                  <button
                    key={b.label}
                    onClick={() => setFormData({ ...formData, budget: b.label })}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      formData.budget === b.label
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="font-medium text-sm">{b.label}</span>
                    <p className="text-xs text-text-muted">{b.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleSubmit}
              disabled={!formData.name || !formData.stage || !formData.timeline}
            >
              Generate My Roadmap →
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
