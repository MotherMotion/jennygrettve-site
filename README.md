# jennygrettve.com

Plain static site: HTML, a little CSS in each page, and `site.js` for the cursor words. No build step.

- `index.html`, `about.html`, `talks.html`, `texts.html`, `art.html`: the pages (served as `/`, `/about`, `/talks`, `/texts`, `/art`)
- `site.js`: the arrow cursor that leaves words of a short text as you move and click
- `images/`: photos, the two silent film loops and the cursor
- `_redirects`: old Squarespace addresses sent to the new pages

Deployed by Cloudflare on every push to `main`.

To change the cursor text, edit the `JG_TEXT` line near the bottom of each page.
