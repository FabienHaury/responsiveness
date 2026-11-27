
import SectionHeader from "../components/layout/SectionHeader";
import LineChart from "../components/charts/LineChart";
import TopProducersChart from "../components/charts/TopProducersChart";

import {
    energySources,
    getLatestData,
    getTopNuclearProducers,
    calculatePercentage,
} from "../utils/energyData";

export default function NuclearEnergy({ data, countryData }) {
    const latest = getLatestData(data);

    if (!latest) return null;

    const nuclearShare = calculatePercentage(
        latest.nuclear,
        latest.primary_energy
    );

    const topProducers = getTopNuclearProducers(countryData);

    return (
        <section id="nuclear" className="dashboard-section">

            <SectionHeader
                number="04"
                eyebrow="THE ATOMIC OPTION"
                title="Nuclear energy."
                description="A low-carbon source of electricity with a unique position in the global energy landscape. Explore its historical development and contribution."
            />

            {/* TOP ROW: INTRODUCTION + IMAGE */}

            <div className="nuclear-top-grid">

                <div className="nuclear-intro">

                    <span className="chart-kicker">
                        A POWERFUL ALTERNATIVE
                    </span>

                    <h3>
                        Harnessing the power of the atom.
                    </h3>

                    <p>
                        Nuclear energy occupies a distinctive
                        position in the global energy system.
                        By harnessing the energy released from
                        atomic reactions, nuclear power plants
                        generate large amounts of electricity
                        with very low operational carbon emissions.
                    </p>

                    <p>
                        Unlike fossil fuels, nuclear power does
                        not rely on combustion. Its ability to
                        deliver consistent electricity makes it
                        an important component of the energy mix
                        in countries around the world.
                    </p>

                    <p>
                        Today, nuclear energy represents
                        <strong> {nuclearShare.toFixed(1)}%</strong>
                        {" "}of global primary energy consumption,
                        highlighting its contribution to meeting
                        the world's energy needs.
                    </p>

                </div>

                <figure className="nuclear-visual">

                    <img
                        src={`${import.meta.env.BASE_URL}images/centrale-nucleaire-dubugey.jpg`}
                        alt="Nuclear power station"
                    />

                    <figcaption>
                        Nuclear power: a major source of low-carbon
                        electricity.
                    </figcaption>

                </figure>

            </div>


            {/* BOTTOM ROW: INSIGHT + COUNTRY RANKING */}

            <div className="nuclear-bottom-grid">

                <div className="nuclear-insight">

                    <span className="chart-kicker">
                        THE GLOBAL NUCLEAR RACE
                    </span>

                    <h3>
                        A technology led by a handful of countries.
                    </h3>

                    <p>
                        Nuclear energy production is concentrated
                        among a relatively small group of countries.
                        Their nuclear infrastructure and investment
                        shape the global distribution of atomic power.
                    </p>

                    <p>
                        The United States, China, France and other
                        major nuclear producers play a significant
                        role in generating electricity from nuclear
                        energy.
                    </p>

                    <p>
                        Comparing the world's leading producers
                        reveals the countries that currently
                        contribute most to global nuclear production.
                    </p>

                </div>


                <div className="chart-card producer-card nuclear-producer-card">

                    <div className="chart-heading">
                        <div>

                            <span className="chart-kicker">
                                COUNTRY RANKING · {topProducers[0]?.year ?? ""}
                            </span>

                            <h3>
                                The world's nuclear leaders.
                            </h3>

                            <p>
                                Top five countries by nuclear
                                primary energy consumption,
                                measured in TWh.
                            </p>

                        </div>
                    </div>

                    {topProducers.length > 0 ? (
                        <TopProducersChart
                            data={topProducers}
                        />
                    ) : (
                        <p>No country-level nuclear data available.</p>
                    )}

                </div>

            </div>


            {/* HISTORICAL EVOLUTION: UNCHANGED */}

            <div className="chart-card">

                <div className="chart-heading">
                    <div>

                        <span className="chart-kicker">
                            HISTORICAL EVOLUTION
                        </span>

                        <h3>
                            The development of nuclear energy.
                        </h3>

                        <p>
                            Global nuclear primary energy
                            consumption over time.
                        </p>

                    </div>
                </div>

                <LineChart
                    data={data}
                    series={energySources.nuclear}
                    height={390}
                />

            </div>

        </section>
    );
}
