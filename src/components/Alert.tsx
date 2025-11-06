import { AlertCircle, CheckCircle, Info, XCircle, X } from "lucide-react";
import { useState, useEffect } from "react";

export type AlertType = "success" | "error" | "warning" | "info";

interface AlertProps {
  type: AlertType;
  title: string;
  message?: string;
  onClose?: () => void;
  autoClose?: number;
}

export function Alert({
  type,
  title,
  message,
  onClose,
  autoClose = 5000,
}: AlertProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  if (!isVisible) return null;

  const alertConfig = {
    success: {
      icon: CheckCircle,
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-800",
      iconColor: "text-green-600",
    },
    error: {
      icon: XCircle,
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      textColor: "text-red-800",
      iconColor: "text-red-600",
    },
    warning: {
      icon: AlertCircle,
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      textColor: "text-yellow-800",
      iconColor: "text-yellow-600",
    },
    info: {
      icon: Info,
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-800",
      iconColor: "text-blue-600",
    },
  };

  const config = alertConfig[type];
  const IconComponent = config.icon;

  return (
    <div
      className={`rounded-lg border ${config.bgColor} ${config.borderColor} p-4 flex gap-4 items-start`}
    >
      <IconComponent
        className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconColor}`}
      />
      <div className="flex-1">
        <h3 className={`font-semibold ${config.textColor}`}>{title}</h3>
        {message && (
          <p className={`text-sm mt-1 ${config.textColor} opacity-90`}>
            {message}
          </p>
        )}
      </div>
      <button
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        className={`shrink-0 ${config.textColor} hover:opacity-70 transition-opacity hover:cursor-pointer`}
      >
        <X size={20} />
      </button>
    </div>
  );
}
