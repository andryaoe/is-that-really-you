import React from 'react';
import { ImageResponse } from '@vercel/og';

export const runtime = 'edge';

const h = React.createElement;

export default {
  async fetch(request) {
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
        if (numericScore >= 80) {
          accent = '#15803d';
          badgeBg = '#dcfce7';
          badgeText = '#166534';
        } else if (numericScore >= 50) {
          accent = '#b45309';
          badgeBg = '#fef3c7';
          badgeText = '#92400e';
        } else {
          accent = '#b91c1c';
          badgeBg = '#fee2e2';
          badgeText = '#991b1b';
        }
      }

      const shieldIcon = h(
        'svg',
        {
          key: 'svg',
          width: '36',
          height: '36',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: accent,
          strokeWidth: '2.5',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
        h('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' })
      );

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
            fontFamily: 'sans-serif',
            border: `16px solid ${accent}`,
          },
        },
        [
          h(
            'div',
            {
              key: 'header',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
              },
            },
            [
              h(
                'div',
                {
                  key: 'brand',
                  style: {
                    fontSize: '30px',
                    fontWeight: 'bold',
                    color: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  },
                },
                [shieldIcon, h('span', { key: 't' }, 'Is That Really You?')]
              ),
              h(
                'div',
                {
                  key: 'poidh',
                  style: {
                    backgroundColor: '#e2e8f0',
                    color: '#334155',
                    padding: '10px 22px',
                    borderRadius: '999px',
                    fontSize: '22px',
                    fontWeight: 'bold',
                    display: 'flex',
                  },
                },
                'poidh.xyz Bounty #1586'
              ),
            ]
          ),
          h(
            'div',
            {
              key: 'main',
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              },
            },
            [
              h(
                'div',
                {
                  key: 'pill',
                  style: {
                    backgroundColor: badgeBg,
                    color: badgeText,
                    padding: '10px 24px',
                    borderRadius: '999px',
                    fontSize: '26px',
                    fontWeight: 'bold',
                    alignSelf: 'flex-start',
                    display: 'flex',
                  },
                },
                isResult ? `Rank: ${rank}` : 'Interactive AI Scam Detection Game'
              ),
              h(
                'div',
                {
                  key: 'headline',
                  style: {
                    fontSize: isResult ? '74px' : '62px',
                    fontWeight: 'bold',
                    color: '#0f172a',
                    lineHeight: 1.15,
                    display: 'flex',
                  },
                },
                isResult
                  ? `Score: ${numericScore}% Safe`
                  : 'Can you spot AI voice clones, deepfakes & fake texts?'
              ),
              h(
                'div',
                {
                  key: 'sub',
                  style: {
                    fontSize: '30px',
                    color: '#475569',
                    display: 'flex',
                  },
                },
                isResult
                  ? `Caught ${caught} of ${total} realistic digital deception traps.`
                  : 'Built to help everyday people & parents stay safe online.'
              ),
            ]
          ),
          h(
            'div',
            {
              key: 'footer',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '2px solid #cbd5e1',
                paddingTop: '24px',
                fontSize: '24px',
                color: '#475569',
              },
            },
            [
              h('span', { key: 'l' }, 'Play free in your browser — no tech jargon'),
              h('span', { key: 'r', style: { fontWeight: 'bold', color: accent } }, 'Try to beat my score ->'),
            ]
          ),
        ]
      );

      return new ImageResponse(card, {
        width: 1200,
        height: 630,
      });
    } catch (err) {
      return new Response(`OG Error: ${err.message}`, { status: 500 });
    }
  },
};
