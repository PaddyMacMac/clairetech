# ClaireTech website

This project separates React source and PHP hosting files from the deployable
website. The React application was recovered from the previously deployed
bundle; the original component files and source map were not available.

## Files

- `index.html`: React application's HTML entry point, used by Vite for local
  development and production builds.
- `public/`: source files Vite copies unchanged to the build output, including
  `index.php`, `.htaccess`, `api/`, `robots.txt`, `seo-routes.json`,
  `sitemap.xml`, and static images.
- `src/`: editable React source, grouped by responsibility:
  - `main.jsx`: browser entry point; mounts the app and provides routing.
  - `App.jsx`: application shell and shared page layout.
  - `components/`: reusable site components, navigation, skip link, and SVG
    icon components.
  - `data/siteContent.jsx`: navigation and page content used across the site.
  - `hooks/usePageMetadata.jsx`: updates document metadata for the active page.
  - `pages/`: the individual website pages.
  - `routing/`: browser navigation and the page registry.
- `public/assets/img/`: static images and icons copied by Vite without bundling.
- `src/app.css`: source stylesheet bundled by Vite into `dist/assets/css/app.css`.
- React application modules consistently use `.jsx`; Vite uses
  `vite.config.js`.
- `dist/`: generated cPanel document root containing the PHP site files and
  built assets in `assets/css/`, `assets/js/`, and `assets/img/`.
- `vite.config.js`: Vite development and production build configuration.
- `package.json` and `package-lock.json`: pinned dependencies and build commands.
- `tests/`: Vitest and React Testing Library tests for routing and the contact
  form.

## Preview and deployment

Use Node.js 20.19 or newer, install dependencies with `npm ci`, then run
`npm run dev` for Vite's local development server. Vite serves the React pages
and static images; the enquiry API requires PHP and is not executed by Vite's
development server.

Run `npm test` to execute the test suite, or `npm run test:watch` while
developing. Tests run in jsdom and do not send real enquiries.

Run `npm run build` to generate the cPanel-ready site in `dist/`; upload the
**contents** of that folder, including dotfiles, to the domain's document root
on Namecheap cPanel hosting. Apache must execute PHP and allow the included
rewrite rules; Node.js is not needed on cPanel to serve the built website.

Edit React files under `src/`, and static images and PHP/hosting files under
`public/`, then run `npm run build` before uploading. Vite builds the React
application and copies the contents of `public/` directly into `dist/`, so no
separate deployment-copy script is needed. Do not clear `public/`; it contains
the source files Vite needs. The recovered React source recreates the shipped
application behavior, but cannot restore the original filenames, JSX, comments,
or exact component structure that were removed during bundling.

After building, `npm run preview` serves the generated frontend for a local
production-build check; PHP routes and the enquiry API still require PHP.

For a local PHP preview, run `php -S 127.0.0.1:8000 -t dist dist/index.php`
from this folder and open http://127.0.0.1:8000/. A static preview can show the
frontend but cannot execute PHP or deliver email.

## GitHub Actions deployment

The `Test, build, and deploy` workflow runs `npm ci`, `npm test`, and
`npm run build` for pull requests and pushes to `main`. For pushes to `main`,
it also uploads the contents of `dist/` to cPanel over SSH when all deployment
secrets are configured. Until then, verification/build still run and the
deployment step reports that it was skipped.

Enable SSH access in cPanel and add these as repository **Actions secrets** in
GitHub; never commit or paste private keys into the repository:

- `CPANEL_SSH_HOST`: cPanel server hostname.
- `CPANEL_SSH_USER`: cPanel account username.
- `CPANEL_SSH_PRIVATE_KEY`: private key for a public key authorized by cPanel.
- `CPANEL_SSH_KEY_PASSPHRASE`: required when the private key is encrypted; omit for an unencrypted key.
- `CPANEL_SSH_KNOWN_HOSTS`: verified server host-key line for this host and port.
- `CPANEL_DEPLOY_PATH`: existing document-root path, commonly
  `/home/<cpanel-user>/public_html`.

Set the optional `CPANEL_SSH_PORT` secret only if your host uses a port other
than `22` (Namecheap shared hosting uses `21098`). The public key must be authorized for SSH access in cPanel. Ask the
hosting provider for the exact hostname, port, document-root path, and verified
host key if they are not shown in cPanel. After configuring the secrets, push a
small change to `main` and verify the Actions run and live site before relying
on automatic deployment.

## Enquiry delivery

The form posts to /api/contact.php; it does not download an enquiry.
Recipient: info@clairetech.uk
Sender: info@clairetech.uk (ClaireTech website)
Reply-To: the visitor's validated email address
No SMTP password is required for the PHP mail() transport used here.

`public/api/contact.php` handles the enquiry endpoint and delegates request
validation, rate limiting, and email delivery to protected files in
`public/api/includes/`. Configuration is in `public/api/contact-config.php`.
Optional environment overrides:
CLAIRETECH_ENQUIRY_TO and CLAIRETECH_ENQUIRY_FROM.

Before production use:

1. In cPanel > Email Accounts, check info@clairetech.uk exists, can receive mail,
   and is not over quota or suspended.
2. For email hosted on this same cPanel account, check cPanel > Email Routing
   uses Local Mail Exchanger. Do not change routing if mail is hosted elsewhere.
3. In cPanel > Email Deliverability, check the domain's SPF and DKIM status.
4. Upload the contents of `dist/`, including `api/`, `index.php` and
   `.htaccess`, to the document root for clairetech.uk. No deployment has been
   performed here.
5. Submit a test enquiry on the live HTTPS site. Verify it arrives in the inbox
   or spam folder, then reply and confirm Reply-To uses the visitor's address.
   If missing, check cPanel > Track Delivery and ask Namecheap to check PHP mail.

A success response means the host accepted the message, not guaranteed inbox
arrival. Failed submissions retain the form input and display an error.
The local static preview cannot execute PHP or send email; it returns an explicit
unavailable response. PHP execution and live delivery remain unverified.

Namecheap guidance:
https://www.namecheap.com/support/knowledgebase/article.aspx/10038/31/how-to-configure-a-contact-form-with-us/
cPanel mailbox management:
https://docs.cpanel.net/cpanel/email/manage-email-accounts/

## Portfolio

The Portfolio page uses real screenshots of the supplied SWAPI Explorer and support portal demos. Sample projects are labelled and link to their working demos. The support demo uses fictional data in the browser. The former `/work` URL redirects to `/portfolio`.

## Verification

The Vite production build and local development server were verified, and all
React routes were rendered. PHP syntax and execution, plus production email
delivery, still need verification in a PHP-enabled environment.

## Browser updates

The build writes `assets/js/app.js` and `assets/css/app.css` under `dist/`,
where the generated `index.html` loads them. Upload both rebuilt assets with
the site files.
If a browser keeps showing an older version after deployment, clear its cached
files.
