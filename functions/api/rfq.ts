interface Env {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  RFQ_TO_EMAIL?: string;
}

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_URL = 'https://api.resend.com/emails';

const ALLOWED_HOSTS = new Set([
  'yuechufence.com',
  'www.yuechufence.com',
  'yuechu-fence.pages.dev',
  'localhost',
  '127.0.0.1',
]);

const ALLOWED_EXTENSIONS = /\.(pdf|dwg|dxf|xlsx|xls|csv|doc|docx|png|jpg|jpeg)$/i;

function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, maxLen);
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;

  try {
    const url = new URL(request.url);
    const isAllowedHost =
      ALLOWED_HOSTS.has(url.hostname) || url.hostname.endsWith('.yuechu-fence.pages.dev');
    const origin = request.headers.get('origin');
    if (!isAllowedHost || (origin && origin !== url.origin)) {
      return jsonResponse(403, { ok: false, error: 'Invalid request origin.' });
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot check
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return jsonResponse(400, { ok: false, error: 'Invalid submission.' });
    }

    const name = cleanText(body.name, 120);
    const contact = cleanText(body.contact, 200);
    const product = cleanText(body.product, 160) || 'Perimeter Security Fencing';
    const specs = cleanText(body.specs, 500);
    const message = cleanText(body.message, 4000);
    const pageUrl = cleanText(body.pageUrl, 400) || url.origin;
    const turnstileToken = cleanText(body.turnstileToken, 2048);

    if (!name || !contact) {
      return jsonResponse(400, { ok: false, error: 'Please enter your name and email or WhatsApp.' });
    }

    // Optional BOQ / CAD attachment (base64, max ~5.5 MB encoded)
    const attachments: { filename: string; content: string }[] = [];
    if (body.attachment && typeof body.attachment === 'object') {
      const att = body.attachment as Record<string, unknown>;
      const rawName = cleanText(att.filename, 140).replace(/[^\w.\- ]/g, '_');
      const contentBase64 = typeof att.contentBase64 === 'string' ? att.contentBase64.trim() : '';
      if (rawName && contentBase64) {
        if (!ALLOWED_EXTENSIONS.test(rawName)) {
          return jsonResponse(400, {
            ok: false,
            error: 'Unsupported attachment format. Allowed: PDF, DWG, DXF, XLSX, CSV, DOC/DOCX, PNG, JPG.',
          });
        }
        if (contentBase64.length > 6_000_000) {
          return jsonResponse(413, {
            ok: false,
            error: 'Attachment exceeds 4 MB limit. Please email larger CAD files directly to sales@yuechufence.com.',
          });
        }
        attachments.push({ filename: rawName, content: contentBase64 });
      }
    }

    // Verify Cloudflare Turnstile if TURNSTILE_SECRET_KEY is configured
    if (env.TURNSTILE_SECRET_KEY) {
      if (!turnstileToken) {
        return jsonResponse(400, { ok: false, error: 'Please complete the security verification.' });
      }
      const ip = request.headers.get('cf-connecting-ip');
      const verifyRes = await fetch(VERIFY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
          ...(ip ? { remoteip: ip } : {}),
        }),
      });
      const proof = (await verifyRes.json().catch(() => null)) as { success?: boolean } | null;
      if (!verifyRes.ok || proof?.success !== true) {
        return jsonResponse(403, {
          ok: false,
          error: 'Security verification failed or expired. Please try again.',
        });
      }
    }

    // Send email via Resend API
    if (!env.RESEND_API_KEY || !env.RESEND_FROM || !env.RFQ_TO_EMAIL) {
      return jsonResponse(503, {
        ok: false,
        error: 'Email delivery is not configured yet. Please contact us directly on WhatsApp (+86 152 9765 1660).',
      });
    }

    const emailText = [
      'New YueChu Fence Website RFQ',
      '============================',
      `Product: ${product}`,
      `Name: ${name}`,
      `Email / WhatsApp: ${contact}`,
      `Specifications: ${specs || 'Not provided'}`,
      `Attachment: ${attachments.length ? attachments[0].filename : 'None'}`,
      `Page: ${pageUrl}`,
      '',
      'Project Details:',
      message || 'Not provided',
    ].join('\n');

    const isReplyEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const resendRes = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM,
        to: [env.RFQ_TO_EMAIL],
        ...(isReplyEmail ? { reply_to: contact } : {}),
        subject: `[YueChu Fence RFQ] ${product} — ${name}`,
        text: emailText,
        ...(attachments.length ? { attachments } : {}),
      }),
    });

    if (!resendRes.ok) {
      const errDetail = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errDetail);
      return jsonResponse(502, {
        ok: false,
        error: 'Temporary email delivery error. Please retry or message us on WhatsApp.',
      });
    }

    return jsonResponse(200, { ok: true });
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid request payload.' });
  }
};
