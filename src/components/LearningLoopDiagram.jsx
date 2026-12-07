const STATIONS = [
  { name: 'Read Notes', sublabel: 'deep concepts', focal: false },
  { name: 'Feynman Check', sublabel: 'plain words', focal: false },
  { name: 'Self-Test', sublabel: 'active recall', focal: true },
  { name: 'Scratchpad', sublabel: 'key takeaways', focal: false },
  { name: 'Apply in Code', sublabel: 'DSA & backend', focal: false },
];

const CX = 310;
const CY = 216;
const R = 148;
const SW = 144;
const SH = 56;
const HW = 160;
const HH = 72;
const MARKER_OVERHANG = 1.2;
const SPOKE_GAP = 6;

function round4(n) {
  return Math.round(n / 4) * 4;
}

function getCircleRectIntersections(cx, cy, r, x, y, w, h) {
  const pts = [];
  const x0 = x;
  const x1 = x + w;
  const y0 = y;
  const y1 = y + h;

  for (const xe of [x0, x1]) {
    const dx = xe - cx;
    const rem = r * r - dx * dx;
    if (rem >= 0) {
      const sq = Math.sqrt(rem);
      for (const ye of [cy - sq, cy + sq]) {
        if (ye >= y0 - 0.01 && ye <= y1 + 0.01) pts.push({ x: xe, y: ye });
      }
    }
  }
  for (const ye of [y0, y1]) {
    const dy = ye - cy;
    const rem = r * r - dy * dy;
    if (rem >= 0) {
      const sq = Math.sqrt(rem);
      for (const xe of [cx - sq, cx + sq]) {
        if (xe >= x0 - 0.01 && xe <= x1 + 0.01) pts.push({ x: xe, y: ye });
      }
    }
  }
  return pts;
}

function normAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}

function boxDistance(ux, uy, halfW, halfH) {
  const tx = Math.abs(ux) > 1e-6 ? halfW / Math.abs(ux) : Infinity;
  const ty = Math.abs(uy) > 1e-6 ? halfH / Math.abs(uy) : Infinity;
  return Math.min(tx, ty);
}

export default function LearningLoopDiagram() {
  const n = STATIONS.length;

  const nodes = STATIONS.map((st, k) => {
    const theta = -Math.PI / 2 + (k * 2 * Math.PI) / n;
    const ux = Math.cos(theta);
    const uy = Math.sin(theta);
    const px = CX + R * ux;
    const py = CY + R * uy;
    const x = round4(px - SW / 2);
    const y = round4(py - SH / 2);

    const hits = getCircleRectIntersections(CX, CY, R, x, y, SW, SH);
    const thetaNorm = normAngle(theta);
    let qEntry = hits[0];
    let qExit = hits[0];

    for (const pt of hits) {
      const a = normAngle(Math.atan2(pt.y - CY, pt.x - CX));
      let diff = a - thetaNorm;
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (diff < 0) qEntry = pt;
      else qExit = pt;
    }

    const dStation = boxDistance(ux, uy, SW / 2, SH / 2);
    const dHub = boxDistance(ux, uy, HW / 2, HH / 2);
    const spokeStart = { x: px - dStation * ux, y: py - dStation * uy };
    const spokeEnd = {
      x: CX + (dHub + SPOKE_GAP) * ux,
      y: CY + (dHub + SPOKE_GAP) * uy,
    };

    return { ...st, x, y, qEntry, qExit, spokeStart, spokeEnd };
  });

  const ringArcs = nodes.map((src, k) => {
    const dst = nodes[(k + 1) % n];
    const phiEntry = Math.atan2(dst.qEntry.y - CY, dst.qEntry.x - CX);
    const phiEnd = phiEntry - MARKER_OVERHANG / R;
    const qEnd = {
      x: CX + R * Math.cos(phiEnd),
      y: CY + R * Math.sin(phiEnd),
    };
    const isFocalEdge = dst.focal || src.focal;
    return {
      key: `arc-${k}`,
      d: `M ${src.qExit.x.toFixed(2)} ${src.qExit.y.toFixed(2)} A ${R} ${R} 0 0 1 ${qEnd.x.toFixed(2)} ${qEnd.y.toFixed(2)}`,
      focal: isFocalEdge,
    };
  });

  const hubX = CX - HW / 2;
  const hubY = CY - HH / 2;

  return (
    <div className="w-full overflow-x-auto rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="font-mono text-[11px] text-[var(--subtle-foreground)]">
          Learning loop
        </span>
        <span className="font-mono text-[11px] text-[var(--subtle-foreground)]">
          5 stages, 1 memory ledger
        </span>
      </div>

      <svg
        viewBox="0 0 620 432"
        className="mx-auto block h-auto w-full min-w-[460px]"
        role="img"
        aria-labelledby="devbook-loop-title devbook-loop-desc"
      >
        <title id="devbook-loop-title">DevBook Active Learning Loop</title>
        <desc id="devbook-loop-desc">
          A five-stage clockwise learning loop connecting Read Notes, Feynman Check, Self-Test, Spaced Review, and Apply in Code, with each stage writing back to the shared Memory Ledger hub.
        </desc>

        <defs>
          <marker
            id="loop-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <polygon points="0 1.5, 8 5, 0 8.5" fill="var(--subtle-foreground)" />
          </marker>
          <marker
            id="loop-arrow-accent"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <polygon points="0 1.5, 8 5, 0 8.5" fill="var(--accent)" />
          </marker>
          <marker
            id="loop-spoke"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <polygon points="0 2, 8 5, 0 8" fill="var(--subtle-foreground)" opacity="0.6" />
          </marker>
        </defs>

        {/* Connectors drawn before nodes */}
        {ringArcs.map((arc) => (
          <path
            key={arc.key}
            d={arc.d}
            fill="none"
            stroke={arc.focal ? 'var(--accent)' : 'var(--subtle-foreground)'}
            strokeWidth="1.25"
            markerEnd={arc.focal ? 'url(#loop-arrow-accent)' : 'url(#loop-arrow)'}
          />
        ))}

        {nodes.map((node, idx) => (
          <line
            key={`spoke-${idx}`}
            x1={node.spokeStart.x.toFixed(2)}
            y1={node.spokeStart.y.toFixed(2)}
            x2={node.spokeEnd.x.toFixed(2)}
            y2={node.spokeEnd.y.toFixed(2)}
            stroke="var(--subtle-foreground)"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeDasharray="4,3"
            markerEnd="url(#loop-spoke)"
          />
        ))}

        {/* Central Shared Hub */}
        <g>
          <rect
            x={hubX}
            y={hubY}
            width={HW}
            height={HH}
            rx="6"
            fill="var(--muted)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <rect
            x={hubX + 12}
            y={hubY + 10}
            width="32"
            height="14"
            rx="2"
            fill="var(--card)"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x={hubX + 28}
            y={hubY + 20}
            textAnchor="middle"
            fill="var(--subtle-foreground)"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
          >
            HUB
          </text>
          <text
            x={CX}
            y={CY + 4}
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Memory Ledger
          </text>
          <text
            x={CX}
            y={CY + 22}
            textAnchor="middle"
            fill="var(--subtle-foreground)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            localStorage state
          </text>
        </g>

        {/* 5 Station Nodes */}
        {nodes.map((node, idx) => (
          <g key={`station-${idx}`}>
            <rect
              x={node.x}
              y={node.y}
              width={SW}
              height={SH}
              rx="6"
              fill={node.focal ? 'var(--accent-soft)' : 'var(--card)'}
              stroke={node.focal ? 'var(--accent)' : 'var(--border)'}
              strokeWidth={node.focal ? '1.5' : '1.25'}
            />
            <text
              x={node.x + SW / 2}
              y={node.y + 24}
              textAnchor="middle"
              fill="var(--foreground)"
              fontSize="13"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {node.name}
            </text>
            <text
              x={node.x + SW / 2}
              y={node.y + 41}
              textAnchor="middle"
              fill={node.focal ? 'var(--accent)' : 'var(--subtle-foreground)'}
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {node.sublabel}
            </text>
          </g>
        ))}
      </svg>

      {/* Bottom Legend Strip */}
      <div className="mt-2 flex flex-wrap items-center gap-5 border-t border-[var(--border)] px-1 pt-2.5 text-[11px] text-[var(--subtle-foreground)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-[1.5px] w-4 bg-[var(--subtle-foreground)]" />
          Clockwise progression
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0 w-4 border-t border-dashed border-[var(--subtle-foreground)]" />
          Write-back to ledger
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] border border-[var(--accent)] bg-[var(--accent-soft)]" />
          Active recall gate
        </span>
      </div>
    </div>
  );
}
