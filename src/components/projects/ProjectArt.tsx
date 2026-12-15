import type { ProjectArt as Kind } from '@/data/portfolio';

/* Neon line illustrations for the dark project cards. viewBox 200×120. */

const stroke = { stroke: '#7ec8ff', strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const Finance = () => (
  <>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={40 + i * 24} y={90 - i * 13} width="14" height={10 + i * 13} rx="2" fill="url(#pa-bar)" />
    ))}
    <path d="M36 86 L64 70 L88 74 L112 50 L136 40 L164 18" {...stroke} stroke="#bfe6ff" strokeWidth="3" />
    <path d="M154 16 L166 17 L164 29" {...stroke} stroke="#bfe6ff" strokeWidth="3" />
    <circle cx="112" cy="50" r="3.5" fill="#fff" />
    <circle cx="64" cy="70" r="3.5" fill="#fff" />
  </>
);

const Billing = () => (
  <>
    <rect x="66" y="12" width="68" height="94" rx="6" fill="#0e1a52" {...stroke} />
    <path d="M78 30 h44 M78 42 h30 M78 54 h40 M78 66 h24" {...stroke} stroke="#9fd6ff" />
    <path d="M78 84 h44" {...stroke} stroke="#c7a6ff" strokeWidth="3" />
    <text x="100" y="100" textAnchor="middle" fontSize="9" fill="#bfe6ff" fontFamily="JetBrains Mono">GST ₹</text>
    <circle cx="146" cy="30" r="12" fill="#2bd67b" opacity="0.9" />
    <path d="M140 30 l4 4 l8 -8" {...stroke} stroke="#fff" strokeWidth="2.5" />
  </>
);

const Rag = () => {
  const pts: [number, number][] = [[30, 30], [60, 18], [100, 26], [140, 16], [172, 34], [44, 70], [84, 60], [122, 66], [160, 76], [64, 100], [108, 98], [150, 104]];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 6], [2, 7], [3, 7], [4, 8], [5, 6], [6, 7], [7, 8], [5, 9], [6, 9], [6, 10], [7, 10], [7, 11], [8, 11], [9, 10], [10, 11]];
  return (
    <>
      {edges.map(([a, b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#6fb2ff" strokeWidth="1.2" opacity="0.8" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 6 || i === 7 ? 6 : 3.5} fill={i === 6 || i === 7 ? '#b48cff' : '#dff2ff'} />
      ))}
    </>
  );
};

const Mcp = () => (
  <>
    <rect x="76" y="10" width="48" height="24" rx="5" fill="#0e1a52" {...stroke} />
    <text x="100" y="26" textAnchor="middle" fontSize="9" fill="#dff2ff" fontFamily="JetBrains Mono">ADK agent</text>
    <path d="M100 34 v14 M40 48 h120 M40 48 v12 M100 48 v12 M160 48 v12" {...stroke} />
    {[16, 76, 136].map((x, i) => (
      <g key={x}>
        <rect x={x} y="60" width="48" height="22" rx="5" fill="#0e1a52" {...stroke} stroke={i === 1 ? '#c7a6ff' : '#7ec8ff'} />
        <text x={x + 24} y="75" textAnchor="middle" fontSize="8" fill="#bfe6ff" fontFamily="JetBrains Mono">
          {['net_worth', 'epf', 'credit'][i]}
        </text>
      </g>
    ))}
    <rect x="58" y="94" width="84" height="18" rx="9" fill="#3b5bff" opacity="0.5" />
    <text x="100" y="106" textAnchor="middle" fontSize="8" fill="#fff" fontFamily="JetBrains Mono">MCP · streamable HTTP</text>
  </>
);

const Vision = () => (
  <>
    <rect x="34" y="14" width="132" height="92" rx="8" {...stroke} stroke="#4f7cff" />
    {[[70, 48, 16], [104, 40, 13], [134, 60, 15], [84, 80, 14], [118, 84, 11]].map(([cx, cy, r], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill={i % 2 ? '#7a5cff' : '#2f8bff'} opacity="0.55" />
        <circle cx={cx} cy={cy} r={r} {...stroke} stroke="#dff2ff" strokeWidth="1.5" />
      </g>
    ))}
    <path d="M34 34 h14 M152 106 v-14" {...stroke} stroke="#c7a6ff" strokeWidth="3" />
  </>
);

const Forecast = () => (
  <>
    <path d="M24 100 H176 M24 100 V14" {...stroke} stroke="#4f7cff" />
    <path d="M24 84 C 48 78, 60 60, 84 66 S 112 52, 120 48" {...stroke} stroke="#dff2ff" strokeWidth="3" />
    <path d="M120 48 C 140 40, 156 34, 176 24 L176 58 C 156 60, 140 62, 120 48Z" fill="#7a5cff" opacity="0.35" />
    <path d="M120 48 C 140 44, 156 40, 176 40" {...stroke} stroke="#c7a6ff" strokeWidth="3" strokeDasharray="5 5" />
    <circle cx="120" cy="48" r="4" fill="#fff" />
  </>
);

const Travel = () => (
  <>
    <path d="M20 96 C 60 60, 90 104, 120 70 S 170 40, 184 30" {...stroke} stroke="#9fd6ff" strokeDasharray="6 6" />
    <path d="M100 18 c-14 0 -22 10 -22 22 c0 16 22 38 22 38 s22 -22 22 -38 c0 -12 -8 -22 -22 -22z" fill="#3b5bff" opacity="0.85" />
    <circle cx="100" cy="40" r="8" fill="#fff" />
    <circle cx="20" cy="96" r="5" fill="#c7a6ff" />
    <circle cx="184" cy="30" r="5" fill="#2bd67b" />
  </>
);

const map: Record<Kind, () => JSX.Element> = {
  finance: Finance,
  billing: Billing,
  rag: Rag,
  mcp: Mcp,
  vision: Vision,
  forecast: Forecast,
  travel: Travel,
};

const ProjectArt = ({ kind }: { kind: Kind }) => {
  const Art = map[kind];
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full drop-shadow-[0_0_10px_rgba(90,160,255,0.55)]" aria-hidden="true">
      <defs>
        <linearGradient id="pa-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#2f5bff" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <Art />
    </svg>
  );
};

export default ProjectArt;
