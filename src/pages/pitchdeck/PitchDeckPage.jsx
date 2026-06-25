import { useState } from "react";
import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import { AIThinkingLoader } from "../../components/AIThinkingLoader";
import { pitchDeckSlides } from "../../mock/data";
import { ChevronLeft, ChevronRight, Plus, Maximize2, Download, Presentation } from "lucide-react";

const themes = [
  { name: "Violet", color: "#6D28D9" },
  { name: "Ocean", color: "#0891B2" },
  { name: "Forest", color: "#059669" }
];

export function PitchDeckIntakePage({ user, onLogout }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    problem: "",
    solution: "",
    market: "",
    business: "",
    funding: "",
    useOfFunds: "",
    theme: themes[0]
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.tagline) return;
    setLoading(true);
  };

  const handleComplete = () => {
    setLoading(false);
    navigate("/pitch-deck/1");
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      {loading && <AIThinkingLoader onComplete={handleComplete} />}

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AI Pitch Deck Generator</h1>
          <p className="text-text-muted">Create an investor-ready pitch deck in minutes</p>
        </div>

        <Card className="p-8">
          <CardContent className="p-0 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Startup Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Startup Name"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Tagline</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  placeholder="One sentence that captures your essence"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Problem Statement</label>
                <textarea
                  value={formData.problem}
                  onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                  placeholder="What problem are you solving?"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-20"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Solution</label>
                <textarea
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  placeholder="How does your product solve this problem?"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Target Market</label>
                <input
                  type="text"
                  value={formData.market}
                  onChange={(e) => setFormData({ ...formData, market: e.target.value })}
                  placeholder="e.g., SMB SaaS market"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Business Model</label>
                <input
                  type="text"
                  value={formData.business}
                  onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                  placeholder="e.g., SaaS subscription"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Funding Ask</label>
                <input
                  type="text"
                  value={formData.funding}
                  onChange={(e) => setFormData({ ...formData, funding: e.target.value })}
                  placeholder="e.g., $1.5M Seed"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Use of Funds</label>
                <input
                  type="text"
                  value={formData.useOfFunds}
                  onChange={(e) => setFormData({ ...formData, useOfFunds: e.target.value })}
                  placeholder="e.g., Product & Growth"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Theme</label>
                <div className="flex gap-3">
                  {themes.map((t) => (
                    <button
                      key={t.name}
                      onClick={() => setFormData({ ...formData, theme: t })}
                      className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                        formData.theme.name === t.name
                          ? "border-primary"
                          : "border-border"
                      }`}
                    >
                      <div
                        className="w-8 h-8 rounded-full mx-auto mb-1"
                        style={{ backgroundColor: t.color }}
                      />
                      <span className="text-sm font-medium">{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleSubmit}
              disabled={!formData.name || !formData.tagline}
            >
              Generate Pitch Deck →
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

export function PitchDeckViewPage({ user, onLogout }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState(pitchDeckSlides);
  const [presenting, setPresenting] = useState(false);

  const slide = slides[currentSlide];

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-6xl mx-auto">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
              disabled={currentSlide === 0}
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </Button>
            <span className="text-sm text-text-muted">
              Slide {currentSlide + 1} of {slides.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
              disabled={currentSlide === slides.length - 1}
            >
              Next <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm" onClick={() => setPresenting(!presenting)}>
              <Maximize2 className="w-4 h-4" /> Present
            </Button>
            <Button variant="secondary" size="sm">
              <Download className="w-4 h-4" /> Export PDF
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4" /> Add Slide
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Slide Rail */}
          <div className="md:col-span-1">
            <Card className="p-3 max-h-[600px] overflow-y-auto">
              <div className="space-y-2">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSlide(i)}
                    className={`w-full p-3 rounded-xl text-left transition-all ${
                      currentSlide === i
                        ? "bg-primary/10 ring-2 ring-primary"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-xs text-text-muted">Slide {i + 1}</span>
                    <p className="font-medium text-sm truncate">{s.title}</p>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Canvas */}
          <div className="md:col-span-3">
            <Card
              className="aspect-video flex items-center justify-center p-12"
              style={{ backgroundColor: `${slide.type === "cover" ? slide.id === 1 ? "#6D28D9" : "#FAFAFA" : "#FAFAFA"}` }}
            >
              <CardContent className="p-0 text-center w-full max-w-lg">
                {slide.type === "cover" ? (
                  <>
                    <h1 className={`text-4xl font-bold mb-4 ${slide.id === 1 ? "text-white" : ""}`}>
                      DocuFlow AI
                    </h1>
                    <p className={`text-xl ${slide.id === 1 ? "text-white/80" : "text-text-muted"}`}>
                      AI-Powered Document Collaboration
                    </p>
                  </>
                ) : (
                  <>
                    <Badge variant="primary" className="mb-4">{slide.title}</Badge>
                    <div className="space-y-4 text-left">
                      {slide.fields.map((field) => (
                        <div key={field}>
                          <label className="text-sm text-text-muted mb-1 block">{field}</label>
                          <input
                            type="text"
                            placeholder={`Enter ${field.toLowerCase()}...`}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
