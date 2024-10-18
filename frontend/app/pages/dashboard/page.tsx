"use client";
import CrudButton from "@/app/components/CrudButtons";
import { crudOperations } from "@/app/constants/crudOptions";
import { LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const handleButtonClick = (label: string) => {
    if (label === "Aulas") {
      router.push("/aulas"); // Redirigir a la página de aulas
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Facultad Inginere Industrial
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md">
              <User className="w-5 h-5 text-gray-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">
                John Doe
              </span>
            </div>
            <button className="flex items-center bg-red-500 text-white rounded-full px-4 py-2 hover:bg-red-600 transition-colors duration-300">
              <LogOut className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {crudOperations.map((operation, index) => (
            <CrudButton
              key={index}
              icon={operation.icon}
              label={operation.label}
              onClick={() => handleButtonClick(operation.href)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
