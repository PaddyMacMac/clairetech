# ClaireTech website

React and Vite frontend with a PHP enquiry endpoint, deployed to Namecheap
cPanel. ClaireTech is a Manchester studio offering AI and automation
consultancy, custom software and websites to small businesses, charities and
associations in Greater Manchester, the North and across the UK. The homepage
provides an overview; the AI & Automation, Software, Websites, Our Work, About,
FAQs, and Contact pages are also available directly. The old `/services`,
`/packages`, `/work` and `/solutions` addresses redirect to the relevant pages.
The same separate-page navigation is used on phones, tablets and desktops;
direct links and contact enquiry selections work at every size.

## Preview

![ClaireTech homepage preview](docs/website-preview.png)

**Live demo:** [clairetech.uk](https://clairetech.uk/)

## Services and pricing

- AI consultancy costs £65 per hour, and the AI Readiness Review is £295.
- Managed website plans are Website Essentials (£29/month), Website Business
  (£59/month), and AI Website (£99/month).
- Fixed-price website packages are self-hosted five-page website (£149), hosted
  five-page website (£199), and hosted WordPress (£249). The hosted packages
  include one year of hosting. The hosted five-page package excludes post-launch
  changes and additional business email accounts.
- Workflow automation, the AI Pilot and web applications are quoted after
  scoping, as are the specialist services (AI-built app review, modernisation,
  private AI and desktop applications).

## Project layout

- `src/`: React application, pages, components, routing, content, and styles.
- `public/`: PHP files, hosting configuration, SEO files, and static assets.
- `tests/`: Vitest and React Testing Library tests.
- `docs/`: supporting documentation, including the
  [AI assistant knowledge base](docs/AI-ASSISTANT-KNOWLEDGE.md).
- `dist/`: generated deployment files. Do not edit; rebuild from source.

## SEO and prerendering

`npm run build` does two things: Vite builds the React app, then
`scripts/prerender.mjs` renders every page to a static HTML file
(`dist/index.html`, `dist/websites.html`, ...). Each file already contains the
page's content, title, description, canonical address, social tags and JSON-LD
structured data, so Google and social-media scrapers do not need to run
JavaScript. The browser then loads the React app on top and takes over.

- Page titles, descriptions and structured data live in `src/data/seo.jsx`.
  Edit them there; the sitemap is generated from the same list.
- To add a page, add its route to `pageRoutes` in `src/App.jsx` and an entry in
  `seoRoutes` in `src/data/seo.jsx`. All viewport sizes use the same routes.
- The sitemap is generated during the production build; Vite's development
  server does not serve a generated sitemap.
- `dist/app-shell.html` is the empty shell that `index.php` serves, with a real
  404 status and `noindex`, for addresses that do not exist.
- `.htaccess` serves the prerendered files, redirects `http` and `www` to
  `https://clairetech.uk`, and sets compression and caching headers.
- To verify with Google or Bing using a meta tag, paste the token into
  `GOOGLE_SITE_VERIFICATION` or `BING_SITE_VERIFICATION` in `src/data/seo.jsx`.

## Local development

`src/App.jsx` handles routing and page metadata, while individual page
components live in `src/pages/`. Shared components are in `src/components/`:
`Icon.jsx` (Bootstrap Icons, bundled locally), `Cards.jsx` (feature and plan
cards), `CardGroups.jsx` (icon-card grids and bands), `Disclosure.jsx`,
`SiteComponents.jsx` (buttons, headings, heroes), and `CloudField.jsx` (home
hero video). Example content is in
`src/data/examples.jsx`. The three offerings, the hourly rate, the VAT note,
the FAQs and the business phone number
are in `src/data/siteContent.jsx`; package contents and prices are in
`src/data/packages.jsx`. Enquiries retain the PHP endpoint.

### Services ticker

The strip under the home hero (`ServiceTicker.jsx`) scrolls every service,
package, price and skill. Its content comes from `src/data/ticker.jsx`, which
reads the offerings, packages and `skills` lists, so it stays in step when
prices or packages change. It pauses on hover and focus, and becomes a static
wrapped list when the visitor prefers reduced motion.

### Enquiry demonstration

"See it working" on the home page (`EnquiryDemo.jsx`) lets a visitor pick the
kind of organisation closest to theirs (trades, charity, membership body) and
follows one sample enquiry through the animated circuit. The scenarios and the
three benefit lines are in `src/data/enquiryDemo.jsx`; add a scenario there and
a new tab appears. It is sample data and the caption says so. Do not present it
as a client result.

### Styles

There is no CSS framework. Four files in `src/styles/` hold the design:

- `base.css`: design tokens (colours, fonts, radii), reset and typography.
- `layout.css`: container, header, heroes, sections, call to action, footer.
- `components.css`: the single silver button style, card colours, cards, panels,
  the animated workflow infographic, FAQ.
- `pages.css`: reading text, example cards, and the contact form.

Styles use responsive breakpoints for the layout and navigation, including
768px for phone disclosures and 1100px for the full navigation.
Headings are written as `<HeadingLines accent="...">`: the two parts share a
line when they fit and the accent drops below when they do not, so no heading
needs its own wrapping rule. Pass `stacked` to force two lines. Stylesheets never
target a page section by `id`; a test enforces this. Card colours come from the
`tone` class and a `data-tone` attribute; change a
colour in one place and every card group follows. Fonts load from Google Fonts
in `index.html`.

### Phones

Below 768px card groups use toggles (`GroupDisclosure` in `CardGroups.jsx`),
with the home service group initially open. Plan cards, example cards, workflow
cards, the assistant preview and the contact steps start collapsed.
`Disclosure.jsx` renders a
`<details>` on phones and a plain block on larger screens, so desktop visitors
never see toggles. Home sits in the menu, not beside the Menu button.
The phone header's Chat button opens the same Botpress assistant as the
desktop floating launcher. The scripts in `index.html` load it, and
`src/components/webchat.js` waits for it to initialise before opening it.
Email and WhatsApp remain separate footer contact links.

Use Node.js 24, then run:

```sh
npm ci
npm run dev
npm run check
```

`npm run check` runs the formatting check, tests and production build used by
GitHub Actions. To run these checks automatically before each push, enable the
repository's hook once:

```sh
git config --local core.hooksPath .githooks
```

The hook requires a clean working tree and checks the currently checked-out
commit. Commit or clear any other changes first, and check out the commit you
want to push. A failed check blocks the push; GitHub Actions still runs its own
checks after a successful push.

Open `http://127.0.0.1:5173/` while `npm run dev` is running. Opening the source
`index.html` directly does not run the React application. The source and Vite
configuration use `.jsx`; all npm commands explicitly load `vite.config.jsx`.
Production JavaScript is generated by Vite because browsers cannot execute JSX.
Production asset filenames include content hashes to prevent stale JS/CSS caches.

## Performance notes

- `public/assets/motion/ink-pour.mp4` is the 1280x720 background video (about
  3 MB). If you replace it, keep it under 4 MB (`ffmpeg -an -vf scale=1280:-2
-c:v libx264 -crf 33 -movflags +faststart`) and bump the `?v=` number in
  `CloudField.jsx` so browsers fetch the new file.
- The home page preloads its hero picture (`LCP_IMAGES` in `src/data/seo.jsx`).
- `sitemap.xml` is rebuilt on every build with today's date as `lastmod`.
- Social previews use `public/assets/img/og-image.jpg` (1200x630).

## Google Search Console

After publishing, submit `https://clairetech.uk/sitemap.xml` in the verified
ClaireTech property in Google Search Console. Use URL Inspection on Home,
AI & Automation, Websites, Software, Our Work and Contact. In Performance,
review queries by page over the last 90 days and start with relevant searches
that earn impressions but few clicks. Match each query to the page that best
answers it before adjusting that page's title, description or copy.

## Examples and business proof

The Our Work page uses screenshots of websites, the TSS support portal,
Manchester Air Pollution Tracker dashboard and the SWAPI Explorer.
The home page "See it working" panel is an illustrative example with sample
data and says so. Do not describe it as a client result. Add
client names, testimonials, developer details, registration numbers and measured
outcomes only once the details are verified and approved for publication.

The build writes the cPanel-ready site to `dist/`. Vite copies `public/` into
the build output. To preview the built frontend, run `npm run preview`.
The enquiry endpoint requires PHP and is not available from Vite's dev server.

## Deployment

The GitHub Actions workflow runs tests and builds on pull requests and pushes
to `main`. After a push to `main`, the production environment requires approval
before the workflow uploads `dist/` to cPanel over SSH, if the deployment
secrets are set. Upload the **contents** of `dist/` to the domain's document
root; Apache must support PHP and the rewrite rules in `.htaccess`. Node.js is
not needed on cPanel to serve the built site.

Configure these repository Actions secrets:

- `CPANEL_SSH_HOST`, `CPANEL_SSH_USER`: cPanel SSH server and account.
- `CPANEL_SSH_PRIVATE_KEY`: private key whose public key is authorized in cPanel.
- `CPANEL_SSH_KNOWN_HOSTS`: verified host key for the server and port.
- `CPANEL_DEPLOY_PATH`: document-root path, commonly
  `/home/<cpanel-user>/public_html`.
- `CPANEL_SSH_KEY_PASSPHRASE`: only if the private key is encrypted.
- `CPANEL_SSH_PORT`: optional; defaults to `22` (Namecheap shared hosting uses
  `21098`).

Keep private keys out of the repository. Verify the workflow and live site
after deployment.

## Enquiry form

The form submits to `public/api/contact.php`, which validates and rate-limits
requests before sending email with PHP `mail()`. By default, enquiries go to
and come from `info@clairetech.uk`; set `CLAIRETECH_ENQUIRY_TO` or
`CLAIRETECH_ENQUIRY_FROM` in the hosting environment to override these
addresses. The visitor's validated email is used as Reply-To.

Successful submission means the host accepted the message; it does not
guarantee inbox delivery. Check the cPanel mailbox, email routing, and
SPF/DKIM configuration if enquiries do not arrive.
