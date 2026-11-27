"use client";

import { useSyncExternalStore } from "react";
import { detectPlatform, type Platform } from "../../lib/install";

const subscribe = () => () => {};

function read(): Platform {
  const p = detectPlatform(navigator.userAgent);
  // An iPad says it is a Mac; a Mac has no touch screen.
  if (p === "desktop" && /macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1) {
    return "ios";
  }
  return p;
}

/**
 * Which kind of device is looking at the page. "unknown" on the server
 * and during the first client render, so the two always match; the real
 * answer arrives straight after.
 */
export function usePlatform(): Platform {
  return useSyncExternalStore<Platform>(subscribe, read, () => "unknown");
}
