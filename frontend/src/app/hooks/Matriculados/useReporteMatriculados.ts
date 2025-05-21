import { useQuery } from "@tanstack/react-query";
import {
  fetchCiclos,
  fetchAsignaturasMaestriaYCiclo,
  fetchAlumnosDatos,
  fetchMaestrias,
  fetchSecciones,
  fetchSemestres,
} from "../../services/alumnosMatReportesServices";

export const useReporteMatriculados = (
  codMaestria?: string,
  numCiclo?: string | number
) => {
  const { data: ciclos, isLoading: ciclosLoading } = useQuery({
    queryKey: ["ciclos"],
    queryFn: fetchCiclos,
  });

  const { data: maestrias, isLoading: maestriasLoading } = useQuery({
    queryKey: ["maestrias"],
    queryFn: fetchMaestrias,
  });

  const { data: semestres, isLoading: semestresLoading } = useQuery({
    queryKey: ["semestres"],
    queryFn: fetchSemestres,
  });

  const { data: secciones, isLoading: seccionesLoading } = useQuery({
    queryKey: ["secciones"],
    queryFn: fetchSecciones,
  });

  const { data: asignaturas, isLoading: asignaturasLoading } = useQuery({
    queryKey: ["asignaturas", codMaestria, numCiclo],
    queryFn: () => {
      if (!codMaestria || numCiclo === undefined) return Promise.resolve([]);
      return fetchAsignaturasMaestriaYCiclo(codMaestria, Number(numCiclo));
    },
    enabled: !!codMaestria && numCiclo !== undefined,
  });

  const { data: alumnosDatos, isLoading: alumnosDatosLoading } = useQuery({
    queryKey: ["alumnosDatos"],
    queryFn: fetchAlumnosDatos,
  });

  return {
    ciclos,
    maestrias,
    semestres,
    secciones,
    asignaturas,
    alumnosDatos,
    isLoading:
      ciclosLoading ||
      maestriasLoading ||
      semestresLoading ||
      seccionesLoading ||
      asignaturasLoading ||
      alumnosDatosLoading,
  };
};
