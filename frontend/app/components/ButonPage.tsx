import React from "react";

interface CustomButtonProps {
  onClick: () => void;
  icon: React.ReactNode; // Para el ícono, usamos React.ReactNode para aceptar cualquier JSX
  label: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  onClick,
  icon,
  label,
}) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-blue-900 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl group"
    >
      <span className="w-5 h-5 transition-transform group-hover:-translate-y-0.5">
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
};

export default CustomButton;
