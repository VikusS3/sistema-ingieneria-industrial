import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { EncuestaTableProps } from "@/src/app/types/Encuesta";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("nro", "Nro", 70),
  createColumn("programa", "Programa", 150),
  createColumn("ciclo", "Ciclo", 150),
  createColumn("curso_docente", "Curso / Docente", 150),
  createColumn("motivacion", "Motivación", 150),
  createColumn("claridad", "Claridad", 150),
  createColumn("metodos", "Metodos", 150),
  createColumn("actitud", "Actitud", 150),
  createColumn("objetivos", "Objetivos", 150),
  createColumn("material", "Material", 150),
  createColumn("expectativas", "Expectativas", 150),
  createColumn("novedad", "Novedad", 150),
  createColumn("soporte", "Soporte", 150),
  createColumn("comunicacion", "Comunicación", 150),
  createColumn("tramites", "Trámites", 150),
  createColumn("respuesta", "Respuesta", 150),
  createColumn("sugerencia", "Sugerencia", 150),
];

const EncuestaList: React.FC<EncuestaTableProps> = ({ encuestas }) => {
  const rows = encuestas.map((encuesta, index) => ({
    id: index + 1,
    nro: index + 1,
    programa: encuesta.programa,
    ciclo: encuesta.ciclo,
    curso_docente: encuesta.curso_docente,
    motivacion: encuesta.motivacion,
    claridad: encuesta.claridad,
    metodos: encuesta.metodos,
    actitud: encuesta.actitud,
    objetivos: encuesta.objetivos,
    material: encuesta.material,
    expectativas: encuesta.expectativas,
    novedad: encuesta.novedad,
    soporte: encuesta.soporte,
    comunicacion: encuesta.comunicacion,
    tramites: encuesta.tramites,
    respuesta: encuesta.respuesta,
    sugerencia: encuesta.sugerencia,
  }));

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
