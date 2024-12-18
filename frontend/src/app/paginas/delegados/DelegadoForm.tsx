"use client";

import { useDelegadoForm } from "@/src/app/hooks/Delegados/useDelegadoForm";

interface DelegadoFormProps {
  delegadoId?: number; // Para distinguir entre crear y editar
  onDelegadoChange: (id?: number) => void; // Prop para notificar al padre que se cambió el delegado
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se creó o editó el delegado
}

const DelegadoForm: React.FC<DelegadoFormProps> = ({
  delegadoId,
  onDelegadoChange,
  onSubmitSuccess,
}) => {
  const {
    dni,
    email,
    handleCancel,
    handleSubmit,
    semestre,
    nombre,
    estado,
    setEstado,
    setDni,
    setEmail,
    setNombre,
    setTelefono,
    loading,
    telefono,
    semestres,
    setSemestre,
  } = useDelegadoForm(delegadoId, onDelegadoChange, onSubmitSuccess);

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre">Nombres</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="dni">DNI</label>
        <input
          type="text"
          id="dni"
          value={dni}
          onChange={(e) => {
            const dniValue = e.target.value;
            // Validar que solo acepte números y que el máximo sean 8 dígitos
            if (/^\d{0,11}$/.test(dniValue)) {
              setDni(dniValue);
            }
          }}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
          maxLength={11}
          placeholder="11 dígitos"
        />
        {dni.length > 0 && dni.length !== 8 && dni.length !== 11 && (
          <p className="text-red-500">El DNI debe tener 8 o 11 dígitos</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="telefono">Teléfono</label>
        <input
          type="text"
          id="telefono"
          value={telefono}
          onChange={(e) => {
            const telefonoValue = e.target.value;
            // Validar que solo acepte números y que el máximo sean 9 dígitos
            if (/^\d{0,9}$/.test(telefonoValue)) {
              setTelefono(telefonoValue);
            }
          }}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
          maxLength={9} // Limitar el input a 9 dígitos en HTML
          placeholder="9 dígitos"
        />
        {telefono.length > 0 && telefono.length < 9 && (
          <p className="text-red-500">El teléfono debe tener 9 dígitos</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="semestre">Semestre</label>
        <select
          id="semestre"
          value={semestre}
          onChange={(e) => setSemestre(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        >
          <option value="">Selecciona un semestre</option>
          {semestres.map((semestre) => (
            <option key={semestre.id_semestre} value={semestre.nombre}>
              {semestre.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="estado">Estado</label>
        <select
          id="estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        >
          <option value="">Selecciona un estado</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      <div className="flex gap-4 col-span-1 md:col-span-2">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default DelegadoForm;
