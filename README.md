# Plant QR prototype (React + Vite)

Mobile web page a customer sees after scanning the QR under a plant.
Flow: choose language (Arabic / English) -> plant information page.

## Run
    npm install
    npm run dev        # development
    npm run build      # single-file build in dist/index.html

## Open a specific plant (what each QR code will contain)
    index.html#p-10452        olive tree
    index.html#p-10517        date palm
    index.html#p-10621        Arabian jasmine
    index.html#p-10733        bougainvillea
    index.html#p-10840        rose

## Connecting the real database
- Sample data lives in `src/data.js` (SAMPLE ONLY).
- `src/api.js` -> `getPlant(id)`: replace the body with a `fetch` to the company's API.
  The shape of one plant is the one requested in the technical PDF (ids, AR/EN texts, price, image_url).
- In production the QR link would be a normal URL such as `https://plants.example.com/p/10452`
  (use a router path instead of the `#p-` hash used by this prototype).
- Language choice is kept in memory only; production can remember it (localStorage) so a customer
  who scans several plants chooses only once.
- Plants are drawn as SVG illustrations (`src/Illustration.jsx`); production would show `image_url` photos.
