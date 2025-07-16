export interface Facultades {
  created_at: Date;
  id: number;
  postulantes_posgrado: number;
  unidad_posgrado: string;
  updated_at: Date;
  vacantes_posgrado: number;
}

export interface FacultadesTableProps {
  facultades: Facultades[];
  onFacultadesChange: (id: number) => void;
  handleDelete: (id: number) => void;
}
