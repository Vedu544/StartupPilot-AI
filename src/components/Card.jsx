import { clsx } from "clsx";

export function Card({ children, className = "", hover = false, ...props }) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-border bg-white shadow-sm",
        hover && "hover:shadow-md transition-shadow duration-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return (
    <div className={clsx("px-6 py-4 border-b border-border", className)}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return (
    <div className={clsx("px-6 py-4", className)}>
      {children}
    </div>
  );
}
