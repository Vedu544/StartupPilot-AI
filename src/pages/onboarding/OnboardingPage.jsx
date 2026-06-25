import { useState } from "react";
import { useNavigate } from "../../router";
import { AuthLayout } from "../../layouts/AuthLayout";
import { Button } from "../../components/Button";
import { Card, CardContent } from "../../components/Card";
import { Stepper } from "../../components/Stepper";
import { Rocket, Target, Lightbulb, CheckCircle } from "lucide-react";

const stages = ["Just an idea", "Building MVP", "Already launched", "Scaling"];
const domains = ["SaaS", "E-commerce", "FinTech", "HealthTech", "EdTech", "AI/ML", "Marketplace", "Other"];
const needs = [
  { id: "validate", label: "Validate idea", icon: Target },
  { id: "roadmap", label: "Build roadmap", icon: Rocket },
  { id: "tools", label: "Find tools", icon: Lightbulb },
  { id: "marketing", label: "Marketing help", icon: Lightbulb },
  { id: "investors", label: "Find investors", icon: Target },
  { id: "pitch", label: "Pitch deck", icon: Rocket }
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    stage: "",
    domain: "",
    needs: [],
    description: ""
  });

  const steps = ["Stage", "Domain", "Goals", "Description"];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const toggleNeed = (id) => {
    setFormData((prev) => ({
      ...prev,
      needs: prev.needs.includes(id)
        ? prev.needs.filter((n) => n !== id)
        : [...prev.needs, id]
    }));
  };

  return (
    <AuthLayout>
      <Card className="p-8 max-w-2xl w-full">
        <CardContent className="p-0">
          <div className="mb-8">
            <Stepper steps={steps} currentStep={step} />
          </div>

          {step === 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">What stage are you at?</h2>
              <p className="text-text-muted mb-6">Select the option that best describes your current situation</p>
              <div className="grid grid-cols-2 gap-4">
                {stages.map((stage) => (
                  <button
                    key={stage}
                    onClick={() => setFormData({ ...formData, stage })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.stage === stage
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="font-medium">{stage}</span>
                    {formData.stage === stage && (
                      <CheckCircle className="w-5 h-5 text-primary float-right" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">What's your startup domain?</h2>
              <p className="text-text-muted mb-6">Choose the primary industry your startup operates in</p>
              <div className="flex flex-wrap gap-3">
                {domains.map((domain) => (
                  <button
                    key={domain}
                    onClick={() => setFormData({ ...formData, domain })}
                    className={`px-5 py-2.5 rounded-full border-2 transition-all ${
                      formData.domain === domain
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">What do you need most right now?</h2>
              <p className="text-text-muted mb-6">Select all that apply</p>
              <div className="grid grid-cols-2 gap-4">
                {needs.map((need) => (
                  <button
                    key={need.id}
                    onClick={() => toggleNeed(need.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.needs.includes(need.id)
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <need.icon className={`w-5 h-5 mb-2 ${formData.needs.includes(need.id) ? "text-primary" : "text-text-muted"}`} />
                    <span className="font-medium">{need.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">Tell us about your idea</h2>
              <p className="text-text-muted mb-6">This is optional — you can always add more details later</p>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your startup idea in a few sentences..."
                className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-40"
              />
              <button
                onClick={handleNext}
                className="text-sm text-text-muted hover:text-primary mt-2"
              >
                Skip for now →
              </button>
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 0}
            >
              Back
            </Button>
            <Button onClick={handleNext}>
              {step === steps.length - 1 ? "Get Started" : "Continue"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
