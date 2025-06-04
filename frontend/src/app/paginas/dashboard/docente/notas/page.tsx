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
import { calcularPromedio } from "@/src/app/constants/notas";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { useQueryClient } from "@tanstack/react-query";
import { NotasTable } from "@/src/app/components/notas/NotasTable";
import { SkeletonNotas } from "@/src/app/components/skeletons/SkeletonNotas";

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

  if (isLoading) return <SkeletonNotas />;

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
      id: Number(alumno.id) ?? 0, // id de la nota, no del alumno
      cod_alumno: String(alumno.cod_alumno),
      id_horario: Number(idHorario),
      nota1: Number(alumno.nota1) ?? 0,
      nota2: Number(alumno.nota2) ?? 0,
      nota3: Number(alumno.nota3) ?? 0,
      promedio: Number(alumno.promedio) ?? 0,
      promedio_letras: alumno.promedio_letras ?? "",
    };

    const onSuccess = () => {
      queryClient.setQueryData(
        ["alumnosConNotas", idHorario],
        (oldData: any) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            alumnos: oldData.alumnos.map((a: AlumnoExtendido) =>
              a.cod_alumno === Number(alumno.cod_alumno)
                ? { ...alumno, id: nota.id } // asigna el nuevo id si se creó
                : a
            ),
          };
        }
      );
    };

    if (nota.id && nota.id > 0) {
      actualizarNota.mutate({ id: nota.id, nota }, { onSuccess });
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
        <NotasTable
          notas={data?.alumnos as AlumnoExtendido[]}
          ediciones={ediciones}
          handleInputChange={handleInputChange}
          handleGuardar={handleGuardar}
        />
      </div>
    </div>
  );
};

export default Page;
