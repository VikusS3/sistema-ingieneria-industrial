/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculadosPorEspecialidad } from "@/src/app/services/matriculadosServices";
import { Loading } from "@/src/app/components/ui/Loading";
import { commonOptions } from "@/src/app/constants/graficos";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  Title
);

type Programa = {
  programa: string;
  total: number;
  ciclos: Array<{
    ciclo: number;
    total: number;
    cursos: Array<{
      curso: string;
      total: number;
      secciones: Array<{ seccion: string; total: number }>;
    }>;
    especial?: boolean; // 🔑 indicador de ciclo especial
  }>;
  ciclos_especiales?: Programa["ciclos"]; // 🔑 para ciclos 0
};

export default function MatriculadosEspecialidad(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  const { data, isLoading, isError, error } = useQuery<Programa[]>({
    queryKey: ["totalAlumnosMatriculadosPorEspecialidad", codSemestre ?? ""],
    queryFn: () => totalAlumnosMatriculadosPorEspecialidad(codSemestre ?? ""),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const [nivel, setNivel] = useState<"programa" | "ciclo" | "curso">(
    "programa"
  );
  const [programaSeleccionado, setProgramaSeleccionado] = useState<Programa>();
  const [cicloSeleccionado, setCicloSeleccionado] =
    useState<Programa["ciclos"][0]>();

  if (isLoading) return <Loading />;
  if (isError)
    return (
      <div className="text-red-500 text-sm">
        {(error as any)?.message ?? "Error al cargar datos"}
      </div>
    );
  if (!data || data.length === 0) {
    return <div className="text-gray-500 text-sm">Sin datos para mostrar</div>;
  }

  // === DATOS SEGÚN NIVEL ===
  let labels: string[] = [];
  let chartData: any = {};
  let title = "";

  if (nivel === "programa") {
    labels = data.map((p) => p.programa);
    const totals = data.map((p) => p.total);

    // Colores para maestrías (programas que empiezan con "MAESTRIA")
    const backgroundColors = data.map((p, i) => {
      const numColores = 10;
      const hue = (i * 360) / numColores;
      return `hsl(${hue}, 70%, 70%)`;
    });

    chartData = {
      labels,
      datasets: [
        {
          label: "Total matriculados",
          data: totals,
          backgroundColor: backgroundColors,
        },
      ],
    };

    title = "Matriculados por Programa";
  } else if (nivel === "ciclo" && programaSeleccionado) {
    // 🔑 juntar ciclos normales + especiales
    const ciclosTodos = [
      ...programaSeleccionado.ciclos.map((c) => ({ ...c, especial: false })),
      ...(programaSeleccionado.ciclos_especiales?.map((c) => ({
        ...c,
        especial: true,
      })) ?? []),
    ];

    labels = ciclosTodos.map((c) =>
      c.especial ? `Ciclo especial (${c.ciclo})` : `Ciclo ${c.ciclo}`
    );
    const totals = ciclosTodos.map((c) => c.total);

    chartData = {
      labels,
      datasets: [
        {
          label: "Total por ciclo",
          data: totals,
          backgroundColor: ciclosTodos.map((c) =>
            c.especial ? "#E91E63" : "#4BC0C0"
          ),
          borderColor: ciclosTodos.map((c) =>
            c.especial ? "#AD1457" : "#009688"
          ),
          borderWidth: 1,
        },
      ],
    };

    title = `Matriculados por Ciclo - Programa ${programaSeleccionado.programa}`;

    // guardamos cuál ciclo se selecciona
    chartData.onClick = (_: any, elements: any[]) => {
      if (!elements.length) return;
      const index = elements[0].index;
      setCicloSeleccionado(ciclosTodos[index]);
      setNivel("curso");
    };
  } else if (nivel === "curso" && cicloSeleccionado) {
    labels = cicloSeleccionado.cursos.map((c) => c.curso);

    // --- datasets apilados por seccion ---
    const seccionesUnicas = Array.from(
      new Set(
        cicloSeleccionado.cursos.flatMap((curso) =>
          curso.secciones.map((s) => s.seccion)
        )
      )
    );

    const colores = [
      "#36A2EB",
      "#FF6384",
      "#FFCE56",
      "#4BC0C0",
      "#9966FF",
      "#FF9F40",
    ];

    const datasets = seccionesUnicas.map((sec, idx) => {
      return {
        label: `Sección ${sec}`,
        data: cicloSeleccionado.cursos.map((curso) => {
          const found = curso.secciones.find((s) => s.seccion === sec);
          return found ? found.total : 0;
        }),
        backgroundColor: colores[idx % colores.length],
        borderWidth: 1,
      };
    });

    chartData = {
      labels,
      datasets,
    };

    title = cicloSeleccionado.especial
      ? `Matriculados por Curso y Sección - ${programaSeleccionado?.programa} - Ciclo especial (${cicloSeleccionado.ciclo})`
      : `Matriculados por Curso y Sección - ${programaSeleccionado?.programa} - Ciclo ${cicloSeleccionado.ciclo}`;
  }

  const options = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: { display: true, text: title },
      legend: { display: true, position: "bottom" as const },
    },
    scales: {
      x: { stacked: nivel === "curso", grid: { display: false } },
      y: {
        beginAtZero: true,
        stacked: nivel === "curso",
        grid: { display: true },
      },
    },
    maintainAspectRatio: false,
    responsive: true,
    onClick: (_: any, elements: any[]) => {
      if (!elements.length) return;

      const index = elements[0].index;

      if (nivel === "programa") {
        setProgramaSeleccionado(data[index]);
        setNivel("ciclo");
      } else if (nivel === "ciclo" && programaSeleccionado) {
        // 👇 usar ciclosTodos para que incluya especiales
        const ciclosTodos = [
          ...programaSeleccionado.ciclos.map((c) => ({
            ...c,
            especial: false,
          })),
          ...(programaSeleccionado.ciclos_especiales?.map((c) => ({
            ...c,
            especial: true,
          })) ?? []),
        ];
        setCicloSeleccionado(ciclosTodos[index]);
        setNivel("curso");
      }
    },
  } as const;

  return (
    <div className="w-full">
      {nivel !== "programa" && (
        <button
          onClick={() => {
            if (nivel === "curso") setNivel("ciclo");
            else if (nivel === "ciclo") setNivel("programa");
          }}
          className="mb-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-base font-medium flex items-center gap-2 shadow-md"
        >
          <span className="text-xl">⬅</span> Volver
        </button>
      )}
      <div className="h-[450px] w-full">
        <Bar options={options} data={chartData} />
      </div>
    </div>
  );
}
