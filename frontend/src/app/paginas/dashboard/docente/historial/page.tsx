"use client";
import { useHistorialMarcacion } from "@/src/app/hooks/Marcacion/useHistorialMarcacion";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const searchParams = useSearchParams();
  const [idCurso, setIdCurso] = useState<string>(""); // Estado para guardar el id del curso
  const { historial, loading } = useHistorialMarcacion(idCurso); // Pasar idCurso al custom hook

  // Este useEffect maneja la actualización del estado idCurso
  useEffect(() => {
    const id = searchParams.get("id"); // Obtener el parámetro 'id' de la URL
    if (id) {
      setIdCurso(id); // Actualiza el estado con el id del curso obtenido
    }
    console.log("ID del curso:", id); // Verifica el id del curso
  }, [searchParams]); // Dependencia en searchParams para que se ejecute cuando cambie

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-gray-600">Cargando...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Historial de Marcación</h1>
      {historial.length > 0 ? (
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2 text-left">Curso</th>
              <th className="px-4 py-2 text-left">Docente</th>
              <th className="px-4 py-2 text-left">Hora Marcada</th>
              <th className="px-4 py-2 text-left">Hora Salida</th>
            </tr>
          </thead>
          <tbody>
            {historial.map((item) => (
              <tr key={item.id_horario} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{item.curso}</td>
                <td className="px-4 py-2">{item.docente}</td>
                <td className="px-4 py-2">{item.hora_entrada}</td>
                <td className="px-4 py-2">{item.hora_salida}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No hay datos disponibles.</p>
      )}
    </div>
  );
}
