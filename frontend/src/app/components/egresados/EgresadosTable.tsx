import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { EgresadosTableProps } from "../../types/Egresados";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("nro", "Nro", 70),
  createColumn("cod_alumno", "Código SM", 130),
  createColumn("ape_paterno", "Apellido Paterno", 130),
  createColumn("ape_materno", "Apellido Materno", 130),
  createColumn("nom_alumno", "Nombre", 200),
  createColumn("cod_sem_ult_mat", "Semestre", 150),
  createColumn("cod_maestria", "Maestría", 150),
  createColumn("ppd_hist", "PPD Hist", 150),
  createColumn("anio_ingreso", "Año Ingreso", 150),
  createColumn("cod_plan", "Plan", 150),
  createColumn("cod_especialidad", "Especialidad", 150),
];

const EgresadosTable: React.FC<EgresadosTableProps> = ({ egresados }) => {
  const rows = egresados.map((alumno, index) => ({
    id: index + 1,
    nro: index + 1,
    cod_alumno: alumno.cod_alumno,
    ape_paterno: alumno.ape_paterno,
    ape_materno: alumno.ape_materno,
    nom_alumno: alumno.nom_alumno,
    anio_ingreso: alumno.anio_ingreso,
    cod_sem_ult_mat: `${alumno.cod_sem_ult_mat.slice(
      0,
      4
    )}-${alumno.cod_sem_ult_mat.slice(-1)}`,
    cod_maestria: alumno.cod_maestria,
    cod_plan: alumno.cod_plan,
    cod_especialidad: alumno.cod_especialidad,
    ppd_hist: alumno.ppd_hist,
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

export default EgresadosTable;
