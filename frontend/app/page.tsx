"use client";

import { Calendar, LogIn, Clock, BadgeHelp } from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import CustomButton from "./components/ButonPage";

export default function Home() {
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleClickHorario = () => handleNavigation("/paginas/visual/");
  const handleClickLogin = () => handleNavigation("/paginas/login/");
  const handleClickSustentaciones = () =>
    handleNavigation("/paginas/visual/sustentaciones/");
  const handleClickEventos = () => handleNavigation("/paginas/visual/eventos/");

  const handleClickMesasDeAyuda = () =>
    handleNavigation("/paginas/visual/mesaDeAyuda/");
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 flex flex-col items-center justify-center p-4"
      style={{
        backgroundImage: "url('/ingieneria-industrial.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Main Content Container */}
      <div className="max-w-3xl w-full text-center space-y-8">
        {/* Logo and Text Section */}
        <div className="space-y-6">
          <div
            className="bg-white p-2 rounded-full w-56 h-56 mx-auto flex
         justify-center items-center shadow-xl"
          >
            <Image
              src="/logo.webp"
              alt="UNMSM Logo"
              width={192}
              height={192}
              quality={100}
              className="rounded-full"
            />
          </div>

          <div className="space-y-2">
            <h1 className="text-black text-4xl font-bold tracking-tight">
              Universidad Nacional Mayor de San Marcos
            </h1>
            <h2 className="text-zlate-800 text-xl font-medium">
              Facultad de Ingeniería Industrial - Unidad de Posgrado
            </h2>
          </div>
        </div>

        {/* Buttons Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto px-4">
          <CustomButton
            onClick={handleClickLogin}
            icon={<LogIn />}
            label="Iniciar Sesión"
          />

          <CustomButton
            onClick={handleClickSustentaciones}
            icon={<Calendar />}
            label="Sustentaciones"
          />

          <CustomButton
            onClick={handleClickEventos}
            icon={<Clock />}
            label="Eventos"
          />

          <CustomButton
            onClick={handleClickHorario}
            icon={<Clock />}
            label="Horario"
          />

          <CustomButton
            onClick={handleClickMesasDeAyuda}
            icon={<BadgeHelp />}
            label="Mesa de Ayuda"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 text-black/85 text-sm">
        © {new Date().getFullYear()} Universidad Nacional Mayor de San Marcos
      </div>
    </div>
  );
}
