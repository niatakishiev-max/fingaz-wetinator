# Technical Guide

## Stack

| Area | Choice |
| --- | --- |
| Framework | React 19, Next.js, Vinext |
| Language | TypeScript |
| Styling | Plain CSS in `app/globals.css` |
| Icons | Lucide React |
| Media | Local files in `public/assets` |
| Hosting | ChatGPT Sites |

## Source layout

```text
app/
  layout.tsx        Metadata, title, and description
  page.tsx          Bilingual page markup and product content
  globals.css       Responsive visual system and mobile behaviour
public/assets/      Logos, product photos, and MP4 videos
docs/               Project and technical documentation
```

## Content editing

- Update Russian and English visible copy in `app/page.tsx` together.
- Update search title, description, Open Graph title, and Open Graph description in `app/layout.tsx`.
- Put new product visuals in `public/assets/` and reference them with `/assets/<filename>`.
- The two main demonstration videos are declared at the top of `app/page.tsx` in the `videos` array.

## Responsive behaviour

- Desktop displays the logo and product description as a two-column hero.
- Mobile keeps the language control in the upper-right corner and moves the purchase button below the hero logo.
- Product videos become full-width and stack in source order on mobile.

## Commands

```bash
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
```

## Deployment checklist

1. Run `npm.cmd run build`.
2. Commit only intended changes and push the current branch.
3. Package and publish through ChatGPT Sites.
4. Check the public URL on desktop and mobile.
5. When domains are purchased, connect `fingaz-wetinator.ru` as the primary domain and set a permanent redirect from `fingazwetinator.ru`.

## SEO baseline

- One semantic H1 is present on the page.
- The page title is concise and includes the product name and intended audience.
- Russian description explains the product's practical result and usage.
- Before the public launch, add a final Open Graph image based on the packaged product photos.
