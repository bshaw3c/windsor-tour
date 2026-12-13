# 2106 Windsor Street tour

Open `index.html` from the extracted folder to use the tour locally. The site uses plain HTML, CSS and JavaScript and has no build step.

## Edit room labels and photo assignments

Open `rooms.js`. Each room has a visitor-facing `name`, a stable URL `id`, a floor, and an ordered array of original listing photo numbers. The optional `point` places the marker as percentages from the top-left of the cropped floor plan. Keep each room's ID stable to preserve direct links such as `#kitchen`. Photo filenames use the Zillow listing number followed by a description. The uncropped listing plan is photo 42.

Check the entries with `tentative: true` against your knowledge of the house, particularly the secondary bedrooms, hall baths, garage entry and storage. Change the photo numbers or marker coordinates as needed and remove `tentative: true` after confirming the location.

## Host on GitHub Pages

1. Create a repository and upload the **contents** of this folder so `index.html` is at the repository root.
2. In **Settings → Pages**, use **Deploy from a branch**, select `main` and `/ (root)`, then save.
3. Open the published Pages URL and add it as an external **Link** or **Button** in Adobe Portfolio.
4. To use your domain for the tour, configure a subdomain such as `tour.example.com` in GitHub Pages. Add a DNS CNAME for that subdomain to `YOUR-USERNAME.github.io`. Verify your domain in GitHub and enable HTTPS when available.

[GitHub Pages branch publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Adobe Portfolio links](https://help.myportfolio.com/hc/en-us/articles/360035998273-Understand-page-types)

Before publishing, confirm you have permission to reuse the listing photos and floor plan. The page asks search engines to skip indexing it. Anyone with the published URL can still open it.
