/**
 * The tracked link behind every "Get the app" button on /lagos.
 *
 * It is a Branch link (created 27 Nov 2026): Branch counts each click,
 * sends an iPhone to the App Store and an Android phone to Google Play
 * (each in the visitor's own country), and opens the app straight away
 * when it is already installed. Its data carries the id of
 * `internalLinks/yDTa53GH75a5HD3gERnr`, so the app's Internal Links page
 * counts the sign-ups that come through it ("Tape Lagos page").
 *
 * On a computer the link comes back to this page (its `$desktop_url`),
 * so a computer never follows it directly: it is shown a QR code of the
 * link to scan with a phone, and store badges that pass through the link
 * with the store page as the destination (`storeLink`), which still
 * counts the click.
 */
export const LAGOS_LINK = "https://tapemembers.app.link/lagos";

// No country in either address, so each store opens in the visitor's own.
export const APP_STORE_URL = "https://apps.apple.com/app/id1665221388";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=branded.io.editorx.vortexinnovationsl";

/** The tracked link, landing on `url` when it is opened on a computer. */
export function storeLink(url: string): string {
  return `${LAGOS_LINK}?%24desktop_url=${encodeURIComponent(url)}`;
}
