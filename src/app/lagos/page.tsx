import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Archivo, Jost } from "next/font/google";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import GetApp from "./components/GetApp";
import GetAppDialog from "./components/GetAppDialog";
import hero from "./assets/hero.webp";
import logo from "./assets/logo-lagos.png";
import polaroid1 from "./assets/polaroid-1.webp";
import polaroid2 from "./assets/polaroid-2.webp";
import polaroid3 from "./assets/polaroid-3.webp";
import polaroid4 from "./assets/polaroid-4.webp";
import "./lagos.css";

/**
 * tapemembers.com/lagos (Dec 5, 2026): built to the owner's design, a
 * single picture 1087 x 1447. At that width the page is that picture,
 * element for element; narrower and wider screens are the same page
 * scaled, and a phone gets the same page with larger words and buttons
 * (lagos.css).
 *
 * The pictures in ./assets were cut out of the design itself (the hero
 * with its words taken off, the four polaroids, the logo). The words and
 * the buttons are real text.
 *
 * One job: "Get the app". Both buttons are the tracked link in ./link.ts
 * (components/GetApp.tsx says what a phone and a computer each get).
 *
 * The page it replaced is kept at /lagos_legacy.
 */

// The headline: Archivo at its widest. The small spaced capitals: Jost.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "Tape Lagos | First to know. First to book.";
const DESCRIPTION =
  "A private world of music and culture, now in Lagos. Members get priority access when reservations open. Get the Tape Members app.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://tapemembers.com/lagos" },
  openGraph: {
    title: "Tape Lagos. First to know. First to book.",
    description:
      "A private world of music and culture, now in Lagos. Members get priority access when reservations open.",
    url: "https://tapemembers.com/lagos",
    siteName: "Tape Members",
    type: "website",
    images: [
      {
        url: "https://tapemembers.com/og/lagos.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Tape Lagos. First to know. First to book.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tape Lagos. First to know. First to book.",
    description:
      "A private world of music and culture, now in Lagos. Members get priority access when reservations open.",
    images: ["https://tapemembers.com/og/lagos.jpg?v=2"],
  },
  // The rest of the site asks iPhones to show Apple's own "open in the
  // app" banner (layout.tsx). Not here: a tap on that banner goes round
  // the tracked link, so the click and the sign-up would not be counted.
  // `other` is merged with the layout's, key by key, and an empty value
  // is not rendered, so this is what removes the tag.
  other: { "apple-itunes-app": "" },
};

export const viewport: Viewport = {
  themeColor: "#0c0302",
  viewportFit: "cover",
};

// Where each polaroid sits in the design, in its pixels: left, top,
// right, bottom. Their tilt is in the pictures themselves.
const ROW = { left: 101, top: 820, width: 887, height: 275 };
const POLAROIDS: Array<{ src: StaticImageData; box: [number, number, number, number] }> = [
  { src: polaroid1, box: [101, 820, 327, 1093] },
  { src: polaroid2, box: [330, 823, 541, 1093] },
  { src: polaroid3, box: [548, 821, 767, 1094] },
  { src: polaroid4, box: [770, 821, 988, 1095] },
];

const pct = (n: number) => `${(n * 100).toFixed(3)}%`;

export default function LagosPage() {
  return (
    <main className={`tl ${archivo.variable} ${jost.variable}`}>
      <div className="tl-wrap">
        <div className="tl-page">
          <div className="tl-art" aria-hidden="true">
            <Image src={hero} alt="" priority unoptimized />
          </div>

          <header className="tl-top">
            <Link className="tl-home" href="/">
              Tape London
            </Link>
            <Image
              className="tl-logo"
              src={logo}
              alt="Tape Lagos"
              priority
              unoptimized
            />
            <GetApp className="tl-btn tl-btn--top">Get the app</GetApp>
          </header>

          <h1 className="tl-h1">
            <span>
              First to know<b>.</b>
            </span>
            <span>
              First to book<b>.</b>
            </span>
          </h1>

          <p className="tl-lines tl-sub">
            <span>A private world of music</span>
            <span>and culture, now in Lagos.</span>
          </p>

          <span className="tl-rule" aria-hidden="true" />

          <ul className="tl-pols" aria-hidden="true">
            {POLAROIDS.map(({ src, box }, i) => (
              <li
                key={i}
                style={
                  {
                    left: pct((box[0] - ROW.left) / ROW.width),
                    top: pct((box[1] - ROW.top) / ROW.height),
                    width: pct((box[2] - box[0]) / ROW.width),
                  } as CSSProperties
                }
              >
                <Image src={src} alt="" unoptimized />
              </li>
            ))}
          </ul>

          <p className="tl-lines tl-members">
            <span>Members get priority access</span>
            <span>when reservations open.</span>
          </p>

          <GetApp className="tl-btn tl-btn--main">Get the app</GetApp>

          <p className="tl-cities">
            <span>London</span>
            <i aria-hidden="true" />
            <span>Mykonos</span>
            <i aria-hidden="true" />
            <span>Lagos</span>
          </p>
        </div>
      </div>

      <GetAppDialog />
    </main>
  );
}
