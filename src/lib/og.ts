import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const fontsDir = path.resolve(process.cwd(), 'src', 'assets', 'fonts');
const serifBold = fs.readFileSync(path.join(fontsDir, 'SourceSerif4-Bold.ttf'));
const sansRegular = fs.readFileSync(path.join(fontsDir, 'PublicSans-Regular.ttf'));
const sansSemiBold = fs.readFileSync(path.join(fontsDir, 'PublicSans-SemiBold.ttf'));
const monoRegular = fs.readFileSync(path.join(fontsDir, 'JetBrainsMono-Regular.ttf'));

export interface OgCardOptions {
  title: string;
  subtitle: string;
  meta: string;
}

export async function renderOgPng({ title, subtitle, meta }: OgCardOptions): Promise<Buffer> {
  const safeTitle = title.length > 96 ? `${title.slice(0, 93)}…` : title;
  const safeSub = subtitle.length > 150 ? `${subtitle.slice(0, 147)}…` : subtitle;

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f8fafc',
          color: '#111827',
          padding: '64px 72px',
          borderTop: '10px solid #1849a9',
          fontFamily: 'Public Sans',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '2px solid #d9e1ec',
                paddingBottom: '20px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      fontSize: '26px',
                      fontWeight: 600,
                      color: '#111827',
                    },
                    children: 'Fernando Ike (@fike)',
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '20px',
                      color: '#1849a9',
                    },
                    children: meta,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '22px',
                marginTop: '24px',
                marginBottom: '24px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      fontFamily: 'Source Serif 4',
                      fontSize: safeTitle.length > 60 ? '48px' : '58px',
                      fontWeight: 700,
                      lineHeight: 1.12,
                      color: '#111827',
                    },
                    children: safeTitle,
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      fontSize: '24px',
                      lineHeight: 1.45,
                      color: '#334155',
                    },
                    children: safeSub,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '2px solid #d9e1ec',
                paddingTop: '20px',
                fontFamily: 'JetBrains Mono',
                fontSize: '20px',
                color: '#4b5563',
              },
              children: [
                {
                  type: 'span',
                  props: { children: 'www.fernandoike.com' },
                },
                {
                  type: 'span',
                  props: { children: 'Software · AppSec · Platform · Open Source' },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Source Serif 4', data: serifBold, weight: 700, style: 'normal' },
        { name: 'Public Sans', data: sansRegular, weight: 400, style: 'normal' },
        { name: 'Public Sans', data: sansSemiBold, weight: 600, style: 'normal' },
        { name: 'JetBrains Mono', data: monoRegular, weight: 400, style: 'normal' },
      ],
    }
  );

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });
  return resvg.render().asPng();
}
