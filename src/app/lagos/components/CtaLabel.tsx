/**
 * What sits inside a "Get the app" button: a download mark and the words,
 * together in the middle.
 *
 * Deliberately nothing at either END of the button. The first version had
 * a round arrow knob at the right end, and the button read as the
 * iPhone's "slide to unlock" (owner, Nov 27, 2026).
 */
export default function CtaLabel({ children = "Get the app" }: { children?: string }) {
  return (
    <>
      <svg
        className="lg-cta__icon"
        viewBox="0 0 20 20"
        width="20"
        height="20"
        fill="none"
        aria-hidden="true"
      >
        <g className="lg-cta__arrow">
          <path
            d="M10 2.8v9.4M6.2 8.6 10 12.4l3.8-3.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path d="M4 16.6h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="lg-cta__label">{children}</span>
    </>
  );
}
