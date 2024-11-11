import { Eye } from "lucide-react";

interface ReporteButtonProps {
  title: string;
  onClick: () => void;
}

export default function ReporteButtonView({
  title,
  onClick,
}: ReporteButtonProps) {
  return (
    <button
      className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white font-medium rounded-md shadow-md hover:bg-blue-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 text-sm"
      onClick={onClick}
    >
      <Eye className="w-8 h-8" />
      {title}
    </button>
  );
}
