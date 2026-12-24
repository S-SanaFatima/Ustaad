/**
 * Sends a website enquiry to the Ustaad CRM (POST /public/enquiry), which creates or finds the family and
 * puts the enquiry in the Admissions inbox.
 *
 * Off until VITE_CRM_ENQUIRY_URL is set at build time (for example https://crm.ustaad.ae/api/public/enquiry).
 * While it is off this returns null and the forms keep using EmailJS only. While it is on, the forms send to
 * both, so an enquiry still arrives by email if the CRM cannot be reached.
 */
export type CrmEnquiry = {
  name: string;
  phone?: string;
  email?: string;
  message?: string;
  subject?: string;
  level?: string;
  curriculum?: string;
  city?: string;
};

const clip = (v: string | undefined, n: number) => {
  const s = (v ?? '').trim();
  return s && s !== 'N/A' ? s.slice(0, n) : undefined;
};

function utm(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const out: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((v, k) => {
    if (/^utm_[a-z]{1,20}$/.test(k) && v) out[k] = v.slice(0, 150);
  });
  return out;
}

export async function sendToCrm(e: CrmEnquiry): Promise<boolean | null> {
  const url = ((import.meta as any).env || {}).VITE_CRM_ENQUIRY_URL as string | undefined;
  if (!url) return null;
  const body = {
    name: clip(e.name, 100) ?? 'Website visitor',
    phone: clip(e.phone, 30),
    email: clip(e.email, 254),
    message: clip(e.message, 2000),
    subject: clip(e.subject, 100),
    level: clip(e.level, 100),
    curriculum: clip(e.curriculum, 100),
    city: clip(e.city, 100),
    page: typeof window !== 'undefined' ? window.location.pathname.slice(0, 300) : undefined,
    utm: utm(),
  };
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return r.ok;
  } catch {
    return false;
  }
}
