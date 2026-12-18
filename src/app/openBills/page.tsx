import type { Metadata } from "next";
import OpenAppFallback from "../components/OpenAppFallback";

/**
 * Fallback for `tapemembers.com/openBills`: the "View bills" button on
 * the Tape Accounts WhatsApp message that lists several bills. Shown
 * only when the app is not installed. Nothing about the bills is
 * fetched or shown here.
 */
export const metadata: Metadata = {
  title: "View your bills",
  description: "Open the Tape Members app to see your table bills.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "View your bills",
    description: "Open the Tape Members app to see your table bills.",
    siteName: "Tape Members",
    type: "website",
  },
};

export default function OpenBillsPage() {
  return (
    <OpenAppFallback
      headline="View your bills"
      subhead="Open the Tape Members app to see each bill, what has been paid and what is still to pay, or to tell us one is paid."
    />
  );
}
