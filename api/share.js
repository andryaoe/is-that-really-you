const esc = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export async function GET(request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const score = url.searchParams.get('score') || '0';
  const rank = url.searchParams.get('rank') || 'Digital Detective';
  const caught = url.searchParams.get('caught') || '0';
  const total = url.searchParams.get('total') || '6';

  const ogUrl = `${origin}/api/og?score=${encodeURIComponent(score)}&rank=${encodeURIComponent(rank)}&caught=${encodeURIComponent(caught)}&total=${encodeURIComponent(total)}`;
  const title = `I scored ${score}% (${rank}) on Is That Really You?`;
  const description = `I handled ${caught}/${total} AI scams, voice clones, and fake messages. Can you protect your phone? Built for poidh Bounty #1586.`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${esc(url.href)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${esc(ogUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogUrl)}" />
  <meta name="twitter:image:alt" content="${esc(title)}" />
  <meta http-equiv="refresh" content="0;url=${esc(origin)}/" />
</head>
<body style="font-family:sans-serif;text-align:center;padding:40px;background:#f8f5f0;">
  <h2>${esc(title)}</h2>
  <p>Redirecting you to the game...</p>
  <a href="${esc(origin)}/">Click here if not redirected</a>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
}
