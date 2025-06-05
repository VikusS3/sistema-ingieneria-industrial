import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAlumnosConNotas,
  registrarNota,
  actualizarNota,
} from "@/src/app/services/notasServices";
import { Notas } from "@/src/app/types/Notas";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

// Obtener alumnos + notas por horario
export const useAlumnosConNotas = (id_horario: string) => {
  return useQuery({
    queryKey: ["alumnosConNotas", id_horario],
    queryFn: () => getAlumnosConNotas(id_horario),
    enabled: !!id_horario, // solo cuando hay id válido
    staleTime: 1000 * 60 * 5, // opcional: cachea por 5 minutos
    refetchOnWindowFocus: false,
  });
};

// Registrar nueva nota
export const useRegistrarNota = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registrarNota,
    onSuccess: (_, variables) => {
      // variables es el objeto Notas enviado
      MySwal.fire({
        icon: "success",
        title: "Nota registrada exitosamente",
        showConfirmButton: false,
        timer: 1500,
      });
      queryClient.invalidateQueries({
        queryKey: ["alumnosConNotas", variables.id_horario],
      });
    },
  });
};

// Actualizar nota existente
export const useActualizarNota = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, nota }: { id: number; nota: Notas }) =>
      actualizarNota(id, nota),
    onSuccess: (_, variables) => {
      MySwal.fire({
        icon: "success",
        title: "Nota actualizada exitosamente",
        showConfirmButton: false,
        timer: 1500,
      });
      queryClient.invalidateQueries({
        queryKey: ["alumnosConNotas", variables.nota.id_horario],
      });
    },
  });
};
