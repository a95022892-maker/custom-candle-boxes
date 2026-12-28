import type { gsap as Gsap } from "gsap";

type GsapInstance = typeof Gsap;

/** The side of the button the robot appears on. */
export type RobotPlacement = "above" | "below";

/** Joint rotations in degrees, plus how far the forearm slides out. */
interface ArmPose {
  shoulder: number;
  elbow: number;
  wrist: number;
  reach: number;
}

interface PlacementSettings {
  /** Offset that hides the whole robot behind the button. */
  hiddenY: number;
  /** Offset while pressing, for a small hop towards the button. */
  pressY: number;
  pressArm: Record<"resting" | "raised" | "aiming" | "touching", ArmPose>;
}

/** Distances are in artwork units. */
const PLACEMENTS: Record<RobotPlacement, PlacementSettings> = {
  above: {
    hiddenY: 160,
    pressY: 0,
    pressArm: {
      resting: { shoulder: 14, elbow: -10, wrist: 0, reach: 0 },
      raised: { shoulder: 112, elbow: 38, wrist: 10, reach: 0 },
      aiming: { shoulder: 58, elbow: -64, wrist: 8, reach: 0 },
      touching: { shoulder: 41, elbow: -40, wrist: 0, reach: 0 },
    },
  },
  below: {
    hiddenY: -190,
    pressY: -34,
    pressArm: {
      resting: { shoulder: 14, elbow: -10, wrist: 0, reach: 0 },
      raised: { shoulder: 104, elbow: 46, wrist: 10, reach: 0 },
      aiming: { shoulder: 125, elbow: 55, wrist: 0, reach: 18 },
      touching: { shoulder: 125, elbow: 55, wrist: 0, reach: 30 },
    },
  },
};
const WAVE_ARM = {
  resting: { shoulder: -14, elbow: 10 },
  raised: { shoulder: -118, elbow: -22 },
};

const part = (name: string) => `[data-robot="${name}"]`;

/** Everything the robot does, from peeking out (0s) to hiding again (8s). */
export function createRobotTimeline(
  gsap: GsapInstance,
  placement: RobotPlacement,
) {
  const { hiddenY, pressY, pressArm } = PLACEMENTS[placement];
  const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" } });

  const movePressArm = (
    pose: keyof typeof pressArm,
    at: number,
    duration: number,
    ease = "power2.inOut",
  ) => {
    const { shoulder, elbow, wrist, reach } = pressArm[pose];
    timeline
      .to(part("press-shoulder"), { rotation: shoulder, duration, ease }, at)
      .to(part("press-elbow"), { rotation: elbow, duration, ease }, at)
      .to(part("press-wrist"), { rotation: wrist, duration, ease }, at)
      .to(part("press-forearm"), { y: reach, duration, ease }, at);
  };

  const blink = (at: number) =>
    timeline.to(
      part("eye"),
      { scaleY: 0.08, duration: 0.07, ease: "power1.in", yoyo: true, repeat: 1 },
      at,
    );

  const setHappy = (happy: boolean, at: number) =>
    timeline
      .to(part("eyes-open"), { opacity: happy ? 0 : 1, duration: 0.12 }, at)
      .to(part("eyes-happy"), { opacity: happy ? 1 : 0, duration: 0.12 }, at);

  // Starting pose
  gsap.set(
    [
      part("press-shoulder"),
      part("press-elbow"),
      part("press-wrist"),
      part("wave-shoulder"),
      part("wave-elbow"),
      part("wave-wrist"),
    ],
    { svgOrigin: "0 0" },
  );
  gsap.set(part("head"), { svgOrigin: "80 92", rotation: -9 });
  gsap.set(part("eye"), { transformOrigin: "50% 50%" });
  gsap.set(part("gaze"), { x: -4, y: 2 });
  gsap.set(part("rig"), { y: hiddenY });
  gsap.set(part("press-shoulder"), { rotation: pressArm.resting.shoulder });
  gsap.set(part("press-elbow"), { rotation: pressArm.resting.elbow });
  gsap.set(part("wave-shoulder"), { rotation: WAVE_ARM.resting.shoulder });
  gsap.set(part("wave-elbow"), { rotation: WAVE_ARM.resting.elbow });
  gsap.set(part("behind"), { autoAlpha: 1 });

  // 0–0.8s: peeks out from behind the button
  timeline.to(part("rig"), { y: 0, duration: 0.8, ease: "back.out(1.2)" }, 0);

  // 0.8–1.5s: looks at the visitor and blinks
  timeline
    .to(part("gaze"), { x: 0, y: 0, duration: 0.25 }, 0.75)
    .to(part("reflection"), { x: 1.5, duration: 0.25 }, 0.75)
    .to(part("head"), { rotation: 3, duration: 0.4 }, 0.75);
  blink(1.0);
  blink(1.24);

  // 1.5–2.5s: looks down and lifts its arm over the edge of the button. The arm
  // swaps to the front layer at its highest point, where nothing overlaps.
  timeline
    .to(part("gaze"), { x: -4, y: 4, duration: 0.3 }, 1.5)
    .to(part("head"), { rotation: -7, duration: 0.5 }, 1.5);
  movePressArm("raised", 1.5, 0.45);
  timeline
    .set(part("in-front"), { autoAlpha: 1 }, 1.95)
    .set(part("press-arm-behind"), { autoAlpha: 0 }, 1.95);
  movePressArm("aiming", 1.95, 0.5);
  timeline
    .to(part("rig"), { y: pressY, duration: 0.5 }, 1.95)
    .to(part("finger-shadow"), { opacity: 0.5, duration: 0.25 }, 2.25);

  // 2.5–2.8s: presses the button
  movePressArm("touching", 2.5, 0.12, "power2.in");
  timeline
    .to(part("body"), { y: 2, duration: 0.12, yoyo: true, repeat: 1 }, 2.5)
    .to(part("finger-shadow"), { opacity: 1, scale: 0.8, duration: 0.12 }, 2.5)
    .to(part("button"), { scale: 0.97, duration: 0.08, ease: "power2.out" }, 2.61)
    .to(part("press-shade"), { opacity: 1, duration: 0.08 }, 2.61)
    .fromTo(
      part("ripple"),
      { scale: 0, opacity: 0.8 },
      { scale: 2.4, opacity: 0, duration: 0.75, ease: "power2.out" },
      2.62,
    )
    .to(part("button"), { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.45)" }, 2.76)
    .to(part("press-shade"), { opacity: 0, duration: 0.2 }, 2.76)
    .to(part("finger-shadow"), { opacity: 0, duration: 0.15 }, 2.8);

  // 2.8–3.2s: the arm goes back and the speech bubble springs in
  movePressArm("raised", 2.8, 0.4);
  timeline
    .to(part("rig"), { y: 0, duration: 0.4 }, 2.8)
    .set(part("press-arm-behind"), { autoAlpha: 1 }, 3.2)
    .set(part("in-front"), { autoAlpha: 0 }, 3.2)
    .fromTo(
      part("bubble"),
      { autoAlpha: 0, scale: 0.4, y: 10 },
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.42, ease: "back.out(2)" },
      2.8,
    )
    .to(part("gaze"), { x: 0, y: -1, duration: 0.3 }, 2.85)
    .to(part("head"), { rotation: 4, duration: 0.45 }, 2.85);
  movePressArm("resting", 3.2, 0.45);

  // 3.2–7s: smiles and waves
  timeline
    .to(part("mouth"), { opacity: 0, duration: 0.15 }, 3.1)
    .to(part("smile"), { opacity: 1, duration: 0.15 }, 3.1)
    .to(part("cheek"), { opacity: 0.55, duration: 0.3 }, 3.1)
    .to(part("rig"), { y: -2.5, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 3 }, 3.2)
    .to(part("head"), { rotation: -3, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: 2 }, 3.4)
    .to(part("antenna-glow"), { opacity: 0.35, duration: 0.45, yoyo: true, repeat: 7 }, 3.2)
    .to(part("chest-glow"), { opacity: 0.4, duration: 0.45, yoyo: true, repeat: 7 }, 3.2)
    .to(part("wave-shoulder"), { rotation: WAVE_ARM.raised.shoulder, duration: 0.45, ease: "back.out(1.3)" }, 3.25)
    .to(part("wave-elbow"), { rotation: WAVE_ARM.raised.elbow, duration: 0.45 }, 3.25)
    .to(part("wave-elbow"), { rotation: -54, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 7 }, 3.75)
    .to(part("wave-wrist"), { rotation: -14, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 7 }, 3.8)
    .to(part("wave-shoulder"), { rotation: WAVE_ARM.resting.shoulder, duration: 0.5 }, 6.4)
    .to(part("wave-elbow"), { rotation: WAVE_ARM.resting.elbow, duration: 0.5 }, 6.4);
  setHappy(true, 3.6);
  setHappy(false, 4.7);
  blink(5.3);
  setHappy(true, 5.9);
  setHappy(false, 6.8);

  // 7–8s: the bubble leaves and the robot hides again
  timeline
    .to(part("bubble"), { autoAlpha: 0, scale: 0.4, y: 8, duration: 0.35, ease: "back.in(1.8)" }, 7)
    .to(part("gaze"), { x: 0, y: 4, duration: 0.3 }, 7.1)
    .to(part("rig"), { y: hiddenY, duration: 0.7, ease: "back.in(1.1)" }, 7.3);

  return timeline;
}

/** Without movement: the smiling robot and its message fade in and out. */
export function createReducedMotionTimeline(gsap: GsapInstance) {
  gsap.set([part("mouth")], { opacity: 0 });
  gsap.set([part("smile")], { opacity: 1 });

  return gsap
    .timeline()
    .to([part("behind"), part("bubble")], { autoAlpha: 1, duration: 0.4 })
    .to([part("behind"), part("bubble")], { autoAlpha: 0, duration: 0.4 }, "+=6");
}

/** Gets out of the visitor's way quickly, from any point of the animation. */
export function createDismissTimeline(
  gsap: GsapInstance,
  placement: RobotPlacement,
) {
  return gsap
    .timeline()
    .to([part("bubble"), part("in-front"), part("finger-shadow")], {
      autoAlpha: 0,
      duration: 0.15,
    })
    .to(part("button"), { scale: 1, duration: 0.15 }, 0)
    .to(part("rig"), { y: PLACEMENTS[placement].hiddenY, duration: 0.35, ease: "power2.in" }, 0);
}
