# Luxury Presence, from the outside in

A light design system audit of Luxury Presence for the Staff Product Designer, Design Systems role: agent websites, home search, the iOS app and the agent dashboard, reviewed from public pages and a client account. It proposes sharing tokens, naming and behaviour rules across platforms while building components natively per platform, plus an infrastructure for doing it and a brand-recipe model for more custom agent sites.

The page is static HTML in `site/`. `site/tokens.css` holds token values found in Luxury Presence's shipped home-search app; the components are new, designed for this page. Screenshots are of public pages and a client account, for commentary.

An independent audit, not affiliated with or endorsed by Luxury Presence.

## Hero

The 3D hero (`site/house3d.js`) is built from `hero-src/main.js` with three.js and Lenis:

```
cd hero-src && npm install && npm run build
```
