import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { AlumnosMatriculadosTableProps } from "../../types/AlumnosMatriculados";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("nro", "Nro", 70),
  createColumn("codigo_sm", "Código SM", 130),
  createColumn("dni", "DNI", 130),
  createColumn("alumno", "Alumno", 200),
  createColumn("programa", "Programa", 150),
  createColumn("semestre", "Semestre", 150),
  createColumn("curso", "Curso", 150),
  createColumn("course1", "Course1", 150),
  createColumn("course2", "Course2", 150),
  createColumn("course3", "Course3", 150),
  createColumn("course4", "Course4", 150),
  createColumn("fecha_solicitud", "Fecha Solicitud", 180),
];

const MatriculadosTable: React.FC<AlumnosMatriculadosTableProps> = ({
  alumnosMatriculados,
}) => {
  const rows = alumnosMatriculados.map((alumno, index) => ({
    id: index + 1,
    nro: index + 1,
    codigo_sm: alumno.codigo_sm,
    dni: alumno.dni,
    alumno: alumno.alumno,
    programa: alumno.programa,
    semestre: alumno.semestre,
    curso: alumno.curso,
    course1: alumno.course1,
    course2: alumno.course2,
    course3: alumno.course3,
    course4: alumno.course4,
    fecha_solicitud: alumno.fecha_solicitud,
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

export default MatriculadosTable;
