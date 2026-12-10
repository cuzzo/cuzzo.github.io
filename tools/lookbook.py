"""python3 tools/lookbook.py -> .lookbook/dist/
Packs the landing page, the sample article and the style guide into one flat page with three tabs,
for review as a claude.ai artifact (which serves one page plus flat files, and has its own theme switch)."""
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = 'https://lookbook.invalid'
site, dist = ROOT / '.lookbook/site', ROOT / '.lookbook/dist'
subprocess.run([str(ROOT / 'tools/zola.sh'), 'build', '--drafts', '--base-url', BASE, '--output-dir', str(site), '--force'], cwd=ROOT, check=True)
shutil.rmtree(dist, ignore_errors=True)
dist.mkdir(parents=True)

VIEWS = {'landing': 'index.html', 'article': 'articles/npath/index.html', 'guide': 'styleguide/index.html'}
ROUTES = {f'{BASE}/articles/npath/': '#article', f'{BASE}/styleguide/': '#guide', f'{BASE}/articles/': '#landing', f'{BASE}/atom.xml': '#landing', BASE: '#landing'}


def view(name, path):
    html = (site / path).read_text()
    main = html[html.index('<main id="main">') + len('<main id="main">'):html.index('</main>')]
    main = re.sub(rf'href="{re.escape(BASE)}/[a-z/]*#', 'href="#', main)
    main = main.replace(f'{BASE}/articles/npath/cover.svg', './cover.svg')
    for url, hash_ in ROUTES.items():
        main = main.replace(f'href="{url}"', f'href="{hash_}"')
    main = re.sub(r'<script type="module" src="[^"]*/([\w.]+)"></script>', r'<script type="module" src="./\1"></script>', main)
    return f'<div class="view" id="{name}" hidden>{main}</div>'


def themed(css):
    # the artifact viewer switches theme with data-theme on the root, on top of the system setting
    dark = re.search(r'@media \(prefers-color-scheme: dark\) \{\n  :root \{(.*?)\n  \}\n\}', css, re.S)
    css = css.replace(dark.group(0), f'@media (prefers-color-scheme: dark) {{\n  :root:not([data-theme="light"]) {{ color-scheme: dark;{dark.group(1)}\n  }}\n}}\n:root[data-theme="dark"] {{ color-scheme: dark;{dark.group(1)}\n}}')
    css = css.replace('color-scheme: light dark;', 'color-scheme: light;')
    css = re.sub(r'@font-face \{.*?\}\n', '', css, flags=re.S)
    return css


def code_theme():
    light = (site / 'giallo-light.css').read_text()
    dark = (site / 'giallo-dark.css').read_text()
    scoped = lambda prefix: re.sub(r'^(\.[\w-]+)', prefix + r' \1', dark, flags=re.M)
    return f'{light}\n@media (prefers-color-scheme: dark) {{\n{scoped(":root:not([data-theme=light])")}\n}}\n{scoped(":root[data-theme=dark]")}'


css = themed((ROOT / 'static/css/site.css').read_text()) + code_theme() + (ROOT / 'content/articles/npath/npath.css').read_text()
tabs = ''.join(f'<a href="#{name}" data-view="{name}">{label}</a>' for name, label in (('landing', 'Landing page'), ('article', 'An article'), ('guide', 'Style guide')))
page = f'''<title>Blog lookbook</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Serif:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<style>
{css}
.lookbar {{ position: sticky; top: env(safe-area-inset-top, 0px); z-index: 5; display: flex; gap: 6px; padding-block: 8px; padding-inline: max(var(--gutter), env(safe-area-inset-left, 0px)) max(var(--gutter), env(safe-area-inset-right, 0px)); background: var(--ink); font: 600 12px/1 var(--mono); }}
.lookbar a {{ color: var(--ground); text-decoration: none; padding: 12px 10px; border-radius: 6px; }}
.lookbar a[aria-current="page"] {{ background: var(--ground); color: var(--ink); }}
</style>
<nav class="lookbar" aria-label="Lookbook pages">{tabs}</nav>
<header class="site"><a class="mark" href="#landing">cuzzo<i>·</i>notes</a><nav aria-label="Site"><a href="#landing">Articles</a><a href="#guide">Style guide</a><a href="#landing">Feed</a></nav></header>
<main id="main">
{''.join(view(name, path) for name, path in VIEWS.items())}
</main>
<footer class="site"><p>Cuzzo · Atom feed</p></footer>
<script>
const views = [...document.querySelectorAll('.view')], tabs = [...document.querySelectorAll('.lookbar a')];
function show() {{
  const name = location.hash.slice(1), target = views.find((v) => v.id === name) || (name && document.getElementById(name)?.closest('.view')) || views.find((v) => !v.hidden) || views[0];
  for (const v of views) v.hidden = v !== target;
  for (const t of tabs) t.dataset.view === target.id ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current');
  if (views.some((v) => v.id === name)) scrollTo(0, 0); else if (name) document.getElementById(name)?.scrollIntoView();
}}
addEventListener('hashchange', show);
show();
</script>
'''
(dist / 'index.html').write_text(page)
for name in ('bugbits.js', 'bugbits.widget.js', 'cover.svg'):
    shutil.copyfile(ROOT / 'content/articles/npath' / name, dist / name)
print('lookbook:', sorted(p.name for p in dist.iterdir()), len(page), 'bytes')
