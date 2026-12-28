import type { PointerEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Transforms an element while the mouse moves over it. `getTransform` receives
 * the pointer position relative to the element's centre, from -0.5 to 0.5.
 */
export function usePointerTransform(
  getTransform: (x: number, y: number) => string,
) {
  return {
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (event.pointerType !== "mouse" || prefersReducedMotion()) return;

      const element = event.currentTarget;
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.transform = getTransform(x, y);
    },
    onPointerLeave(event: PointerEvent<HTMLElement>) {
      event.currentTarget.style.transform = "";
    },
  };
}
