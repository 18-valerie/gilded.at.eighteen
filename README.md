# Debut Invitation — Role Reveal Website

A responsive, single-page invitation website with a name-to-role lookup.

## Demo guest assignments

- Celestine → 18 Candles
- Adrian → 18 Roses

## Customize the guest list

Open `script.js` and edit the `guests` object:

```js
const guests = {
  "celestine": { role: "18 Candles", message: "Your personal message." },
  "adrian": { role: "18 Roses", message: "Your personal message." },
  "new guest": { role: "18 Treasures", message: "Welcome!" }
};
```

Use lowercase names for the keys. The search automatically ignores capitalization and leading/trailing spaces.

## Add your own photos

1. Open the `assets` folder.
2. Add your own image and name it `hero.jpg`.
3. The homepage automatically displays `assets/hero.jpg`.
4. Or edit the image path in `index.html` to use another filename or a hosted image URL.

For best results, use a portrait or square image with good lighting. Keep image files reasonably compressed so the site loads quickly.

## Edit event details

Open `index.html` and replace:
- `[ CELEBRANT'S NAME ]`
- `[ EVENT DATE ]`
- `[ VENUE ]`
- `[ DATE ]`, `[ TIME ]`, `[ ADDRESS ]`, `[ ATTIRE ]`
- `[ YEAR ]`

## Publish free with GitHub Pages

1. Sign in to GitHub and create a new **public** repository.
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages settings.

## Important privacy note

This is a static demo. The guest names and role assignments in `script.js` are sent to every visitor's browser and can be viewed by anyone who inspects the site's source. Do not use this version for confidential assignments. For private role lookups, connect the form to a server-side database or a service that checks assignments securely.

## Image and hosting notes

The website uses Google Fonts when an internet connection is available. It still has fallback fonts if Google Fonts cannot load. GitHub Pages hosts the site files; it does not provide a private database for the guest list.
