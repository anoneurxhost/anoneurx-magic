# Magic Checkout

The site at **magic.anoneurx.com**. Pages: `/` (checkout, `?product=&amount=&category=`), `/thanks`

## Run

```bash
npm install
npm run dev        # http://localhost:5188
npm run typecheck
npm run build      # needs a browser once: npx playwright install chromium
```

## Addresses and links

Code always uses Anoneurx app paths, for example `<Link to="/checkout">` or `<Link to="/privacy">`.
`src/lib/site.ts` turns them into real addresses, on this site or another one, and
`src/lib/SiteRouter.tsx` plugs that into React Router. Keep `site.ts` in step with the website and
the other `anoneurx-*` site repos. Only `CURRENT_SITE` differs.

To add a page: add the route in `src/App.tsx`, its title in `src/components/RouteSEO.tsx`, and its
address in `public/sitemap.xml`. The build renders every sitemap address to static HTML.

## Payments

Nothing can be paid here yet, and the page says so. To open payments, build with `VITE_CHECKOUT_URL` set to
your payment provider's hosted checkout page. The order's `product`, `amount` and `category` are added to it.
Anyone can edit those in the address bar, so the provider or your server must decide the real price.
Set the provider's return address to `https://magic.anoneurx.com/thanks`.

Never add card fields to this site. Card details belong on the provider's page only.

## Deploy

Every push to `main` publishes to GitHub Pages. DNS: `CNAME` record `magic` -> `anoneurxhost.github.io`.
