import { useState } from "react";
import * as d3 from "d3";

// Left/right leave room for the (bold, enlarged) labels on hover
const MARGIN = { top: 10, right: 50, bottom: 10, left: 150 };

// D3 does the math (scales), React does the rendering (JSX).
export function Barplot({ data, width = 500, height = 400 }) {
  // Which country is currently hovered (null = none)
  const [hovered, setHovered] = useState(null);

  const boundsWidth = width - MARGIN.left - MARGIN.right;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;

  // Y axis: one band per country, in the order the data is given
  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.country))
    .range([0, boundsHeight])
    .padding(0.2);

  // X axis: 0 → max students
  const xMax = d3.max(data, (d) => d.students) ?? 0;
  const xScale = d3.scaleLinear().domain([0, xMax]).range([0, boundsWidth]);

  const bars = data.map((d) => {
    const y = yScale(d.country);
    const barWidth = xScale(d.students);
    const midY = y + yScale.bandwidth() / 2;
    const isHovered = d.country === hovered;

    return (
      <g
        key={d.country}
        onMouseEnter={() => setHovered(d.country)}
        onMouseLeave={() => setHovered(null)}
        style={{ cursor: "default" }}
      >
        <rect
          x={0}
          y={y}
          width={barWidth}
          height={yScale.bandwidth()}
          fill="#69b3a2"
          fillOpacity={isHovered ? 1 : 0.3}
          style={{ transition: "fill-opacity 80ms" }}
          rx={2}
        />
        {/* Country label, left of the bar */}
        <text
          x={-6}
          y={midY}
          textAnchor="end"
          dominantBaseline="middle"
          fontSize={isHovered ? 16 : 14}
          fontWeight={isHovered ? "bold" : "normal"}
          fill="currentColor"
        >
          {d.country}
        </text>
        {/* Value label, at the end of the bar */}
        <text
          x={barWidth + 4}
          y={midY}
          textAnchor="start"
          dominantBaseline="middle"
          fontSize={isHovered ? 15 : 13}
          fontWeight={isHovered ? "bold" : "normal"}
          fill="currentColor"
          opacity={0.8}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {d.students}
        </text>
      </g>
    );
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="barplot"
    >
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>{bars}</g>
    </svg>
  );
}

export default Barplot;
