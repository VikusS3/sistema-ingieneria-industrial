"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { reporteOptions } from "@/src/app/constants/reporteOptions";
import CrudButton from "@/src/app/components/Buttons/CrudButtons";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";

export default function Page() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-r bg-gray-200 p-8 text-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex w-full justify-between items-center mb-8">
            <h2 className="text-3xl font-bold ">Dashboard de Reportes</h2>
            <BackToDashboard />
          </div>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {reporteOptions.map((operation, index) => (
                <CrudButton
                  key={index}
                  icon={operation.icon}
                  label={operation.label}
                  href={operation.href}
                  className="bg-white text-black p-4 rounded-lg shadow-lg transition duration-300 hover:shadow-xl"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
