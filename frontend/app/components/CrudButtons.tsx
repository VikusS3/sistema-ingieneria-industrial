import React from "react";
import { LucideIcon } from "lucide-react";

interface CrudButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
}

const CrudButton: React.FC<CrudButtonProps> = ({ icon: Icon, label }) => {
  return (
    <button className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full h-full">
      <Icon className="w-8 h-8 mb-2 text-blue-600" />
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </button>
  );
};

export default CrudButton;
