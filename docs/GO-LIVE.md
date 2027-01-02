# Going live

How to get a change from your computer to clairetech.uk: check it, push it to
GitHub, let GitHub Actions test and build it, then approve the upload to cPanel.
The commands are for PowerShell on Windows; they work the same in IntelliJ's
terminal.

## 1. Check the project on your computer

You need [Node.js 24](https://nodejs.org/) (24.15.0 or later in the 24.x series) and
[Git for Windows](https://git-scm.com/download/win). In the project folder, run:

```sh
npm ci
npm run check
```

`npm run check` runs the formatting check, strict TypeScript check, every test and the production build,
exactly as GitHub Actions will. Fix anything it reports before you push. To look
at the site while you work, run `npm run dev` and open
`http://127.0.0.1:5173/`. The enquiry form needs PHP, so it only sends from the
live site.

To run the same check automatically before every push, turn on the repository's
hook once:

```sh
git config --local core.hooksPath .githooks
```

## 2. Push the branch and open a pull request

Work on a branch, not on `main`. For a branch that is already committed, such as
`claude/site-refresh-and-local-seo`:

```sh
git switch claude/site-refresh-and-local-seo
git push -u origin claude/site-refresh-and-local-seo
```

GitHub prints a link to open a pull request into `main`; you can also open one
from the repository page. Actions runs the formatting check, the tests and the
build on the pull request. Merge it once the check is green.

## 3. Approve the upload

Merging into `main` runs the workflow again. When the build passes, the
`deploy` job waits for approval in the `production` environment: open
**Actions**, choose the run, select **Review deployments**, tick
**production** and approve. The job then copies the contents of `dist/` into
your document root over SSH.

If the repository secrets below are missing, the job finishes with a warning
and uploads nothing. Add them, then use **Re-run jobs** on that run.

## 4. First time only: the SSH key, secrets and approval

### Make a deployment key

```sh
ssh-keygen -t ed25519 -C "github-deploy-clairetech" -f $HOME\.ssh\clairetech_deploy
```

Press Enter twice for no passphrase, or set one and save it as the
`CPANEL_SSH_KEY_PASSPHRASE` secret. This makes two files in `.ssh` in your user
folder: `clairetech_deploy` (private: never share it or commit it) and
`clairetech_deploy.pub` (public).

### Let the key into cPanel

In cPanel, open **Security → SSH Access → Manage SSH Keys → Import Key**, give
it a name, paste the contents of `clairetech_deploy.pub` into the public key box
and import it. Back in the key list, choose **Manage** next to it and
**Authorize**. Namecheap shared hosting accepts SSH on port **21098**; if SSH is
not available on your plan, ask Namecheap support to turn it on.

### Record the server's fingerprint

Use the server name from cPanel's **General Information** panel (for example
`server123.web-hosting.com`) rather than the domain, which may point elsewhere.

```sh
ssh-keyscan -p 21098 server123.web-hosting.com
```

Check the result by connecting once yourself, and only accept the fingerprint
if it matches the one Namecheap gives you:

```sh
ssh -p 21098 -i $HOME\.ssh\clairetech_deploy your-cpanel-username@server123.web-hosting.com
```

### Add the repository secrets

In GitHub, open the repository's **Settings → Secrets and variables →
Actions → New repository secret** and add:

| Secret                      | Value                                                                |
| --------------------------- | -------------------------------------------------------------------- |
| `CPANEL_SSH_HOST`           | The server name, such as `server123.web-hosting.com`                 |
| `CPANEL_SSH_PORT`           | `21098`                                                              |
| `CPANEL_SSH_USER`           | Your cPanel username                                                 |
| `CPANEL_SSH_PRIVATE_KEY`    | Everything in `clairetech_deploy`, including the BEGIN and END lines |
| `CPANEL_SSH_KEY_PASSPHRASE` | Only if you gave the key a passphrase                                |
| `CPANEL_SSH_KNOWN_HOSTS`    | Every line that `ssh-keyscan` printed                                |
| `CPANEL_DEPLOY_PATH`        | `/home/your-cpanel-username/public_html`                             |

### Make uploads wait for your approval

Open **Settings → Environments**, choose **production** (create it if it is not
listed), tick **Required reviewers** and add yourself. Without this rule GitHub
uploads straight after the build, with no approval step.

## 5. Uploading by hand instead

Run `npm run build`, then upload the **contents** of `dist/`, not the folder
itself, into `public_html` with cPanel's **File Manager**. Turn on **Settings →
Show Hidden Files** so you can see `.htaccess`, which must be uploaded too.
Zipping the contents of `dist/`, uploading the zip and using **Extract** is
quickest.

The upload adds and replaces files but never deletes any. Old images left from
earlier versions are harmless, and you can delete them in File Manager if you
like. Never empty `public_html` before uploading: the live demos in
`public_html/sites/` are kept there too.

## 6. After going live

- Open the home page, Areas we serve (`/manchester`), Our Work and Contact on a
  phone and a computer, and check the chat assistant opens.
- Send a test enquiry and check it arrives at info@clairetech.uk.
- Check that `https://clairetech.uk/sitemap.xml` and
  `https://clairetech.uk/llms.txt` open.
- In Google Search Console, submit the sitemap again and use URL Inspection to
  request indexing for the home page, `/manchester` and the three service
  pages.
- Set up the Google Business Profile as described in the README's local SEO
  section, then add the profile's address to `SAME_AS` in `src/seo/seo.ts`.
- If the chat assistant uses `docs/AI-ASSISTANT-KNOWLEDGE.md`, upload the
  updated file to its knowledge base so its answers match the site.
