// The signature device: a horizontal route with waypoints.
// It encodes the funnel truthfully — visitors really are at stop 1.
export default function JourneyLine({
  stops,
  current = 0
}: {
  stops: string[];
  current?: number;
}) {
  const n = stops.length;
  const w = 640;
  const pad = 24;
  const step = (w - pad * 2) / (n - 1);
  return (
    <svg
      viewBox={`0 0 ${w} 64`}
      className="w-full max-w-xl"
      role="img"
      aria-label={`Journey: ${stops.join(", then ")}`}
    >
      <line
        x1={pad} y1={24} x2={w - pad} y2={24}
        stroke="var(--route)" strokeWidth={2}
        pathLength={1} className="route-draw"
      />
      {stops.map((s, i) => (
        <g key={s} className="route-dot" style={{ animationDelay: `${0.3 + i * 0.18}s` }}>
          <circle
            cx={pad + step * i} cy={24} r={i === current ? 7 : 5}
            fill={i <= current ? "var(--route)" : "var(--paper)"}
            stroke="var(--route)" strokeWidth={2}
          />
          <text
            x={pad + step * i} y={52} textAnchor="middle"
            className="font-mono"
            fontSize={11.5}
            fill={i === current ? "var(--ink)" : "var(--mist)"}
          >
            {s.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}
