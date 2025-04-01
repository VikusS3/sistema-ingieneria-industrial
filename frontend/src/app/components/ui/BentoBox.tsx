import React from "react";

interface BentoBoxProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const BentoBox: React.FC<BentoBoxProps> = ({
  title,
  children,
  className = "",
}) => {
  return (
    <div
      className={`bg-white rounded-2xl p-4 shadow-lg transition-all duration-300 hover:shadow-xl ${className}`}
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="w-full h-[calc(100%-4rem)]">{children}</div>
    </div>
  );
};
