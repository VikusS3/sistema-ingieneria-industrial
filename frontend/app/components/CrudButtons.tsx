"use client";
import React from "react";
import { LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface CrudButtonProps {
  icon: LucideIcon;
  label: string;
  href: string;
  className?: string;
}

const CrudButton: React.FC<CrudButtonProps> = ({
  icon: Icon,
  label,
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
      className={`flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full h-full ${className}`}
    >
      <Icon className="w-8 h-8 mb-2 text-blue-600" />
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </button>
  );
};

export default CrudButton;
