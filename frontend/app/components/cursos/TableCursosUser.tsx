// CursosTable.tsx
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { CursosTableUserProps } from "@/app/types";

const columns: GridColDef[] = [
  { field: "nombre", headerName: "Nombre", width: 250 },
  { field: "ciclo", headerName: "Ciclo", width: 110 },
  { field: "seccion", headerName: "Sección", width: 110 },
  { field: "creditaje", headerName: "Creditaje", width: 130 },
  { field: "id_programa", headerName: "ID Programa", width: 130 },
  { field: "id_delegado", headerName: "ID Delegado", width: 120 },
];

const CursosTableUser: React.FC<CursosTableUserProps> = ({ cursos }) => {
  const rows = cursos.map((curso) => ({
    id: curso.id_curso,
    nombre: curso.nombre,
    ciclo: curso.ciclo,
    seccion: curso.seccion,
    creditaje: curso.creditaje,
    id_programa: curso.programa.nombre,
    id_delegado: curso.delegado.nombre,
  }));
  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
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

export default CursosTableUser;
