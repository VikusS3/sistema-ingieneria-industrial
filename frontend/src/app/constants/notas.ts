export const NUMEROS_EN_LETRAS: Record<number, string> = {
  0: "CERO",
  1: "UNO",
  2: "DOS",
  3: "TRES",
  4: "CUATRO",
  5: "CINCO",
  6: "SEIS",
  7: "SIETE",
  8: "OCHO",
  9: "NUEVE",
  10: "DIEZ",
  11: "ONCE",
  12: "DOCE",
  13: "TRECE",
  14: "CATORCE",
  15: "QUINCE",
  16: "DIECISEIS",
  17: "DIECISIETE",
  18: "DIECIOCHO",
  19: "DIECINUEVE",
  20: "VEINTI",
};

export const convertirANumeroEnLetras = (num: number): string => {
  return NUMEROS_EN_LETRAS[num] ?? "DESCONOCIDO";
};
export const calcularPromedio = (nota1 = 0, nota2 = 0, nota3 = 0) => {
  const promedio = Math.round((nota1 + nota2 + nota3) / 3);
  const letras = convertirANumeroEnLetras(promedio);
  return { promedio, promedio_letras: letras };
};
