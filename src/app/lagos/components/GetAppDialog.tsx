"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  APP_STORE_URL,
  LAGOS_LINK,
  PLAY_STORE_URL,
  storeLink,
} from "../link";
import { GET_APP_EVENT } from "./GetApp";

// Only a computer opens the box, so a phone never downloads the QR code.
const QRCodeSVG = dynamic(
  () => import("qrcode.react").then((m) => m.QRCodeSVG),
  { ssr: false },
);

/**
 * What "Get the app" opens on a computer: a QR code of the tracked link
 * to scan with a phone, and both store badges. A badge passes through the
 * tracked link on its way to the store page, so the click is still
 * counted.
 *
 * A native <dialog>: Esc closes it, the page behind cannot be reached
 * while it is open, and the button that opened it gets the focus back.
 */
export default function GetAppDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const open = () => {
      const d = ref.current;
      if (!d || d.open) return;
      setOpened(true);
      d.showModal();
    };
    window.addEventListener(GET_APP_EVENT, open);
    return () => window.removeEventListener(GET_APP_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="tl-dialog"
      aria-labelledby="tl-dialog-title"
      onClick={(e) => {
        // a click on the dark area around the box
        if (e.target === ref.current) close();
      }}
    >
      <div className="tl-dialog__box">
        <button
          type="button"
          className="tl-dialog__close"
          onClick={close}
          aria-label="Close"
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path
              d="M4.5 4.5l11 11M15.5 4.5l-11 11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <p className="tl-dialog__eyebrow">Tape Members</p>
        <h2 id="tl-dialog-title" className="tl-dialog__title">
          Get the app
        </h2>

        <div className="tl-dialog__qr">
          {opened && (
            <QRCodeSVG
              value={LAGOS_LINK}
              size={176}
              level="M"
              bgColor="#f8f3ea"
              fgColor="#0c0302"
              marginSize={0}
            />
          )}
        </div>
        <p className="tl-dialog__text">
          Scan with your phone&rsquo;s camera
        </p>

        <div className="tl-dialog__badges">
          <a
            href={storeLink(APP_STORE_URL)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/app-store-badge.png"
              alt="Download on the App Store"
              width={198}
              height={60}
            />
          </a>
          <a
            href={storeLink(PLAY_STORE_URL)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/google-play-badge.png"
              alt="Get it on Google Play"
              width={198}
              height={60}
            />
          </a>
        </div>
      </div>
    </dialog>
  );
}
