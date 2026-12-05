"use client";

import type { MouseEvent, ReactNode } from "react";
import { LAGOS_LINK } from "../link";
import { usePlatform } from "../usePlatform";

/** The page's own event: "show the box with the QR code". */
export const GET_APP_EVENT = "tl:get-app";

/**
 * A "Get the app" button.
 *
 * - A phone or tablet: the tracked link itself, which goes to its store
 *   (or opens the app when it is already installed).
 * - A computer: the tracked link would only come back to this page, so
 *   the button opens a box with a QR code to scan and both store badges
 *   (components/GetAppDialog.tsx).
 *
 * Until the page knows which it is, and with JavaScript off, it is the
 * plain tracked link.
 */
export default function GetApp({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const desktop = usePlatform() === "desktop";

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!desktop) return;
    // Let a "new tab" click through as it is.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent(GET_APP_EVENT));
  };

  return (
    <a
      className={className}
      href={LAGOS_LINK}
      onClick={onClick}
      aria-haspopup={desktop ? "dialog" : undefined}
    >
      {children}
    </a>
  );
}
