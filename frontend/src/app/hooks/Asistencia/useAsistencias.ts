/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import {
  getAlumnosConAsistencia,
  registrarAsistencia,
} from "@/src/app/services/asistenciaServices";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AsistenciasPayload } from "../../types/Asistensia";

const MySwal = withReactContent(Swal);

export const useAlumnosConAsistencia = (id_horario: string) => {
  return useQuery({
    queryKey: ["alumnosConAsistencia", id_horario],
    queryFn: () => getAlumnosConAsistencia(id_horario),
    enabled: !!id_horario, // solo cuando hay id válido
    staleTime: 1000 * 60 * 5, // opcional: cachea por 5 minutos
    refetchOnWindowFocus: false,
  });
};

export const useGuardarAsistencia = (id_horario: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registrarAsistencia,
    onSuccess: (_data, variables: AsistenciasPayload) => {
      MySwal.fire({
        icon: "success",
        title: "Asistencia guardada",
        timer: 2000,
        showConfirmButton: false,
      });

      queryClient.setQueryData(
        ["alumnosConAsistencia", id_horario],
        (oldData: any) => {
          if (!oldData) return oldData;

          const nuevosAlumnos = oldData.alumnos.map((alumno: any) => {
            const asistenciaNueva = variables.asistencias.find(
              (a) => a.cod_alumno === alumno.cod_alumno
            );

            if (!asistenciaNueva) return alumno;

            const nuevasAsistencias = alumno.asistencias.map((a: any) =>
              a.semana === variables.semana
                ? {
                    ...a,
                    asistio: asistenciaNueva.asistio,
                    observacion: asistenciaNueva.observacion,
                  }
                : a
            );

            return {
              ...alumno,
              asistencias: nuevasAsistencias,
            };
          });

          return {
            ...oldData,
            alumnos: nuevosAlumnos,
          };
        }
      );
    },
    onError: (error: any) => {
      MySwal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message || "Error al registrar la asistencia",
      });
    },
  });
};
