import { Loader2 } from "lucide-react";

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

export function Loading({
  size = "md",
  message = "Ingresando...",
}: LoadingProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
      <Loader2
        className={`${sizeClasses[size]} text-indigo-600 animate-spin`}
      />
      <p className="text-gray-600 font-medium">{message}</p>
    </div>
  );
}
