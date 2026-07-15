export const HUBSPOT_PORTAL_ID =
  process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || "23547754";

export const HUBSPOT_FORM_ID =
  process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID || "16cf9c42-c6cd-4bc0-a070-06ae989a7202";

export type HubspotField = { name: string; value: string };

export async function submitHubspotForm(
  fields: HubspotField[],
  formId: string = HUBSPOT_FORM_ID,
  portalId: string = HUBSPOT_PORTAL_ID
): Promise<boolean> {
  const payload = {
    fields,
    context: { pageUri: window.location.href, pageName: document.title },
  };

  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  return res.ok;
}
