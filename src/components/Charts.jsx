// Mock chart components to replace recharts
// These render simple SVG-based charts without the recharts dependency

export function LineChart({ data, width = "100%", height = "100%" }) {
  return (
    <svg width={width} height={height} viewBox="0 0 400 200" preserveAspectRatio="none">
      {data.map((d, i) => {
        const x = (i / (data.length - 1)) * 380 + 10;
        const y = 190 - (d.v / Math.max(...data.map(d => d.v))) * 170;
        if (i < data.length - 1) {
          const nextX = ((i + 1) / (data.length - 1)) * 380 + 10;
          const nextY = 190 - (data[i + 1].v / Math.max(...data.map(d => d.v))) * 170;
          return (
            <line
              key={i}
              x1={x} y1={y}
              x2={nextX} y2={nextY}
              stroke="#6D28D9"
              strokeWidth="3"
            />
          );
        }
        return <circle key={i} cx={x} cy={y} r="4" fill="#6D28D9" />;
      })}
    </svg>
  );
}

export function BarChart({ data, width = "100%", height = "100%" }) {
  const maxVal = Math.max(...data.map(d => d.value || d.v || 0));
  return (
    <svg width={width} height={height} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
      {data.map((d, i) => {
        const value = d.value || d.v || 0;
        const barHeight = (value / maxVal) * 160;
        const x = (i / data.length) * 380 + 20;
        const barWidth = 300 / data.length - 10;
        return (
          <g key={i}>
            <rect
              x={x}
              y={180 - barHeight}
              width={barWidth}
              height={barHeight}
              fill="#6D28D9"
              rx="4"
            />
            <text
              x={x + barWidth / 2}
              y="195"
              textAnchor="middle"
              fontSize="10"
              fill="#6B7280"
            >
              {d.name || d.label || d.category || `Q${i + 1}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function PieChart({ data, width = 200, height = 200 }) {
  const total = data.reduce((sum, d) => sum + (d.value || d.v || 0), 0);
  let currentAngle = 0;
  const colors = ["#6D28D9", "#8B5CF6", "#A78BFA", "#C4B5FD", "#DDD6FE"];

  return (
    <svg width={width} height={height} viewBox="0 0 100 100">
      {data.map((d, i) => {
        const value = d.value || d.v || 0;
        const angle = (value / total) * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + angle;
        currentAngle = endAngle;

        const x1 = 50 + 40 * Math.cos((startAngle - 90) * Math.PI / 180);
        const y1 = 50 + 40 * Math.sin((startAngle - 90) * Math.PI / 180);
        const x2 = 50 + 40 * Math.cos((endAngle - 90) * Math.PI / 180);
        const y2 = 50 + 40 * Math.sin((endAngle - 90) * Math.PI / 180);
        const largeArc = angle > 180 ? 1 : 0;

        return (
          <path
            key={i}
            d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
            fill={colors[i % colors.length]}
          />
        );
      })}
    </svg>
  );
}

export function AreaChart({ data, width = "100%", height = "100%" }) {
  const maxVal = Math.max(...data.map(d => d.v || d.value || 0));
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 380 + 10;
    const y = 190 - ((d.v || d.value || 0) / maxVal) * 170;
    return `${x},${y}`;
  }).join(" ");

  const fillPoints = `10,190 ${points} 390,190`;

  return (
    <svg width={width} height={height} viewBox="0 0 400 200" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill="url(#areaGradient)" />
      <polyline points={points} fill="none" stroke="#6D28D9" strokeWidth="3" />
    </svg>
  );
}

// Radar chart for health score
export function RadarChart({ data, width = 300, height = 300 }) {
  const maxVal = Math.max(...data.map(d => d.value || 0));
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(centerX, centerY) - 40;
  const angleStep = (2 * Math.PI) / data.length;

  // Draw grid
  const gridLines = [];
  for (let r = 1; r <= 4; r++) {
    const points = data.map((_, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const dist = (r / 4) * radius;
      return `${centerX + dist * Math.cos(angle)},${centerY + dist * Math.sin(angle)}`;
    }).join(" ");
    gridLines.push(<polygon key={r} points={points} fill="none" stroke="#E5E7EB" strokeWidth="1" />);
  }

  // Draw axes
  const axes = data.map((_, i) => {
    const angle = i * angleStep - Math.PI / 2;
    return (
      <line
        key={i}
        x1={centerX}
        y1={centerY}
        x2={centerX + radius * Math.cos(angle)}
        y2={centerY + radius * Math.sin(angle)}
        stroke="#E5E7EB"
        strokeWidth="1"
      />
    );
  });

  // Draw data polygon
  const dataPoints = data.map((d, i) => {
    const value = (d.value || 0) / maxVal;
    const angle = i * angleStep - Math.PI / 2;
    return `${centerX + value * radius * Math.cos(angle)},${centerY + value * radius * Math.sin(angle)}`;
  }).join(" ");

  // Labels
  const labels = data.map((d, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const labelRadius = radius + 25;
    const x = centerX + labelRadius * Math.cos(angle);
    const y = centerY + labelRadius * Math.sin(angle);
    return (
      <text
        key={i}
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="10"
        fill="#6B7280"
      >
        {d.label || d.name || ""}
      </text>
    );
  });

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {gridLines}
      {axes}
      <polygon points={dataPoints} fill="#6D28D9" fillOpacity="0.3" stroke="#6D28D9" strokeWidth="2" />
      {labels}
    </svg>
  );
}

// Recharts compatibility exports
export function ResponsiveContainer({ width, height, children }) {
  return (
    <div style={{ width, height }}>
      {children}
    </div>
  );
}

export function XAxis({ dataKey, tickFormatter }) {
  return null;
}

export function YAxis({}) {
  return null;
}

export function Tooltip({}) {
  return null;
}

export function CartesianGrid({ strokeDasharray }) {
  return null;
}
