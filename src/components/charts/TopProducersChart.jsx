
import * as d3 from "d3";
import ChartWrapper from "../layout/ChartWrapper";

export default function TopProducersChart({ data }) {
    const margin = {
        top: 12,
        right: 72,
        bottom: 30,
        left: 112,
    };

    return (
        <ChartWrapper height={300} minHeight={280}>
            {({ width, height }) => {
                const innerWidth = Math.max(
                    0,
                    width - margin.left - margin.right
                );

                const innerHeight = Math.max(
                    0,
                    height - margin.top - margin.bottom
                );

                if (!data?.length || innerWidth <= 0 || innerHeight <= 0) {
                    return null;
                }

                const xScale = d3
                    .scaleLinear()
                    .domain([
                        0,
                        d3.max(data, (d) => d.value) * 1.2,
                    ])
                    .nice()
                    .range([0, innerWidth]);

                const yScale = d3
                    .scaleBand()
                    .domain(data.map((d) => d.country))
                    .range([0, innerHeight])
                    .padding(0.3);

                const ticks = xScale.ticks(4);
                const formatValue = (value) =>
                    d3.format(",.1f")(value).replace(/,/g, " ");

                return (
                    <svg
                        width="100%"
                        height="100%"
                        viewBox={`0 0 ${width} ${height}`}
                        role="img"
                        aria-label={`Top ${data.length} energy producers in ${data[0].year}, ranked by primary energy`}
                    >
                        <g transform={`translate(${margin.left}, ${margin.top})`}>
                            {/* Vertical grid lines */}
                            {ticks.map((tick) => (
                                <g key={tick}>
                                    <line
                                        x1={xScale(tick)}
                                        x2={xScale(tick)}
                                        y1={0}
                                        y2={innerHeight}
                                        className="grid-line"
                                    />

                                    <text
                                        x={xScale(tick)}
                                        y={innerHeight + 20}
                                        textAnchor="middle"
                                        className="axis-label"
                                    >
                                        {d3.format("~s")(tick)}
                                    </text>
                                </g>
                            ))}

                            {/* Country labels */}
                            {data.map((item) => (
                                <text
                                    key={item.country}
                                    x={-12}
                                    y={
                                        yScale(item.country) +
                                        yScale.bandwidth() / 2
                                    }
                                    textAnchor="end"
                                    dominantBaseline="middle"
                                    className="bar-country-label"
                                >
                                    {item.country}
                                </text>
                            ))}

                            {/* Bars */}
                            {data.map((item, index) => {
                                const barY = yScale(item.country);
                                const barWidth = xScale(item.value);

                                return (
                                    <g key={item.country}>
                                        <rect
                                            x={0}
                                            y={barY}
                                            width={barWidth}
                                            height={yScale.bandwidth()}
                                            rx={4}
                                            className={
                                                index === 0
                                                    ? "producer-bar producer-bar-first"
                                                    : "producer-bar"
                                            }
                                        />

                                        <text
                                            x={barWidth + 8}
                                            y={
                                                barY +
                                                yScale.bandwidth() / 2
                                            }
                                            dominantBaseline="middle"
                                            className="bar-value-label"
                                        >
                                            {formatValue(item.value)}
                                        </text>
                                    </g>
                                );
                            })}
                        </g>
                    </svg>
                );
            }}
        </ChartWrapper>
    );
}
