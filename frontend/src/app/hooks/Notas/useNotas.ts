import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAlumnosConNotas,
  registrarNota,
  actualizarNota,
} from "@/src/app/services/notasServices";
import { Notas } from "@/src/app/types/Notas";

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
      queryClient.invalidateQueries({
        queryKey: ["alumnosConNotas", variables.nota.id_horario],
      });
    },
  });
};
