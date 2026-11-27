"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  APP_STORE_URL,
  LAGOS_LINK,
  PLAY_STORE_URL,
  storeLink,
} from "../link";
import CtaLabel from "./CtaLabel";
import { usePlatform } from "./usePlatform";

// Only a computer is shown the QR code, so a phone never downloads it.
const QRCodeSVG = dynamic(
  () => import("qrcode.react").then((m) => m.QRCodeSVG),
  { ssr: false },
);

/**
 * The last call to action.
 *
 * - A phone: the big button, and its own store's official badge. Both
 *   are the tracked link.
 * - A computer: a QR code of the tracked link to scan with a phone, and
 *   both badges, which pass through the tracked link on their way to the
 *   store page (so the click is still counted).
 */
export default function StoreBlock() {
  const platform = usePlatform();
  const desktop = platform === "desktop";
  const apple = platform !== "android";
  const play = platform !== "ios";
  const newTab = desktop ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <div className="lg-store" data-desktop={desktop ? "" : undefined}>
      {desktop ? (
        <div className="lg-qr">
          <div className="lg-qr__code">
            <QRCodeSVG
              value={LAGOS_LINK}
              size={148}
              level="M"
              bgColor="#f6f1ea"
              fgColor="#0a0a0c"
              marginSize={0}
            />
          </div>
          <p className="lg-qr__text">
            <strong>Scan with your phone</strong>
            Point your camera at the code. It opens the app in your store.
          </p>
        </div>
      ) : (
        <a className="lg-cta lg-cta--glow" href={LAGOS_LINK}>
          <CtaLabel />
        </a>
      )}
      <div className="lg-badges">
        {apple && (
          <a
            className="lg-badge"
            href={desktop ? storeLink(APP_STORE_URL) : LAGOS_LINK}
            {...newTab}
          >
            <Image
              src="/app-store-badge.png"
              alt="Download on the App Store"
              width={198}
              height={60}
            />
          </a>
        )}
        {play && (
          <a
            className="lg-badge"
            href={desktop ? storeLink(PLAY_STORE_URL) : LAGOS_LINK}
            {...newTab}
          >
            <Image
              src="/google-play-badge.png"
              alt="Get it on Google Play"
              width={198}
              height={60}
            />
          </a>
        )}
      </div>
    </div>
  );
}
