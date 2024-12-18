import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { DelegadoTableUserProps } from "@/src/app/types";
import { esES } from "@mui/x-data-grid/locales";
const columns: GridColDef[] = [
  { field: "nombre", headerName: "NOMBRES", flex: 1 },
  { field: "dni", headerName: "DNI", flex: 1 },
  { field: "telefono", headerName: "TELÉFONO", flex: 1 },
  { field: "semestre", headerName: "SEMESTRE", flex: 1 },
  { field: "email", headerName: "EMAIL", flex: 1 },
];

const DelegadoTableUser: React.FC<DelegadoTableUserProps> = ({ delegados }) => {
  const rows = delegados.map((delegado) => ({
    id: delegado.id_delegado,
    nombre: delegado.nombre,
    dni: delegado.dni,
    telefono: delegado.telefono,
    semestre: delegado.semestre,
    email: delegado.email,
    estado: delegado.estado,
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getRowClassForDelegado = (params: any) => {
    return params.row.estado === "activo" ? "active-row" : "inactive-row";
  };

  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        getRowClassName={getRowClassForDelegado}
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
        pageSizeOptions={[5, 10, 20]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default DelegadoTableUser;
