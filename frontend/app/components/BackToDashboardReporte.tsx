import { useRouter } from "next/navigation";
import { ArrowLeftCircle } from "lucide-react";

export const BackToDashboardReportes: React.FC = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push("/paginas/reportes");
  };
  return (
    <button
      onClick={handleClick}
      className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300"
    >
      <ArrowLeftCircle className="w-5 h-5 mr-2" />
      <span className="text-sm font-medium">Volver </span>
    </button>
  );
};
