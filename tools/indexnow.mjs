#!/usr/bin/env node
/**
 * Tells IndexNow (Bing, Yandex, Seznam) that the public pages changed.
 * Google does not use IndexNow — use Search Console for Google.
 *
 *   node tools/indexnow.mjs
 */
const KEY = '2f315e3f3bd5a4619723d883e66745c5';
const HOST = 'smaalbum.vercel.app';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const urls = [`https://${HOST}/`, `https://${HOST}/inscription`, `https://${HOST}/connexion`];

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});

console.log('IndexNow', res.status, res.statusText, '·', urls.length, 'URLs');
