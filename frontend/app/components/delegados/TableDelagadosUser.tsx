import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { DelegadoTableUserProps } from "@/app/types";

const columns: GridColDef[] = [
  { field: "nombre", headerName: "Nombre", flex: 1 },
  { field: "dni", headerName: "DNI", flex: 1 },
  { field: "telefono", headerName: "Teléfono", flex: 1 },
  { field: "semestre", headerName: "Semestre", flex: 1 },
  { field: "email", headerName: "Email", flex: 1 },
];

const DelegadoTableUser: React.FC<DelegadoTableUserProps> = ({ delegados }) => {
  const rows = delegados.map((delegado) => ({
    id: delegado.id_delegado,
    nombre: delegado.nombre,
    dni: delegado.dni,
    telefono: delegado.telefono,
    semestre: delegado.semestre,
    email: delegado.email,
  }));

  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        pageSizeOptions={[5, 10, 20]}
        pagination
      />
    </div>
  );
};

export default DelegadoTableUser;
