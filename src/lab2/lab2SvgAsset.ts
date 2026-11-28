export const LAB2_PROFILE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Portrait avatar of Bablu Kumar">
  <defs>
    <linearGradient id="avatarCircle" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DBEAFE"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
  </defs>
  <circle cx="120" cy="120" r="116" fill="url(#avatarCircle)"/>
  <path d="M46 218 C58 168, 182 168, 194 218 Z" fill="#1E3A5F"/>
  <path d="M104 176 L120 200 L136 176 Z" fill="#FFFFFF"/>
  <path d="M115 186 L125 186 L122 214 L118 214 Z" fill="#DC2626"/>
  <rect x="108" y="142" width="24" height="36" rx="10" fill="#E8B999"/>
  <ellipse cx="120" cy="108" rx="38" ry="44" fill="#F3C9AA"/>
  <path d="M81 102 C82 64, 158 62, 159 102 C148 84, 134 78, 118 79 C102 80, 90 88, 81 102 Z" fill="#1E293B"/>
  <circle cx="106" cy="108" r="3.5" fill="#0F172A"/>
  <circle cx="134" cy="108" r="3.5" fill="#0F172A"/>
  <path d="M108 128 Q120 136 132 128" fill="none" stroke="#8C543A" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export function lab2SvgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
