// Каркасные (wireframe) изометрические фигуры вместо изображений.
const shapes = {
  cube: (
    <g>
      <path d="M50 18 L82 36 L82 72 L50 90 L18 72 L18 36 Z" />
      <path d="M18 36 L50 54 L82 36" />
      <path d="M50 54 L50 90" />
      <path d="M18 36 L50 54 L82 72" opacity="0.45" />
    </g>
  ),
  pyramid: (
    <g>
      <path d="M50 16 L86 78 L14 78 Z" />
      <path d="M14 78 L50 62 L86 78" opacity="0.45" />
      <path d="M50 16 L50 62" opacity="0.7" />
    </g>
  ),
  helix: (
    <g>
      <path d="M30 12 C70 30 30 44 70 62 C30 80 70 94 70 94" />
      <path d="M70 12 C30 30 70 44 30 62 C70 80 30 94 30 94" opacity="0.5" />
      <circle cx="50" cy="30" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="50" cy="76" r="1.6" fill="currentColor" stroke="none" />
    </g>
  ),
  sphere: (
    <g>
      <circle cx="50" cy="52" r="34" />
      <ellipse cx="50" cy="52" rx="34" ry="12" opacity="0.6" />
      <ellipse cx="50" cy="52" rx="12" ry="34" opacity="0.6" />
      <path d="M16 52 L84 52" opacity="0.4" />
    </g>
  ),
};

export default function Wireframe({ shape = "cube", className = "" }) {
  return (
    <svg
      viewBox="0 0 100 104"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* опорные линии чертежа */}
      <path d="M6 52 H94" strokeDasharray="2 4" strokeWidth="0.5" opacity="0.5" />
      <path d="M50 4 V100" strokeDasharray="2 4" strokeWidth="0.5" opacity="0.5" />
      {shapes[shape] ?? shapes.cube}
    </svg>
  );
}
