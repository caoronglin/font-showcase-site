import { FONTS } from '../../src/data/fonts';

export const onRequestGet: PagesFunction = async () => {
  return new Response(JSON.stringify({ total: FONTS.length, items: FONTS }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
      'access-control-allow-origin': '*',
    },
  });
};
