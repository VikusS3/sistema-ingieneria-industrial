import { DocenteTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const columns: GridColDef[] = [
  { field: "nombre", headerName: "NOMBRES", width: 150 },
  { field: "apellido", headerName: "APELLIDOS", width: 150 },

  { field: "dni", headerName: "DNI", width: 130 },
  { field: "grado_academico", headerName: "GRADO ACADÉMICO", width: 180 },
  { field: "telefono", headerName: "TELÉFONO", width: 130 },
  { field: "cumpleanios", headerName: "CUMPLEAÑOS", width: 130 },
  { field: "email", headerName: "EMAIL", width: 200 },
  { field: "contrato", headerName: "CONTRATO", width: 130 },
];
export const TableDocentesUser: React.FC<DocenteTableUserProps> = ({
  docentes,
}) => {
  const rows = docentes.map((docente, index) => ({
    id: index + 1,
    nombre: docente.nombre,
    apellido: docente.apellido,
    biografia: docente.biografia,
    dni: docente.dni,
    grado_academico: docente.grado_academico,
    telefono: docente.telefono,
    cumpleanios: docente.cumpleanios,
    email: docente.email,
    contrato: docente.contrato,
    estado: docente.estado,
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getRowClassForDocente = (params: any) => {
    return params.row.estado === 0 ? "active-row" : "inactive-row";
  };

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        getRowClassName={getRowClassForDocente}
        sx={{
          "& .active-row": {
            backgroundColor: "#fdfdfd", // Verde para filas activas
          },
          "& .inactive-row": {
            backgroundColor: "#ffe0e0", // Rojo para filas inactivas
            "&:hover": {
              backgroundColor: "#ffe0e0", // Evita que el hover cambie el color
              cursor: "not-allowed", // Cambia el cursor para indicar que está deshabilitado
            },
          },
        }}
        pageSizeOptions={[8, 16, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
