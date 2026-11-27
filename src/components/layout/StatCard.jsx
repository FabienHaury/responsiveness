
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

export default function StatCard({
    label,
    value,
    unit,
    change,
    color = "blue",
    style,
}) {
    const positive = change > 0;
    const negative = change < 0;

    const Icon = positive
        ? TrendingUp
        : negative
            ? TrendingDown
            : Minus;

    return (
        <div
            className={`stat-card stat-${color}`}
            style={style}
        >
            <span className="stat-label">{label}</span>

            <div className="stat-value">
                {value}
                <span>{unit}</span>
            </div>

            {change !== null && change !== undefined && (
                <div className={`stat-change ${negative ? "negative" : "positive"}`}>
                    <Icon size={15} />
                    {change > 0 ? "+" : change < 0 ? "−" : ""}
                    {Math.abs(change).toFixed(1)}% vs previous year
                </div>
            )}
        </div>
    );
}
