import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import OpenAppFallback from "../../components/OpenAppFallback";
import { detectPlatform } from "../../lib/install";

/**
 * Fallback for `tapemembers.com/openMember/<memberId>`: the link to one
 * member's page that the assistant sends to staff.
 *
 * On a phone with the app this page never renders (the link opens the
 * app). A computer is sent to the same address on the admin site, which
 * asks for a sign-in and decides who may see it. A phone without the
 * app, anything we do not recognise, and a chat app making a preview of
 * the link get this page, with the admin address as a plain link.
 *
 * Nothing about the member is fetched or shown, not even whether there
 * is one: the address is public.
 */
type Params = { memberId: string };

/** The shape of a user id, as the app checks it. */
const MEMBER_ID = /^[A-Za-z0-9_-]{1,128}$/;

/** Some previews (iMessage, Teams) also say they are a computer. */
const PREVIEW = /bot|facebookexternalhit|preview/i;

export const metadata: Metadata = {
  title: "Open in the Tape Members app",
  description: "For Tape staff.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Open in the Tape Members app",
    description: "For Tape staff.",
    siteName: "Tape Members",
    type: "website",
  },
};

export default async function OpenMemberPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { memberId } = await params;
  if (!MEMBER_ID.test(memberId)) notFound();

  const adminUrl = `https://admin.tapemembers.com/openMember/${memberId}`;
  const userAgent = (await headers()).get("user-agent") ?? "";
  if (!PREVIEW.test(userAgent) && detectPlatform(userAgent) === "desktop") {
    redirect(adminUrl);
  }

  return (
    <OpenAppFallback
      headline="Open in the Tape Members app"
      subhead="This link is for Tape staff. Install the app and sign in, then tap the link again."
    >
      <a
        href={adminUrl}
        className="text-base text-white underline underline-offset-4 transition-opacity hover:opacity-80"
      >
        Open on the admin site
      </a>
    </OpenAppFallback>
  );
}
