import { useMemo } from "react";
import * as d3 from "d3";

import ChartWrapper from "../layout/ChartWrapper";
import AxisBottom from "./AxisBottom";
import AxisLeft from "./AxisLeft";

export default function LineChart({
    data,
    series,
    height = 360,
    yLabel = "Energy",
}) {
    return (
        <ChartWrapper height={height}>
            {({ width, height }) => (
                <LineChartContent
                    data={data}
                    series={series}
                    width={width}
                    height={height}
                    yLabel={yLabel}
                />
            )}
        </ChartWrapper>
    );
}

function LineChartContent({
    data,
    series,
    width,
    height,
    yLabel,
}) {
    const margin = {
        top: 20,
        right: width < 420 ? 85 : 105,
        bottom: 42,
        left: width < 420 ? 54 : 68,
    };

    const boundsWidth = Math.max(0, width - margin.left - margin.right);
    const boundsHeight = Math.max(0, height - margin.top - margin.bottom);

    const { xScale, yScale, paths } = useMemo(() => {
        if (!data.length || !boundsWidth || !boundsHeight) {
            return { xScale: null, yScale: null, paths: [] };
        }

        const xScale = d3
            .scaleLinear()
            .domain(d3.extent(data, (d) => d.year))
            .range([0, boundsWidth]);

        const maximum = d3.max(data, (d) =>
            d3.max(series, (s) => Number(d[s.key]) || 0)
        );

        const yScale = d3
            .scaleLinear()
            .domain([0, maximum * 1.12 || 1])
            .nice()
            .range([boundsHeight, 0]);

        const paths = series.map((item) => ({
            ...item,
            path: d3
                .line()
                .defined((d) => Number.isFinite(Number(d[item.key])))
                .x((d) => xScale(d.year))
                .y((d) => yScale(Number(d[item.key])))
                .curve(d3.curveMonotoneX)(data),
        }));

        return { xScale, yScale, paths };
    }, [data, series, boundsWidth, boundsHeight]);

    if (!xScale || !yScale) return null;

    return (
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={yLabel}
        >
            <g transform={`translate(${margin.left}, ${margin.top})`}>
                <AxisLeft
                    scale={yScale}
                    boundsWidth={boundsWidth}
                    format={d3.format(".2s")}
                />

                <AxisBottom
                    scale={xScale}
                    boundsHeight={boundsHeight}
                    tickCount={width < 480 ? 4 : 7}
                    format={d3.format("d")}
                />

                {paths.map((item) => (
                    <path
                        key={item.key}
                        d={item.path || ""}
                        fill="none"
                        stroke={item.color}
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                ))}

                {paths.map((item) => {
                    const last = data[data.length - 1];

                    return (
                        <circle
                            key={`${item.key}-last`}
                            cx={xScale(last.year)}
                            cy={yScale(Number(last[item.key]))}
                            r={4}
                            fill={item.color}
                            stroke="white"
                            strokeWidth={2}
                        />
                    );
                })}

                {/* Labels at the end of each line */}
                {paths.map((item) => {
                    const last = data[data.length - 1];

                    return (
                        <text
                            key={`${item.key}-label`}
                            x={xScale(last.year) + 8}
                            y={yScale(Number(last[item.key]))}
                            fill={item.color}
                            fontSize={11}
                            fontWeight={700}
                            dominantBaseline="middle"
                        >
                            {item.label}
                        </text>
                    );
                })}
            </g>
        </svg>
    );
}