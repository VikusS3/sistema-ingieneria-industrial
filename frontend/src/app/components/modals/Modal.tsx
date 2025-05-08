import { CircleX } from "lucide-react";
import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  className,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center z-10 overflow-auto">
      <div
        className={`bg-white rounded-lg shadow-lg p-6 mx-4 sm:mx-6 md:mx-8 lg:mx-10 ${
          className || "w-full max-w-[48rem]"
        }`}
      >
        {/* Header del modal */}
        <div className="flex justify-between items-center border-b pb-4 mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <CircleX size={24} />
          </button>
        </div>
        {/* Contenido del modal */}
        <div className="text-gray-700">{children}</div>
        {/* Footer del modal */}
      </div>
    </div>
  );
}
