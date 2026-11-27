
import * as d3 from "d3";

import SectionHeader from "../components/layout/SectionHeader";
import LineChart from "../components/charts/LineChart";

import { energySources } from "../utils/energyData";

export default function RenewableEnergy({ data }) {
    const latest = data[data.length - 1];
    const previous = data[data.length - 2];

    if (!latest) return null;

    const series = energySources.renewable;

    return (
        <section id="renewable" className="dashboard-section">
            <SectionHeader
                number="05"
                eyebrow="THE ENERGY TRANSITION"
                title="Powering a renewable future."
                description="From hydroelectricity to wind and solar, renewable energy sources are transforming the global energy landscape. Discover their growth and relative importance."
            />

            <div className="renewable-overview">

                {/* LEFT COLUMN */}
                <div className="renewable-intro">
                    <span className="chart-kicker">
                        THE GREEN CHANGEOVER
                    </span>

                    <h3>The rise of renewables</h3>

                    <p>
                        The global energy landscape is undergoing a major transformation.
                        As countries seek to reduce carbon emissions and move away from fossil fuels,
                        renewable energy has become an increasingly important part of the world's electricity supply.
                        Hydropower, wind, solar and other renewable technologies are reshaping how energy is produced and consumed.
                    </p>

                    <p>
                        But the transition is not happening at the same pace for every technology.
                        While hydropower remains an established source of renewable electricity,
                        wind and solar have experienced particularly significant growth over recent decades.
                        Their expanding role reflects technological progress, falling costs and growing investment
                        in cleaner energy systems.
                    </p>

                    <p>
                        Understanding these trends is essential to measuring the progress of the energy transition.
                        By comparing production levels and annual changes, we can explore which technologies are driving
                        renewable growth and how the global energy mix is evolving over time.
                    </p>

                </div>

                {/* RIGHT COLUMN */}
                <div className="renewable-table-container">
                    <div className="renewable-table-heading">
                        <div>
                            <span className="chart-kicker">
                                LATEST DATA
                            </span>

                            <h3>Renewable energy production</h3>
                        </div>
                    </div>

                    <table className="renewable-table">
                        <thead>
                            <tr>
                                <th>Energy source</th>
                                <th>Production</th>
                                <th>Annual change</th>
                            </tr>
                        </thead>

                        <tbody>
                            {series.map((source) => {
                                const currentValue = latest[source.key];
                                const previousValue = previous?.[source.key];

                                const change =
                                    previousValue != null && previousValue !== 0
                                        ? ((currentValue - previousValue) /
                                            previousValue) * 100
                                        : null;

                                return (
                                    <tr key={source.key}>
                                        <td>
                                            <span
                                                className="renewable-energy-name"
                                                style={{ color: source.color }}
                                            >
                                                {source.label}
                                            </span>
                                        </td>

                                        <td>
                                            {d3.format(",.0f")(currentValue)}
                                            <span className="table-unit">TWh</span>
                                        </td>

                                        <td>
                                            {change !== null ? (
                                                <span
                                                    className={`table-change ${change >= 0
                                                        ? "positive"
                                                        : "negative"
                                                        }`}
                                                >
                                                    {change >= 0 ? "+" : ""}
                                                    {change.toFixed(1)}%
                                                </span>
                                            ) : (
                                                <span className="table-na">—</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    <p className="renewable-table-note">
                        Production in TWh · Annual change compared with
                        the previous year.
                    </p>
                </div>
            </div>

            {/* HISTORICAL CHART */}
            <div className="chart-card secondary-chart">
                <div className="chart-heading">
                    <div>
                        <span className="chart-kicker">
                            INDIVIDUAL EVOLUTION
                        </span>

                        <h3>Which technologies are growing?</h3>

                        <p>
                            Historical evolution of each renewable source.
                        </p>
                    </div>
                </div>

                <LineChart
                    data={data}
                    series={series}
                    height={390}
                />
            </div>
        </section>
    );
}
