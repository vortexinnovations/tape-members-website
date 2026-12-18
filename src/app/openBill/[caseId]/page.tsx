import type { Metadata } from "next";
import OpenAppFallback from "../../components/OpenAppFallback";

/**
 * Fallback for `tapemembers.com/openBill/<caseId>`: the "View bill"
 * button on the Tape Accounts WhatsApp messages to table bookers.
 *
 * A booker with the app never sees this page (the link opens the app
 * on that bill). It shows when the app is not installed. Nothing about
 * the bill is fetched or shown here: the address is public, and a bill
 * is for its booker only, signed in to the app.
 */
type Params = { caseId: string };

export const metadata: Metadata = {
  title: "View your bill",
  description: "Open the Tape Members app to see this bill.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "View your bill",
    description: "Open the Tape Members app to see this bill.",
    siteName: "Tape Members",
    type: "website",
  },
};

export default async function OpenBillPage({
  params,
}: {
  params: Promise<Params>;
}) {
  await params;
  return (
    <OpenAppFallback
      headline="View your bill"
      subhead="Open the Tape Members app to see the full bill, what has been paid and what is still to pay, or to tell us it is paid."
    />
  );
}
