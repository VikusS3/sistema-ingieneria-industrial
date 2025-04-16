import { ChevronRight } from "lucide-react";

interface PaginationsButtonsProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
}

export default function PaginationsButtons({
  currentPage,
  setCurrentPage,
  totalPages,
}: PaginationsButtonsProps) {
  return (
    <div className="flex justify-center items-center gap-4 mt-6">
      <button
        onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-md shadow-md transition-all duration-200 ${
          currentPage === 1
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        <ChevronRight className="transform rotate-180" />
      </button>
      <span className="font-medium text-gray-700">
        Página {currentPage} de {totalPages}
      </span>
      <button
        onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 rounded-md shadow-md transition-all duration-200 ${
          currentPage === totalPages
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        <ChevronRight className="transform rotate-0" />
      </button>
    </div>
  );
}
