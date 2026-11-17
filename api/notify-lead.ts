function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = (req.body || {}) as Record<string, string | undefined>;
    const fullName = (body.fullName || 'Client').slice(0, 160);
    const email = (body.email || '').slice(0, 200);
    const phone = (body.phone || '').slice(0, 60);
    const companyName = (body.companyName || '').slice(0, 180);
    const department = (body.department || 'General Corporate Affairs').slice(0, 160);
    const subject = (body.subject || 'New Lead Inquiry').slice(0, 300);
    const preferredDate = (body.preferredDate || '').slice(0, 40);
    const preferredTime = (body.preferredTime || '').slice(0, 80);
    const message = (body.message || '').slice(0, 4000);
    const source = (body.source || 'Website').slice(0, 80);
    const channel = (body.channel || 'in_person').slice(0, 40);
    const id = (body.id || `SRS-${Date.now()}`).slice(0, 80);

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.LEAD_NOTIFY_EMAIL || body.targetEmail || 'info@srspakistan.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'SRS Co. Private Limited <onboarding@resend.dev>';
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;

    let emailSent = false;
    let webhookSent = false;

    if (resendKey) {
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden;">
          <div style="background: #121212; color: #ffffff; padding: 20px 24px;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #CBCEED;">SRS Co. Private Limited · Live Lead Alert</p>
            <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(source)}: ${escapeHtml(subject)}</h2>
          </div>
          <div style="padding: 24px; color: #121212; font-size: 14px; line-height: 1.6;">
            <p><strong>Reference ID:</strong> ${escapeHtml(id)}</p>
            <p><strong>Client Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email || 'Not provided')}</p>
            <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone || 'Not provided')}</p>
            ${companyName ? `<p><strong>Company:</strong> ${escapeHtml(companyName)}</p>` : ''}
            <p><strong>Business Division:</strong> ${escapeHtml(department)}</p>
            <p><strong>Schedule / Slot:</strong> ${escapeHtml(preferredDate)} · ${escapeHtml(preferredTime)} (${escapeHtml(channel)})</p>
            ${message ? `<div style="margin-top: 14px; padding: 14px; background: #f7f7fa; border-radius: 10px;"><strong>Message / Specs:</strong><br/>${escapeHtml(message)}</div>` : ''}
          </div>
          <div style="background: #f5f5f5; padding: 12px 24px; font-size: 12px; color: #717171;">
            Sent automatically from srspakistan.com · View in Admin Inbox (/admin)
          </div>
        </div>
      `;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email && email.includes('@') ? email : undefined,
          subject: `[SRS Lead · ${id}] ${fullName} — ${department}`,
          html,
        }),
      });
      emailSent = resendRes.ok;
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          fullName,
          email,
          phone,
          companyName,
          department,
          subject,
          preferredDate,
          preferredTime,
          message,
          source,
          channel,
          domain: 'srspakistan.com',
          receivedAt: new Date().toISOString(),
        }),
      });
      webhookSent = hookRes.ok;
    }

    res.status(200).json({ ok: true, emailSent, webhookSent });
  } catch (err) {
    res.status(200).json({
      ok: false,
      emailSent: false,
      webhookSent: false,
      error: err instanceof Error ? err.message : 'Notification dispatch failed',
    });
  }
}
