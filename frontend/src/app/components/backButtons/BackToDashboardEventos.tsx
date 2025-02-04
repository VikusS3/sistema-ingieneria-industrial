import { useNavigateTo } from "../../utils/navigationUtils";
import { ArrowLeftCircle } from "lucide-react";

export const BackToDashboardEventos: React.FC = () => {
  const { navigateTo } = useNavigateTo();

  const handleClick = () => {
    navigateTo("/paginas/dashboard/eventos");
  };
  return (
    <button
      onClick={handleClick}
      className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300"
    >
      <ArrowLeftCircle className="w-5 h-5 mr-2" />
      <span className="text-sm font-medium">Volver al Dashboard</span>
    </button>
  );
};
