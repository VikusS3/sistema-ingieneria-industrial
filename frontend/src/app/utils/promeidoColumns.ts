export const promedio = (valores: (number | null | undefined)[]): number => {
  const numeros = valores.map(Number).filter((n) => !isNaN(n));
  const suma = numeros.reduce((acc, n) => acc + n, 0);
  return numeros.length > 0
    ? parseFloat((suma / numeros.length).toFixed(2))
    : 0;
};
