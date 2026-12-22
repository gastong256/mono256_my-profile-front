import { homeContent } from "@/content/home";

const outline = "M-144 0 0-72 144 0 0 72Z";

function Layer({ y, primary = false }: { y: number; primary?: boolean }) {
  return (
    <g
      transform={`translate(270 ${y})`}
      stroke={primary ? "var(--mono-gold)" : "var(--mono-text-low)"}
      strokeLinejoin="round"
    >
      <path d="M-144 0v17L0 89l144-72V0" fill="var(--mono-bg-soft)" />
      <path d="M-144 0v17L0 89V72Z" fill="var(--mono-surface-raised)" />
      <path d={outline} fill="var(--mono-surface)" />
      <path d={outline} fill="url(#plate-grid)" strokeWidth="1.5" />
      <path d="M-120 0 0-60 120 0 0 60Z" fill="none" opacity=".55" />
      <path d="M-140 11l136 68M116 22l22-11" strokeWidth="2" opacity=".55" />
      {[-112, -100, -88, -76].map((x) => (
        <path
          key={x}
          d={`M${-x} ${78 + x / 2}l-6 3`}
          strokeWidth="3"
          stroke="var(--mono-gold)"
        />
      ))}
      <g fill="var(--mono-bg)">
        {[
          [0, 63],
          [-126, 0],
          [126, 0],
          [0, -63],
        ].map(([x, cy]) => (
          <ellipse key={x + "-" + cy} cx={x} cy={cy} rx="4" ry="2.25" />
        ))}
      </g>
    </g>
  );
}

// An exploded view of a service stack, drawn on a 2:1 isometric grid.
export function SystemDrawing() {
  const [apis, workers, storage] = homeContent.hero.illustration;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="profile-drawing"
      viewBox="0 0 540 420"
      fill="none"
    >
      <defs>
        <pattern
          id="plate-grid"
          width="48"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 48 24M0 24 48 0"
            stroke="var(--mono-text-low)"
            strokeOpacity=".24"
            strokeWidth=".75"
          />
        </pattern>
        <radialGradient id="grid-fade">
          <stop offset=".4" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="drawing-mask">
          <rect width="540" height="420" fill="url(#grid-fade)" />
        </mask>
        <g id="chip" stroke="var(--mono-gold)" strokeLinejoin="round">
          <path d="M-48 0v11L0 35l48-24V0" fill="var(--mono-bg)" />
          <path
            d="M0 35V24m0 0L-48 0 0-24 48 0 0 24Z"
            fill="var(--mono-surface-raised)"
          />
          <path d="M-28 0 0-14 28 0 0 14Z" fill="var(--mono-gold-wash)" />
          <path d="M-11 0 0-5.5 11 0 0 5.5Z" fill="var(--mono-gold)" />
        </g>
      </defs>
      <rect
        width="540"
        height="420"
        fill="url(#plate-grid)"
        mask="url(#drawing-mask)"
      />
      <g stroke="var(--mono-text-muted)" opacity=".5">
        <path
          d="m78 96 192-96 192 96v214l-192 96-192-96zM126 98v210m288-210v210M270 12v396"
          strokeDasharray="3 7"
        />
        <path d="M72 96h12m-6-6v12m378-6h12m-6-6v12M72 310h12m-6-6v12m378-6h12m-6-6v12" />
      </g>
      <Layer y={308} />
      <path
        d="m174 332 48-24 48 24 48-24 48 24m-168 12 24-12 48 24 48-24 24 12"
        stroke="var(--mono-text-muted)"
      />
      <Layer y={203} />
      <g stroke="var(--mono-gold)">
        <path
          d="m174 227 24-12 72 36 72-36 24 12m-168 12 12-6 60 30 60-30 12 6"
          opacity=".6"
        />
        <path
          d="M144 203V98m252 105V98M144 308V203m252 105V203M270 371V161"
          strokeDasharray="4 5"
        />
        {[144, 396, 270].map((x) => (
          <g key={x} transform={`translate(${x} ${x === 270 ? 63 : 0})`}>
            <circle cy="144" r="3" fill="var(--mono-gold)" />
            <circle cy="249" r="3" fill="var(--mono-gold)" />
          </g>
        ))}
      </g>
      <Layer y={98} primary />
      <g stroke="var(--mono-gold)" strokeWidth="1.25">
        <path d="M234 104 198 86h-24m84 36-24 12h-18m90-30 36-18h24m-84 36 24 12h18m-54-60 36-18M258 80l-36-18" />
        {[
          [174, 86],
          [216, 134],
          [366, 86],
          [324, 134],
          [306, 56],
          [222, 62],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="3" fill="var(--mono-bg)" />
        ))}
      </g>
      <use href="#chip" x="270" y="87" />
      <g stroke="var(--mono-gold)" strokeWidth="1.2">
        <path d="M388 85 424 49h42M126 211l-34-34H18m386 153 29 29h90" />
        <g fill="var(--mono-gold)">
          <circle cx="388" cy="85" r="3" />
          <circle cx="126" cy="211" r="3" />
          <circle cx="404" cy="330" r="3" />
        </g>
      </g>
      <g className="font-mono" fontSize="16" fill="var(--mono-text)">
        <text x="424" y="40">
          {apis}
        </text>
        <text x="18" y="167">
          {workers}
        </text>
        <text x="445" y="350">
          {storage}
        </text>
      </g>
    </svg>
  );
}
