export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

export const hslToRgb = (h, s, l) => {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return {
    r: Math.round(255 * f(0)),
    g: Math.round(255 * f(8)),
    b: Math.round(255 * f(4))
  };
};

export const rgbToHex = (r, g, b) =>
  `#${[r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')}`;

export const hslToHex = (h, s, l) => {
  const { r, g, b } = hslToRgb(h, s, l);
  return rgbToHex(r, g, b);
};

export const generateHarmonies = (base, mode) => {
  const { h, s, l } = base;
  switch (mode) {
    case 'monochromatic':
      return [
        base,
        { h, s, l: clamp(l + 20, 0, 100) },
        { h, s: clamp(s - 30, 0, 100), l: clamp(l - 15, 0, 100) },
        { h, s: clamp(s - 15, 0, 100), l: clamp(l + 35, 0, 100) },
      ];
    case 'complementary':
      return [
        base,
        { h: (h + 180) % 360, s, l },
        { h, s, l: clamp(l - 20, 0, 100) },
        { h: (h + 180) % 360, s, l: clamp(l + 20, 0, 100) },
      ];
    case 'triad':
      return [
        base,
        { h: (h + 120) % 360, s, l },
        { h: (h + 240) % 360, s, l },
        { h, s: clamp(s - 20, 0, 100), l: clamp(l + 20, 0, 100) },
      ];
    case 'tetrad':
      return [
        base,
        { h: (h + 90) % 360, s, l },
        { h: (h + 180) % 360, s, l },
        { h: (h + 270) % 360, s, l },
      ];
    case 'analogous':
      return [
        { h: (h - 30 + 360) % 360, s, l },
        base,
        { h: (h + 30) % 360, s, l },
        { h: (h + 60) % 360, s, l },
      ];
    default:
      return [base];
  }
};

export const generateShades = (color) => {
  const shades = [];
  for (let i = 5; i > 0; i--) {
    shades.push({ ...color, l: clamp(color.l + (100 - color.l) * (i / 6), 0, 100) });
  }
  shades.push(color);
  for (let i = 1; i <= 5; i++) {
    shades.push({ ...color, l: clamp(color.l * (1 - (i / 6)), 0, 100) });
  }
  return shades;
};
