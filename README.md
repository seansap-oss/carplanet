# Car Planet — Responsive + Visual Admin Build

## Run
```powershell
cd D:\CarPlanet
npm install
npm run dev
```

## Responsive behaviour
- Desktop keeps the approved Car Planet layout.
- Tablet/mobile switches to a dedicated mobile header: burger left, centered logo, cart right.
- Search becomes a separate mobile row.
- Navigation moves into an off-canvas drawer.
- Category and brand rows become touch-scrollable.
- Product grid becomes two-across on phones.
- Footer becomes accordion sections on mobile.
- Category/product images use fixed media boxes with `object-fit: contain` to keep all uploads aligned.

## Admin access
Press and hold the **© button** in the bottom footer for 4 seconds.

Starter password: `CarPlanet@2026`

This is an early-stage client-side prototype password. It is intentionally not production security. Before launch, replace this with server-side authentication.

The visual administrator shows the website on the left and editor on the right. Click editable items in the live preview to change text/images/links/theme. Uploaded images are resized and stored locally in the browser for this stage.
