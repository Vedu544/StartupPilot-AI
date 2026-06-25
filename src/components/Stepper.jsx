import { Check } from "lucide-react";
import { clsx } from "clsx";

export function Stepper({ steps, currentStep }) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
                index < currentStep
                  ? "bg-accent text-white"
                  : index === currentStep
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-text-muted"
              )}
            >
              {index < currentStep ? (
                <Check className="w-5 h-5" />
              ) : (
                index + 1
              )}
            </div>
            <span
              className={clsx(
                "mt-2 text-xs font-medium",
                index <= currentStep ? "text-text-main" : "text-text-muted"
              )}
            >
              {step}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={clsx(
                "w-16 h-1 mx-2 rounded transition-colors",
                index < currentStep ? "bg-accent" : "bg-gray-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
