# Artberry website

Static site for Artberry: handmade paintings and crafts. No build step. Everything that gets published is in `site/`.

Live: https://artberry.pages.dev (Cloudflare Pages, project `artberry`)

## Update products
Edit `site/assets/js/products.js`. Each product has a name, a category (`Paintings`, `Crafts` or `Custom`), a medium, a price, an optional tag and an image.
Put real product photos in `site/assets/img/products/` (portrait photos, about 4:5, look best) and point `image` at them.

## WhatsApp number
Set in `site/assets/js/main.js` (`WA_NUMBER`).

## Deploy
```
npx wrangler pages deploy site --project-name artberry --branch main
```
