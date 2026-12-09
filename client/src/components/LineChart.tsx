import { useId } from 'react';

interface Props { values: number[]; labels: string[]; marker?: number; markerLabel?: string }

export default function LineChart({ values, labels, marker, markerLabel }: Props) {
  const gid = useId().replace(/:/g, '');
  if (!values.length) return null;
  const W = 300, H = 110, pad = 10;
  const max = Math.max(...values, 1);
  const pts = values.map((v, i) => [pad + (i * (W - 2 * pad)) / Math.max(values.length - 1, 1), H - pad - (v / max) * (H - 2 * pad - 14)]);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0]},${H} L${pts[0][0]},${H} Z`;
  const m = marker !== undefined ? pts[marker] : undefined;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={labels.map((l, i) => `${l}: ${values[i]}`).join(', ')}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a974ec" stopOpacity=".45" />
            <stop offset="1" stopColor="#a974ec" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#${gid})`} />
        <path d={line} fill="none" stroke="#7a35c9" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {m && (
          <g>
            <line x1={m[0]} x2={m[0]} y1={m[1]} y2={H} stroke="#4a1a7d" strokeDasharray="3 3" />
            <circle cx={m[0]} cy={m[1]} r="3.5" fill="#fff" stroke="#4a1a7d" strokeWidth="2" />
            {markerLabel && (
              <g>
                <rect x={m[0] - 17} y={m[1] - 24} width="34" height="15" rx="4" fill="#fff" stroke="#4a1a7d" />
                <text x={m[0]} y={m[1] - 13} textAnchor="middle" fontSize="9" fontWeight="700" fill="#2e0f4f">{markerLabel}</text>
              </g>
            )}
          </g>
        )}
      </svg>
      <div className="flex justify-between px-1 text-[11px] font-medium text-brand-700">
        {labels.map((l, i) => <span key={i}>{l}</span>)}
      </div>
    </div>
  );
}
