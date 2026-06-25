import { clsx } from "clsx";

const colorMap = {
  primary: "bg-primary/10 text-primary",
  success: "bg-accent/10 text-accent",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger",
  gray: "bg-gray-100 text-gray-700"
};

export function Badge({ children, variant = "gray", className = "" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        colorMap[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
