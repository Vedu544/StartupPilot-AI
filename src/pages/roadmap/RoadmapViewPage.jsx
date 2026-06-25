import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Accordion } from "../../components/Accordion";
import { roadmapMockData } from "../../mock/data";
import { Check, Plus, Download, Clock, Target } from "lucide-react";

export function RoadmapViewPage({ user, onLogout }) {
  const [tasks, setTasks] = useState(
    roadmapMockData.phases.reduce((acc, phase) => {
      phase.tasks.forEach((task) => {
        acc[`${phase.id}-${task.id}`] = task.completed;
      });
      return acc;
    }, {})
  );

  const toggleTask = (phaseId, taskId) => {
    setTasks((prev) => ({
      ...prev,
      [`${phaseId}-${taskId}`]: !prev[`${phaseId}-${taskId}`]
    }));
  };

  const totalTasks = roadmapMockData.phases.reduce((sum, p) => sum + p.tasks.length, 0);
  const completedTasks = Object.values(tasks).filter(Boolean).length;
  const progress = Math.round((completedTasks / totalTasks) * 100);

  const currentPhase = roadmapMockData.phases.find((p) =>
    p.tasks.some((t) => !tasks[`${p.id}-${t.id}`])
  );

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">DocuFlow AI Roadmap</h1>
            <p className="text-text-muted">Your personalized 6-month execution plan</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary">
              <Plus className="w-4 h-4" /> Add Task
            </Button>
            <Button variant="secondary">
              <Download className="w-4 h-4" /> Export PDF
            </Button>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="p-6 mb-8">
          <CardContent className="p-0 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-sm text-text-muted mb-1">Overall Progress</p>
                <p className="text-3xl font-bold text-primary">{progress}%</p>
              </div>
              <div className="w-64 h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-2xl font-bold">{completedTasks}</p>
                <p className="text-xs text-text-muted">Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{totalTasks - completedTasks}</p>
                <p className="text-xs text-text-muted">Remaining</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="md:col-span-2 space-y-4">
            {roadmapMockData.phases.map((phase, index) => {
              const phaseCompleted = phase.tasks.every((t) => tasks[`${phase.id}-${t.id}`]);
              const isCurrent = currentPhase?.id === phase.id;

              return (
                <Accordion
                  key={phase.id}
                  title={
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        phaseCompleted
                          ? "bg-accent text-white"
                          : isCurrent
                          ? "bg-primary text-white"
                          : "bg-gray-200 text-text-muted"
                      }`}>
                        {phaseCompleted ? <Check className="w-4 h-4" /> : index + 1}
                      </div>
                      <div>
                        <span className="font-semibold">{phase.title}</span>
                        {isCurrent && <Badge variant="primary" className="ml-2">Current</Badge>}
                      </div>
                      <span className="text-sm text-text-muted ml-auto">
                        {phase.tasks.filter((t) => tasks[`${phase.id}-${t.id}`]).length}/{phase.tasks.length}
                      </span>
                    </div>
                  }
                  defaultOpen={isCurrent}
                >
                  <div className="space-y-2">
                    {phase.tasks.map((task) => (
                      <label
                        key={task.id}
                        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${
                          tasks[`${phase.id}-${task.id}`]
                            ? "bg-accent/10"
                            : "bg-gray-50 hover:bg-gray-100"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={tasks[`${phase.id}-${task.id}`] || false}
                          onChange={() => toggleTask(phase.id, task.id)}
                          className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                        />
                        <span className={tasks[`${phase.id}-${task.id}`] ? "line-through text-text-muted" : ""}>
                          {task.title}
                        </span>
                      </label>
                    ))}
                  </div>
                </Accordion>
              );
            })}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-4">
              <CardContent className="p-0 space-y-4">
                <h3 className="font-bold">Roadmap Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-text-muted" />
                    <div>
                      <p className="text-sm font-medium">Duration</p>
                      <p className="text-xs text-text-muted">6 months</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="w-4 h-4 text-text-muted" />
                    <div>
                      <p className="text-sm font-medium">Current Phase</p>
                      <p className="text-xs text-text-muted">{currentPhase?.title || "Complete"}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-4">
              <CardContent className="p-0">
                <h3 className="font-bold mb-3">Phase Breakdown</h3>
                <div className="space-y-3">
                  {roadmapMockData.phases.map((phase, i) => {
                    const completed = phase.tasks.filter((t) => tasks[`${phase.id}-${t.id}`]).length;
                    const pct = Math.round((completed / phase.tasks.length) * 100);
                    return (
                      <div key={phase.id}>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Phase {i + 1}</span>
                          <span className="text-text-muted">{pct}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function Badge({ children, variant = "gray", className = "" }) {
  const colors = {
    primary: "bg-primary/10 text-primary",
    success: "bg-accent/10 text-accent",
    warning: "bg-warning/10 text-warning"
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colors[variant]} ${className}`}>
      {children}
    </span>
  );
}
