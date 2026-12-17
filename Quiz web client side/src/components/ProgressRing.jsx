// A circle that fills up to show a percentage (0 to 100).
// Used by the Timer and the Result screen.
// How it works: an SVG circle's outline is drawn as one long dash.
// strokeDashoffset hides part of that dash, so we only see "percent" of the circle.

function ProgressRing({ percent, size = 120, stroke = 10, color = "var(--primary)", children }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const hiddenPart = circumference - (percent / 100) * circumference;
  const center = size / 2;

  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        {/* Grey circle in the background */}
        <circle className="ring-track" cx={center} cy={center} r={radius} strokeWidth={stroke} fill="none" />
        {/* Coloured part on top. rotate(-90) makes it start at 12 o'clock. */}
        <circle
          className="ring-value"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={stroke}
          fill="none"
          stroke={color}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={hiddenPart}
          transform={"rotate(-90 " + center + " " + center + ")"}
        />
      </svg>
      {/* Whatever is passed between <ProgressRing> tags shows in the middle */}
      <div className="ring-center">{children}</div>
    </div>
  );
}

export default ProgressRing;
