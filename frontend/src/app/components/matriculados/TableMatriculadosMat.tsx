import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";
import { AlumnosMatriculadosMatTableProps } from "../../types/AlumnosMat";

const columns: GridColDef[] = [
  createColumn("nro", "Nro", 50),
  // createColumn("cod_alumno", "Código Alumno", 130),
  createColumn("ape_paterno", "Apellido Paterno", 150),
  createColumn("ape_materno", "Apellido Materno", 150),
  createColumn("nom_alumno", "Nombre Alumno", 200),
  // createColumn("anio_ingreso", "Año Ingreso", 130),
  // createColumn("cod_semestre", "Código Semestre", 150),
  // createColumn("cod_plan", "Código Plan", 150),
  // createColumn("cod_especialidad", "Código Especialidad", 150),
  // createColumn("cod_asignatura", "Código Asignatura", 150),
  createColumn("cod_seccion", "Código Sección", 80),
  createColumn("num_ciclo_ano_asig", "Ciclo Año Asignatura", 80),
  createColumn("cod_maestria", "Código Maestría", 80),
  createColumn("des_asignatura", "Descripción Asignatura", 500),
  // createColumn("num_creditaje", "Créditos", 100),
  // createColumn("mod_user", "Modificado Por", 150),
  createColumn("mod_fecha", "Fecha Modificación", 180),
  // createColumn("rep_plan_actual", "Repetición Plan Actual", 200),
  // createColumn("sede_alumno", "Sede Alumno", 150),
  // createColumn("rep_x_equiv", "Repetición por Equivalencia", 200),
  createColumn("coe_alumno", "COE Alumno", 150),
];

const MatriculadosMatTable: React.FC<AlumnosMatriculadosMatTableProps> = ({
  alumnosMatriculados,
}) => {
  const rows = alumnosMatriculados.map((alumno, index) => {
    // Concatenar las asignaturas si hay más de una
    const desAsignaturas = alumno.des_asignaturas
      ? alumno.des_asignaturas.split(", ").join(", ")
      : ""; // Asumimos que las asignaturas están separadas por coma

    return {
      id: index + 1,
      nro: index + 1,
      cod_alumno: alumno.cod_alumno,
      ape_paterno: alumno.ape_paterno,
      ape_materno: alumno.ape_materno,
      nom_alumno: alumno.nom_alumno,
      anio_ingreso: alumno.anio_ingreso,
      cod_semestre: alumno.cod_semestre,
      cod_plan: alumno.cod_plan,
      cod_especialidad: alumno.cod_especialidad,
      cod_asignatura: alumno.cod_asignatura,
      cod_seccion: alumno.cod_seccion,
      num_ciclo_ano_asig: alumno.num_ciclo_ano_asig,
      cod_grupo: alumno.cod_grupo,
      cod_aula: alumno.cod_aula,
      cod_maestria: alumno.cod_maestria,
      des_asignatura: desAsignaturas, // Mostramos las asignaturas agrupadas
      num_creditaje: alumno.num_creditaje,
      mod_user: alumno.mod_user,
      mod_fecha: alumno.mod_fecha,
      rep_plan_actual: alumno.rep_plan_actual,
      sede_alumno: alumno.sede_alumno,
      rep_x_equiv: alumno.rep_x_equiv,
      coe_alumno: alumno.coe_alumno,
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
        pageSizeOptions={[10, 20, 40]}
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

export default MatriculadosMatTable;
