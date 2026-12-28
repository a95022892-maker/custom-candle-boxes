import { useId, type ReactNode } from "react";
import type { RobotPlacement } from "./robot-timeline";

/**
 * Layered robot artwork. Every moving piece carries a `data-robot` name that
 * robot-timeline.ts animates. Limbs are drawn pointing down from their joint at
 * (0, 0), so rotating a part around its own origin bends it at the joint.
 *
 * In artwork units, y = 150 is the top edge of the button when the robot sits
 * above it. Below a button, y = 0 is the button's bottom edge.
 */
const VIEW_X = -15;
const VIEW_WIDTH = 190;

type GradientId = (name: string) => string;

interface PartProps {
  fill: GradientId;
}

function Joint({ x, y, name, children }: {
  x: number;
  y: number;
  name: string;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-robot={name}>{children}</g>
    </g>
  );
}

function PointingHand({ fill }: PartProps) {
  return (
    <>
      <rect x="4" y="1" width="5" height="10" rx="2.5" fill={fill("limb")} transform="rotate(-28 6 2)" />
      <rect x="-3.6" y="6" width="6.4" height="15" rx="3.2" fill={fill("limb")} />
      <rect x="-2.4" y="17" width="4" height="3.4" rx="1.7" fill="var(--coral)" />
      <rect x="-7" y="0" width="14" height="11.5" rx="5" fill={fill("shell")} />
      <rect x="1.6" y="6.6" width="5" height="6.4" rx="2.5" fill={fill("limb")} />
      <rect x="-5" y="1.6" width="5" height="2.4" rx="1.2" fill="#fff" />
    </>
  );
}

function OpenHand({ fill }: PartProps) {
  return (
    <>
      {[-24, 0, 24].map((angle) => (
        <rect
          key={angle}
          x="-2.6"
          y="7"
          width="5.2"
          height="12"
          rx="2.6"
          fill={fill("limb")}
          transform={`rotate(${angle} 0 5)`}
        />
      ))}
      <rect x="-2.4" y="4" width="4.8" height="11" rx="2.4" fill={fill("limb")} transform="rotate(72 0 5)" />
      <rect x="-7" y="0" width="14" height="12" rx="5.6" fill={fill("shell")} />
      <circle cx="0" cy="6" r="2.6" fill="var(--coral)" opacity="0.85" />
    </>
  );
}

function Arm({ fill, name, x, children }: PartProps & {
  name: string;
  x: number;
  children: ReactNode;
}) {
  return (
    <Joint x={x} y={114} name={`${name}-shoulder`}>
      <rect x="-5.5" y="2" width="11" height="25" rx="5.5" fill={fill("limb")} />
      <Joint x={0} y={26} name={`${name}-elbow`}>
        {/* Rod that shows when the forearm slides out */}
        <rect x="-3" y="0" width="6" height="36" rx="3" fill={fill("metal")} />
        <g data-robot={`${name}-forearm`}>
          <Joint x={0} y={24} name={`${name}-wrist`}>
            <g transform="scale(1.35)">{children}</g>
          </Joint>
          <rect x="-6" y="1" width="12" height="25" rx="5.5" fill={fill("limb")} />
          <rect x="-6" y="18.5" width="12" height="4.5" fill={fill("accent")} />
        </g>
        <circle r="5.6" fill={fill("metal")} />
      </Joint>
      <circle r="8.4" fill={fill("accent")} />
      <ellipse cx="-2.6" cy="-3" rx="2.8" ry="1.9" fill="#fff" opacity="0.65" />
    </Joint>
  );
}

function PressArm({ fill }: PartProps) {
  return (
    <Arm fill={fill} name="press" x={49}>
      <PointingHand fill={fill} />
    </Arm>
  );
}

function Head({ fill }: PartProps) {
  return (
    <g data-robot="head">
      {/* Antenna */}
      <rect x="78.4" y="12" width="3.2" height="14" rx="1.6" fill={fill("metal")} />
      <circle data-robot="antenna-glow" cx="80" cy="10" r="11" fill={fill("coralGlow")} />
      <circle cx="80" cy="10" r="5" fill={fill("accent")} />
      <circle cx="78.4" cy="8.2" r="1.5" fill="#fff" opacity="0.8" />

      {/* Ears */}
      <rect x="28" y="45" width="13" height="26" rx="6.5" fill={fill("accent")} />
      <rect x="119" y="45" width="13" height="26" rx="6.5" fill={fill("accent")} />

      {/* Shell: base colour, underside shade, top gloss */}
      <rect x="34" y="23" width="92" height="71" rx="33" fill={fill("shell")} />
      <rect x="34" y="23" width="92" height="71" rx="33" fill={fill("shade")} />
      <ellipse cx="66" cy="29.5" rx="19" ry="3.6" fill="#fff" opacity="0.95" />

      {/* Glass face */}
      <rect x="43" y="35" width="74" height="49" rx="22" fill="#c9cfcd" />
      <rect x="44.5" y="36.5" width="71" height="46.5" rx="21" fill={fill("glass")} />
      <Expression fill={fill} />
      <g data-robot="reflection">
        <path d="M53 55c0-8 6-14 15-14.500h11c-13 2-21 8-24 20-1.5-1-2-3-2-5.500Z" fill="#fff" opacity="0.17" />
        <ellipse cx="105" cy="45" rx="3.4" ry="2" fill="#fff" opacity="0.35" transform="rotate(35 105 45)" />
      </g>
    </g>
  );
}

function Expression({ fill }: PartProps) {
  return (
    <g data-robot="gaze">
      <circle cx="65" cy="57" r="14" fill={fill("eyeGlow")} />
      <circle cx="95" cy="57" r="14" fill={fill("eyeGlow")} />

      <g data-robot="eyes-open">
        {[65, 95].map((x) => (
          <g key={x} data-robot="eye">
            <rect x={x - 5.2} y="49.5" width="10.4" height="15" rx="5.2" fill={fill("eye")} />
            <circle cx={x + 1.6} cy="53.6" r="1.9" fill="#fff" />
          </g>
        ))}
      </g>
      <g
        data-robot="eyes-happy"
        opacity="0"
        fill="none"
        stroke={fill("eye")}
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M58.5 60.500q6.5-9 13 0" />
        <path d="M88.5 60.500q6.5-9 13 0" />
      </g>

      <ellipse data-robot="cheek" cx="54.5" cy="68" rx="5" ry="2.8" fill="var(--coral)" opacity="0" />
      <ellipse data-robot="cheek" cx="105.5" cy="68" rx="5" ry="2.8" fill="var(--coral)" opacity="0" />

      <path
        data-robot="mouth"
        d="M75 70.500q5 3.5 10 0"
        fill="none"
        stroke="#ffd9a0"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        data-robot="smile"
        d="M72 68.500h16c.8 0 1.2.7 1 1.4-1.2 4.6-4.6 7.1-9 7.100s-7.8-2.5-9-7.100c-.2-.7.2-1.4 1-1.400Z"
        fill="#ffd9a0"
        opacity="0"
      />
    </g>
  );
}

function Body({ fill, height }: PartProps & { height: number }) {
  return (
    <g data-robot="body">
      <rect x="70" y="88" width="20" height="13" rx="4" fill={fill("metal")} />
      <rect x="48" y="98" width="64" height={height} rx="29" fill={fill("shell")} />
      <rect x="48" y="98" width="64" height={height} rx="29" fill={fill("shade")} />
      <path d="M56 116c2-8 8-13 16-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {/* Chest light: a candle flame */}
      <circle cx="80" cy="126" r="11.5" fill="#d7dcda" />
      <circle cx="80" cy="126" r="10" fill={fill("glass")} />
      <circle data-robot="chest-glow" cx="80" cy="126" r="10" fill={fill("eyeGlow")} />
      <path
        d="M80 118.500c3.6 3.8 5 6.3 5 8.800a5 5 0 0 1-10 0c0-2.5 1.4-5 5-8.800Z"
        fill={fill("accent")}
      />
      <path d="M80 125c1.6 1.7 2.2 2.7 2.2 3.800a2.2 2.2 0 0 1-4.4 0c0-1.1.6-2.1 2.2-3.800Z" fill="#ffe9c9" />
    </g>
  );
}

function Gradients({ id }: { id: GradientId }) {
  return (
    <defs>
      <radialGradient id={id("shell")} cx="0.34" cy="0.2" r="0.95">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.55" stopColor="#f4f5f6" />
        <stop offset="1" stopColor="#c3cacb" />
      </radialGradient>
      <linearGradient id={id("shade")} x1="0" y1="0" x2="0.25" y2="1">
        <stop offset="0.55" stopColor="#6f7f86" stopOpacity="0" />
        <stop offset="1" stopColor="#6f7f86" stopOpacity="0.38" />
      </linearGradient>
      <linearGradient id={id("limb")}>
        <stop offset="0" stopColor="#dfe3e4" />
        <stop offset="0.32" stopColor="#ffffff" />
        <stop offset="1" stopColor="#aab4b8" />
      </linearGradient>
      <linearGradient id={id("metal")}>
        <stop offset="0" stopColor="#7d888c" />
        <stop offset="0.4" stopColor="#d3d9db" />
        <stop offset="1" stopColor="#626d72" />
      </linearGradient>
      <radialGradient id={id("accent")} cx="0.35" cy="0.25" r="0.9">
        <stop offset="0" stopColor="var(--coral-light)" />
        <stop offset="0.6" stopColor="var(--coral)" />
        <stop offset="1" stopColor="#b93a42" />
      </radialGradient>
      <linearGradient id={id("glass")} x1="0.2" y1="0" x2="0.7" y2="1">
        <stop offset="0" stopColor="#33453d" />
        <stop offset="0.45" stopColor="#15211b" />
        <stop offset="1" stopColor="#0a110d" />
      </linearGradient>
      <linearGradient
        id={id("eye")}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="49"
        x2="0"
        y2="65"
      >
        <stop offset="0" stopColor="#fff3d9" />
        <stop offset="1" stopColor="var(--amber)" />
      </linearGradient>
      <radialGradient id={id("eyeGlow")}>
        <stop offset="0" stopColor="var(--amber)" stopOpacity="0.6" />
        <stop offset="1" stopColor="var(--amber)" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("coralGlow")}>
        <stop offset="0" stopColor="var(--coral)" stopOpacity="0.6" />
        <stop offset="1" stopColor="var(--coral)" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("shadow")}>
        <stop offset="0" stopColor="var(--ink)" stopOpacity="0.38" />
        <stop offset="1" stopColor="var(--ink)" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function useGradients() {
  const prefix = useId();
  const id: GradientId = (name) => `${prefix}-${name}`;
  const fill: GradientId = (name) => `url(#${id(name)})`;
  return { id, fill };
}

/** The whole robot, drawn behind the button. Clipped just below its top edge. */
export function RobotBehindButton({ placement }: { placement: RobotPlacement }) {
  // Below a button nothing covers the lower body, so it hovers on a round base.
  const hovering = placement === "below";
  const { id, fill } = useGradients();

  return (
    <svg viewBox={`${VIEW_X} 0 ${VIEW_WIDTH} 180`}>
      <Gradients id={id} />
      <g data-robot="rig">
        {hovering ? (
          <ellipse cx="80" cy="170" rx="34" ry="5" fill={fill("shadow")} />
        ) : (
          <ellipse cx="80" cy="150" rx="62" ry="13" fill={fill("shadow")} />
        )}
        <Arm fill={fill} name="wave" x={111}>
          <OpenHand fill={fill} />
        </Arm>
        <Body fill={fill} height={hovering ? 64 : 110} />
        <Head fill={fill} />
        <g data-robot="press-arm-behind">
          <PressArm fill={fill} />
        </g>
      </g>
    </svg>
  );
}

/** A second copy of the pressing arm, shown while it reaches over the button. */
export function RobotArmInFront() {
  const { id, fill } = useGradients();

  return (
    <svg viewBox={`${VIEW_X} 0 ${VIEW_WIDTH} 180`}>
      <Gradients id={id} />
      <g data-robot="rig">
        <PressArm fill={fill} />
      </g>
    </svg>
  );
}
