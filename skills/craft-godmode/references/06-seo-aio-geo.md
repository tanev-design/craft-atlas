# 06 — Technical SEO, AI Overviews (AIO) & Generative Engine Optimization (GEO)

## 1. Technical SEO & Metadata Essentials
- Every indexable page requires a unique `<title>` (`50-60` chars), compelling `<meta name="description">` (`145-158` chars), self-referencing `<link rel="canonical">`, accurate `<html lang="...">`, and clean lowercase hyphenated URLs.
- Ship complete **Open Graph** (`og:title`, `og:description`, `og:type`, `og:url`, `1200x630` `og:image`) + `twitter:card="summary_large_image"` + crisp SVG/PNG favicons.
- Maintain strictly ONE `<h1>` per page, sequential `H1 -> H2 -> H3` hierarchy, descriptive anchor text (never "click here"), internal links reaching key pages within 2-3 clicks, valid `sitemap.xml`, and clean `301` redirects for moved routes.
- Return true HTTP `404` status on missing pages with a theme-consistent custom 404 navigation page.

## 2. Connected Entity JSON-LD Schema (`@graph`)
- Output ONE clean, syntax-valid `<script type="application/ld+json">` `@graph` per page linking entities with consistent `@id` URIs (e.g., `Organization` / `LocalBusiness`, `WebSite`, `WebPage`, `Product`/`Service`/`SoftwareApplication`, `FAQPage`, `BreadcrumbList`).
- Include ONLY verifiable, visibly displayed facts (real name, address, hours, services, `sameAs` social profiles). Never fabricate ratings, reviews, or awards.

## 3. AIO & GEO (AI Search Citations: Google AI Overviews, ChatGPT, Perplexity, Claude)
- **Query Fan-Out Headings:** Turn the top real questions users ask into clear descriptive `<h2>` headings.
- **Answer-First Blocks:** Place a direct, self-contained **40-to-60-word factual answer** immediately beneath each key `<h2>` so AI engines can extract and cite it cleanly without losing context.
- **Machine-Readable Proof:** Replace vague marketing copy with concrete specs, verifiable dates, benchmarks, and clean semantic HTML `<table>` comparisons (`<thead>`, `<tbody>`, `<th>`).
- **AI Retrieval Crawler Access:** In `robots.txt`, explicitly configure search & live citation bots (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) while disallowing private admin/API routes, and reference `Sitemap: https://domain/sitemap.xml`.
- **Site Manifest (`/llms.txt`):** Publish a concise Markdown `/llms.txt` at site root summarizing the product, core pages, and canonical links for AI agents.
