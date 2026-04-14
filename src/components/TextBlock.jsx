export default function TextBlock({ segments = [], style = {} }) {
  return (
    <p
      style={{
        fontSize: 17,
        lineHeight: 2.05,
        margin: 0,
        fontFamily: 'var(--font-display)',
        color: 'var(--site-ink)',
        ...style,
      }}
    >
      {segments.map((segment, index) =>
        segment.color ? (
          <span
            key={index}
            className="comparison-segment comparison-segment-highlight"
            style={{ '--segment-color': segment.color }}
          >
            {segment.text}
          </span>
        ) : (
          <span key={index} className="comparison-segment">
            {segment.text}
          </span>
        ),
      )}
    </p>
  )
}
