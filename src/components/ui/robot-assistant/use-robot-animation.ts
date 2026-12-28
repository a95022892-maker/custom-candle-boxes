import { useEffect, type RefObject } from "react";
import type { gsap as Gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import {
  createDismissTimeline,
  createReducedMotionTimeline,
  createRobotTimeline,
  type RobotPlacement,
} from "./robot-timeline";

/** Lets entrance animations finish and ignores visitors who scroll past. */
const START_DELAY_SECONDS = 1;
const REPEAT_SECONDS = 30;
const FORM_FIELDS = "form input, form select, form textarea";
const FILLING_EVENTS = ["pointerdown", "keydown", "input"] as const;

/** The button whose robot is on stage, so that two never perform at once. */
let performer: HTMLElement | null = null;
const BUSY_RETRY_SECONDS = 3;

/**
 * Plays the robot while its button is on screen, until the visitor starts
 * filling out a form anywhere on the page.
 */
export function useRobotAnimation(
  rootRef: RefObject<HTMLElement | null>,
  placement: RobotPlacement,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let gsap: typeof Gsap | null = null;
    let scene: gsap.Context | null = null;
    let nextPlay: gsap.core.Tween | null = null;
    let visible = false;
    let finished = false;

    /** Removes every inline style, which returns the robot to hidden. */
    const endScene = () => {
      scene?.revert();
      scene = null;
      if (performer === root) performer = null;
    };

    const reset = () => {
      nextPlay?.kill();
      nextPlay = null;
      endScene();
    };

    const play = () => {
      if (!gsap || scene || !visible || finished) return;
      nextPlay?.kill();
      if (performer) {
        nextPlay = gsap.delayedCall(BUSY_RETRY_SECONDS, play);
        return;
      }
      performer = root;

      const reducedMotion = prefersReducedMotion();
      const createTimeline = reducedMotion
        ? createReducedMotionTimeline
        : createRobotTimeline;

      scene = gsap.context(() => {}, root);
      scene.add(() => {
        createTimeline(gsap!, placement).eventCallback("onComplete", () => {
          endScene();
          if (reducedMotion) stop();
        });
      });
      if (!reducedMotion) nextPlay = gsap.delayedCall(REPEAT_SECONDS, play);
    };

    const observer = new IntersectionObserver(
      async ([entry]) => {
        const wasVisible = visible;
        visible = entry.isIntersecting;
        if (visible === wasVisible) return;
        if (!visible) return reset();

        // Loaded on demand, so it never delays the page itself.
        if (!gsap) {
          gsap = (await import("gsap")).gsap;
          // After a slow frame, carry on from the same pose instead of jumping.
          gsap.ticker.lagSmoothing(100, 17);
        }
        if (!visible || finished || scene) return;
        nextPlay?.kill();
        nextPlay = gsap.delayedCall(START_DELAY_SECONDS, play);
      },
      { threshold: 0.5 },
    );

    const replayOnHover = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !prefersReducedMotion()) play();
    };

    const dismissWhenFilling = (event: Event) => {
      if (!(event.target as Element).matches(FORM_FIELDS)) return;
      stop();
      if (!gsap || !scene) return;

      gsap.killTweensOf(root.querySelectorAll("[data-robot]"));
      scene.add(() => {
        createDismissTimeline(gsap!, placement).eventCallback("onComplete", reset);
      });
    };

    function stop() {
      finished = true;
      nextPlay?.kill();
      observer.disconnect();
      root?.removeEventListener("pointerenter", replayOnHover);
      FILLING_EVENTS.forEach((type) =>
        document.removeEventListener(type, dismissWhenFilling),
      );
    }

    observer.observe(root);
    root.addEventListener("pointerenter", replayOnHover);
    FILLING_EVENTS.forEach((type) =>
      document.addEventListener(type, dismissWhenFilling),
    );

    return () => {
      stop();
      reset();
    };
  }, [rootRef, placement]);
}
