/**
 * The canonical "how do I join" destination.
 *
 * Relative on purpose -- `Hero` and `Header` currently hardcode the absolute
 * production URL, which sends anyone clicking it in dev or preview straight
 * to production. Those two should move onto this constant too.
 */
export const JOIN_URL = "/howtos/getting-started/join-the-community";

/**
 * Where organisations write to us. One inbox for everything until each kind
 * of request has its own address. Partnerships go to codetopia.org/partners.
 */
export const CONTACT_EMAIL = "hello@codetopia.org";

export const CONTACT_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Working with Codetopia Community")}`;
