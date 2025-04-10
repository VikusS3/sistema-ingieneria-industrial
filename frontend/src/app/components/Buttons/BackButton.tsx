import { useRouter } from "next/navigation";
import { ArrowLeftCircle } from "lucide-react";

interface BackButtonProps {
  title: string;
  href: string;
  className?: string;
}
export const BackButton: React.FC<BackButtonProps> = ({
  title,
  href,
  className,
}) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(href);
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
      <span className="text-sm font-medium">{title}</span>
    </button>
  );
};
