# Deployment and QR code

## Vercel

1. Import the GitHub repository in Vercel. It detects Vite and needs no extra settings: the build command is `npm run build` and the output folder is `dist`.
2. Every push to `main` publishes a new version.
3. To change the address, open the project in Vercel and go to **Settings → Domains**.

`vercel.json` sends all paths to `index.html`, so `/admin` also opens directly.

## Other hosting

The `dist` folder works on any static hosting. Serve the site from the root of a domain, because photo paths start with `/images`. Unknown paths must return `index.html`.

## QR code

Create the QR code after the final address is set. A printed code stops working if the address changes.

```bash
npx qrcode -t svg -o menu-qr.svg "https://your-address.example"
```

SVG stays sharp at any print size. Before printing a batch:

- print one code at its real size and scan it with an iPhone and an Android phone
- keep a white margin around the code
- open the menu on mobile data, not only on the hotel Wi-Fi

Later menu changes do not need a new code, as long as the address stays the same.
