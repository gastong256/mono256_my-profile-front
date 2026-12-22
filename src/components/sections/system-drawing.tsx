// Each strand follows the same figure eight. Shifting its phase gives
// the bundle a twist while keeping both ends of every strand tangent.
const turn = Math.PI * 2;
const strandCount = 36;
const segments = 12;
const step = turn / segments;

function strand(phase: number) {
  // Sample a point and, for a cubic control point, offset it along
  // the tangent by one third of a segment.
  function point(t: number, direction = 0) {
    const wave = t + phase;
    const x = 170 * Math.cos(t) + 42 * Math.cos(wave);
    const y = 88 * Math.sin(2 * t) + 57 * Math.cos(wave);
    const dx = -170 * Math.sin(t) - 42 * Math.sin(wave);
    const dy = 176 * Math.cos(2 * t) - 57 * Math.sin(wave);
    const offset = (direction * step) / 3;
    return `${(x + dx * offset).toFixed(1)} ${(y + dy * offset).toFixed(1)}`;
  }

  // SVG's smooth cubic command reflects the previous control point.
  let path = `M${point(0)}C${point(0, 1)} `;
  for (let i = 1; i <= segments; i++) {
    const t = i * step;
    path += `${i === 1 ? "" : "S"}${point(t, -1)} ${point(t)}`;
  }
  return path + "Z";
}

const strands = Array.from({ length: strandCount }, (_, i) =>
  strand((turn * i) / strandCount)
);

export function SystemDrawing() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="profile-drawing"
      viewBox="0 0 540 420"
      fill="none"
    >
      <defs>
        <linearGradient id="thread-ink" x1="0" y1="0" x2="100%" y2="75%">
          <stop stopColor="var(--mono-text-low)" stopOpacity=".55" />
          <stop offset=".17" stopColor="var(--mono-gold)" />
          <stop offset=".33" stopColor="var(--mono-text)" />
          <stop offset=".5" stopColor="var(--mono-text-low)" stopOpacity=".7" />
          <stop
            offset=".67"
            stopColor="var(--mono-text-low)"
            stopOpacity=".45"
          />
          <stop offset=".83" stopColor="var(--mono-text-muted)" />
          <stop offset="1" stopColor="var(--mono-gold)" />
        </linearGradient>
      </defs>
      <g
        transform="translate(270 210) rotate(-17)"
        stroke="url(#thread-ink)"
        strokeWidth="1.05"
      >
        {strands.map((path, index) => (
          <path key={index} d={path} />
        ))}
      </g>
    </svg>
  );
}
