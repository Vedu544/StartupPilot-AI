import { useState, useEffect } from "react";
import { Lightbulb, TrendingUp, Target, Zap } from "lucide-react";

const messages = [
  "Analyzing market fit...",
  "Scanning competitors...",
  "Evaluating revenue potential...",
  "Assessing team readiness...",
  "Calculating risk factors...",
  "Generating recommendations..."
];

export function AIThinkingLoader({ onComplete }) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev >= messages.length - 1) {
          clearInterval(interval);
          setTimeout(() => onComplete?.(), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 400);
    return () => clearInterval(interval);
  }, [onComplete]);

  const icons = [Lightbulb, TrendingUp, Target, Zap, Target, Lightbulb];
  const Icon = icons[messageIndex];

  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center max-w-md px-6">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon className="w-10 h-10 text-primary animate-pulse" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Analyzing your idea
        </h2>
        <p className="text-gray-600 mb-8 h-6">
          {messages[messageIndex]}
        </p>
        <div className="flex justify-center gap-2">
          <span className="thinking-dot w-3 h-3 rounded-full bg-primary"></span>
          <span className="thinking-dot w-3 h-3 rounded-full bg-primary"></span>
          <span className="thinking-dot w-3 h-3 rounded-full bg-primary"></span>
        </div>
        <div className="mt-8 h-1 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${((messageIndex + 1) / messages.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
