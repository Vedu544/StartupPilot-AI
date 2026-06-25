import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import { AIThinkingLoader } from "../../components/AIThinkingLoader";
import { AreaChart, ResponsiveContainer } from "../../components/Charts";
import { Cpu, DollarSign, Users, TrendingUp } from "lucide-react";

export function SimulatorPage({ user, onLogout }) {
  const [loading, setLoading] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [params, setParams] = useState({
    marketingSpend: 5000,
    pricing: "Mid",
    hiringPace: "Moderate",
    fundingPath: "Bootstrap"
  });
  const [results, setResults] = useState(null);

  const handleRun = () => {
    setLoading(true);
  };

  const handleComplete = () => {
    setLoading(false);
    setHasRun(true);

    const baseMultiplier = {
      marketingSpend: params.marketingSpend / 1000,
      pricing: { Low: 0.5, Mid: 1, Premium: 1.5 }[params.pricing],
      hiring: { Slow: 0.7, Moderate: 1, Aggressive: 1.3 }[params.hiringPace],
      funding: { Bootstrap: 0.8, "Raise Seed": 1.2, "Raise Series A": 1.5 }[params.fundingPath]
    };

    const mrr = Math.round(2000 * baseMultiplier.pricing * (1 + baseMultiplier.marketingSpend * 0.1));
    const users = Math.round(150 * baseMultiplier.pricing * (1 + baseMultiplier.marketingSpend * 0.05));
    const burn = Math.round(8000 + baseMultiplier.hiring * 3000 + baseMultiplier.marketingSpend * 500);
    const runway = Math.round(50000 / burn);

    const months = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"];

    const generateTrend = (base, growth, volatility = 0.1) => {
      return months.map((_, i) => {
        const trend = base * Math.pow(1 + growth / 100, i);
        const noise = 1 + (Math.random() - 0.5) * volatility;
        return Math.round(trend * noise);
      });
    };

    setResults({
      revenue: generateTrend(mrr, 12),
      users: generateTrend(users, 15),
      burnRate: months.map(() => burn),
      scenario: mrr > 10000 ? "High Growth" : mrr > 5000 ? "Steady Growth" : "Slow Burn",
      scenarioDesc: mrr > 10000
        ? "Your startup is on a rapid growth trajectory. Focus on maintaining quality while scaling."
        : mrr > 5000
        ? "Solid growth with healthy unit economics. Consider optimizing for profitability."
        : "Focus on finding product-market fit and improving conversion before scaling spend.",
      metrics: {
        projectedMRR: mrr * 12,
        currentMRR: mrr,
        runway,
        burnRate: burn
      }
    });
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      {loading && <AIThinkingLoader onComplete={handleComplete} />}

      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AI Startup Simulator</h1>
          <p className="text-text-muted">Model different growth scenarios and see projected outcomes</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Input Panel */}
          <Card className="md:col-span-1">
            <CardContent className="p-0">
              <h3 className="font-bold text-lg p-4 border-b border-border flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary" /> Decision Levers
              </h3>
              <div className="p-4 space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <DollarSign className="w-4 h-4 inline mr-1" /> Marketing Spend
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="500"
                    value={params.marketingSpend}
                    onChange={(e) => setParams({ ...params, marketingSpend: Number(e.target.value) })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-text-muted mt-1">
                    <span>$0</span>
                    <span className="font-medium">${params.marketingSpend.toLocaleString()}/mo</span>
                    <span>$10k</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Pricing Strategy</label>
                  <div className="flex gap-2">
                    {["Low", "Mid", "Premium"].map((p) => (
                      <button
                        key={p}
                        onClick={() => setParams({ ...params, pricing: p })}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                          params.pricing === p
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-text-muted"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Hiring Pace</label>
                  <div className="flex gap-2">
                    {["Slow", "Moderate", "Aggressive"].map((h) => (
                      <button
                        key={h}
                        onClick={() => setParams({ ...params, hiringPace: h })}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                          params.hiringPace === h
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-text-muted"
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Funding Path</label>
                  <div className="space-y-2">
                    {["Bootstrap", "Raise Seed", "Raise Series A"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setParams({ ...params, fundingPath: f })}
                        className={`w-full py-2 px-3 rounded-lg text-sm font-medium text-left transition-all ${
                          params.fundingPath === f
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-text-muted"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full" onClick={handleRun}>
                  <TrendingUp className="w-4 h-4" /> Run Simulation →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="md:col-span-2 space-y-6">
            {hasRun && results ? (
              <>
                {/* Scenario Card */}
                <Card className="p-6">
                  <CardContent className="p-0">
                    <Badge
                      variant={results.scenario === "High Growth" ? "success" : results.scenario === "Steady Growth" ? "primary" : "warning"}
                      className="mb-3"
                    >
                      {results.scenario}
                    </Badge>
                    <p className="text-text-muted">{results.scenarioDesc}</p>
                  </CardContent>
                </Card>

                {/* Chart */}
                <Card>
                  <CardContent className="p-0">
                    <h3 className="font-bold text-lg p-4 border-b border-border">12-Month Projection</h3>
                    <div className="p-4 h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={results.revenue.map((_, i) => ({
                          v: results.revenue[i],
                          label: `M${i + 1}`
                        }))} />
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <DollarSign className="w-6 h-6 text-accent mx-auto mb-2" />
                      <p className="text-2xl font-bold text-accent">${results.metrics.currentMRR.toLocaleString()}</p>
                      <p className="text-xs text-text-muted">Monthly Revenue</p>
                    </CardContent>
                  </Card>
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                      <p className="text-2xl font-bold text-primary">${results.metrics.projectedMRR.toLocaleString()}</p>
                      <p className="text-xs text-text-muted">Year-end ARR</p>
                    </CardContent>
                  </Card>
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <Users className="w-6 h-6 text-warning mx-auto mb-2" />
                      <p className="text-2xl font-bold text-warning">{results.metrics.runway}</p>
                      <p className="text-xs text-text-muted">Months Runway</p>
                    </CardContent>
                  </Card>
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <DollarSign className="w-6 h-6 text-danger mx-auto mb-2" />
                      <p className="text-2xl font-bold text-danger">${results.metrics.burnRate.toLocaleString()}</p>
                      <p className="text-xs text-text-muted">Monthly Burn</p>
                    </CardContent>
                  </Card>
                </div>
              </>
            ) : (
              <Card className="p-16">
                <div className="text-center">
                  <Cpu className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Ready to Simulate</h3>
                  <p className="text-text-muted max-w-md mx-auto">
                    Adjust the decision levers on the left and click "Run Simulation" to see projected outcomes for your startup.
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
