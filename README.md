# AB Gadgets

React, TypeScript, Vite, Tailwind CSS, React Router and Lucide storefront for AB Gadgets in Bulawayo, Zimbabwe.

## Develop and verify

Node.js 24 is used by CI. Run `npm ci`, `npm run dev`, `npm test` and `npm run build`. Vite serves `/ab-gadgets/`. `npm run preview` serves the production build. The runner config loader avoids restricted Windows parent-directory scans.

## Content and configuration

- `src/data/config.ts`: central contact details, announcement, newsletter endpoint, enquiry endpoint and social links. Empty values deliberately disable sending. Set WhatsApp in international digits without a plus sign, for example your verified Zimbabwe business number. Never use a guessed number.
- `src/data/catalogue.ts`: all categories, subtype enquiry options and 38 fictional demonstration products. Replace with verified brands, configurations, prices, actual product photos and stock. `available` controls add-to-cart eligibility. All sample prices are USD.
- `public/images/`: locally hosted representative photography. See `ASSETS.md`.
- `src/services/`: enquiry transport boundary. Backend endpoints must validate input, implement rate limiting and publish retention/privacy information. Return HTTP success only after durable receipt. Newsletter success must mean confirmed subscription. Do not put secrets in this frontend.

Enquiries prepare a visible text draft and downloadable file when the endpoint is empty. A configured WhatsApp number enables a URL-encoded message for the customer to send. No enquiry is claimed sent in draft mode. Cart persistence stores IDs and quantities only and validates stored records on load. No account or fake admin interface is present.

## Deployment

Remote: https://github.com/andrewmadume/ab-gadgets.git

Target: https://andrewmadume.github.io/ab-gadgets/

GitHub repository Settings → Pages → Build and deployment → Source must be **GitHub Actions**. `.github/workflows/deploy.yml` installs dependencies, tests, type-checks, builds and deploys `dist` on every push to `main`. HashRouter avoids deep-link 404s on GitHub Pages; Vite's base is `/ab-gadgets/`.

## SEO limits

Each client-side route updates its title, description, canonical and Open Graph URL. GitHub Pages serves one HTML shell, so link unfurlers may display the homepage metadata. The sitemap lists the one crawlable document, not hash fragments. For fully indexable category/product URLs and per-page social cards, migrate to prerendered or server-rendered routes. Product and LocalBusiness structured data are deliberately withheld until accurate product and business information is supplied.

## Business information needed

Official logo; phone; WhatsApp number; email; street address; opening hours; social profiles; confirmed map location; actual stock catalogue, product photos, prices and specifications; warranty, returns and fulfilment policies. Mailing provider and secure enquiry backend are needed for persistent submissions. Payment provider and backend credentials are required only if real payments or authenticated administration are commissioned.

## Future administration

Keep the product and enquiry types as the frontend boundary. A future backend can provide products, categories, brands, promotions, orders and quotations. Require authenticated administrator roles and enforce access on the server or database; use private storage policies and signed upload flows. Keep service-role keys exclusively on the backend. No backend credentials have been provided, and no database, admin login or online payment processor has been provisioned.
