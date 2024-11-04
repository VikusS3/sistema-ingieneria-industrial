import React from "react";

const SkeletonRow = () => (
  <tr className="animate-pulse border-b border-gray-200">
    {Array.from({ length: 13 }).map((_, index) => (
      <td key={index} className="py-3 px-6">
        <div className="h-4 bg-gray-300 rounded w-full"></div>
      </td>
    ))}
  </tr>
);

const SkeletonSustentaciones = ({ rows = 5 }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
      <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
        <tr>
          <th className="py-3 px-6 text-left">Nombre sustentador</th>
          <th className="py-3 px-6 text-left">Grado a sustentar</th>
          <th className="py-3 px-6 text-left">Mención</th>
          <th className="py-3 px-6 text-left">Nombre tesis</th>
          <th className="py-3 px-6 text-left">Jurado presidente</th>
          <th className="py-3 px-6 text-left">Jurado examinador 1</th>
          <th className="py-3 px-6 text-left">Jurado examinador 2</th>
          <th className="py-3 px-6 text-left">Asesor</th>
          <th className="py-3 px-6 text-left">Día</th>
          <th className="py-3 px-6 text-left">Hora</th>
          <th className="py-3 px-6 text-left">Lugar</th>
          <th className="py-3 px-6 text-left">Estado</th>
          <th className="py-3 px-6 text-center">Acciones</th>
        </tr>
      </thead>
      <tbody className="text-gray-600 text-sm font-light">
        {Array.from({ length: rows }).map((_, index) => (
          <SkeletonRow key={index} />
        ))}
      </tbody>
    </table>
  </div>
);

export default SkeletonSustentaciones;
