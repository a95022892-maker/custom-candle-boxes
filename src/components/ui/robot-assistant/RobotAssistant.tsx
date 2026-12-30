"use client";

import { useRef, type ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import { RobotArmInFront, RobotBehindButton } from "./RobotArtwork";
import type { RobotPlacement } from "./robot-timeline";
import styles from "@/app/allCss/template/robot.module.css";
import { useRobotAnimation } from "./use-robot-animation";

interface RobotAssistantProps {
  /** The real button. It keeps its own look and behaviour. */
  children: ReactNode;
  message: string;
  size?: "regular" | "small";
  /** Use "below" for buttons near the top of the screen. */
  placement?: RobotPlacement;
}

/**
 * A small robot that peeks out from behind a button, pretends to press it and
 * shows a message. Purely decorative: it never clicks or blocks the button.
 * The button should have an opaque background to hide the robot.
 */
export default function RobotAssistant({
  children,
  message,
  size = "regular",
  placement = "above",
}: RobotAssistantProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  useRobotAnimation(rootRef, placement);

  return (
    <div ref={rootRef} className={classNames(
        styles.root,
        size === "small" && styles.small,
        placement === "below" && styles.below,
      )}
    >
      <div className={styles.behind} data-robot="behind" aria-hidden="true">
        <RobotBehindButton placement={placement} />
      </div>
      <div className={styles.button} data-robot="button">
        {children}
        <div className={styles.pressEffect} aria-hidden="true">
          <span className={styles.pressShade} data-robot="press-shade" />
          <span className={styles.ripple} data-robot="ripple" />
          <span className={styles.fingerShadow} data-robot="finger-shadow" />
        </div>
      </div>
      <div className={styles.inFront} data-robot="in-front" aria-hidden="true">
        <RobotArmInFront />
      </div>
      <div className={styles.bubble} data-robot="bubble" aria-hidden="true">
        {message}
      </div>
    </div>
  );
}
