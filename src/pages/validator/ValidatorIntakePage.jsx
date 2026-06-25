import { useState } from "react";
import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { AIThinkingLoader } from "../../components/AIThinkingLoader";
import { Lightbulb, Users, Target, Globe, Zap } from "lucide-react";

const categories = ["SaaS", "E-commerce", "FinTech", "HealthTech", "EdTech", "AI/ML", "Marketplace", "Consumer", "B2B", "Other"];

export function ValidatorIntakePage({ user, onLogout }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    customer: "",
    problem: "",
    category: "",
    hasMVP: ""
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.description) return;
    setLoading(true);
  };

  const handleComplete = () => {
    setLoading(false);
    navigate("/validator/results/1");
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      {loading && <AIThinkingLoader onComplete={handleComplete} />}
      
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AI Startup Validator</h1>
          <p className="text-text-muted">Get a comprehensive analysis of your startup idea in seconds</p>
        </div>

        <Card className="p-8">
          <CardContent className="p-0 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Startup / Idea Name</label>
              <div className="relative">
                <Lightbulb className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="DocuFlow AI"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Describe your idea <span className="text-danger">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="An AI-powered document collaboration platform that helps remote teams stay aligned with smart summaries and automated version control..."
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-32"
              />
              <p className="text-xs text-text-muted mt-1 text-right">
                {formData.description.length} / 500
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Users className="w-4 h-4 inline mr-1" /> Target customer
              </label>
              <input
                type="text"
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                placeholder="Remote-first companies with 10-100 employees"
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Target className="w-4 h-4 inline mr-1" /> Problem it solves
              </label>
              <textarea
                value={formData.problem}
                onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                placeholder="Remote teams struggle with scattered documentation, version conflicts, and information overload..."
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-24"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Globe className="w-4 h-4 inline mr-1" /> Domain / Category
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFormData({ ...formData, category: cat })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      formData.category === cat
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-text-muted hover:bg-gray-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Zap className="w-4 h-4 inline mr-1" /> Do you have a website/MVP already?
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setFormData({ ...formData, hasMVP: "yes" })}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                    formData.hasMVP === "yes"
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <span className="font-medium">Yes</span>
                </button>
                <button
                  onClick={() => setFormData({ ...formData, hasMVP: "no" })}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                    formData.hasMVP === "no"
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <span className="font-medium">No</span>
                </button>
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleSubmit}
              disabled={!formData.name || !formData.description}
            >
              Validate My Idea →
            </Button>

            <p className="text-xs text-center text-text-muted">
              Takes ~30 seconds · Free · No signup required
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
