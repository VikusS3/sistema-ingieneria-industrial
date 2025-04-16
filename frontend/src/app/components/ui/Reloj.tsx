// Reloj.tsx
"use client";
import { useEffect, useState } from "react";

export default function Reloj() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("es-PE", { hour12: true }));
    };

    updateTime(); // iniciar con el tiempo actual
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <h2 className="text-5xl font-extrabold text-center text-indigo-700">
      {currentTime || "Cargando..."}
    </h2>
  );
}
