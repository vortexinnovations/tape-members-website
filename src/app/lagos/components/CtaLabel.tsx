/** What sits inside a "Get the app" button: the words and an arrow chip. */
export default function CtaLabel({ children = "Get the app" }: { children?: string }) {
  return (
    <>
      <span className="lg-cta__label">{children}</span>
      <span className="lg-cta__chip" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <path
            d="M4 10h11M10.5 5l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );
}
