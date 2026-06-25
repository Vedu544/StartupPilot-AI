import { clsx } from "clsx";
import { Loader2 } from "lucide-react";

const variants = {
  primary: "bg-primary text-white hover:bg-primary/90 shadow-sm",
  secondary: "border-2 border-primary text-primary hover:bg-primary/10",
  ghost: "text-gray-600 hover:bg-gray-100",
  danger: "bg-danger text-white hover:bg-danger/90"
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2",
  lg: "px-6 py-3 text-lg"
};

export function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  loading = false, 
  disabled = false,
  className = "",
  ...props 
}) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
