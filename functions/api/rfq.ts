interface Env {
  TURNSTILE_SECRET_KEY?: string;
  RFQ_TO_EMAIL?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = await context.request.json();
    const { name, contact, product, specs, message, turnstileToken } = body as Record<string, string>;

    if (!name || !contact) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing required fields.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (context.env.TURNSTILE_SECRET_KEY && turnstileToken) {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: context.env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
        }),
      });
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return new Response(JSON.stringify({ ok: false, error: 'Turnstile verification failed.' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    // Hook up MailChannels / Resend / SMTP relay here when production domain DNS is active.
    console.log('RFQ Received:', {
      to: context.env.RFQ_TO_EMAIL || 'sales@yuechufence.com',
      name,
      contact,
      product,
      specs,
      message,
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
