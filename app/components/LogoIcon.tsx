import type { CSSProperties } from "react";

// Colonnes de l'icône, mesurées sur la maquette Figma (en px, icône de 19 x 21)
// top = barre claire du haut (bouge de dy px), bottom = barre violette du bas (fixe)
const BARS = [
  { x: 0, top: { y: 3.33, h: 11 }, bottom: 8, dy: 4 },
  { x: 4, top: { y: 0, h: 14 }, bottom: 9.66, dy: 6 },
  { x: 8, top: { y: 2, h: 12 }, bottom: 5.33, dy: 3 },
  { x: 12, top: { y: 5, h: 9 }, bottom: 9, dy: 7 },
  { x: 16, top: { y: 0, h: 14 }, bottom: 6.33, dy: 5 },
];

// Icône du logo : un égaliseur dont les barres du haut descendent et remontent
export function LogoIcon() {
  return (
    <svg width="19" height="21" viewBox="0 0 19 21" aria-hidden="true">
      {/* Les deux dégradés de la maquette */}
      <defs>
        <linearGradient id="logo-top" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f99885" />
          <stop offset="1" stopColor="#df392b" />
        </linearGradient>
        <linearGradient id="logo-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f4320b" />
          <stop offset="1" stopColor="#5465f7" />
        </linearGradient>
      </defs>

      {/* Barres du bas d'abord, pour que celles du haut passent par-dessus */}
      {BARS.map((bar) => (
        <rect key={`b${bar.x}`} x={bar.x} y="11" width="3" height={bar.bottom} rx="1.5" fill="url(#logo-bottom)" />
      ))}
      {BARS.map((bar) => (
        <rect
          key={`t${bar.x}`}
          x={bar.x}
          y={bar.top.y}
          width="3"
          height={bar.top.h}
          rx="1.5"
          fill="url(#logo-top)"
          className="animate-equalizer motion-reduce:animate-none"
          // --dy donne à chaque barre sa propre hauteur de saut
          style={{ "--dy": `${bar.dy}px` } as CSSProperties}
        />
      ))}
    </svg>
  );
}
