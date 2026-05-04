'use client';

import { useMemo, useRef, useState } from 'react';

type Point = { date: string; value: number };

type Props = {
  data: Point[];
  height?: number;
  format?: (v: number) => string;
  color?: string;
  fillFrom?: string;
  fillTo?: string;
  showGrid?: boolean;
};

// Catmull-Rom to cubic Bezier so we get a smooth, premium curve.
function smoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return '';
  const d: string[] = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }
  return d.join(' ');
}

export function SparkLine({
  data,
  height = 240,
  format = (v) => v.toLocaleString(),
  color = '#f5a623',
  fillFrom = 'rgba(245,166,35,0.32)',
  fillTo = 'rgba(245,166,35,0)',
  showGrid = true,
}: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [hover, setHover] = useState<{ i: number; x: number; y: number } | null>(null);

  const W = 1000; // virtual viewBox width
  const H = height;
  const padX = 16;
  const padTop = 18;
  const padBot = 28;

  const { points, lineD, areaD, ticks, min, max } = useMemo(() => {
    const vals = data.map((d) => d.value);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min || 1;

    const innerW = W - padX * 2;
    const innerH = H - padTop - padBot;

    const points = data.map((d, i) => {
      const x = padX + (i / (data.length - 1)) * innerW;
      // Add a touch of headroom above max so peaks aren't on the ceiling
      const y = padTop + innerH - ((d.value - min) / range) * innerH * 0.92 - innerH * 0.04;
      return { x, y, raw: d };
    });

    const lineD = smoothPath(points);
    const areaD = `${lineD} L ${points[points.length - 1].x} ${H - padBot} L ${points[0].x} ${H - padBot} Z`;

    // 4 horizontal grid ticks
    const ticks = [0, 0.33, 0.66, 1].map((t) => padTop + innerH - innerH * t * 0.92 - innerH * 0.04);

    return { points, lineD, areaD, ticks, min, max };
  }, [data, H]);

  function onMove(e: React.MouseEvent<SVGSVGElement>) {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    let nearest = 0;
    let dmin = Infinity;
    for (let i = 0; i < points.length; i++) {
      const d = Math.abs(points[i].x - px);
      if (d < dmin) { dmin = d; nearest = i; }
    }
    setHover({ i: nearest, x: points[nearest].x, y: points[nearest].y });
  }

  function onLeave() { setHover(null); }

  const gid = useMemo(() => `g${Math.random().toString(36).slice(2, 8)}`, []);

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <svg
        className="ta-chart-svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        role="img"
        aria-label="Trend chart"
      >
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillFrom} />
            <stop offset="100%" stopColor={fillTo} />
          </linearGradient>
        </defs>

        {showGrid && ticks.map((t: number, i: number) => (
          <line key={i} x1={padX} y1={t} x2={W - padX} y2={t}
                stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
        ))}

        <path d={areaD} fill={`url(#${gid})`} />
        <path d={lineD} fill="none" stroke={color} strokeWidth={2.5}
              strokeLinecap="round" strokeLinejoin="round" />

        {hover && (
          <>
            <line
              x1={hover.x} x2={hover.x}
              y1={padTop} y2={H - padBot}
              stroke="rgba(255,255,255,0.16)" strokeWidth={1} strokeDasharray="2 4"
            />
            <circle cx={hover.x} cy={hover.y} r={6} fill="rgba(245,166,35,0.18)" />
            <circle cx={hover.x} cy={hover.y} r={4} fill={color} />
          </>
        )}

        {/* X axis labels */}
        {data.map((d, i) => (
          (i === 0 || i === data.length - 1 || i === Math.floor(data.length / 2)) && (
            <text
              key={i}
              x={points[i].x}
              y={H - 8}
              fontSize="11"
              fill="rgba(255,255,255,0.40)"
              textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
              fontFamily="Manrope, sans-serif"
              fontWeight={500}
              letterSpacing="0.04em"
            >
              {d.date}
            </text>
          )
        ))}
      </svg>

      {hover && wrapRef.current && (
        (() => {
          const containerW = wrapRef.current!.clientWidth;
          const left = (hover.x / W) * containerW;
          const top = (hover.y / H) * height;
          const p = points[hover.i].raw;
          return (
            <div
              className="ta-chart-tip"
              style={{ left, top }}
            >
              <div className="tip-date">{p.date}</div>
              <div>{format(p.value)}</div>
            </div>
          );
        })()
      )}
    </div>
  );
}
