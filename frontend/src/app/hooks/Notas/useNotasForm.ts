/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { AlumnoExtendido } from "../../types/Notas";
import { Notas } from "../../types/Notas";
import { calcularPromedio } from "../../constants/notas";
import { useAlumnosConNotas, useRegistrarNotasPorLote } from "./useNotas";
import { useActualizarNota } from "./useNotas";
import { useRegistrarNota } from "./useNotas";
import Swal from "sweetalert2";

export const useNotasForm = (idHorario: string) => {
  const { data, isLoading, error } = useAlumnosConNotas(idHorario);
  const registrarNota = useRegistrarNota();
  const actualizarNota = useActualizarNota();
  const queryClient = useQueryClient();
  const registrarNotasPorLote = useRegistrarNotasPorLote();

  const [ediciones, setEdiciones] = useState<Record<string, AlumnoExtendido>>(
    {}
  );
  const handleInputChange = (
    cod_alumno: number,
    campo: keyof Notas,
    valor: string
  ) => {
    const valorNumerico = valor === "" ? null : Number(valor);

    setEdiciones((prev) => {
      const alumnoOriginal =
        prev[cod_alumno] ??
        data?.alumnos.find((a) => a.cod_alumno === cod_alumno);

      if (!alumnoOriginal) return prev;

      const nuevaNota: AlumnoExtendido = {
        ...alumnoOriginal,
        [campo]: valorNumerico,
      };

      const n1 = nuevaNota.nota1 ?? 0;
      const n2 = nuevaNota.nota2 ?? 0;
      const n3 = nuevaNota.nota3 ?? 0;

      const { promedio, promedio_letras } = calcularPromedio(n1, n2, n3);
      nuevaNota.promedio = promedio;
      nuevaNota.promedio_letras = promedio_letras;

      return {
        ...prev,
        [cod_alumno]: nuevaNota,
      };
    });
  };

  const handleGuardar = (alumno: AlumnoExtendido) => {
    const nota: Notas = {
      ...(alumno.id && { id: alumno.id }),
      cod_alumno: String(alumno.cod_alumno),
      id_horario: Number(idHorario),
      nota1: alumno.nota1 ?? 0,
      nota2: alumno.nota2 ?? 0,
      nota3: alumno.nota3 ?? 0,
      promedio: alumno.promedio ?? 0,
      promedio_letras: alumno.promedio_letras ?? "",
    };

    const onSuccess = (response: Notas) => {
      queryClient.setQueryData(
        ["alumnosConNotas", idHorario],
        (oldData: any) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            alumnos: oldData.alumnos.map((a: AlumnoExtendido) =>
              a.cod_alumno === Number(response.cod_alumno)
                ? {
                    ...a,
                    ...response,
                  }
                : a
            ),
          };
        }
      );

      // ✅ actualizar también el estado local con el ID
      setEdiciones((prev) => {
        const alumnoEditado = prev[Number(response.cod_alumno)];
        if (!alumnoEditado) return prev;

        return {
          ...prev,
          [Number(response.cod_alumno)]: {
            ...alumnoEditado,
            id: response.id, // importante!
          },
        };
      });
    };

    alumno.id
      ? actualizarNota.mutate({ id: alumno.id, nota }, { onSuccess })
      : registrarNota.mutate(nota, { onSuccess });
  };

  const handleGuardarTodo = async () => {
    const alumnosAGuardar = Object.values(ediciones);

    if (alumnosAGuardar.length === 0) {
      Swal.fire("Sin cambios", "No hay notas para guardar", "info");
      return;
    }

    const notas: Notas[] = alumnosAGuardar.map((alumno) => ({
      ...(alumno.id && { id: alumno.id }),
      cod_alumno: String(alumno.cod_alumno),
      id_horario: Number(idHorario),
      nota1: alumno.nota1 ?? 0,
      nota2: alumno.nota2 ?? 0,
      nota3: alumno.nota3 ?? 0,
      promedio: alumno.promedio ?? 0,
      promedio_letras: alumno.promedio_letras ?? "",
    }));

    Swal.fire({
      title: "Procesando notas...",
      text: `Guardando ${notas.length} notas`,
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => Swal.showLoading(),
    });

    registrarNotasPorLote.mutate(notas, {
      onSuccess: (response) => {
        // Si el backend devuelve las notas registradas:
        if (Array.isArray(response)) {
          const nuevasEdiciones: Record<number, AlumnoExtendido> = {};
          response.forEach((nota: Notas) => {
            const codAlumno = Number(nota.cod_alumno);
            nuevasEdiciones[codAlumno] = {
              ...(ediciones[codAlumno] ?? {}),
              ...nota,
              cod_alumno: codAlumno, // Ensure cod_alumno is a number
            };
          });

          setEdiciones((prev) => ({
            ...prev,
            ...nuevasEdiciones,
          }));
        }

        Swal.close(); // cierra el loading
      },

      onError: () => {
        Swal.close(); // cerramos también en error
      },
    });
  };

  return {
    handleInputChange,
    handleGuardar,
    handleGuardarTodo,
    ediciones,
    isLoading,
    error,
    setEdiciones,
    data,
  };
};
