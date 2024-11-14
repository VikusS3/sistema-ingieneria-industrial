"use client";

import { Calendar, LogIn, Clock } from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleClickHorario = () => {
    router.push("/pages/visual/");
  };

  const handleClickLogin = () => {
    router.push("/pages/login/");
  };

  const handleClickSustentaciones = () => {
    router.push("/pages/visual/sustentaciones/");
  };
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
          <button
            onClick={handleClickLogin}
            className="flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-blue-900 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl group"
          >
            <LogIn className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
            <span>Login</span>
          </button>

          <button
            onClick={handleClickSustentaciones}
            className="flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-blue-900 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl group"
          >
            <Calendar className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
            <span>Sustentaciones</span>
          </button>

          <button
            onClick={handleClickHorario}
            className="flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-blue-900 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl group"
          >
            <Clock className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
            <span>Horario</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 text-black/85 text-sm">
        © {new Date().getFullYear()} Universidad Nacional Mayor de San Marcos
      </div>
    </div>
  );
}
