import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { EncuestaTableProps } from "@/src/app/types/Encuesta";
import { createColumn } from "../../utils/createColumns";
import { promedio } from "../../utils/promeidoColumns";

const columns: GridColDef[] = [
  createColumn("nro", "Nro", 70),
  createColumn("programa", "Programa", 150),
  createColumn("ciclo", "Ciclo", 100),
  createColumn("curso_docente", "Curso / Docente", 250),

  // Nuevas columnas de promedio
  createColumn("promedio_docente", "Prom. Docente", 150),
  createColumn("promedio_curso", "Prom. Curso", 150),
  createColumn("promedio_unidad", "Prom. Unidad Académica", 150),

  createColumn("sugerencia", "Sugerencia", 200),
];

const EncuestaList: React.FC<EncuestaTableProps> = ({ encuestas }) => {
  const rows = encuestas.map((encuesta, index) => {
    const promedioDocente = promedio([
      encuesta.motivacion,
      encuesta.claridad,
      encuesta.metodos,
      encuesta.actitud,
    ]);

    const promedioCurso = promedio([
      encuesta.objetivos,
      encuesta.material,
      encuesta.expectativas,
      encuesta.novedad,
    ]);

    const promedioUnidad = promedio([
      encuesta.soporte,
      encuesta.comunicacion,
      encuesta.tramites,
      encuesta.respuesta,
    ]);

    return {
      id: index + 1,
      nro: index + 1,
      programa: encuesta.programa,
      ciclo: encuesta.ciclo,
      curso_docente: encuesta.curso_docente,

      // Nuevas columnas
      promedio_docente: promedioDocente,
      promedio_curso: promedioCurso,
      promedio_unidad: promedioUnidad,
      sugerencia: encuesta.sugerencia,
    };
  });
  return (
    <div style={{ height: 650, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
        }}
        pageSizeOptions={[5, 10, 20]}
        pagination
        sx={{
          "& .MuiDataGrid-row": {
            backgroundColor: "#f9f9f9", // Color de las filas
            "&:nth-of-type(even)": {
              backgroundColor: "#f0f0f0", // Color alterno para filas pares
            },
            "&:hover": {
              backgroundColor: "#d3d3d3", // Color al pasar el cursor
            },
          },
        }}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default EncuestaList;
