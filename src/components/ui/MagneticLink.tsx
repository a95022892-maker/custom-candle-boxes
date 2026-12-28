"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePointerTransform } from "@/lib/use-pointer-transform";

/** A link that leans slightly towards the mouse pointer. */
export default function MagneticLink(props: ComponentProps<typeof Link>) {
  const pointerHandlers = usePointerTransform(
    (x, y) => `translate(${x * 8}px, ${y * 6 - 2}px)`,
  );

  return <Link {...props} {...pointerHandlers} />;
}
