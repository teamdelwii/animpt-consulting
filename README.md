# ANIMPT Consulting website

This is the source code for the ANIMPT Consulting website. The `site/` folder is the website itself: it is the only folder you upload to the host. It is a static site: plain HTML, CSS and a small JavaScript file. There is no build step, no database and no paid service. Any free static host can serve this folder as it is.

## Review link (GitHub Pages)

- Live review address: https://teamdelwii.github.io/animpt-consulting/
- Source: https://github.com/teamdelwii/animpt-consulting (public, because free GitHub Pages needs a public repository). The `reports/`, `research_notes/` and `preview/` folders stay on this computer only (see `.gitignore`).
- To update the live site: edit files in `site/`, then run these three commands in this folder. The site updates in about a minute.

```
git add -A
git commit -m "Describe the change"
git push
```

- `.github/workflows/deploy.yml` publishes the `site/` folder on every push. It also fixes the paths in `404.html` for the `/animpt-consulting/` address.
- This address is for review on the agency's GitHub account. For the public launch, the plan is still the client's own Cloudflare Pages account (below), or the repository can be transferred to the client's own GitHub account.

## What's in this folder

```
README.md               This guide
LAUNCH-CHECKLIST.md     What to change when the site goes public
reports/                Research report behind the platform choices
site/                   THE WEBSITE (upload this folder)
  index.html              Home
  about.html              About us
  services.html           Our services (six services)
  approach.html           Our research approach (five steps)
  contact.html            Contact details and enquiry form
  privacy.html            Privacy notice for the contact form
  404.html                "Page not found" page
  robots.txt              Search-engine rules
  sitemap.xml             Page list for search engines (add the live address at launch)
  assets/css/styles.css   All styling. Colours and fonts are set once at the top (:root)
  assets/js/main.js       Mobile menu, question-card arrows, contact-form messages
  assets/fonts/           Inter Tight and Inter (self-hosted, SIL Open Font Licence)
  assets/img/             Logo, icons, artwork, photos and the social-share image
```

## Preview on your computer

Double-click `site/index.html` to open it in a browser. Everything works except sending the form, which needs the access key described below.

## Edit the text

Each page is its own file (`site/about.html`, `site/services.html` and so on). Change the text between the tags and save. Keep the tags themselves. The menu and footer are repeated in every page, so a change to a menu item must be made in all six files.

## Design and images

- Colours: warm off-white background, near-black text, one orange accent. Change them once in the `:root` block at the top of `site/assets/css/styles.css`.
- Headline accent: any text wrapped in `<span class="accent">...</span>` turns orange.
- Logo: `assets/img/logo-mark.svg` (the "A" mark) next to the name in text. `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png` are the browser and phone icons.
- Artwork: `hero-globe.webp`, `process-globe.webp` and `svc-1.webp` to `svc-6.webp` (the six service cards) were drawn in code for this site. They are original and free to use.
- Photos: `about-factory.webp` and `q-1.webp` to `q-6.webp` come from Pexels (pexels.com). The Pexels licence allows free commercial use; no credit is required. To swap a photo, save a new image under the same file name, roughly the same shape (q-cards 4:3, about photo 16:10).
- Social-share image: `og-image.jpg` (1200 x 630) is what WhatsApp, LinkedIn and others show when the link is shared.

## Contact details

Added on 17 Dec 2026: founder Animesh Shukla, phone +91 70072 88530 and email animeshshukla945@gmail.com. They appear on the contact page, in the founder section on the About page, in the footer icons on every page, in the privacy notice, in the JSON-LD block in `site/index.html`, and in the form message in `assets/js/main.js`. To change the phone or email later, search all files in `site/` for the old value and replace every match.

The privacy notice still needs the grievance officer name ("name to be added").

## Connect the contact form (free, Web3Forms)

1. Go to https://web3forms.com, enter the business email and request an access key. The key arrives by email. No account or card is needed.
2. In `site/contact.html`, find `YOUR_WEB3FORMS_ACCESS_KEY` and replace it with the key.
3. Send a test enquiry from the live site and check that it arrives.

Free plan: 250 submissions a month. If that is ever exceeded, submissions stop until the next month. Nothing is billed. The key is meant to be public in the page; spam is filtered by Web3Forms and by the hidden `botcheck` field.

## Hosting (recommended: Cloudflare Pages, free)

**Without any tools (drag and drop):**
1. Create a free Cloudflare account in the business's own name and email.
2. Go to Workers & Pages → Create → Pages → Upload assets.
3. Name the project (this becomes `project-name.pages.dev`) and upload the `site` folder.

To update the site, upload the `site` folder again as a new deployment. Every deployment is kept, and you can roll back to any of them.

**From the command line (optional):**
```
npx wrangler pages deploy site --project-name=animpt
```

HTTPS is automatic on `*.pages.dev` and on any custom domain added later.

## Connect a purchased domain later (no rebuild)

In Cloudflare: the Pages project → Custom domains → Set up a domain.
- For `www.yourdomain.in`: add a CNAME record pointing to `project-name.pages.dev` at your domain registrar, or let Cloudflare add it if the domain uses Cloudflare nameservers.
- For the bare `yourdomain.in`: the domain's nameservers must point to Cloudflare (free plan).

Then follow LAUNCH-CHECKLIST.md to update the canonical URL, sitemap and social-share links to the new address.

## Ownership

The business should own every account: Cloudflare, Web3Forms (tied to the business email), the domain registrar and, if used, GitHub. Developers should be added as members, not owners. This folder is the complete source code.
