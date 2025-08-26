import { useNavigateTo } from "@/src/app/utils/navigationUtils";
import { ArrowLeftCircle } from "lucide-react";

interface BackToDashboardProps {
  className?: string;
}

export const BackToDashboard: React.FC<BackToDashboardProps> = ({
  className,
}) => {
  const { navigateTo } = useNavigateTo();
  const handleClick = () => {
    navigateTo("/paginas/dashboard");
  };
  return (
    <button
      onClick={handleClick}
      className={
        className ||
        "flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300"
      }
    >
      <ArrowLeftCircle className="w-5 h-5 mr-2" />
      <span className="text-sm font-medium">Volver al Dashboard</span>
    </button>
  );
};
