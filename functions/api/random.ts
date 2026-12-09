import { FONTS } from '../../src/data/fonts';

export const onRequestGet: PagesFunction = async () => {
  const item = FONTS[Math.floor(Math.random() * FONTS.length)];
  return new Response(JSON.stringify(item), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
    },
  });
};
