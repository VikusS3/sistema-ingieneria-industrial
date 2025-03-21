import { DownloadIcon } from "lucide-react";

interface ReporteButtonProps {
  title: string;
  icon?: React.ReactNode;
  onClick: () => void;
}

export default function ReporteButtonDownload({
  title,
  onClick,
}: ReporteButtonProps) {
  return (
    <button
      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-medium rounded-md shadow hover:bg-green-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 text-sm"
      onClick={onClick}
    >
      <DownloadIcon className="w-4 h-4" />
      {title}
    </button>
  );
}
