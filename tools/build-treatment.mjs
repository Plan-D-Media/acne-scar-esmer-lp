/* Builds /<slug>/index.html from the homepage plus one content file.

     node tools/build-treatment.mjs acne-scar-treatment

   index.html is the shared template and is only ever read. Each slot below is
   swapped for the text in content/treatments/<slug>.mjs; everything else is
   carried over as is, so re-run this after any homepage edit.
   A slot that cannot be found the expected number of times stops the build. */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * @typedef {{ badge: string, title: string, line: string, chips: string[], imageAlt: string }} ServiceCard
 * @typedef {{ homepageDevice: string, title: string, device: string, line: string }} TechCard
 * @typedef {{ q: string, a?: string, keepHomepageAnswer?: boolean }} FaqItem
 * @typedef {{
 *   slug: string,
 *   meta: { title: string, description: string },
 *   hero: { h1: string[], sub: string, chips: string[], badgeTitle: string, badgeSub: string, imageAlt: string },
 *   trustDoctors: string,
 *   ribbon: string[],
 *   services: { eyebrow: string, h2: string, intro: string, cards: ServiceCard[], ctaText: string },
 *   technology: { h2: string, intro: string, cards: TechCard[] },
 *   steps: string[],
 *   doctors: { intro: string, names: string[] },
 *   faq: { label: string, items: FaqItem[] }[],
 *   concerns: string[]
 * }} TreatmentContent
 */

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!/^[a-z0-9-]+$/.test(slug || '')) {
  throw new Error('Usage: node tools/build-treatment.mjs <slug>');
}

/** @type {{ default: TreatmentContent }} */
const { default: c } = await import(pathToFileURL(join(root, 'content/treatments', `${slug}.mjs`)));
if (c.slug !== slug) throw new Error(`Content file says slug "${c.slug}"`);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const heading = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

/* Replace the text between <before> and <after>, keeping both. */
function swap(html, name, before, after, values) {
  const list = [].concat(values);
  let i = 0;
  const out = html.replace(new RegExp(`(${before})[\\s\\S]*?(${after})`, 'g'),
    (match, head, tail) => (i < list.length ? head + list[i++] + tail : (i++, match)));
  if (i !== list.length) throw new Error(`Slot "${name}": expected ${list.length}, found ${i}`);
  return out;
}

/* Hand one section of the page to fn and put the result back. */
function within(html, start, end, fn) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Section not found: ${start}`);
  return html.slice(0, from) + fn(html.slice(from, to)) + html.slice(to);
}

function find(items, test, what) {
  const hits = items.filter(test);
  if (hits.length !== 1) throw new Error(`${what}: expected 1 match, found ${hits.length}`);
  return hits[0];
}

let page = readFileSync(join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');

/* Head */
page = swap(page, 'title', '<title>', '</title>', esc(c.meta.title));
page = swap(page, 'description', '<meta name="description"\\s+content="', '">', esc(c.meta.description));

/* Hero */
page = within(page, '<section class="s-hero"', '</section>', (s) => {
  s = swap(s, 'h1', '<span class="ln"><span class="[^"]*">', '</span></span>', c.hero.h1.map(esc));
  s = swap(s, 'hero sub', '<p class="hero-sub in dly-55">\\n\\s*', '\\n\\s*</p>', esc(c.hero.sub));
  s = swap(s, 'hero chips', '<span class="chip">', '</span>', c.hero.chips.map(esc));
  s = swap(s, 'badge title', '<span class="hero-badge-title">', '</span>', esc(c.hero.badgeTitle));
  s = swap(s, 'badge sub', '<span class="hero-badge-sub">', '</span>', esc(c.hero.badgeSub));
  /* [^"]* keeps this off the commented-out <picture> just above the image */
  const alt = /(alt=")[^"]*(" fetchpriority="high" decoding="async">\n\s*<\/div>)/;
  if (!alt.test(s)) throw new Error('Slot "hero alt" not found');
  return s.replace(alt, (_, head, tail) => head + esc(c.hero.imageAlt) + tail);
});

/* Trust strip */
page = swap(page, 'trust doctors', '<span class="trust-fact">(?=\\d+ WBMC)', '</span>', esc(c.trustDoctors));

/* Ribbon: the list runs twice so the loop is seamless */
page = swap(page, 'ribbon', '<span class="marq-item">', '\\n', [...c.ribbon, ...c.ribbon].map(esc));

/* Treatments */
page = within(page, '<section class="s-services"', '</section>', (s) => {
  const { cards } = c.services;
  let n = 0;
  s = swap(s, 'services eyebrow', '<p class="eyebrow rv">', '</p>', esc(c.services.eyebrow));
  s = swap(s, 'services h2', '<h2 class="rv">', '</h2>', heading(c.services.h2));
  s = swap(s, 'services intro', '<p class="sec-intro sec-intro-380 rv">\\n\\s*', '\\n\\s*</p>', esc(c.services.intro));
  s = s.replace(/<!-- [^>]*-->(\n\s*<a class="tile)/g, (_, tail) => `<!-- ${esc(cards[n++].title)} -->${tail}`);
  s = swap(s, 'tile alt', '<img class="photo"[^>]*?alt="', '"', cards.map((x) => esc(x.imageAlt)));
  s = swap(s, 'tile badge', '<span class="tile-count">', '</span>', cards.map((x) => esc(x.badge)));
  s = swap(s, 'tile title', '<h3 class="tile-title">', '</h3>', cards.map((x) => esc(x.title)));
  s = swap(s, 'tile line', '<p class="tile-line">', '</p>', cards.map((x) => esc(x.line)));
  s = swap(s, 'tile chips', '<div class="chips">', '\\n\\s*</div>',
    cards.map((x) => x.chips.map((t) => `\n              <span class="chip-photo">${esc(t)}</span>`).join('')));
  return swap(s, 'cta bar', '<div class="cta-bar rv">\\n\\s*<p>', '</p>', esc(c.services.ctaText));
});

/* Technology */
page = page.replace(/ - charcoal horizontal snap rail, 8 cards\.[\s\S]*?(?=\n\s*={10})/,
  ` - charcoal horizontal snap rail, ${c.technology.cards.length} cards.`);
page = within(page, '<section class="s-tech"', '</section>', (s) => {
  s = swap(s, 'tech h2', '<h2 class="on-dark rv">', '</h2>', heading(c.technology.h2));
  s = swap(s, 'tech intro', '<p class="sec-intro sec-intro-dark rv">\\n\\s*', '\\n\\s*</p>', esc(c.technology.intro));
  const all = s.match(/ *<article class="tech-card[\s\S]*?<\/article>/g);
  const cards = c.technology.cards.map((x, i) => {
    let card = find(all, (a) => a.includes(`<span class="tech-device">${esc(x.homepageDevice)}</span>`), x.homepageDevice);
    card = swap(card, 'tech number', '<span class="tech-num">', '</span>', String(i + 1).padStart(2, '0'));
    card = swap(card, 'tech title', '<h3 class="tech-title">', '</h3>', esc(x.title));
    card = swap(card, 'tech device', '<span class="tech-device">', '</span>', esc(x.device));
    return swap(card, 'tech line', '<p class="tech-line">', '</p>', esc(x.line));
  });
  const from = s.indexOf(all[0]);
  const last = all[all.length - 1];
  return s.slice(0, from) + cards.join('\n\n') + s.slice(s.indexOf(last) + last.length);
});

/* How it works */
page = within(page, '<section class="s-how"', '</section>', (s) =>
  swap(s, 'steps', '</h3>\\n\\s*<p>', '</p>', c.steps.map(esc)));

/* Doctors */
page = within(page, '<section class="s-doctors"', '</section>', (s) => {
  s = swap(s, 'doctors intro', '</h2>\\n\\s*<p>', '</p>', esc(c.doctors.intro));
  const all = s.match(/ {8}<div class="doctor-card[\s\S]*?\n {8}<\/div>/g);
  const cards = c.doctors.names.map((name) =>
    find(all, (a) => a.includes(`<h3 class="doctor-name">${esc(name)}</h3>`), name));
  const from = s.indexOf(all[0]);
  const last = all[all.length - 1];
  return s.slice(0, from) + cards.join('\n') + s.slice(s.indexOf(last) + last.length);
});

/* FAQ: the first question is open */
page = page.replace(/\n\s*COMPLIANCE: the canvas wording of the laser question[\s\S]*?The answer is unchanged\./, '');
page = within(page, '<div class="faq-main">', '\n    </div>\n  </section>', (s) => {
  const homepageAnswer = (q) => {
    const item = find(s.match(/<details[\s\S]*?<\/details>/g), (d) => d.includes(`<summary>${esc(q)}\n`), q);
    return item.match(/<\/summary>\n\s*<p>([\s\S]*?)<\/p>/)[1];
  };
  let first = true;
  const groups = c.faq.map((g) => {
    const items = g.items.map((x) => {
      const answer = x.keepHomepageAnswer ? homepageAnswer(x.q) : esc(x.a);
      const open = first ? ' open' : '';
      first = false;
      return `          <details class="faq-item"${open}>
            <summary>${esc(x.q)}
              <span class="faq-plus" aria-hidden="true">+</span>
            </summary>
            <p>${answer}</p>
          </details>`;
    });
    return `        <div class="faq-group">
          <p class="faq-group-label">${esc(g.label)}</p>

${items.join('\n\n')}
        </div>`;
  });
  return `<div class="faq-main">\n${groups.join('\n\n')}\n      </div>`;
});

/* Forms: concern options (the seasonal plan option stays) and the treatment tag */
const options = c.concerns.map((x) => `<option>${esc(x)}</option>`);
let forms = 0;
page = page.replace(/(<option value="" disabled selected>Choose a concern<\/option>)[\s\S]*?(\n\s*)(<option value="A seasonal plan)/g,
  (_, head, indent, tail) => { forms++; return head + [...options, tail].map((o) => indent + o).join(''); });
if (forms !== 2) throw new Error(`Concern dropdowns: expected 2, found ${forms}`);
page = page.replace(/(\n\s*)<input type="hidden" name="plan" value="">/g,
  (match, indent) => `${match}${indent}<input type="hidden" name="treatment" value="${slug}">`);

/* The page sits one folder down, so local files are reached through ../ */
page = page.replace(/\b(href|src|srcset)="(images|css|js)\//g, '$1="../$2/');

page = page.replace('<!DOCTYPE html>\n',
  `<!DOCTYPE html>\n<!-- Generated from index.html and content/treatments/${slug}.mjs.\n     Do not edit here: change the content file, then run node tools/build-treatment.mjs ${slug} -->\n`);

/* Non-ASCII as entities, like the homepage */
page = page.replace(/[^\x00-\x7F]/gu, (ch) => ({ '–': '&ndash;' }[ch] || `&#${ch.codePointAt(0)};`));

mkdirSync(join(root, slug), { recursive: true });
writeFileSync(join(root, slug, 'index.html'), page.replace(/\n/g, '\r\n'));
console.log(`Built ${slug}/index.html`);
