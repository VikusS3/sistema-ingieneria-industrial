import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAlumnosConNotas,
  registrarNota,
  actualizarNota,
  guardarNotasPorLote,
} from "@/src/app/services/notasServices";
import { Notas } from "@/src/app/types/Notas";
import Swal from "sweetalert2";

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
      Swal.fire({
        icon: "success",
        title: "Nota registrada exitosamente",
        showConfirmButton: false,
        timer: 1500,
      });
      queryClient.invalidateQueries({
        queryKey: ["alumnosConNotas", variables.id_horario],
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error al registrar la nota",
        showConfirmButton: false,
        timer: 1500,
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
      Swal.fire({
        icon: "success",
        title: "Nota actualizada exitosamente",
        showConfirmButton: false,
        timer: 1500,
      });
      queryClient.invalidateQueries({
        queryKey: ["alumnosConNotas", variables.nota.id_horario],
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error al actualizar la nota",
        showConfirmButton: false,
        timer: 1500,
      });
    },
  });
};

//Registrar por lote
export const useRegistrarNotasPorLote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: guardarNotasPorLote,
    onSuccess: (_, variables: Notas[]) => {
      const id_horario = variables[0]?.id_horario;
      if (id_horario) {
        queryClient.invalidateQueries({
          queryKey: ["alumnosConNotas", id_horario],
        });
      }

      Swal.fire({
        icon: "success",
        title: "Notas registradas exitosamente",
        showConfirmButton: false,
        timer: 1500,
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error al registrar las notas",
        showConfirmButton: false,
        timer: 1500,
      });
    },
  });
};
