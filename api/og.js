import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

const h = (type, props = {}, ...children) => {
  const flat = children.flat().filter((c) => c !== null && c !== undefined && c !== false);
  return {
    $$typeof: Symbol.for('react.element'),
    type,
    key: props.key || null,
    props: {
      ...props,
      children: flat.length === 0 ? undefined : flat.length === 1 ? flat[0] : flat,
    },
  };
};

export default async function handler(request) {
  try {
    const { searchParams } = new URL(request.url);
    const score = searchParams.get('score');
    const rank = searchParams.get('rank') || 'AI Scam Survival Check';
    const caught = searchParams.get('caught') || '0';
    const total = searchParams.get('total') || '6';

    const isResult = score !== null;
    const numericScore = Number(score || 0);

    let accent = '#0f766e';
    let badgeBg = '#ccfbf1';
    let badgeText = '#115e59';

    if (isResult) {
      if (numericScore >= 85) {
        accent = '#15803d';
        badgeBg = '#dcfce7';
        badgeText = '#166534';
      } else if (numericScore >= 60) {
        accent = '#b45309';
        badgeBg = '#fef3c7';
        badgeText = '#92400e';
      } else {
        accent = '#b91c1c';
        badgeBg = '#fee2e2';
        badgeText = '#991b1b';
      }
    }

    const card = h(
      'div',
      {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f8f5f0',
          padding: '56px',
          borderWidth: 16,
          borderStyle: 'solid',
          borderColor: accent,
        },
      },
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          },
        },
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              fontSize: 32,
              fontWeight: 700,
              color: '#0f172a',
            },
          },
          h(
            'div',
            {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: accent,
                color: '#ffffff',
                fontSize: 24,
                fontWeight: 700,
                marginRight: 14,
              },
            },
            '!'
          ),
          h('span', {}, 'Is That Really You?')
        ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              backgroundColor: '#e2e8f0',
              color: '#334155',
              padding: '10px 22px',
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
            },
          },
          'poidh.xyz Bounty #1586'
        )
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            flexDirection: 'column',
          },
        },
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignSelf: 'flex-start',
              backgroundColor: badgeBg,
              color: badgeText,
              padding: '10px 24px',
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 700,
              marginBottom: 20,
            },
          },
          isResult ? `Rank: ${rank}` : 'Interactive AI Scam Detection Game'
        ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              fontSize: isResult ? 74 : 58,
              fontWeight: 700,
              color: '#0f172a',
              lineHeight: 1.15,
              marginBottom: 16,
            },
          },
          isResult
            ? `Score: ${numericScore}% Safe`
            : 'Can you spot AI voice clones, deepfakes & fake texts?'
        ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              fontSize: 30,
              color: '#475569',
            },
          },
          isResult
            ? `Handled ${caught} of ${total} everyday digital deception traps.`
            : 'Built to help everyday people & parents stay safe online.'
        )
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTopWidth: 2,
            borderTopStyle: 'solid',
            borderTopColor: '#cbd5e1',
            paddingTop: 24,
            fontSize: 24,
            color: '#475569',
          },
        },
        h('span', {}, 'Play free in your browser - no tech jargon'),
        h('span', { style: { fontWeight: 700, color: accent } }, 'Try to beat my score ->')
      )
    );

    const img = new ImageResponse(card, {
      width: 1200,
      height: 630,
    });

    const buf = await img.arrayBuffer();
    if (!buf || buf.byteLength === 0) {
      throw new Error('Empty PNG buffer generated');
    }

    return new Response(buf, {
      status: 200,
      headers: {
        'content-type': 'image/png',
        'content-length': String(buf.byteLength),
        'cache-control': 'public, max-age=3600, s-maxage=86400',
      },
    });
  } catch (err) {
    return new Response(`OG Error: ${err.message}`, { status: 500 });
  }
}
