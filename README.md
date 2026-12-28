# Academic Research Website

Source for the personal academic website of Chrysovalantis Constantinou.

A small Jekyll site with its own design: About, Publications, Talks and CV. It started from the Academic Pages template, which it no longer uses.

## Local preview

The easiest way on a Mac is Docker (see the Docker section below): start Docker Desktop, run `docker compose up --build`, and open `http://localhost:4000`.

To run natively instead, use Ruby 4.0 (the version the GitHub Actions build uses; macOS system Ruby is too old), e.g. via `rbenv`, then:

```bash
bundle install
bundle exec jekyll serve
```

The site will be available at `http://localhost:4000`. Restart the server after editing `_config.yml`.

## Updating

- **Look:** `_layouts/paper.html`, `assets/css/paper.css` and `assets/js/paper.js`. The hidden map on About is `_includes/egg.html`.
- **CV:** replace `files/Chrysovalantis_Constantinou_CV.pdf`.
- **Lists:** put a year on the right with `*2025*{:.y}`, and a second line in `<span class="d">...</span>`.
- **Search engines:** `sitemap.xml` is generated on every build. Keep `google0bbc285531eeaab6.html`: it proves to Google Search Console that the site is yours.
- **Deployment:** GitHub Actions (`.github/workflows/pages.yml`) builds with Jekyll 4, so the repository's Pages source must be "GitHub Actions".

## Reuse

If you want to reuse this as a starting point, fork the repository and update:

- Site metadata in `_config.yml`
- Navigation in `_data/navigation.yml`
- Content pages in `_pages/`
- Your CV PDF in `files/`

## Docker (optional)

This repository includes a `Dockerfile` and `docker-compose.yaml` to run the site inside a container. To build and serve the site with Docker Compose:

```bash
docker compose up --build
```

The site will be served at `http://localhost:4000`. To stop the container:

```bash
docker compose down
```

After a change to the `Gemfile`, run `docker compose down -v` first, so the old gems are not reused.

Use `docker compose up` without `--build` if the image is already built and you only want to start the container.
