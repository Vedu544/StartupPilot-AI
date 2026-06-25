import { CheckCircle, AlertCircle, Info, X } from "lucide-react";
import { clsx } from "clsx";

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info
};

const colors = {
  success: "bg-accent text-white",
  error: "bg-danger text-white",
  info: "bg-primary text-white"
};

export function Toast({ message, type = "success", onClose }) {
  const Icon = icons[type];

  return (
    <div
      className={clsx(
        "fixed bottom-4 right-4 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg z-50 animate-float",
        colors[type]
      )}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="p-1 hover:bg-white/20 rounded">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function ToastContainer({ toasts, onRemove }) {
  return (
    <>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => onRemove(toast.id)}
        />
      ))}
    </>
  );
}
