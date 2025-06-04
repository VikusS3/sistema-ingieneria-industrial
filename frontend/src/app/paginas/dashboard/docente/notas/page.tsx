/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
  useAlumnosConNotas,
  useRegistrarNota,
  useActualizarNota,
} from "@/src/app/hooks/Notas/useNotas";
import { useSearchParams } from "next/navigation";
import { Notas, AlumnoExtendido } from "@/src/app/types/Notas";
import { NUMEROS_EN_LETRAS } from "@/src/app/constants/notas";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { useQueryClient } from "@tanstack/react-query";

const calcularPromedio = (nota1 = 0, nota2 = 0, nota3 = 0) => {
  const promedio = Math.round((nota1 + nota2 + nota3) / 3);
  const letras = convertirANumeroEnLetras(promedio);
  return { promedio, promedio_letras: letras };
};

const convertirANumeroEnLetras = (num: number): string => {
  return NUMEROS_EN_LETRAS[num] ?? "desconocido";
};

const Page = () => {
  const searchParams = useSearchParams();
  const idHorario = searchParams.get("id_horario") ?? "";

  const { data, isLoading, error } = useAlumnosConNotas(idHorario);
  const registrarNota = useRegistrarNota();
  const actualizarNota = useActualizarNota();
  const queryClient = useQueryClient();

  const [ediciones, setEdiciones] = useState<Record<string, AlumnoExtendido>>(
    {}
  );

  if (isLoading) return <div className="text-white">Cargando alumnos...</div>;

  if (error)
    return <div className="text-red-500">Error al cargar los datos.</div>;

  // ✅ Mostrar mensaje solo si NO hay alumnos
  if (!data?.alumnos?.length)
    return <div className="text-yellow-500">No hay alumnos registrados.</div>;

  const handleInputChange = (
    cod_alumno: number,
    campo: keyof Notas,
    valor: string
  ) => {
    setEdiciones((prev) => {
      const original =
        prev[cod_alumno] ??
        data.alumnos.find((a) => a.cod_alumno === cod_alumno)!;
      const nuevaNota = {
        ...original,
        [campo]: Number(valor),
      } as AlumnoExtendido;

      const { promedio, promedio_letras } = calcularPromedio(
        nuevaNota.nota1 ?? 0,
        nuevaNota.nota2 ?? 0,
        nuevaNota.nota3 ?? 0
      );

      nuevaNota.promedio = promedio;
      nuevaNota.promedio_letras = promedio_letras;

      return { ...prev, [cod_alumno]: nuevaNota };
    });
  };

  const handleGuardar = (alumno: AlumnoExtendido) => {
    const nota: Notas = {
      id: Number(alumno.id) ?? 0,
      cod_alumno: Number(alumno.cod_alumno).toString(),
      id_horario: Number(idHorario),
      nota1: Number(alumno.nota1) ?? 0,
      nota2: Number(alumno.nota2) ?? 0,
      nota3: Number(alumno.nota3) ?? 0,
      promedio: Number(alumno.promedio) ?? 0,
      promedio_letras: alumno.promedio_letras ?? "",
    };

    const onSuccess = () => {
      // ✅ Actualiza la cache de alumnosConNotas
      queryClient.setQueryData(
        ["alumnosConNotas", idHorario],
        (oldData: any) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            alumnos: oldData.alumnos.map((a: AlumnoExtendido) =>
              a.cod_alumno === Number(alumno.cod_alumno)
                ? { ...alumno, id: nota.id }
                : a
            ),
          };
        }
      );

      // 🟡 Opcional: limpiar ediciones si quieres
      // setEdiciones((prev) => {
      //   const copy = { ...prev };
      //   delete copy[alumno.cod_alumno];
      //   return copy;
      // });
    };

    if (alumno.id) {
      actualizarNota.mutate({ id: Number(alumno.id), nota }, { onSuccess });
    } else {
      registrarNota.mutate(nota, { onSuccess });
    }
  };

  return (
    <div className="bg-zinc-100 rounded-lg shadow-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-zinc-800">
            {data?.curso} - Ciclo {data?.ciclo} - Secci&oacute;n{" "}
            {data?.seccion === 1
              ? "A"
              : data?.seccion === 2
              ? "B"
              : data?.seccion === 3
              ? "C"
              : data?.seccion === 4
              ? "D"
              : data?.seccion}
          </h2>
          <p className="text-gray-400 mt-1">Gestión de calificaciones</p>
        </div>
        <BackButton
          href="/paginas/dashboard/docente"
          title="Volver al panel"
          className="inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg px-5 py-2.5 hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-700 bg-zinc-200 shadow">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-zinc-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Código
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nota 1
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nota 2
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nota 3
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                Promedio
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                Promedio (letras)
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                Acción
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {data?.alumnos.map((alumno) => {
              const editado = ediciones[alumno.cod_alumno] ?? alumno;
              return (
                <tr
                  key={alumno.cod_alumno}
                  className="hover:bg-gray-750 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">
                    {alumno.cod_alumno}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {alumno.ape_paterno} {alumno.ape_materno},{" "}
                    {alumno.nom_alumno}
                  </td>
                  {["nota1", "nota2", "nota3"].map((campo) => (
                    <td
                      className="px-6 py-4 whitespace-nowrap text-center"
                      key={campo}
                    >
                      <input
                        type="number"
                        min={0}
                        max={20}
                        className="w-16 bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-white text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        value={editado[campo as keyof Notas] ?? ""}
                        onChange={(e) =>
                          handleInputChange(
                            Number(alumno.cod_alumno),
                            campo as keyof Notas,
                            e.target.value
                          )
                        }
                      />
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        !editado.promedio
                          ? "bg-gray-600 text-gray-300"
                          : editado.promedio >= 14
                          ? "bg-green-900 text-green-200"
                          : editado.promedio >= 10
                          ? "bg-yellow-900 text-yellow-200"
                          : "bg-red-900 text-red-200"
                      }`}
                    >
                      {editado.promedio ?? "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-300">
                    {editado.promedio_letras ?? "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button
                      className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
                        editado.nota1 === undefined ||
                        editado.nota2 === undefined ||
                        editado.nota3 === undefined
                          ? "bg-gray-600 cursor-not-allowed"
                          : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                      } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all`}
                      onClick={() => handleGuardar(editado)}
                      disabled={
                        editado.nota1 === undefined ||
                        editado.nota2 === undefined ||
                        editado.nota3 === undefined
                      }
                    >
                      Guardar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Page;
