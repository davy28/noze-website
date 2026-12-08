# Nozé website: notes for Claude Code

- Next.js (App Router) with TypeScript and plain CSS in `app/globals.css`. There is no UI library.
- The site uses static export (`output: "export"`): `npm run build` writes plain files to `out/`. Hosting is not chosen yet, and Stripe and the domain are not set up. Davy owns all of the accounts.
- Prices, finishes and scents live only in `lib/catalog.ts`. Change them there and nowhere else. The RM19 subscriber refill price is still a draft.
- The cart lives in `lib/cart.tsx` (React context + localStorage). Checkout is deliberately disabled until payments are added. The plan is cards for subscriptions and FPX for one-off orders.
- Product photos are in `public/images/`. They are AI renders and should be replaced with real photos of the samples once they exist.
- The site is English only. The market is Malaysia, and prices are in RM.
- Check every change with `npm run build`, which also runs the type check.
