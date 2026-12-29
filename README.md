# Shirley Achungo · Portfolio

[Visit the portfolio](https://itzshirley.github.io/PORTFOLIO/) · [LinkedIn](https://www.linkedin.com/in/shirley-achungo-a61a28404/)

A responsive React and TypeScript site for my web development and ICT support work. Each case study includes an implementation note and a direct link to the source. The HerDaily example uses local component state, so visitors can try the completion workflow without an account.

## Development

The public site is served from the `gh-pages` branch. Build for that subdirectory with `npm run build -- --base=/PORTFOLIO/` and publish the generated index, assets and recipes.webp to that branch.

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`. For a production check run `npm run build` and `npm run preview`.

The page and project data live in [App.tsx](src/App.tsx). [CSS](src/index.css) handles layout, keyboard focus and mobile breakpoints. The [Vercel rewrites](vercel.json) retain the previous portfolio links.

## Quick checks

- Check keyboard navigation from the skip link through the contact section.
- Open each implementation note and toggle a sample task. The count should update.
- Check the portrait, recipe preview and contact links at 320, 390 and 1280 pixels.
