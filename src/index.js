export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response('Only POST allowed', { status: 405 });
    }

    const body = await request.text();
    const targetUrl = 'https://sellauth.com/invoice/paypalff/webhook';

    await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    });

    return new Response('OK', { status: 200 });
  }
};
