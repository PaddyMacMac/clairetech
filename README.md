# ClaireTech website

React and Vite frontend with a PHP enquiry endpoint, deployed to Namecheap
cPanel. The homepage provides an overview; the Services, Portfolio, About,
FAQs, and Contact pages are also available directly.

## Project layout

- `src/`: React application, pages, components, routing, content, and styles.
- `public/`: PHP files, hosting configuration, SEO files, and static assets.
- `tests/`: Vitest and React Testing Library tests.
- `dist/`: generated deployment files. Do not edit; rebuild from source.

## Local development

Use Node.js 24, then run:

```sh
npm ci
npm run dev
npm test
npm run build
```

The build writes the cPanel-ready site to `dist/`. Vite copies `public/` into
the build output. To preview the built frontend, run `npm run preview`.
The enquiry endpoint requires PHP and is not available from Vite's dev server.

## Deployment

The GitHub Actions workflow runs tests and builds on pull requests and pushes
to `main`. A push to `main` also uploads `dist/` to cPanel over SSH if the
deployment secrets are set. Upload the **contents** of `dist/` to the domain's
document root; Apache must support PHP and the rewrite rules in `.htaccess`.
Node.js is not needed on cPanel to serve the built site.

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
