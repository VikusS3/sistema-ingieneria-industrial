/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AlumnoExtendido } from "@/src/app/types/Notas";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { NotasTable } from "@/src/app/components/notas/NotasTable";
import { SkeletonNotas } from "@/src/app/components/skeletons/SkeletonNotas";
import DownloadExcel from "@/src/app/components/notas/DownloadExcel";
import { useNotasForm } from "@/src/app/hooks/Notas/useNotasForm";

const Page = () => {
  const searchParams = useSearchParams();
  const idHorario = searchParams.get("id_horario") ?? "";

  // const { data, isLoading, error } = useAlumnosConNotas(idHorario);
  // const registrarNota = useRegistrarNota();
  // const actualizarNota = useActualizarNota();
  // const queryClient = useQueryClient();
  const {
    data,
    error,
    isLoading,
    handleInputChange,
    handleGuardar,
    ediciones,
    setEdiciones,
  } = useNotasForm(idHorario);

  // const [ediciones, setEdiciones] = useState<Record<string, AlumnoExtendido>>(
  //   {}
  // );

  useEffect(() => {
    if (data?.alumnos) {
      const nuevasEdiciones: Record<number, AlumnoExtendido> = {};
      data.alumnos.forEach((alumno) => {
        nuevasEdiciones[alumno.cod_alumno] = {
          ...alumno,
          id_horario: Number(idHorario),
        };
      });
      setEdiciones(nuevasEdiciones);
    }
  }, [data?.alumnos, idHorario, setEdiciones]);

  if (isLoading) return <SkeletonNotas />;
  if (error)
    return <div className="text-red-500">Error al cargar los datos.</div>;
  if (!data?.alumnos?.length)
    return <div className="text-yellow-500">No hay alumnos registrados.</div>;

  // const handleInputChange = (
  //   cod_alumno: number,
  //   campo: keyof Notas,
  //   valor: string
  // ) => {
  //   const valorNumerico = valor === "" ? null : Number(valor);

  //   setEdiciones((prev) => {
  //     const alumnoOriginal =
  //       prev[cod_alumno] ??
  //       data.alumnos.find((a) => a.cod_alumno === cod_alumno);

  //     if (!alumnoOriginal) return prev;

  //     const nuevaNota: AlumnoExtendido = {
  //       ...alumnoOriginal,
  //       [campo]: valorNumerico,
  //     };

  //     const n1 = nuevaNota.nota1 ?? 0;
  //     const n2 = nuevaNota.nota2 ?? 0;
  //     const n3 = nuevaNota.nota3 ?? 0;

  //     const { promedio, promedio_letras } = calcularPromedio(n1, n2, n3);
  //     nuevaNota.promedio = promedio;
  //     nuevaNota.promedio_letras = promedio_letras;

  //     return {
  //       ...prev,
  //       [cod_alumno]: nuevaNota,
  //     };
  //   });
  // };

  // const handleGuardar = (alumno: AlumnoExtendido) => {
  //   const nota: Notas = {
  //     ...(alumno.id && { id: alumno.id }),
  //     cod_alumno: String(alumno.cod_alumno),
  //     id_horario: Number(idHorario),
  //     nota1: alumno.nota1 ?? 0,
  //     nota2: alumno.nota2 ?? 0,
  //     nota3: alumno.nota3 ?? 0,
  //     promedio: alumno.promedio ?? 0,
  //     promedio_letras: alumno.promedio_letras ?? "",
  //   };

  //   const onSuccess = (response: Notas) => {
  //     queryClient.setQueryData(
  //       ["alumnosConNotas", idHorario],
  //       (oldData: any) => {
  //         if (!oldData) return oldData;
  //         return {
  //           ...oldData,
  //           alumnos: oldData.alumnos.map((a: AlumnoExtendido) =>
  //             a.cod_alumno === Number(response.cod_alumno)
  //               ? {
  //                   ...a,
  //                   ...response,
  //                 }
  //               : a
  //           ),
  //         };
  //       }
  //     );

  //     // ✅ actualizar también el estado local con el ID
  //     setEdiciones((prev) => {
  //       const alumnoEditado = prev[Number(response.cod_alumno)];
  //       if (!alumnoEditado) return prev;

  //       return {
  //         ...prev,
  //         [Number(response.cod_alumno)]: {
  //           ...alumnoEditado,
  //           id: response.id, // importante!
  //         },
  //       };
  //     });
  //   };

  //   alumno.id
  //     ? actualizarNota.mutate({ id: alumno.id, nota }, { onSuccess })
  //     : registrarNota.mutate(nota, { onSuccess });
  // };

  const seccionLetra = (seccion: number) =>
    ["", "A", "B", "C", "D"][seccion] || `#${seccion}`;

  return (
    <div className="p-8  max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 leading-tight">
            {data?.curso}{" "}
            <span className="text-blue-600">
              | Ciclo {data?.ciclo} - Sección {seccionLetra(data?.seccion)}
            </span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Gestión de calificaciones
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <DownloadExcel idHorario={Number(idHorario)} />
          <BackButton
            href="/paginas/dashboard/docente"
            title="Volver al panel"
            className="inline-flex items-center justify-center bg-blue-600 text-white font-medium rounded-md px-5 py-2.5 hover:bg-blue-700 transition-all shadow hover:shadow-md"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
        <NotasTable
          notas={data.alumnos as AlumnoExtendido[]}
          ediciones={ediciones}
          handleInputChange={handleInputChange}
          handleGuardar={handleGuardar}
        />
      </div>
    </div>
  );
};

export default Page;
