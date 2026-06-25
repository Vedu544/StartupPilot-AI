import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Button } from "../../components/Button";
import { toolsData } from "../../mock/data";
import { Star, ExternalLink, Search, Bookmark } from "lucide-react";

const categories = ["All", "Development", "Design", "Productivity", "Analytics", "AI Tools"];

export function ToolsPage({ user, onLogout }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedTools, setSavedTools] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  const filteredTools = toolsData.filter((tool) => {
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSaved = !showSaved || savedTools.includes(tool.id);
    return matchesCategory && matchesSearch && matchesSaved;
  });

  const toggleSaved = (id) => {
    setSavedTools((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Free Tool Recommendations</h1>
          <p className="text-text-muted">Curated tools to help you build your startup without breaking the bank</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-text-muted hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={() => setShowSaved(!showSaved)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${
                showSaved
                  ? "bg-accent text-white"
                  : "bg-gray-100 text-text-muted hover:bg-gray-200"
              }`}
            >
              <Bookmark className="w-4 h-4" /> Saved
            </button>
          </div>

          <div className="relative flex-1 md:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Tool Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <Card key={tool.id} hover className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {tool.name.substring(0, 2)}
                    </div>
                    <button
                      onClick={() => toggleSaved(tool.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        savedTools.includes(tool.id)
                          ? "text-accent bg-accent/10"
                          : "text-text-muted hover:bg-gray-100"
                      }`}
                    >
                      <Bookmark className={`w-5 h-5 ${savedTools.includes(tool.id) ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <h3 className="font-bold text-lg mb-1">{tool.name}</h3>
                  <Badge variant="gray" className="mb-3">{tool.category}</Badge>
                  <p className="text-sm text-text-muted mb-4">{tool.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span className="text-sm font-medium">{tool.rating}</span>
                      <Badge variant={tool.tier === "Free" ? "success" : "warning"} className="ml-2">
                        {tool.tier}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(tool.url, "_blank")}
                    >
                      Visit → <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No tools found</h3>
            <p className="text-text-muted">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
