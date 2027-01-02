# kalakshi.ge

თბილისის ივენთების კალენდარი. სტატიკური საიტია, build არ სჭირდება.

- `index.html`: ქართული საიტი, ივენთების სიაც აქ არის
- `en/index.html`: ინგლისური ვერსია
- `og.png`, `favicon.svg`: ლინკის სურათი და ხატულა
- `google1a150b1f058f257f.html`: Google Search Console-ის დადასტურება, არ წაშალო
- `robots.txt`, `sitemap.xml`: საძიებო სისტემებისთვის
- `e/`, `venue/`, `today/`, `jazz/` და სხვა კატეგორიები: Google-ის გვერდები. ხელით არ შეცვალო, `node tools/seo.mjs` აწყობს `index.html`-იდან

`main` ტოტზე ყოველი ცვლილების შემდეგ GitHub Pages საიტს თვითონ აახლებს.
