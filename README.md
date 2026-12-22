# Hongyi (Sam) Dong

Static portfolio for [hongyi-sam-dong.github.io](https://hongyi-sam-dong.github.io/).

## Preview

Run `python3 -m http.server 8000` from the repository root and open
[localhost](http://localhost:8000/). No build step is required.

## Maintain the site

- The home page, timeline cards and Outside section live in `index.html`.
- To add an experience or project, copy a neighboring article inside `#jobs` or
  `#works`, choose a unique article ID and point its preview at a new HTML file.
- Copy a detail page for the new entry. Set its title, return anchor, summary,
  source links and figures. Add a corresponding entry in `resume.html`.
- Keep local media in `assets/`. Verify access to linked reports and slide decks
  in a signed-out browser before publishing.
- Shared styles are in `style.css` and interaction logic is in `site.js`.

GitHub Pages serves the repository root on `master`. The empty `.nojekyll`
file allows the static files to be published directly.
