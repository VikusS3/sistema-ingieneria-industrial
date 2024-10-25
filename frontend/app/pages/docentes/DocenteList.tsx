"use client";

import SearchBar from "@/app/components/SearchBar";
import SkeletonDocentes from "@/app/components/skeletons/SkeletonDocentes";
import { searchFieldsDocentes } from "@/app/constants/searchFields";
import { useDocentes } from "@/app/hooks/Docentes/useDocentes";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function DocenteList({
  shouldRefresh,
  onDocenteChange,
  isModalOpen,
}: DocenteListProps) {
  const { docentes, loading, handleDelete } = useDocentes(
    shouldRefresh,
    onDocenteChange
  );

  const { setSearchField, setQuery, filteredData } = useFilter(
    docentes,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonDocentes />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Docentes</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldsDocentes}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left">Nombre</th>
              <th className="py-3 px-6 text-left">Apellido</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Dni</th>
              <th className="py-3 px-6 text-left">Grado Academico</th>
              <th className="py-3 px-6 text-left">Cumpleaños</th>
              <th className="py-3 px-6 text-center">Telefono</th>
              <th className="py-3 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {filteredData.map((docente) => (
              <tr
                key={docente.id_docente}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-left">{docente.nombre}</td>
                <td className="py-3 px-6 text-left">{docente.apellido}</td>
                <td className="py-3 px-6 text-left">{docente.email}</td>
                <td className="py-3 px-6 text-left">{docente.dni}</td>

                <td className="py-3 px-6 text-left">
                  {docente.grado_academico}
                </td>
                <td className="py-3 px-6 text-left">{docente.cumpleanios}</td>
                <td className="py-3 px-6 text-center">{docente.telefono}</td>
                <td className="py-3 px-6 text-center">
                  <div className="flex items-center justify-center space-x-4">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      onClick={() => onDocenteChange(docente.id_docente)} // Llama a la función para editar
                    >
                      Editar
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDelete(docente.id_docente)} // Llama a la función para eliminar
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
