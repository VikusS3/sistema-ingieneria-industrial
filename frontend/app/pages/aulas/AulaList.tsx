"use client";

import { Aula } from "@/app/types";
import { useEffect, useState } from "react";
import api from "@/app/lib/axiosConfig";

interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
}

export default function AulaList({
  shouldRefresh,
  onAulaChange,
}: AulaListProps) {
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAulas(); // Llamar a la función fetchAulas al cargar el componente
  }, [shouldRefresh]);

  const fetchAulas = async () => {
    try {
      const response = await api.get("/aulas");
      setAulas(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este aula?")) {
      try {
        await api.delete(`/aulas/${id}`);
        onAulaChange();
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Aulas</h2>
      <ul className="flex flex-row gap-10 justify-center items-center">
        {aulas.map((aula) => (
          <li key={aula.id_aula} className="p-4 bg-white shadow rounded mb-2">
            <article className="flex flex-col justify-center items-center">
              <h3 className="text-lg font-bold">{aula.nombre}</h3>
              <p>{aula.capacidad}</p>
              <div className="mt-2 flex ">
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 mr-2"
                  onClick={() => onAulaChange(aula.id_aula)} // Llama a la función para editar
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(aula.id_aula)} // Llama a la función para eliminar
                >
                  Eliminar
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
