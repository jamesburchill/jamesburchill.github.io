"""Render the static catalogue and product pages for GitHub Pages."""
import json
import re
from html import escape
from pathlib import Path
from string import Template
from urllib.parse import urlsplit

root = Path(__file__).resolve().parent


def slug(value):
    if not re.fullmatch('[a-z0-9]+(?:-[a-z0-9]+)*', value):
        raise ValueError(f'Invalid slug: {value}')
    return value


def link(url):
    parsed = urlsplit(url)
    if parsed.scheme != 'https' or not parsed.hostname or parsed.username is not None:
        raise ValueError(f'Expected HTTPS destination: {url}')
    return escape(url)


def products(pairs):
    if len(dict(pairs)) != len(pairs):
        raise ValueError('Duplicate configuration key')
    return dict(pairs)


catalogue = Template((root / 'catalogue.template.txt').read_text())
redirect = Template((root / 'redirect.template.txt').read_text())
cards = []
pages = {}
for key, item in json.loads((root / 'products.json').read_text(), object_pairs_hook=products).items():
    name = escape(item['name'])
    disclosure = escape(item['disclosure'])
    note = f'<p class="note">{disclosure}</p>' if disclosure else ''
    cards.append(f'''<article class="card">
    <h2>{name}</h2>
    <p>{escape(item["description"])}</p>
    {note}
    <a class="button" rel="sponsored nofollow noopener" href="/try/{slug(key)}/" target="_blank" aria-description="Opens in a new tab">Try {name} <span aria-hidden="true">↗</span></a>
  </article>''')
    links = [f'href="{link(item["url"])}"']
    for source, url in item['sources'].items():
        links.append(f'data-src-{slug(source)}="{link(url)}"')
    pages[root / key / 'index.html'] = redirect.substitute(
        name=name, disclosure=disclosure, links=' '.join(links),
        host=escape(urlsplit(item['url']).hostname))

pages[root / 'index.html'] = catalogue.substitute(products='\n  '.join(cards))
for path, content in pages.items():
    path.parent.mkdir(exist_ok=True)
    path.write_text(content)
