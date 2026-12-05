#!/usr/bin/env python3
"""
SEO lock — proves a design change did not change what search engines read.

Usage (run from the repo root, after `next build` has produced out/):
  python3 scripts/seo_lock.py snapshot out scripts/seo-baseline.json
  python3 scripts/seo_lock.py compare scripts/seo-baseline.json out

`snapshot` records, for every page in the static export: title, meta description,
canonical, robots, Open Graph / Twitter tags, lang, H1, H2-H3 text, every JSON-LD
block, internal links, tel:/wa.me links, image alt text, table count, the sentences
of visible text, word count, FAQ-schema parity and key-answer depth.

`compare` checks the new build against that record and exits 1 on any change that
Phase 15.2 of project_specs.md does not allow. Needs Python 3 + beautifulsoup4.
"""
import json
import os
import re
import sys

from bs4 import BeautifulSoup

SITE = 'https://www.verelios.com'

# Sentences that belonged to decorative drawings (the old hero laptop/phone mock-up
# and similar). They were never content; Phase 15 removes the drawings. Each entry is
# matched exactly against a missing sentence on the given page.
DECORATIVE_OK = {
    '/': {
        # Hero laptop/phone drawing (removed with the drawing itself).
        'Shipping', '50+ projects live', 'more conversions', 'Your project manager',
        'Always on WhatsApp', 'Live · All systems shipping',
        # 01-10 card numbering and "Step 0x" labels (index numbering is a banned
        # ornament; the "Day …" figures they sat beside remain on the page).
        '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
        'Step 01· Day 1', 'Step 02· Day 2–3', 'Step 03· Day 4–18', 'Step 04· Day 19–21',
        # Initials avatars beside the six reviews (names remain in full).
        'SG', 'TT', 'BS', 'MD', 'AH', 'SP',
        # Run-together lines from inline layouts that are now lists: every item
        # is still on the page as its own line.
        'ChainShotsRivali ParkSerene HomesRMPD JewellersEnvirofluent ERPPuneAIJobsMyBiniyogNews & MediaChainShotsRivali ParkSerene HomesRMPD JewellersEnvirofluent ERPPuneAIJobsMyBiniyogNews & Media',
        'Free 48-hr mockupNo upfront paymentUsually replies in under an hour',
        'Next.jsReact NativeTypeScriptNode.jsPostgresVercel',
        # Phase 19 (redesign v3, 2026-12-05). Each line below still has all of its
        # words on the page; only a decorative glyph or a run-together layout moved:
        # FAQ questions lost the trailing "+" (now a CSS plus that rotates to ×),
        'Can I see a mockup before committing?+',
        'Do you build mobile apps for both iOS and Android?+',
        'Do you help with SEO and getting found on Google?+',
        'Do you work with local businesses in Kanpur?+',
        'How do we communicate during the project?+',
        'How long does it take to build a website or app?+',
        'What happens after my project launches?+',
        'What is your pricing model?+',
        'What technologies do you use?+',
        'Where in Kanpur is Verelios Labs located?+',
        # two links lost the trailing "→" text (now an SVG arrow), and the work
        # cards now show "View live →" / "Coming soon" apart from the surface tag.
        'Ask a question →',
        'Send us a 2-line message →',
        'Coming soonWeb · AI',
        'Coming soonWeb · PWA',
        'View live →Web',
        'View live →Web · Internal',
        'View live →Web · iOS · Android',
    },
    '/404': {
        # Inline link row, now a list — every link is still there.
        'HomeOur servicesWebsite developmentMobile app developmentAI automationRead the blog',
    },
}

# Old site chrome replaced on every page in Phase 15: the fixed contact bar
# (phone and email stay in the nav and every footer) and the old nav's
# button labels (the same destinations are real links in the new nav).
CHROME_OK = {
    '+91 82995 22798contact@verelios.comOnline · replies in under an hour',
    'Get a free mockupFree mockup',
    'ServicesWorkProcessPricingFAQAbout',
}

# Text changes the owner approved on 2026-10-20 (Phase 15.11 answers).
APPROVED_REMOVALS = {
    '/': {
        '3 slots open this month · Currently accepting',
        'Satisfaction',
        '100%',
    },
}


def norm(s):
    return re.sub(r'\s+', ' ', (s or '')).strip()


def page_path(out_dir, file_path):
    rel = os.path.relpath(file_path, out_dir).replace(os.sep, '/')
    if rel == 'index.html':
        return '/'
    if rel.endswith('/index.html'):
        rel = rel[: -len('/index.html')]
    elif rel.endswith('.html'):
        rel = rel[: -len('.html')]
    return '/' + rel


def visible_text(soup):
    body = soup.body or soup
    clone = BeautifulSoup(str(body), 'html.parser')
    for tag in clone(['script', 'style', 'noscript', 'template', 'svg']):
        tag.decompose()
    for tag in clone.select('[aria-hidden="true"]'):
        tag.decompose()
    # Block-level boundaries become sentence breaks so adjacent blocks never merge.
    for tag in clone.find_all(['p', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'td', 'th',
                               'dt', 'dd', 'blockquote', 'figcaption', 'div', 'section',
                               'article', 'header', 'footer', 'nav', 'address',
                               'option', 'summary', 'br']):
        tag.insert_before('\n')
        tag.insert_after('\n')
    return clone.get_text()


def sentences(text):
    out = set()
    for line in text.split('\n'):
        line = norm(line)
        if not line:
            continue
        for part in re.split(r'(?<=[.!?])\s+(?=[A-Z0-9₹"“(])', line):
            part = norm(part)
            if len(part) >= 2:
                out.add(part)
    return out


def json_ld(soup):
    blocks = []
    for s in soup.find_all('script', attrs={'type': 'application/ld+json'}):
        raw = s.string or s.get_text() or ''
        try:
            blocks.append(json.dumps(json.loads(raw), sort_keys=True, ensure_ascii=False))
        except Exception:
            blocks.append('UNPARSEABLE:' + norm(raw))
    return sorted(blocks)


def faq_answers(ld_blocks):
    answers = []

    def walk(node):
        if isinstance(node, dict):
            if node.get('@type') == 'Answer' and isinstance(node.get('text'), str):
                answers.append(node['text'])
            for v in node.values():
                walk(v)
        elif isinstance(node, list):
            for v in node:
                walk(v)

    for b in ld_blocks:
        if not b.startswith('UNPARSEABLE'):
            walk(json.loads(b))
    return answers


def strip_html(s):
    return norm(BeautifulSoup(s, 'html.parser').get_text())


def squash(s):
    """Whitespace-free form, so markup-induced spacing never causes a false alarm."""
    return re.sub(r'\s+', '', s or '')


def snapshot_page(html):
    soup = BeautifulSoup(html, 'html.parser')
    head = soup.head or soup

    def meta(**attrs):
        tag = head.find('meta', attrs=attrs)
        return tag.get('content') if tag else None

    metas = {}
    for tag in head.find_all('meta'):
        key = tag.get('property') or tag.get('name')
        if key and (key.startswith('og:') or key.startswith('twitter:')
                    or key in ('description', 'robots', 'googlebot', 'keywords',
                               'geo.region', 'geo.placename', 'geo.position', 'ICBM')):
            metas.setdefault(key, []).append(tag.get('content'))
    canon = [l.get('href') for l in head.find_all('link', rel='canonical')]

    ld = json_ld(soup)
    text = visible_text(soup)
    flat = norm(text)

    links_internal, links_contact = set(), set()
    for a in soup.find_all('a', href=True):
        href = a['href'].strip()
        if href.startswith('tel:') or 'wa.me' in href or href.startswith('mailto:'):
            links_contact.add(href.split('?')[0])
        elif href.startswith('/') or href.startswith(SITE):
            h = href.replace(SITE, '') or '/'
            h = h.split('#')[0] or '/'
            links_internal.add(h.rstrip('/') or '/')

    key_depth = None
    ka = soup.select_one('.key-answer, .key-answer-light')
    if ka is not None:
        ka_text = norm(ka.get_text())[:80]
        pos = flat.find(ka_text)
        if pos >= 0 and flat:
            key_depth = round(pos / len(flat), 4)

    flat_sq = squash(flat)
    faq_missing = [a[:90] for a in faq_answers(ld) if squash(strip_html(a)) not in flat_sq]

    selected_service = None
    sel = soup.find('select', id='closing-service')
    if sel is not None:
        opt = sel.find('option', selected=True)
        selected_service = opt.get_text() if opt else ''

    return {
        'lang': (soup.html or {}).get('lang') if soup.html else None,
        'title': norm(head.title.get_text()) if head.title else None,
        'metas': metas,
        'canonical': canon,
        'h1': [norm(h.get_text()) for h in soup.find_all('h1')],
        'h2h3': sorted({norm(h.get_text()) for h in soup.find_all(['h2', 'h3'])}),
        'json_ld': ld,
        'links_internal': sorted(links_internal),
        'links_contact': sorted(links_contact),
        'img_alt': sorted({norm(i.get('alt')) for i in soup.find_all('img') if i.get('alt')}),
        'tables': len(soup.find_all('table')),
        'sentences': sorted(sentences(text)),
        'words': len(flat.split()),
        'key_answer_depth': key_depth,
        'faq_missing_from_visible': faq_missing,
        'selected_service': selected_service,
    }


def snapshot(out_dir):
    pages = {}
    for root, _, files in os.walk(out_dir):
        for f in files:
            if f.endswith('.html'):
                fp = os.path.join(root, f)
                with open(fp, encoding='utf-8') as fh:
                    pages[page_path(out_dir, fp)] = snapshot_page(fh.read())
    return dict(sorted(pages.items()))


def compare(base, new):
    problems = []

    def bad(page, what, detail=''):
        problems.append(f'{page}: {what}' + (f' — {detail}' if detail else ''))

    for page in base:
        if page not in new:
            bad(page, 'PAGE MISSING')
    for page in new:
        if page not in base:
            print(f'note: new page {page} (additive URL — check it was intended)')

    for page, b in base.items():
        n = new.get(page)
        if not n:
            continue
        for key in ('lang', 'title', 'metas', 'canonical', 'h1', 'json_ld', 'selected_service'):
            if b[key] != n[key]:
                bad(page, f'{key} changed', f'{b[key]!r} -> {n[key]!r}'[:400])
        lost = sorted(set(b['h2h3']) - set(n['h2h3']))
        if lost:
            bad(page, 'H2/H3 lost or reworded', '; '.join(lost)[:400])
        lost = sorted(set(b['links_internal']) - set(n['links_internal']))
        if lost:
            bad(page, 'internal links lost', ', '.join(lost))
        lost = sorted(set(b['links_contact']) - set(n['links_contact']))
        if lost:
            bad(page, 'contact links lost', ', '.join(lost))
        lost = sorted(set(b['img_alt']) - set(n['img_alt']))
        if lost:
            bad(page, 'image alt text lost', '; '.join(lost))
        if n['tables'] < b['tables']:
            bad(page, 'tables lost', f"{b['tables']} -> {n['tables']}")
        # Some pages already had schema answers worded differently from the visible
        # answer before Phase 15 (recorded in project_specs.md). Only new drift fails.
        newly = sorted(set(n['faq_missing_from_visible']) - set(b['faq_missing_from_visible']))
        if newly:
            bad(page, 'FAQ schema answer no longer visible', '; '.join(newly))
        if b['key_answer_depth'] is not None:
            d = n['key_answer_depth']
            limit = max(0.10, b['key_answer_depth'] + 0.01)
            if d is None or d > limit:
                bad(page, 'key-answer block moved down the page', f"{b['key_answer_depth']} -> {d}")
        new_flat = squash(' '.join(n['sentences']))
        allowed = DECORATIVE_OK.get(page, set()) | APPROVED_REMOVALS.get(page, set()) | CHROME_OK
        new_set = set(n['sentences'])
        missing = [s for s in b['sentences'] if s not in new_set and squash(s) not in new_flat
                   and s not in allowed]
        if missing:
            bad(page, f'{len(missing)} sentence(s) of visible text missing',
                ' | '.join(missing)[:1500])
        if n['words'] < 0.98 * b['words']:
            bad(page, 'word count dropped more than 2%', f"{b['words']} -> {n['words']}")
    return problems


def main():
    if len(sys.argv) != 4 or sys.argv[1] not in ('snapshot', 'compare'):
        print(__doc__)
        sys.exit(2)
    if sys.argv[1] == 'snapshot':
        data = snapshot(sys.argv[2])
        with open(sys.argv[3], 'w', encoding='utf-8') as fh:
            json.dump(data, fh, ensure_ascii=False, indent=1)
        print(f'snapshot: {len(data)} pages -> {sys.argv[3]}')
        return
    with open(sys.argv[2], encoding='utf-8') as fh:
        base = json.load(fh)
    problems = compare(base, snapshot(sys.argv[3]))
    if problems:
        print(f'SEO LOCK FAILED — {len(problems)} problem(s):')
        for p in problems:
            print(' - ' + p)
        sys.exit(1)
    print(f'SEO lock passed: {len(base)} pages unchanged for search engines.')


if __name__ == '__main__':
    main()
