import React, { useMemo } from 'react';

export type ChartType = 'line' | 'bar' | 'sparkline' | 'donut';

interface ChartProps {
  type: ChartType;
  data: Array<{ label: string; value: number }>;
  width?: number;
  height?: number;
  accentColor?: string;
  showLabels?: boolean;
  className?: string;
}

const DEFAULT_ACCENT = '#8B2CF5';

export const Chart: React.FC<ChartProps> = ({
  type = 'line',
  data = [],
  width = 320,
  height = 160,
  accentColor = DEFAULT_ACCENT,
  showLabels = true,
  className = '',
}) => {
  const values = data.map((d) => d.value);
  const labels = data.map((d) => d.label);
  const maxVal = Math.max(...values, 1);
  const minVal = Math.min(...values, 0);

  const points = useMemo(() => {
    if (values.length === 0) return '';
    const step = width / Math.max(1, values.length - 1);
    return values
      .map((v, i) => {
        const x = i * step;
        const y = height - 40 - ((v - minVal) / Math.max(1, maxVal - minVal)) * (height - 80);
        return `${x},${y}`;
      })
      .join(' ');
  }, [values, width, height, minVal, maxVal]);

  const barRects = useMemo(() => {
    if (values.length === 0) return '';
    const barWidth = width / values.length * 0.6;
    const gap = width / values.length * 0.4;
    return values
      .map((v, i) => {
        const x = i * (barWidth + gap) + gap / 2;
        const barHeight = ((v - minVal) / Math.max(1, maxVal - minVal)) * (height - 80);
        const y = height - 40 - barHeight;
        return `<rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" fill="${accentColor}" rx="2" />`;
      })
      .join('');
  }, [values, width, height, minVal, maxVal, accentColor]);

  const donutPath = useMemo(() => {
    if (values.length === 0) return '';
    const total = values.reduce((a, b) => a + b, 0);
    const cx = width / 2;
    const cy = height / 2;
    const r = Math.min(width, height) / 2 - 30;
    let currentAngle = -90;
    const paths = values.map((v) => {
      const sliceAngle = (v / total) * 360;
      const endAngle = currentAngle + sliceAngle;
      const x1 = cx + r * Math.cos((currentAngle * Math.PI) / 180);
      const y1 = cy + r * Math.sin((currentAngle * Math.PI) / 180);
      const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180);
      const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180);
      const largeArcFlag = sliceAngle > 180 ? 1 : 0;
      const d = `M ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
      currentAngle = endAngle;
      return d;
    });
    return paths.join(' ');
  }, [values, width, height]);

  if (type === 'sparkline') {
    return (
      <svg
        width={width}
        height={height}
        className={className}
        role="img"
        aria-label="Sparkline chart"
      >
        <polyline
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
        {showLabels && (
          <text
            x={width - 4}
            y={16}
            textAnchor="end"
            fontSize="10"
            fontFamily="monospace"
            fill="var(--text-muted)"
          >
            {values[values.length - 1]?.toFixed(0) ?? '--'}
          </text>
        )}
      </svg>
    );
  }

  if (type === 'bar') {
    return (
      <svg
        width={width}
        height={height}
        className={className}
        role="img"
        aria-label="Bar chart"
      >
        {barRects}
        {showLabels && values.map((v, i) => (
          <text
            key={i}
            x={i * (width / values.length) + width / values.length / 2}
            y={height - 20}
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fill="var(--text-muted)"
          >
            {labels[i] ?? ''}
          </text>
        ))}
      </svg>
    );
  }

  if (type === 'donut') {
    return (
      <svg
        width={width}
        height={height}
        className={className}
        role="img"
        aria-label="Donut chart"
      >
        <circle cx={width / 2} cy={height / 2} r={Math.min(width, height) / 2 - 20} fill="none" stroke="var(--border-subtle)" strokeWidth="2" />
        <path d={donutPath} fill="none" stroke={accentColor} strokeWidth="6" strokeLinecap="round" />
        <text x={width / 2} y={height / 2 + 5} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="var(--text-primary)">
          {values.reduce((a, b) => a + b, 0)}
        </text>
      </svg>
    );
  }

  // line chart (default)
  return (
    <svg
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label="Line chart"
    >
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`M ${points}`}
        fill="none"
        stroke={accentColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${points} L ${width} ${height - 40} L 0 ${height - 40} Z`}
        fill="url(#chartGrad)"
        opacity="0.15"
      />
      {values.map((v, i) => (
        <circle
          key={i}
          cx={i * (width / Math.max(1, values.length - 1))}
          cy={height - 40 - ((v - minVal) / Math.max(1, maxVal - minVal)) * (height - 80)}
          r="3"
          fill={accentColor}
        />
      ))}
      {showLabels && values.map((v, i) => (
        <text
          key={i}
          x={i * (width / Math.max(1, values.length - 1))}
          y={height - 10}
          textAnchor="middle"
          fontSize="8"
          fontFamily="monospace"
          fill="var(--text-muted)"
        >
          {labels[i] ?? ''}
        </text>
      ))}
    </svg>
  );
};
