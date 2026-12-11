import type { KeyboardEvent } from 'react';
import { HORIZONS, type GraphAnalysis, type RoadmapStep, type StepHorizon } from '../../../../lib/core/types.mts';

export interface InteractiveDagSvgProps {
  readonly steps: readonly RoadmapStep[];
  readonly analysis: GraphAnalysis;
  readonly selectedStepId: string | null;
  readonly onSelectStep: (stepId: string) => void;
}

interface PositionedNode {
  readonly step: RoadmapStep;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

const NODE_W = 196;
const NODE_H = 68;
const COL_GAP = 42;
const ROW_GAP = 22;
const PAD_X = 20;
const PAD_Y = 40;

const LANE_LABEL: Record<StepHorizon, string> = {
  now: 'Horizon: Now',
  next: 'Horizon: Next',
  later: 'Horizon: Later',
  someday: 'Someday / Moonshot',
};

/** Atomic Design — Organism: Accessible browser-native SVG Dependency DAG canvas. */
export function InteractiveDagSvg({
  steps,
  analysis,
  selectedStepId,
  onSelectStep,
}: InteractiveDagSvgProps) {
  const activeHorizons = HORIZONS.filter((h) => steps.some((s) => s.horizon === h && s.status !== 'superseded'));
  const positioned = new Map<string, PositionedNode>();
  let maxRows = 1;

  activeHorizons.forEach((horizon, colIdx) => {
    const colSteps = steps.filter((s) => s.horizon === horizon && s.status !== 'superseded');
    if (colSteps.length > maxRows) maxRows = colSteps.length;
    colSteps.forEach((step, rowIdx) => {
      positioned.set(step.id, {
        step,
        x: PAD_X + colIdx * (NODE_W + COL_GAP),
        y: PAD_Y + rowIdx * (NODE_H + ROW_GAP),
        width: NODE_W,
        height: NODE_H,
      });
    });
  });

  const width = Math.max(560, PAD_X * 2 + Math.max(1, activeHorizons.length) * NODE_W + Math.max(0, activeHorizons.length - 1) * COL_GAP);
  const height = PAD_Y + maxRows * (NODE_H + ROW_GAP) + 16;
  const criticalEdges = new Set(analysis.criticalEdges);

  const handleKey = (stepId: string) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectStep(stepId);
    }
  };

  return (
    <div className="ns-dag-frame">
      <svg
        className="ns-dag-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Interactive Northstar Roadmap Dependency Graph"
      >
        <defs>
          <marker id="ns-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
          </marker>
        </defs>

        {activeHorizons.map((h, colIdx) => (
          <text key={h} x={PAD_X + colIdx * (NODE_W + COL_GAP)} y={22} className="ns-dag-lane-label">
            {LANE_LABEL[h]}
          </text>
        ))}

        {/* Dependency & Synergy edges */}
        {[...positioned.values()].map((targetNode) =>
          targetNode.step.depends_on.map((depId) => {
            const sourceNode = positioned.get(depId);
            if (!sourceNode) return null;
            const x1 = sourceNode.x + sourceNode.width;
            const y1 = sourceNode.y + sourceNode.height / 2;
            const x2 = targetNode.x;
            const y2 = targetNode.y + targetNode.height / 2;
            const mx = (x1 + x2) / 2;
            const isCritical = criticalEdges.has(`${depId}->${targetNode.step.id}`);
            return (
              <path
                key={`dep-${depId}-${targetNode.step.id}`}
                d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                className={isCritical ? 'ns-dag-edge ns-dag-edge--critical' : 'ns-dag-edge'}
                markerEnd="url(#ns-arrow)"
              />
            );
          }),
        )}

        {[...positioned.values()].map((node) =>
          node.step.synergizes_with.map((synId) => {
            if (node.step.id >= synId) return null;
            const other = positioned.get(synId);
            if (!other) return null;
            const x1 = node.x + node.width / 2;
            const y1 = node.y + node.height;
            const x2 = other.x + other.width / 2;
            const y2 = other.y;
            return (
              <path
                key={`syn-${node.step.id}-${synId}`}
                d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 16}, ${x2} ${y2}`}
                className="ns-dag-edge ns-dag-edge--synergy"
              />
            );
          }),
        )}

        {/* Interactive Nodes */}
        {[...positioned.values()].map((node) => {
          const { step } = node;
          const isSelected = step.id === selectedStepId;
          const classes = [
            'ns-dag-node',
            isSelected ? 'ns-dag-node--selected' : '',
            step.tier === 'north-star' ? 'ns-dag-node--north-star' : '',
            step.status === 'shipped' ? 'ns-dag-node--shipped' : '',
            step.tier === 'maybe-later' || step.tier === 'moonshot' ? 'ns-dag-node--deferred' : '',
          ]
            .filter(Boolean)
            .join(' ');
          const shortTitle = step.title.length > 26 ? `${step.title.slice(0, 25)}…` : step.title;
          return (
            <g
              key={step.id}
              transform={`translate(${node.x}, ${node.y})`}
              className={classes}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${step.id}: ${step.title} (${step.tier}, ${step.status})`}
              onClick={() => onSelectStep(step.id)}
              onKeyDown={handleKey(step.id)}
            >
              <rect className="ns-dag-node-rect" width={node.width} height={node.height} />
              <text x={10} y={18} className="ns-dag-node-id">
                {step.id} · {step.tier}
                {step.human_pin ? ' · pinned' : ''}
              </text>
              <text x={10} y={38} className="ns-dag-node-title">
                {shortTitle}
              </text>
              <text x={10} y={56} className="ns-dag-node-meta">
                {step.status} · {step.effort}/{step.impact}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
