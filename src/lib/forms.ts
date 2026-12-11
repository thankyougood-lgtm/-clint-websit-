import { CONTACT } from "../data/content";

/**
 * Web3Forms sends form posts straight to the team inbox from the browser.
 * The access key is public by design: it only routes mail to one address.
 * Set it in .env.local or in the build environment as VITE_WEB3FORMS_ACCESS_KEY.
 */
const ENDPOINT = "https://api.web3forms.com/submit";
export const FORM_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "").trim();
export const isFormConfigured = FORM_ACCESS_KEY.length > 0;

export type SendResult = { ok: true } | { ok: false; message: string };

const CALL_US = `Please call ${CONTACT.phone} or email ${CONTACT.email}.`;

export async function sendToTeam(fields: Record<string, string>): Promise<SendResult> {
  if (!isFormConfigured) {
    return {
      ok: false,
      message: `Our message service is not connected yet. ${CALL_US}`,
    };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: FORM_ACCESS_KEY, ...fields }),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as { success?: boolean } | null;

    if (response.ok && data?.success) return { ok: true };

    return {
      ok: false,
      message: `Your message did not send. Please try again in a moment. ${CALL_US}`,
    };
  } catch {
    return {
      ok: false,
      message: `We could not reach our message service. Check your connection and try again. ${CALL_US}`,
    };
  } finally {
    window.clearTimeout(timer);
  }
}
