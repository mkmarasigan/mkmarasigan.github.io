![Marketing plans, actually launched. Marisse Marasigan, digital marketer.](images/social-preview.png)

# Marisse Marasigan's portfolio

Campaigns, ads, emails, search and writing by a digital marketer in Manila.

## Put it online

1. Create a public repository. Name it `<your-username>.github.io` to get that exact address.
2. Upload everything **inside** this folder, so `index.html` sits at the top of the repository.
3. Open **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. Wait a few minutes, then open the address shown on that page.

To set the picture people see when you share the repository, open **Settings > General > Social preview** and upload `images/social-preview.png`.

## Switch on the form

The form on `work-with-me.html` sends to mkmarasigan.work@gmail.com through [FormSubmit](https://formsubmit.co), which is free and needs no account. It only sends once the site is online.

1. Open the page on your live site and send yourself a test. The first one may say it didn't go through.
2. Open the email from FormSubmit and confirm. Check spam if you don't see it.
3. Send a second test to make sure it lands.

To use another address, change `mkmarasigan.work@gmail.com` in `script.js` and in `work-with-me.html`.

## Edit it

- Top pages: `index.html` (Home), `work.html`, `samples.html`, `about.html`, `work-with-me.html`, `designs.html`, `social-posts.html`.
- Project stories: `emails.html`, `search-ads.html`, `paperwork.html`, `parking-guide.html`, `site-migration.html`.
- Full pieces are in `articles`, `newsletters`, `landing-pages` and `video-scripts`. They ask Google not to list them, so they don't compete with your clients' own pages. To change that, delete the `noindex` line near the top of a page.
- To add a sample, copy one `<article>` block in `samples.html` and change the words, the link, `data-kind` and `data-field`.
- Colors and fonts are listed at the top of `style.css`.
- For a preview picture when someone shares your link, put your address in the `og:image` line near the top of each page. The line explains how.

## Credits

Fraunces and Instrument Sans are used under the SIL Open Font License.
