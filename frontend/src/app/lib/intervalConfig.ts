// intervalConfig.ts
export const INTERVALS = {
  polling: {
    weekday: 600000, // 10 minutos en días de semana
    weekend: 60000, // 1 minuto en fines de semana
  },
  pagination: {
    weekday: 1200000, // 20 minutos en días de semana
    weekend: 120000, // 2 minutos en fines de semana
  },
};
