# Segzah Madalla

A static site, so there is nothing to install or build.

## Put it online
From inside this folder run `npx vercel --prod`, or push the folder to GitHub and import it at vercel.com/new (framework preset: Other).

## Change things
Edit `config.js`: WhatsApp number, phone, opening date, map link, dishes and prices. Then deploy again.

## After the first deploy
In `index.html`, change `img/share.jpg` in the `og:image` line to the full address, for example `https://your-site.vercel.app/img/share.jpg`. WhatsApp needs this to show the preview picture.

## Before the real launch
- [ ] Change `whatsapp` in `config.js` to Segzah's number
- [ ] Replace the food photos with Segzah's own (same file names in `img`)
- [ ] Add the real menu and prices
- [ ] Add the exact map link
- [ ] Get the owner's approval on the wording
- [ ] Set `sample: false`

## Credits
Food and football photos: Unsplash. Fonts: Onest and Unbounded (SIL Open Font License).
