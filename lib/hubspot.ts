export const HUBSPOT_PORTAL_ID =
  process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || "23547754";

// Formulario general — home, contacto, admisiones, becas y cualquier página que no sea de una carrera específica.
export const HUBSPOT_FORM_ID_GENERAL =
  process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID || "3d83b9e5-dc4f-4340-83c7-f3b81a8e66ce";

// Formulario exclusivo de la carrera Desarrollo de Software y Negocios Digitales.
export const HUBSPOT_FORM_ID_DESARROLLO = "d76ab4f9-b8fd-4cc3-a572-b83f3a09acd0";

// Formulario exclusivo de la carrera Marketing Digital, Comunicación y Diseño.
export const HUBSPOT_FORM_ID_MARKETING = "9d57ce9c-0211-45cb-93e3-00807b03cdf8";

export type HubspotField = { name: string; value: string };

export async function submitHubspotForm(
  fields: HubspotField[],
  formId: string = HUBSPOT_FORM_ID_GENERAL,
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
