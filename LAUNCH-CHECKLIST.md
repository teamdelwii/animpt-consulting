# Launch checklist: from private review to public site

The site is currently in **review mode** at https://teamdelwii.github.io/animpt-consulting/ : search engines are told not to index it, and the contact form is not yet connected. Work through this list once the client approves the content.

## 1. Content sign-off (client)
- [ ] Wording of all five pages approved (Home, About, Services, Research approach, Contact)
- [x] Contact details supplied (17 Dec): founder Animesh Shukla, phone +91 70072 88530, email animeshshukla945@gmail.com
- [ ] Privacy notice reviewed. Confirm the retention period and the grievance contact, and ideally have a lawyer look it over
- [ ] Business registration type confirmed. If ANIMPT is a registered company, add its legal name, CIN and registered office to the footer of every page (see the `LEGAL:` comment)
- [ ] Optional additions agreed (see the "Suggested additions" list in the main report): confidentiality/NDA line, sectors served, sample report outline

## 2. Email and contact form
- [x] `site/contact.html`: founder, phone and email added
- [x] `site/privacy.html`: email added
- [ ] `site/privacy.html`: replace "name to be added" (grievance officer)
- [ ] Get a Web3Forms access key for animeshshukla945@gmail.com and paste it into `site/contact.html` in place of `YOUR_WEB3FORMS_ACCESS_KEY`
- [ ] After going live, send a test enquiry and confirm it arrives (check the spam folder too)

## 3. Turn off review mode
- [ ] Delete the line `<meta name="robots" content="noindex, nofollow">` from all six pages: index, about, services, approach, contact, privacy
- [ ] `site/robots.txt`: add the line `Sitemap: https://YOUR-ADDRESS/sitemap.xml`

## 4. Put in the final address
Replace `YOUR-ADDRESS` with the live address, for example `animpt.pages.dev` now or `www.yourdomain.in` later.
- [ ] `site/sitemap.xml`: all six `<loc>` lines
- [ ] In each of the six pages, uncomment and fill in the two lines in the `LAUNCH:` comment in the `<head>` (canonical, og:url). The addresses have no `.html` ending (for example `/about`), because Cloudflare Pages serves pages that way
- [ ] In each of the six pages, change the `og:image` address from `https://teamdelwii.github.io/animpt-consulting/` to the live address (it is the image shown when the link is shared)
- [ ] `site/index.html` JSON-LD: add `"url": "https://YOUR-ADDRESS/"` (email, phone and founder are already there)

## 5. Publish
- [ ] Upload the `site` folder to the Cloudflare Pages project as a production deployment
- [ ] Open the live address on a phone and a computer, and check the form, menu and links
- [ ] Add the site to Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml`

## 6. Later: when a domain is purchased

Tip: if the domain will be bought within a few weeks, it is simpler to keep the free address in review mode and do the public launch directly on the domain. That avoids moving search rankings from one address to another.
- [ ] Add the domain under the Pages project → Custom domains (see README)
- [ ] Redo step 4 with the new domain and upload again
- [ ] In Search Console, add the new domain as a property. Visitors who still use the old `pages.dev` address can be redirected with a Cloudflare Bulk Redirect (free)
- [ ] Re-check that the Web3Forms key still works from the new domain
