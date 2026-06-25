import { useState } from "react";
import { useNavigate } from "../../router";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Button } from "../../components/Button";
import { storiesData } from "../../mock/data";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

const outcomeFilters = ["All", "Success", "Failure", "Pivot"];
const categoryFilters = ["All", "SaaS", "E-commerce", "FinTech", "HealthTech", "Media"];

export function StoriesListPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [outcomeFilter, setOutcomeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredStories = storiesData.filter((story) => {
    const matchesOutcome = outcomeFilter === "All" || story.outcome === outcomeFilter.toLowerCase();
    const matchesCategory = categoryFilter === "All" || story.category === categoryFilter;
    return matchesOutcome && matchesCategory;
  });

  const getOutcomeBadge = (outcome) => {
    switch (outcome) {
      case "success":
        return <Badge variant="success">Success ✅</Badge>;
      case "failure":
        return <Badge variant="danger">Failure ❌</Badge>;
      case "pivot":
        return <Badge variant="warning">Pivot 🔄</Badge>;
      default:
        return null;
    }
  };

  const featuredStory = filteredStories[0];
  const restStories = filteredStories.slice(1);

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Startup Stories</h1>
          <p className="text-text-muted">Learn from real founder journeys — successes and failures</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex gap-2">
            {outcomeFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setOutcomeFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  outcomeFilter === filter
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-text-muted hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {categoryFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setCategoryFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  categoryFilter === filter
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-text-muted hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Story */}
        {featuredStory && (
          <Card
            hover
            className="cursor-pointer mb-8 overflow-hidden"
            onClick={() => navigate(`/stories/${featuredStory.id}`)}
          >
            <div className="h-48 bg-gradient-to-r from-primary to-primary-light flex items-center justify-center">
              <span className="text-6xl font-bold text-white/30">{featuredStory.company[0]}</span>
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                {getOutcomeBadge(featuredStory.outcome)}
                <Badge variant="gray">{featuredStory.category}</Badge>
                <span className="flex items-center gap-1 text-sm text-text-muted">
                  <Clock className="w-4 h-4" /> {featuredStory.readTime} min read
                </span>
              </div>
              <h2 className="text-xl font-bold mb-2">{featuredStory.title}</h2>
              <p className="text-text-muted mb-4">{featuredStory.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">By {featuredStory.founder}</span>
                <Button variant="ghost" size="sm">
                  Read Story → <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restStories.map((story) => (
            <Card
              key={story.id}
              hover
              className="cursor-pointer"
              onClick={() => navigate(`/stories/${story.id}`)}
            >
              <CardContent className="p-0">
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-4xl font-bold text-gray-400">{story.company[0]}</span>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {getOutcomeBadge(story.outcome)}
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="w-3 h-3" /> {story.readTime}m
                    </span>
                  </div>
                  <h3 className="font-bold mb-1 line-clamp-2">{story.title}</h3>
                  <p className="text-sm text-text-muted line-clamp-2">{story.excerpt}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

export function StoryDetailPage({ user, onLogout }) {
  const navigate = useNavigate();
  const story = storiesData[0];

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="h-64 bg-gradient-to-r from-primary to-primary-light rounded-2xl flex items-center justify-center mb-8">
          <span className="text-8xl font-bold text-white/20">{story.company[0]}</span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="success">Success ✅</Badge>
              <Badge variant="gray">{story.category}</Badge>
            </div>
            <h1 className="text-3xl font-bold mb-2">{story.title}</h1>
            <p className="text-text-muted mb-6">By {story.founder}, Founder of {story.company}</p>

            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                {story.excerpt}
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                In the early days of {story.company}, the founders faced a pivotal moment that would define the company's trajectory. Through perseverance, strategic pivots, and deep customer insight, they managed to build not just a product, but an entirely new category.
              </p>
              <blockquote className="border-l-4 border-primary pl-4 italic text-xl text-text-muted my-8">
                "The most important thing we learned was that our initial assumption about the market was completely wrong. Once we listened to customers, everything changed."
              </blockquote>
              <p className="text-text-muted leading-relaxed mb-6">
                The journey wasn't without its challenges. From technical hurdles to market timing concerns, the team had to navigate numerous obstacles. But it was their willingness to adapt and iterate that ultimately led to their success.
              </p>
            </div>

            <div className="flex gap-4 mt-8">
              <Button variant="secondary" onClick={() => navigate("/notes")}>
                💾 Save Insight to Notes
              </Button>
              <Button variant="ghost" onClick={() => navigate("/stories")}>
                ← Back to Stories
              </Button>
            </div>
          </div>

          <div>
            <Card className="p-4 sticky top-24">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="font-bold">Key Lessons</h3>
                </div>
                <ul className="space-y-3">
                  {story.lessons.map((lesson, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-sm">{lesson}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
