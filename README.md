# devblog

A static blog for long articles with interactive figures. Built with [Zola](https://www.getzola.org); no JavaScript on a page except an article's own widgets.

The rules for writing and building an article are the site's own **Style guide** page (`content/styleguide/index.md`). Read it before adding one.

## Run it

```sh
npm install          # lint, test and audit tools; the site itself needs none of them
npm run dev          # http://127.0.0.1:1111, rebuilds on save
npm run check        # every gate: lint, tests with coverage, links, build, HTML validation (drafts included)
npm run perf         # Lighthouse on the built pages (needs Chrome)
```

Zola is one binary. CI installs it; locally either put `zola` 0.23.6 on your PATH or unpack the release into `.bin/` (`tools/zola.sh` looks there first).

## Drafts

An article with `draft = true` in its front matter is built by `npm run dev`, checked by every gate and audited by Lighthouse, but left out of the published site. Remove the line to publish it.

## Layout

```
zola.toml                 site settings
templates/                base, landing page, article, list, 404
static/css/site.css       the one stylesheet: tokens, layout, every shared component
static/fonts/             IBM Plex Serif and Mono, self-hosted (OFL; `npm run fonts` refreshes them)
content/articles/<slug>/  one folder per article: text, figures, its CSS, its widgets and their tests
content/styleguide/       the style guide and lookbook
metrics/                  scripts and their saved output for every number the style guide quotes
```

## Gates

| Command | Fails on |
|---|---|
| `npm run lint:js` | ESLint errors; warns on a function with complexity over 10 |
| `npm run lint:css` | a raw colour outside the tokens, `!important`; warns on horizontal padding or a rounded card in an article's CSS |
| `npm test` | a failing widget test, or under 95% of JavaScript lines covered |
| `npm run links` | a dead internal link or anchor |
| `npm run lint:html` | invalid or inaccessible markup in the built pages |
| `npm run perf` | Lighthouse under 90 performance, 95 accessibility or 95 best practice; layout shift over 0.05 |
