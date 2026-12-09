export async function GET(request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const score = url.searchParams.get('score') || '0';
  const rank = url.searchParams.get('rank') || 'Digital Detective';
  const caught = url.searchParams.get('caught') || '0';
  const total = url.searchParams.get('total') || '6';

  const ogUrl = `${origin}/api/og?score=${encodeURIComponent(score)}&rank=${encodeURIComponent(rank)}&caught=${encodeURIComponent(caught)}&total=${encodeURIComponent(total)}`;
  const title = `I scored ${score}% (${rank}) on Is That Really You?`;
  const description = `I spotted ${caught}/${total} AI scams, voice clones, and fake messages. Can you protect your phone? Built for poidh Bounty #1586.`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${ogUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${ogUrl}" />
  <meta http-equiv="refresh" content="0;url=${origin}/" />
</head>
<body style="font-family:sans-serif;text-align:center;padding:40px;background:#f8f5f0;">
  <h2>${title}</h2>
  <p>Redirecting you to the game...</p>
  <a href="${origin}/">Click here if not redirected</a>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
