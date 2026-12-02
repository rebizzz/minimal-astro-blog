import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const fontRegular = await readFile(
  path.resolve('node_modules/@fontsource/inter/files/inter-latin-400-normal.woff'),
);
const fontBold = await readFile(
  path.resolve('node_modules/@fontsource/inter/files/inter-latin-700-normal.woff'),
);

export async function getStaticPaths() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: {
      title: post.data.title,
      date: post.data.date.toISOString().slice(0, 10),
      tags: post.data.tags,
    },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { title, date, tags } = props as {
    title: string;
    date: string;
    tags: string[];
  };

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
          padding: '64px',
          backgroundColor: '#100f0f',
          color: '#fffcf0',
          fontFamily: 'Inter',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                width: '1072px',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '24px',
                color: '#878580',
              },
              children: [
                { type: 'span', props: { children: 'Minimal Blog' } },
                { type: 'span', props: { children: date } },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                fontSize: '58px',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: '#fffcf0',
              },
              children: title,
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                gap: '12px',
                fontSize: '22px',
                color: '#4385be',
              },
              children: tags.slice(0, 4).map((t) => ({
                type: 'span',
                props: { children: `#${t}` },
              })),
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: fontRegular, weight: 400, style: 'normal' },
        { name: 'Inter', data: fontBold, weight: 700, style: 'normal' },
      ],
    },
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
