export const hz = (midi: number): number => Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));

export const seeded = (seed: number): (() => number) => {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const round = (value: number): number => Number(value.toFixed(4));

export const panned = (pan?: number): { pan?: number } => (pan === undefined ? {} : { pan });
