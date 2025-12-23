export const PercentBadge = ({ value }) => {
    const positive = value >= 0;
    const abs = Math.abs(value || 0).toFixed(2);
    return (
        <p className={`change ${positive ? "positive" : "negative"}`}>
            {positive ? "↑" : "↓"} {abs}%
        </p>
    )
}
