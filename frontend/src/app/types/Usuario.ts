export interface Usuario {
  id_usuario: number;
  nombre: string;
  apellido: string;
  correo: string;
  dni: string;
  rol: string;
  estado: string;
}

export interface UserCardProps {
  usuario: Usuario[];
  onUserChange: (id: number) => void;
  handleDelete: (id: number) => void;
}
