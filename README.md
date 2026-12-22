# Sandhya Gruhudyog

[![License: MIT](https://img.shields.io/badge/License-MIT-238636)](LICENSE) ![Next.js 16](https://img.shields.io/badge/Next.js%2016-245997) ![React 19](https://img.shields.io/badge/React%2019-563d86) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-116466) ![MVP](https://img.shields.io/badge/MVP-454b55)

[Getting started](#getting-started) · [Project files](#project-files) · [Deployment on Vercel](#deployment-on-vercel)

A storefront prototype for a Maharashtrian snacks and sweets business. Browse the catalog, open a product page and add items to a cart stored in the browser.

## Getting started

Use Git, Node.js 22 LTS and npm.

```bash
git clone https://github.com/OMDESHMUKH1045/refactored-eureka.git
cd refactored-eureka
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the production build, stop the dev server and run

```bash
npm run lint
npm run build
npm start
```

## Project files

| Change | File |
| --- | --- |
| Product catalog | [products.js](src/data/products.js) |
| Site copy | [content.js](src/data/content.js) |
| Cart state | [CartContext.js](src/context/CartContext.js) |
| Routes and pages | [App Router](src/app) |

## Deployment on Vercel

Import this repository into Vercel, select the Next.js preset and use the repository root as the project directory. Check the catalog and cart in the preview before publishing.

## License

The original source code is licensed under the [MIT License](LICENSE). Third-party assets, logos and trademarks are excluded.
