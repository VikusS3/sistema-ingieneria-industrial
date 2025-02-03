/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pie, Bar, Line } from "react-chartjs-2";
export default function EncuestasCharts({
  respuestasPorOpcion,
}: {
  respuestasPorOpcion: any;
}) {
  return (
    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
      {/* Gráficos de Barras Horizontales - Respuestas por Opción */}
      {Object.entries(respuestasPorOpcion || []).map(
        ([pregunta, opciones]: any, index) => {
          const chartTypes = [Pie, Bar, Line];
          const ChartComponent = chartTypes[index % chartTypes.length];

          return (
            <div
              key={pregunta}
              className="bg-white p-6 rounded-lg shadow-md h-auto"
            >
              <h3 className="text-lg font-semibold mb-4 text-center">
                {pregunta}
              </h3>
              {pregunta !== "Seleccionar el curso y docente" && (
                <div className="relative w-full overflow-auto h-96">
                  {Object.keys(opciones).length > 0 ? (
                    <ChartComponent
                      data={{
                        labels: Object.keys(opciones),
                        datasets: [
                          {
                            label: "Cantidad",
                            data: Object.values(opciones),
                            backgroundColor:
                              ChartComponent === Line
                                ? "rgba(75,192,192,0.4)"
                                : ChartComponent === Bar
                                ? "rgba(153, 102, 255, 0.6)"
                                : [
                                    "#FF6384",
                                    "#36A2EB",
                                    "#FFCE56",
                                    "#4BC0C0",
                                    "#9966FF",
                                    "#FF9F40",
                                  ],
                            borderColor:
                              ChartComponent === Line
                                ? "rgba(75,192,192,1)"
                                : ChartComponent === Bar
                                ? "rgba(153, 102, 255, 1)"
                                : undefined,
                            borderWidth:
                              ChartComponent === Line || ChartComponent === Bar
                                ? 2
                                : undefined,
                            pointBackgroundColor:
                              ChartComponent === Line
                                ? [
                                    "#FF6384",
                                    "#36A2EB",
                                    "#FFCE56",
                                    "#4BC0C0",
                                    "#9966FF",
                                    "#FF9F40",
                                  ]
                                : undefined,
                            pointBorderColor:
                              ChartComponent === Line
                                ? "rgba(75,192,192,1)"
                                : undefined,

                            pointHoverBackgroundColor:
                              ChartComponent === Line
                                ? [
                                    "#FF6384",
                                    "#36A2EB",
                                    "#FFCE56",
                                    "#4BC0C0",
                                    "#9966FF",
                                    "#FF9F40",
                                  ]
                                : undefined,
                            pointHoverBorderColor:
                              ChartComponent === Line
                                ? "rgba(75,192,192,1)"
                                : undefined,
                            pointRadius:
                              ChartComponent === Line ? 6 : undefined,

                            pointBorderWidth:
                              ChartComponent === Line ? 1 : undefined,
                          },
                        ],
                      }}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false, // Evitar altura infinita
                        scales:
                          ChartComponent === Bar
                            ? {
                                x: {
                                  beginAtZero: true,
                                },
                                y: {
                                  beginAtZero: true,
                                },
                              }
                            : undefined,
                        plugins: {
                          legend: {
                            position: "top",
                            labels: {
                              generateLabels: (chart) => {
                                const labels = chart.data.labels;
                                return labels
                                  ? labels.map((label, index) => {
                                      let text = "";
                                      switch (label) {
                                        case "1":
                                          text = "1 - Totalmente en desacuerdo";
                                          break;
                                        case "2":
                                          text = "2 - En desacuerdo";
                                          break;
                                        case "3":
                                          text = "3 - Neutral";
                                          break;
                                        case "4":
                                          text = "4 - De acuerdo";
                                          break;
                                        case "5":
                                          text = "5 - Totalmente de acuerdo";
                                          break;
                                        default:
                                          text = label as string;
                                      }
                                      return {
                                        text,
                                        fillStyle: Array.isArray(
                                          chart.data.datasets[0].backgroundColor
                                        )
                                          ? chart.data.datasets[0]
                                              .backgroundColor[index]
                                          : undefined,
                                        hidden: false,
                                        index,
                                      };
                                    })
                                  : [];
                              },
                            },
                          },
                          tooltip: {
                            callbacks: {
                              label: function (context: any) {
                                let label = context.label || "";
                                if (label) {
                                  label += ": ";
                                }
                                label += context.raw;
                                return label;
                              },
                            },
                          },
                        },
                        elements:
                          ChartComponent === Line
                            ? {
                                line: {
                                  tension: 0.2,
                                },
                              }
                            : undefined,
                      }}
                    />
                  ) : (
                    <p className="text-center text-gray-500">
                      No hay datos disponibles
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        }
      )}
    </div>
  );
}
