export async function GET() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL;
  const baseUrl = (() => {
    if (!configured) return 'http://localhost:3000';
    const trimmed = configured.replace(/\/$/, '');
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
    if (trimmed.includes('localhost')) return `http://${trimmed}`;
    return `https://${trimmed}`;
  })();

  const lines = [
    'User-agent: *',
  'Disallow:',
  // Explicitly allow common payment/verification endpoints (e.g. Razorpay webhooks)
  'Allow: /api/razorpay',
  'Allow: /api/payment',
  'Allow: /api/webhook',
  'Allow: /verify',
  'Allow: /payments',
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
