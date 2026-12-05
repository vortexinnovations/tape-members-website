import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif } from "next/font/google";
import Image from "next/image";

import Cassette from "./components/Cassette";
import CtaLabel from "./components/CtaLabel";
import GetApp from "./components/GetApp";
import LightField from "./components/LightField";
import PageFx from "./components/PageFx";
import ShareButton from "./components/ShareButton";
import StoreBlock from "./components/StoreBlock";
import mark from "./assets/tape-mark.png";
import "./lagos.css";

/**
 * tapemembers.com/lagos_legacy: the first Tape Lagos page (Nov 27, 2026).
 * It was at /lagos until Dec 5, 2026, when the page built to the owner's
 * design took that address (../lagos). Kept as it was, and kept out of
 * search results (`robots` below); search engines are pointed at /lagos.
 *
 * The page that gets Lagos onto the Tape Members app before Tape Lagos
 * reservations open on it.
 *
 * One job: "Get the app". Every button is the tracked link in ./link.ts.
 * The copy promises being first to hear and first to book, and gives no
 * dates, prices or other detail on purpose (owner's brief).
 *
 * No photograph or video is used: the lights behind the hero are drawn
 * (components/LightField.tsx), so the page is light on a phone's data.
 *
 * How the movement works is in components/PageFx.tsx. The page reads in
 * full with JavaScript off, and honours "reduce motion".
 */

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const TITLE = "Tape Lagos | First to know. First to book.";
const DESCRIPTION =
  "Tape Lagos reservations are opening soon on the Tape Members app. Members hear first and book first. Get the app.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://tapemembers.com/lagos" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Tape Lagos. First to know. First to book.",
    description:
      "Reservations are opening soon on the Tape Members app. Members hear first.",
    url: "https://tapemembers.com/lagos",
    siteName: "Tape Members",
    type: "website",
    images: [
      {
        url: "https://tapemembers.com/og/lagos-legacy.jpg",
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
      "Reservations are opening soon on the Tape Members app. Members hear first.",
    images: ["https://tapemembers.com/og/lagos-legacy.jpg"],
  },
  // The rest of the site asks iPhones to show Apple's own "open in the
  // app" banner (layout.tsx). Not here: a tap on that banner goes round
  // the tracked link, so the click and the sign-up would not be counted.
  // `other` is merged with the layout's, key by key, and an empty value
  // is not rendered, so this is what removes the tag.
  other: { "apple-itunes-app": "" },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  viewportFit: "cover",
};

const TAPE_WORDS = ["First to know", "First to book", "Members first", "Tape Lagos"];

// The lines that light up word by word. `true` = the line said in copper.
const MANIFESTO: Array<[string, boolean]> = [
  ["Lagos doesn’t wait.", false],
  ["The best tables are gone before most people hear they exist.", false],
  ["They go to whoever knows first.", false],
  ["Soon, that’s Tape Members.", true],
];

const NOTIFS = [
  {
    app: "Tape Members",
    title: "Tape Lagos is now booking",
    body: "You’re first in line.",
    tape: true,
  },
  {
    app: "Tape Members",
    title: "Members are in early",
    body: "Everyone else finds out later.",
    tape: true,
  },
  {
    app: "Messages",
    title: "The group chat",
    body: "you got a table already??",
    tape: false,
  },
];

const SIDE_A = [
  "Hears first",
  "First access to tables",
  "Priority when it counts",
  "In the room",
];
const SIDE_B = [
  "Hears from a friend",
  "Picks from what’s left",
  "“Sorry, we’re full”",
  "Watches the stories",
];

const STEPS = [
  { title: "Get the app", body: "Free on iPhone and Android." },
  {
    title: "Create your profile",
    body: "Do it today, so you’re ready the moment it opens.",
  },
  {
    title: "Turn on notifications",
    body: "That’s how members hear first.",
  },
];

function TapeRun({ reverse = false }: { reverse?: boolean }) {
  // The words twice over, so the strip can loop without a seam.
  const half = (key: string) => (
    <span className="lg-tape__half" key={key}>
      {[...TAPE_WORDS, ...TAPE_WORDS].map((w, i) => (
        <span className="lg-tape__word" key={i}>
          {w}
          <i aria-hidden="true">✦</i>
        </span>
      ))}
    </span>
  );
  return (
    <span className={`lg-tape__run${reverse ? " lg-tape__run--rev" : ""}`}>
      {half("a")}
      {half("b")}
    </span>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".18" />
      <path
        d="M5.8 10.4l2.8 2.8 5.8-6.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <circle cx="10" cy="10" r="9.4" fill="none" stroke="currentColor" opacity=".45" />
      <path
        d="M6.8 6.8l6.4 6.4M13.2 6.8l-6.4 6.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function LagosPage() {
  const words = MANIFESTO.flatMap(([line, hot]) =>
    line.split(" ").map((w) => ({ w, hot })),
  );

  return (
    <main id="lagos" className={`lg ${anton.variable} ${serif.variable}`}>
      {/* ───────── hero ───────── */}
      <section className="lg-hero" data-progress data-from="0" data-to="0">
        <LightField />

        <header className="lg-lockup">
          <Image
            src={mark}
            alt="Tape"
            priority
            sizes="(min-width: 900px) 200px, 38vw"
            className="lg-lockup__mark"
          />
          <span className="lg-lockup__word">Lagos</span>
        </header>

        <div className="lg-hero__body">
          <p className="lg-flag">
            <span className="lg-flag__dot" aria-hidden="true" />
            Reservations opening soon
          </p>
          <h1 className="lg-h1">
            <span className="lg-sr">Tape Lagos. </span>
            <span className="lg-h1__row">
              <span>First to know.</span>
            </span>
            <span className="lg-h1__row lg-h1__row--soft">
              <em>First to book.</em>
            </span>
          </h1>
          <p className="lg-lede">
            Tape Lagos reservations are coming to the Tape Members app.
            Members hear first, and book first. Everyone else finds out
            after.
          </p>
          <div className="lg-hero__act">
            <GetApp id="lg-first-cta" className="lg-cta lg-cta--glow">
              <CtaLabel />
            </GetApp>
            <p className="lg-fine">Free on iPhone and Android</p>
          </div>
        </div>
      </section>

      {/* ───────── label tape ───────── */}
      <div className="lg-tapes" aria-hidden="true">
        <div className="lg-tape lg-tape--a">
          <TapeRun />
        </div>
        <div className="lg-tape lg-tape--b">
          <TapeRun reverse />
        </div>
      </div>

      {/* ───────── the words that light up ───────── */}
      <section
        className="lg-manifesto"
        data-progress
        data-from="0.86"
        data-to="0.5"
        style={{ "--n": words.length } as CSSProperties}
      >
        <p className="lg-manifesto__text">
          {words.map(({ w, hot }, i) => (
            <span
              key={i}
              className={hot ? "lg-w lg-w--hot" : "lg-w"}
              style={{ "--i": i } as CSSProperties}
            >
              {w}{" "}
            </span>
          ))}
        </p>
      </section>

      {/* ───────── the heads-up ───────── */}
      <section className="lg-sec lg-heads">
        <div className="lg-sec__head" data-reveal>
          <p className="lg-eyebrow">The heads-up</p>
          <h2 className="lg-title">
            Hear it <em>before</em> it’s news.
          </h2>
          <p className="lg-copy">
            When reservations open, members get the message first. No
            refreshing. No asking around. A heads-up, and a head start.
          </p>
        </div>

        <div className="lg-stage" data-progress data-from="1" data-to="0">
          <div
            className="lg-phone"
            role="img"
            aria-label="A phone's lock screen. A Tape Members notification reads: Tape Lagos is now booking. You're first in line."
          >
            <div className="lg-phone__screen" aria-hidden="true">
              <span className="lg-phone__island" aria-hidden="true" />
              <p className="lg-phone__day">Friday</p>
              <p className="lg-phone__time">9:41</p>
              <ul className="lg-notifs" data-play>
                {NOTIFS.map((n, k) => (
                  <li
                    className="lg-notif"
                    key={n.title}
                    style={{ "--k": k } as CSSProperties}
                  >
                    <span
                      className={
                        n.tape ? "lg-notif__icon" : "lg-notif__icon lg-notif__icon--msg"
                      }
                      aria-hidden="true"
                    >
                      {n.tape ? (
                        <Image src={mark} alt="" sizes="28px" />
                      ) : (
                        <svg viewBox="0 0 24 24" width="20" height="20">
                          <path
                            fill="#fff"
                            d="M12 3.5c-5 0-9 3.3-9 7.4 0 2.4 1.4 4.5 3.5 5.9-.1 1-.6 2.3-1.5 3.2 1.9-.1 3.6-.9 4.7-1.8.7.1 1.5.2 2.3.2 5 0 9-3.3 9-7.5s-4-7.4-9-7.4z"
                          />
                        </svg>
                      )}
                    </span>
                    <div className="lg-notif__text">
                      <p className="lg-notif__top">
                        <span>{n.app}</span>
                        <span>now</span>
                      </p>
                      <p className="lg-notif__title">{n.title}</p>
                      <p className="lg-notif__body">{n.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <span className="lg-phone__home" aria-hidden="true" />
            </div>
          </div>
          <p className="lg-stage__note">
            An illustration. Turn notifications on to be first.
          </p>
        </div>
      </section>

      {/* ───────── side A, side B ───────── */}
      <section className="lg-sec lg-sec--lit">
        <div className="lg-sec__head" data-reveal>
          <p className="lg-eyebrow">Two sides</p>
          <h2 className="lg-title">
            Which side <em className="lg-own">are you on?</em>
          </h2>
        </div>

        <div className="lg-sides">
          <article className="lg-side lg-side--a" data-reveal>
            <header className="lg-side__head">
              <span className="lg-side__tag">Side A</span>
              <span className="lg-side__who">With the app</span>
            </header>
            <ul>
              {SIDE_A.map((t) => (
                <li key={t}>
                  <Tick />
                  {t}
                </li>
              ))}
            </ul>
          </article>

          <article
            className="lg-side lg-side--b"
            data-reveal
            style={{ "--d": "120ms" } as CSSProperties}
          >
            <header className="lg-side__head">
              <span className="lg-side__tag">Side B</span>
              <span className="lg-side__who">Without it</span>
            </header>
            <ul>
              {SIDE_B.map((t) => (
                <li key={t}>
                  <Cross />
                  {t}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* ───────── three moves ───────── */}
      <section className="lg-sec lg-sec--lit">
        <div className="lg-sec__head" data-reveal>
          <p className="lg-eyebrow">Three moves</p>
          <h2 className="lg-title">
            Do it now. <em className="lg-own">Be first later.</em>
          </h2>
        </div>

        <ol className="lg-steps" data-progress data-from="0.78" data-to="0.56">
          {STEPS.map((s, i) => (
            <li
              className="lg-step"
              key={s.title}
              data-reveal
              style={{ "--d": `${i * 90}ms` } as CSSProperties}
            >
              <span className="lg-step__n" aria-hidden="true">
                0{i + 1}
              </span>
              <div className="lg-step__text">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── the last word ───────── */}
      <section
        className="lg-final"
        id="get"
        data-progress
        data-from="1"
        data-to="0.1"
      >
        <span className="lg-final__word" aria-hidden="true">
          Lagos
        </span>
        <div
          className="lg-final__deck"
          data-reveal
          data-progress
          data-from="1"
          data-to="0.3"
        >
          <Cassette />
        </div>
        <h2 className="lg-title lg-title--xl" data-reveal>
          Don’t hear about it <em className="lg-own">second‑hand.</em>
        </h2>
        <p className="lg-copy" data-reveal>
          Tape Lagos is coming to the app. Be on it before reservations
          open.
        </p>
        <div data-reveal style={{ "--d": "80ms" } as CSSProperties}>
          <StoreBlock />
          <ShareButton />
        </div>
      </section>

      <footer className="lg-foot">
        <Image src={mark} alt="Tape" sizes="72px" className="lg-foot__mark" />
        <p className="lg-foot__cities">London · Mykonos · Lagos</p>
        <p className="lg-foot__where">Tape Lagos, Victoria Island</p>
        <nav className="lg-foot__nav" aria-label="More">
          <a
            href="https://www.instagram.com/tapelagos"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/terms">Terms</a>
        </nav>
        <p className="lg-foot__fine">
          Reservations are subject to availability.
          <br />© 2026 Tape Members
        </p>
      </footer>

      {/* ───────── the bar that follows you down ───────── */}
      <div className="lg-sticky" data-sticky>
        <p className="lg-sticky__text">
          <strong>Tape Lagos</strong>
          <span>Members book first</span>
        </p>
        <GetApp className="lg-sticky__btn">Get the app</GetApp>
      </div>

      <PageFx />
    </main>
  );
}
