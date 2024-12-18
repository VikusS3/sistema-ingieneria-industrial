// components/SkeletonMesaDeAyuda.js
import React from "react";

const SkeletonMesaDeAyuda = () => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombres Y Apellidos</th>
            <th className="py-3 px-6 text-left">Correo</th>
            <th className="py-3 px-6 text-left">Celular</th>
            <th className="py-3 px-6 text-left">Tema</th>
            <th className="py-3 px-6 text-center">Prioridad</th>
            <th className="py-3 px-6 text-center">Hora Registro</th>
            <th className="py-3 px-6 text-center">Atendido Por</th>
            <th className="py-3 px-6 text-center">Hora de Atencion</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          <tr>
            <td colSpan={9} className="py-6 px-6">
              <div className="animate-pulse space-y-4">
                {/* Skeleton Loader para cada celda */}
                <div className="flex space-x-4">
                  <div className="w-32 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-32 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-32 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-32 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-16 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-24 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-24 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-24 h-4 bg-gray-300 rounded-md"></div>
                  <div className="w-24 h-4 bg-gray-300 rounded-md"></div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SkeletonMesaDeAyuda;
