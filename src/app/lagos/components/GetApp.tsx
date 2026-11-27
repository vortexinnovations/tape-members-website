"use client";

import type { ReactNode } from "react";
import { LAGOS_LINK } from "../link";
import { usePlatform } from "./usePlatform";

/**
 * A "Get the app" button. On a phone it is the tracked link itself. On a
 * computer it scrolls to the QR code at the foot of the page instead (the
 * tracked link would only bring a computer back to this page).
 */
export default function GetApp({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const desktop = usePlatform() === "desktop";
  return (
    <a id={id} className={className} href={desktop ? "#get" : LAGOS_LINK}>
      {children}
    </a>
  );
}
