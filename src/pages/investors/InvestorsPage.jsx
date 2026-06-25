import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { investorsData } from "../../mock/data";
import { Users, Star, Briefcase, DollarSign, MapPin, Bookmark, ExternalLink } from "lucide-react";

const domainFilters = ["All", "SaaS", "FinTech", "HealthTech", "AI/ML", "E-commerce", "Consumer", "Developer Tools"];
const stageFilters = ["All", "Pre-seed", "Seed", "Series A", "Series B"];

export function InvestorsPage({ user, onLogout }) {
  const [domainFilter, setDomainFilter] = useState("All");
  const [stageFilter, setStageFilter] = useState("All");
  const [savedInvestors, setSavedInvestors] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  const filteredInvestors = investorsData.filter((inv) => {
    const matchesDomain = domainFilter === "All" || inv.domains.some((d) => d.toLowerCase().includes(domainFilter.toLowerCase()));
    const matchesStage = stageFilter === "All" || inv.stages.includes(stageFilter);
    const matchesSaved = !showSaved || savedInvestors.includes(inv.id);
    return matchesDomain && matchesStage && matchesSaved;
  });

  const toggleSaved = (id) => {
    setSavedInvestors((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Investor Discovery</h1>
          <p className="text-text-muted">Find the right investors for your startup at your stage</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {domainFilters.map((d) => (
              <button
                key={d}
                onClick={() => setDomainFilter(d)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  domainFilter === d ? "bg-primary text-white" : "bg-gray-100 text-text-muted hover:bg-gray-200"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {stageFilters.map((s) => (
              <button
                key={s}
                onClick={() => setStageFilter(s)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  stageFilter === s ? "bg-primary text-white" : "bg-gray-100 text-text-muted hover:bg-gray-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowSaved(!showSaved)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${
              showSaved ? "bg-accent text-white" : "bg-gray-100 text-text-muted hover:bg-gray-200"
            }`}
          >
            <Bookmark className="w-4 h-4" /> Shortlist
          </button>
        </div>

        {/* Investors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInvestors.map((investor) => (
            <Card key={investor.id} hover className="p-6">
              <CardContent className="p-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">{investor.name[0]}</span>
                  </div>
                  <button
                    onClick={() => toggleSaved(investor.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      savedInvestors.includes(investor.id)
                        ? "text-accent bg-accent/10"
                        : "text-text-muted hover:bg-gray-100"
                    }`}
                  >
                    <Star className={`w-5 h-5 ${savedInvestors.includes(investor.id) ? "fill-current" : ""}`} />
                  </button>
                </div>

                <h3 className="font-bold text-lg mb-1">{investor.name}</h3>
                <p className="text-primary text-sm mb-3">{investor.firm}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {investor.domains.map((d) => (
                    <Badge key={d} variant="gray" className="text-xs">{d}</Badge>
                  ))}
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center gap-2 text-text-muted">
                    <DollarSign className="w-4 h-4" />
                    <span>{investor.checkSize}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-muted">
                    <Briefcase className="w-4 h-4" />
                    <span>{investor.stages.join(", ")}</span>
                  </div>
                </div>

                <p className="text-sm text-text-muted mb-4 line-clamp-2">{investor.bio}</p>

                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={() => setSelectedInvestor(investor)}
                >
                  View Profile →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Investor Profile Modal */}
      <Modal
        isOpen={!!selectedInvestor}
        onClose={() => setSelectedInvestor(null)}
        title="Investor Profile"
      >
        {selectedInvestor && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">{selectedInvestor.name[0]}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{selectedInvestor.name}</h3>
                <p className="text-primary">{selectedInvestor.firm}</p>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">About</h4>
              <p className="text-text-muted">{selectedInvestor.bio}</p>
            </div>

            <div>
              <h4 className="font-medium mb-2">Investment Focus</h4>
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedInvestor.domains.map((d) => (
                  <Badge key={d} variant="primary">{d}</Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedInvestor.stages.map((s) => (
                  <Badge key={s} variant="gray">{s}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Check Size</h4>
              <p className="text-text-muted">{selectedInvestor.checkSize}</p>
            </div>

            <div>
              <h4 className="font-medium mb-2">Portfolio Companies</h4>
              <div className="flex flex-wrap gap-2">
                {["Duolingo", "Figma", "Notion", "Linear"].map((c) => (
                  <Badge key={c} variant="gray">{c}</Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant={savedInvestors.includes(selectedInvestor.id) ? "primary" : "secondary"}
                onClick={() => toggleSaved(selectedInvestor.id)}
              >
                <Bookmark className="w-4 h-4" />
                {savedInvestors.includes(selectedInvestor.id) ? "Saved" : "Save to Shortlist"}
              </Button>
              <Button>
                <ExternalLink className="w-4 h-4" /> Contact
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
