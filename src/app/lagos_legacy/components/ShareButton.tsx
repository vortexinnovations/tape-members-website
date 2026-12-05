"use client";

import { useState } from "react";

const PAGE = "https://tapemembers.com/lagos";
const ASK = "Send it to the group chat";

/** Copies without the clipboard API, for in-app browsers that lack it. */
function copyTheOldWay(text: string): boolean {
  try {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    const done = document.execCommand("copy");
    box.remove();
    return done;
  } catch {
    return false;
  }
}

/**
 * "Send it to the group chat": the phone's own share sheet with this
 * page's address. Where there is no share sheet (most computers, some
 * in-app browsers) the address is copied; where even that is refused,
 * the address is shown so it can be typed or held to copy.
 */
export default function ShareButton() {
  const [label, setLabel] = useState(ASK);

  const say = (text: string) => {
    setLabel(text);
    window.setTimeout(() => setLabel(ASK), 2600);
  };

  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Tape Lagos",
          text: "Tape Lagos reservations are opening soon on the Tape Members app. Members book first.",
          url: PAGE,
        });
      } catch {
        // The share sheet was closed. Nothing to do.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(PAGE);
      say("Link copied");
    } catch {
      say(copyTheOldWay(PAGE) ? "Link copied" : "tapemembers.com/lagos");
    }
  };

  return (
    <button type="button" className="lg-share" onClick={share}>
      <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
        <path
          d="M10 12.5V3M6.5 6.2 10 2.7l3.5 3.5M4.5 9.5v6a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
