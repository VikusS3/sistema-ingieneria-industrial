"use client";
import AuthGuard from "@/app/components/AuthGuard";
import { reporteOptions } from "@/app/constants/reporteOptions";
import CrudButton from "@/app/components/CrudButtons";
import { BackToDashboard } from "@/app/components/BackToDashboard";

export default function Page() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-r bg-gray-100 p-8 text-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex w-full justify-between items-center">
            <h2 className="text-3xl font-bold mb-8">Dashboard de Reportes</h2>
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
                  className="bg-white text-black p-4 rounded-lg shadow-lg hover:bg-gray-200 transition duration-300"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
