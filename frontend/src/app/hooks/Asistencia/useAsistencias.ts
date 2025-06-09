/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import {
  getAlumnosConAsistencia,
  registrarAsistencia,
} from "@/src/app/services/asistenciaServices";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useMutation, useQueryClient } from "@tanstack/react-query";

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

export const useGuardarAsistencia = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registrarAsistencia,
    onSuccess: () => {
      MySwal.fire({
        icon: "success",
        title: "Asistencia guardada",
        timer: 2000,
        showConfirmButton: false,
      });
      queryClient.invalidateQueries({
        queryKey: ["alumnosConAsistencia"],
      });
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
