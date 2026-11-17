export interface LeadNotificationPayload {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  department: string;
  subject: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  source?: string;
  channel?: string;
  targetEmail?: string;
}

export function buildLeadWhatsAppUrl(
  whatsappNumber: string,
  lead: {
    id: string;
    fullName: string;
    department: string;
    subject?: string;
    preferredDate?: string;
    preferredTime?: string;
    phone?: string;
    email?: string;
    message?: string;
    source?: string;
  }
): string {
  const digits = (whatsappNumber || '+923008594123').replace(/[^0-9]/g, '');
  const lines = [
    `*SRS Co. Private Limited — ${lead.source || 'Client Inquiry'}*`,
    `Ref ID: ${lead.id}`,
    `Name: ${lead.fullName}`,
    lead.phone ? `Phone: ${lead.phone}` : '',
    lead.email ? `Email: ${lead.email}` : '',
    `Division: ${lead.department}`,
    lead.subject ? `Subject: ${lead.subject}` : '',
    lead.preferredDate ? `Date: ${lead.preferredDate}` : '',
    lead.preferredTime ? `Time: ${lead.preferredTime}` : '',
    lead.message ? `Details: ${lead.message}` : '',
  ].filter(Boolean);

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export async function dispatchServerLeadNotification(
  payload: LeadNotificationPayload
): Promise<{ ok: boolean; emailSent: boolean; webhookSent: boolean }> {
  try {
    const res = await fetch('/api/notify-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, emailSent: false, webhookSent: false };
    }
    const data = await res.json();
    return {
      ok: Boolean(data?.ok),
      emailSent: Boolean(data?.emailSent),
      webhookSent: Boolean(data?.webhookSent),
    };
  } catch {
    return { ok: false, emailSent: false, webhookSent: false };
  }
}
