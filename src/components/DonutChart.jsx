import * as d3 from "d3";

export default function DonutChart({ width, height, data }) {
  const radius = Math.min(width, height) * 0.32;

  const pie = d3
    .pie()
    .value((d) => d.value)
    .sort(null)
    .padAngle(0.015);

  const arcs = pie(data);

  const arc = d3
    .arc()
    .innerRadius(radius * 0.6)
    .outerRadius(radius);

  const lineStart = d3.arc().innerRadius(radius).outerRadius(radius);

  const lineBend = d3
    .arc()
    .innerRadius(radius + 30)
    .outerRadius(radius + 30);

  const colors = d3
    .scaleOrdinal()
    .domain(data.map((d) => d.name))
    .range(["#ff0080", "#bcbab7", "#222222", "#777777"]);

  return (
    <svg viewBox={`0 0 ${width} ${height}`}>
      <g transform={`translate(${width / 2}, ${height / 2})`}>
        {arcs.map((d) => {
          const highlight = d.data.name === "Recycled";
          const angle = (d.startAngle + d.endAngle) / 2;
          const side = angle < Math.PI ? 1 : -1;

          const offset = highlight ? 12 : 0;
          const dx = Math.sin(angle) * offset;
          const dy = -Math.cos(angle) * offset;

          const start = lineStart.centroid(d);
          const bend = lineBend.centroid(d);
          const end = [bend[0] + side * 45, bend[1]];

          const labelColor = highlight ? "#ff0080" : "#222222";

          return (
            <g key={d.data.name} transform={`translate(${dx}, ${dy})`}>
              <path d={arc(d)} fill={colors(d.data.name)} />

              <polyline
                points={[start, bend, end].join(" ")}
                fill="none"
                stroke={highlight ? "#ff0080" : "#999"}
                strokeWidth={highlight ? 1.2 : 0.8}
              />

              <text
                x={end[0] + side * 10}
                y={end[1]}
                textAnchor={side === 1 ? "start" : "end"}
                fill={labelColor}
                fontSize={highlight ? 38 : 24}
                fontWeight={highlight ? 600 : 400}
              >
                {d.data.value}%
              </text>

              <text
                x={end[0] + side * 10}
                y={end[1] + 19}
                textAnchor={side === 1 ? "start" : "end"}
                fill={labelColor}
                fontSize={13}
              >
                {d.data.name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
