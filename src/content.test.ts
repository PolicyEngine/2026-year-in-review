import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import pages from './content/pages.json';
import users from './content/users.json';
import { countryPath, PREVIEW, publicUrl } from './routes';

const unescape = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (html: string) => unescape(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

describe.each(['us', 'uk'] as const)('%s pages', (c) => {
  const { html, who } = pages[c];
  const { groups, ...n } = users[c];
  const all = Object.values(groups).flat() as { name: string; did: string; date: string; url?: string; staff?: string }[];

  it('lists every person and organization once, with the staff note', () => {
    expect(who.html.match(/<li><b>/g)).toHaveLength(all.length);
    const t = text(who.html);
    for (const e of all) expect(t, e.name).toContain(`${e.name} ${e.did}${e.staff ? ` ${e.staff}` : ''}`);
    expect(t).toContain(`${n.users} people and ${c === 'us' ? 'organizations' : 'organisations'} that used the model, and ${n.citers} more that cited it`);
    expect(groups.ran.length + groups.inputs.length + groups.checked.length).toBe(n.users);
    expect(all.filter((e) => !e.url).map((e) => e.name)).toEqual(c === 'uk' ? ['No 10 data science team (10DS)'] : []);
  });

  it('links to the list, the other country and nothing unfilled', () => {
    expect(hrefs(html)).toContain(`${publicUrl(c)}/who`);
    expect(hrefs(html)).toContain(c === 'us' ? publicUrl('uk') : `${publicUrl('us')}/states`);
    expect(hrefs(html)).toContain(publicUrl('us'));
    expect(hrefs(who.html)).toContain(c === 'us' ? `${publicUrl('us')}/states` : publicUrl('uk'));
    for (const h of [...hrefs(html), ...hrefs(who.html)]) expect(h).toMatch(/^https?:\/\//);
    expect(html + who.html).not.toMatch(/\{[A-Z]+\}|undefined|None</);
  });
});

it('tells the story at the US address and links to the four other pages', () => {
  const { html, film } = pages.us.story;
  for (const p of [`${publicUrl('us')}/states`, `${publicUrl('us')}/who`, publicUrl('uk'), `${publicUrl('uk')}/who`]) expect(hrefs(html)).toContain(p);
  for (const h of hrefs(html)) expect(h).toMatch(/^https:\/\//);
  expect(html).not.toMatch(/\{[A-Z]+\}|undefined|None<|class=""/);
  expect(html.match(/<h1>/g)).toHaveLength(1);
  expect(html.includes('<video')).toBe(film);
  for (const f of ['film.mp4', 'film.jpg']) if (film) expect(existsSync(new URL(`../public/${f}`, import.meta.url))).toBe(true);
});

it('draws the four programs with the counts the state page gives', () => {
  const drawn = [...pages.us.story.html.matchAll(/(\d+) to (\d+) of 51</g)].map((m) => [Number(m[1]), Number(m[2])]);
  const p = Object.values(pages.us.data.places) as { rows: string[][]; has: boolean[] }[];
  const count = (i: number) => [p.filter((x) => x.has[i] && x.rows[i][0] === 'In our model before 2026').length, p.filter((x) => x.has[i]).length];
  expect(drawn).toEqual([count(0), count(1), count(3), count(2)]);
});

it('keeps the settled counts', () => {
  const n = (c: 'us' | 'uk') => [users[c].users, users[c].checked, users[c].citers];
  expect([n('us'), n('uk')]).toEqual([[67, 29, 18], [16, 6, 23]]);
});

it('gives each of the 51 places a sentence and five rows that add up to the counts', () => {
  const places = Object.values(pages.us.data.places) as { say: string[]; rows: string[][]; has: boolean[] }[];
  expect(places).toHaveLength(51);
  for (const p of places) expect([p.say.length, p.rows.length]).toEqual([2, 5]);
  expect([0, 1, 2, 3, 4].map((i) => places.filter((p) => p.has[i]).length)).toEqual([51, 51, 51, 51, 45]);
  expect([0, 1, 2, 3, 4].map((i) => places.filter((p) => p.has[i] && p.rows[i][0] === 'In our model before 2026').length)).toEqual([26, 8, 0, 4, 4]);
  const pairs = [...pages.us.html.matchAll(/<b>(\d+)<\/b> <span>at the end of 2025<\/span><\/p><p><b>(\d+)<\/b> <span>now, /g)].map((m) => m.slice(1).map(Number));
  expect(pairs).toEqual([[26, 51], [8, 51], [0, 51], [4, 51], [4, 45]]);
  expect(text(pages.us.html)).not.toMatch(/\bpartial\b|\bcomplete\b|100%/i);
});

it('has the UK film on the UK page', () => {
  expect(pages.uk.html.match(/<video/g)).toHaveLength(1);
  for (const f of ['film-uk.mp4', 'film-uk.jpg']) expect(existsSync(new URL(`../public/${f}`, import.meta.url))).toBe(true);
});

it('states the UK count the table holds', () => {
  const rows = pages.uk.html.match(/<tr><th scope="row">/g)!.length;
  expect(text(pages.uk.html)).toContain(`We added at least ${rows} UK taxes, benefits and savings rules to PolicyEngine in 2026`);
  expect(text(pages.uk.html)).toContain(`Below are ${rows} that our UK model`);
});

it('switches country at the public address and on the app itself', () => {
  expect(countryPath('uk', '/us/2026-year-in-review')).toBe('/uk/2026-year-in-review');
  expect(countryPath('uk', '/us/2026-year-in-review/who')).toBe('/uk/2026-year-in-review');
  expect(countryPath('uk', '/us/2026-year-in-review/states')).toBe('/uk/2026-year-in-review');
  expect(countryPath('us', '/2026-year-in-review/uk')).toBe('/2026-year-in-review/us');
});

it('brings its own Inter, so the page looks the same without it installed', () => {
  const css = readFileSync(new URL('./app/globals.css', import.meta.url), 'utf8');
  const files = [...css.matchAll(/@font-face \{ font-family: Inter;[^}]*url\("(\.\/fonts\/[^"]+)"\)/g)].map((m) => m[1]);
  expect(files).toHaveLength(6);
  for (const f of files) expect(existsSync(new URL(`./app/${f}`, import.meta.url))).toBe(true);
});

it('uses no class name that Tailwind gives a meaning of its own', () => {
  const names = new Set([...JSON.stringify(pages).replace(/\\"/g, '"').matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' ')));
  const taken = 'grid table block inline flex hidden contents container static fixed absolute relative sticky visible invisible truncate underline uppercase lowercase capitalize italic border rounded shadow outline ring blur filter transition resize collapse isolate prose'.split(' ');
  expect(taken.filter((t) => names.has(t))).toEqual([]);
});

it('shows a picture when someone shares a link, on every page', () => {
  expect(PREVIEW.url).toBe('https://www.policyengine.org/2026-year-in-review/film.jpg');
  expect(existsSync(new URL('../public/film.jpg', import.meta.url))).toBe(true);
  for (const f of ['layout', 'states/page', 'who/page']) {
    const source = readFileSync(new URL(`./app/[countryId]/${f}.tsx`, import.meta.url), 'utf8');
    expect(source.match(/images: \[PREVIEW(\.url)?\]/g), f).toHaveLength(2);
  }
});

it('loads no analytics', () => {
  expect(readFileSync(new URL('./app/[countryId]/layout.tsx', import.meta.url), 'utf8')).not.toMatch(/gtag|googletagmanager|next\/script/);
});
