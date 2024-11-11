import { DownloadIcon } from "lucide-react";

interface ReporteButtonProps {
  title: string;
  onClick: () => void;
}

export default function ReporteButtonDownload({
  title,
  onClick,
}: ReporteButtonProps) {
  return (
    <button
      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition text-xs"
      onClick={onClick}
    >
      <DownloadIcon className="w-5 h-5" />
      {title}
    </button>
  );
}
