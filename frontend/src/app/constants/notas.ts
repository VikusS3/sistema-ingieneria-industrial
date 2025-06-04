export const NUMEROS_EN_LETRAS: Record<number, string> = {
  0: "cero",
  1: "uno",
  2: "dos",
  3: "tres",
  4: "cuatro",
  5: "cinco",
  6: "seis",
  7: "siete",
  8: "ocho",
  9: "nueve",
  10: "diez",
  11: "once",
  12: "doce",
  13: "trece",
  14: "catorce",
  15: "quince",
  16: "dieciséis",
  17: "diecisiete",
  18: "dieciocho",
  19: "diecinueve",
  20: "veinte",
};

export const convertirANumeroEnLetras = (num: number): string => {
  return NUMEROS_EN_LETRAS[num] ?? "desconocido";
};
export const calcularPromedio = (nota1 = 0, nota2 = 0, nota3 = 0) => {
  const promedio = Math.round((nota1 + nota2 + nota3) / 3);
  const letras = convertirANumeroEnLetras(promedio);
  return { promedio, promedio_letras: letras };
};
