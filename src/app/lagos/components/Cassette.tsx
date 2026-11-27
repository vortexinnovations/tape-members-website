/**
 * A line-drawn cassette for the foot of the page. The reels turn (CSS),
 * and the tape winds from the left reel to the right as the reader
 * scrolls: the parent sets `--p` from 0 to 1 (PageFx, `data-progress`)
 * and the two packs scale with it (lagos.css, .lgc-pack).
 */

const LEFT = { x: 156, y: 134 };
const RIGHT = { x: 264, y: 134 };
const INK = "rgba(246,241,234,.78)";
const DIM = "rgba(246,241,234,.34)";

function Reel({ x, y }: { x: number; y: number }) {
  return (
    <g className="lgc-reel" style={{ transformOrigin: `${x}px ${y}px` }}>
      <circle cx={x} cy={y} r={15} fill="#0a0a0c" stroke={INK} strokeWidth={1.5} />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <rect
          key={deg}
          x={x - 1.7}
          y={y - 13}
          width={3.4}
          height={6.2}
          rx={1.2}
          fill={INK}
          transform={`rotate(${deg} ${x} ${y})`}
        />
      ))}
      <circle cx={x} cy={y} r={4.2} fill="none" stroke={INK} strokeWidth={1.3} />
    </g>
  );
}

function Screw({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={4.4} fill="none" stroke={DIM} strokeWidth={1.1} />
      <path
        d={`M${x - 2.4} ${y - 2.4}L${x + 2.4} ${y + 2.4}M${x + 2.4} ${y - 2.4}L${x - 2.4} ${y + 2.4}`}
        stroke={DIM}
        strokeWidth={1}
        strokeLinecap="round"
      />
    </g>
  );
}

export default function Cassette() {
  return (
    <svg
      className="lg-cassette"
      viewBox="0 0 420 268"
      role="img"
      aria-label="A cassette labelled Tape Lagos, side A, members first, with its reels turning"
    >
      <defs>
        <linearGradient id="lgc-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(246,241,234,.10)" />
          <stop offset="1" stopColor="rgba(246,241,234,.02)" />
        </linearGradient>
        <linearGradient id="lgc-copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2a988" />
          <stop offset=".55" stopColor="#cb775a" />
          <stop offset="1" stopColor="#8d4a35" />
        </linearGradient>
        <radialGradient id="lgc-pack" cx="50%" cy="50%" r="50%">
          <stop offset=".45" stopColor="#1c110d" />
          <stop offset=".8" stopColor="#3a2219" />
          <stop offset="1" stopColor="#1a0f0b" />
        </radialGradient>
        <clipPath id="lgc-window">
          <rect x="108" y="102" width="204" height="64" rx="32" />
        </clipPath>
      </defs>

      {/* shell: a solid base first, so nothing shows through it */}
      <rect x="4" y="4" width="412" height="260" rx="20" fill="#0c0b0b" />
      <rect
        x="4"
        y="4"
        width="412"
        height="260"
        rx="20"
        fill="url(#lgc-shell)"
        stroke={INK}
        strokeWidth="1.5"
      />

      {/* label */}
      <rect x="26" y="22" width="368" height="162" rx="12" fill="rgba(246,241,234,.035)" stroke={DIM} />
      <path d="M26 34a12 12 0 0 1 12-12h344a12 12 0 0 1 12 12v24H26z" fill="url(#lgc-copper)" />
      <text x="42" y="47" className="lgc-head">
        TAPE LAGOS
      </text>
      <text x="378" y="47" textAnchor="end" className="lgc-head">
        SIDE A
      </text>
      <text x="42" y="86" className="lgc-hand">
        MEMBERS FIRST
      </text>
      <line x1="42" y1="93" x2="378" y2="93" stroke="rgba(246,241,234,.16)" />

      {/* window, tape packs, reels */}
      <rect x="108" y="102" width="204" height="64" rx="32" fill="#050506" stroke={DIM} />
      <g clipPath="url(#lgc-window)">
        <circle
          className="lgc-pack lgc-pack--l"
          cx={LEFT.x}
          cy={LEFT.y}
          r="31"
          fill="url(#lgc-pack)"
          style={{ transformOrigin: `${LEFT.x}px ${LEFT.y}px` }}
        />
        <circle
          className="lgc-pack lgc-pack--r"
          cx={RIGHT.x}
          cy={RIGHT.y}
          r="31"
          fill="url(#lgc-pack)"
          style={{ transformOrigin: `${RIGHT.x}px ${RIGHT.y}px` }}
        />
      </g>
      <Reel {...LEFT} />
      <Reel {...RIGHT} />

      {/* the foot, where the heads read the tape */}
      <path
        d="M112 264L128 204H292L308 264"
        fill="rgba(246,241,234,.03)"
        stroke={DIM}
        strokeLinejoin="round"
      />
      <circle cx="168" cy="240" r="7" fill="none" stroke={DIM} />
      <circle cx="252" cy="240" r="7" fill="none" stroke={DIM} />
      <rect x="196" y="233" width="28" height="13" rx="3" fill="none" stroke={DIM} />

      <Screw x={18} y={18} />
      <Screw x={402} y={18} />
      <Screw x={18} y={250} />
      <Screw x={402} y={250} />
    </svg>
  );
}
