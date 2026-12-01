/** Conceptual flat illustration; not a micrograph or a claim about efficacy. */
export function MicrobialShape({
  kind,
  className = '',
}: {
  kind: 'rod' | 'ring' | 'chain';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {kind === 'rod' && (
        <>
          <path
            d="M65 150C65 92 98 55 165 49"
            stroke="currentColor"
            strokeWidth="70"
            strokeLinecap="round"
          />
          <path
            d="M62 119C68 87 84 66 110 56"
            stroke="#DCD6FD"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'ring' && (
        <g className="bt-microbial-ring" fill="currentColor">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <circle
              key={angle}
              cx={120 + Math.cos((angle * Math.PI) / 180) * 54.6}
              cy={100 + Math.sin((angle * Math.PI) / 180) * 54.6}
              r="30"
            />
          ))}
        </g>
      )}
      {kind === 'chain' && (
        <g fill="currentColor">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={42 + i * 31} cy={145 - i * 18} r="28" />
          ))}
        </g>
      )}
    </svg>
  );
}
