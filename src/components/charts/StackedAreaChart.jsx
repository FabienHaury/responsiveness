import { useMemo } from "react";
import * as d3 from "d3";

import ChartWrapper from "../layout/ChartWrapper";
import AxisBottom from "./AxisBottom";
import AxisLeft from "./AxisLeft";

export default function StackedAreaChart({
    data,
    series,
    height = 380,
}) {
    return (
        <ChartWrapper height={height}>
            {({ width, height }) => (
                <StackedAreaContent
                    data={data}
                    series={series}
                    width={width}
                    height={height}
                />
            )}
        </ChartWrapper>
    );
}

function StackedAreaContent({
    data,
    series,
    width,
    height,
}) {
    const margin = {
        top: 20,
        right: 24,
        bottom: 42,
        left: width < 420 ? 54 : 68,
    };

    const boundsWidth = Math.max(0, width - margin.left - margin.right);
    const boundsHeight = Math.max(0, height - margin.top - margin.bottom);

    const { xScale, yScale, areas } = useMemo(() => {
        if (!data.length || !boundsWidth || !boundsHeight) {
            return { xScale: null, yScale: null, areas: [] };
        }

        const keys = series.map((item) => item.key);

        const stacked = d3
            .stack()
            .keys(keys)
            .value((d, key) => Number(d[key]) || 0)(data);

        const maximum = d3.max(stacked, (layer) =>
            d3.max(layer, (point) => point[1])
        );

        const xScale = d3
            .scaleLinear()
            .domain(d3.extent(data, (d) => d.year))
            .range([0, boundsWidth]);

        const yScale = d3
            .scaleLinear()
            .domain([0, maximum * 1.08 || 1])
            .nice()
            .range([boundsHeight, 0]);

        const areas = stacked.map((layer) => {
            const config = series.find((s) => s.key === layer.key);

            return {
                key: layer.key,
                color: config.color,
                label: config.label,
                path: d3
                    .area()
                    .x((d) => xScale(d.data.year))
                    .y0((d) => yScale(d[0]))
                    .y1((d) => yScale(d[1]))
                    .curve(d3.curveMonotoneX)(layer),
            };
        });

        return { xScale, yScale, areas };
    }, [data, series, boundsWidth, boundsHeight]);

    if (!xScale || !yScale) return null;

    return (
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label="Energy composition over time"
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

                {areas.map((area) => (
                    <path
                        key={area.key}
                        d={area.path || ""}
                        fill={area.color}
                        fillOpacity={0.82}
                        stroke={area.color}
                        strokeWidth={0.8}
                    />
                ))}
            </g>
        </svg>
    );
}