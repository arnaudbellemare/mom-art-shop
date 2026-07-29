# Mom's Art Shop

A single-file website ([index.html](index.html)) styled after monsieurcailloux.com/shop/products, for selling original paintings. Open `index.html` in a browser, or serve the folder (e.g. `python3 -m http.server`) — the automatic filter-dot colours need http, everything else also works from a double-click.

## Features
- Shop grid with giant "SHOP" headline, colour-dot filters (computed automatically from each painting's image), and product cards (title / price / size)
- Click any painting → detail view with price, description, and **"See it in your home"**: the painting composited into 12 front-facing, calibrated room photos at its **true size** based on its cm dimensions. Choose from 4 room categories (living room, family room, bathroom, and reading corner), each with 3 examples.
- Simple cart with an "Enquire / Checkout" button that opens an email listing the selected paintings

## ⚠️ Demo artworks — replace before going online
The current images in `images/` are **copyrighted works by other artists** used only as placeholders while building:
- 8 paintings by **Florian Monfrini** (florianmonfrini.com)
- "Plush", a sculpture by **Yoni Alter** (riseart.com)

They must be replaced with Mom's own painting photos before the site is shown publicly.

## Adding the real paintings
All artworks live in the `ARTWORKS` array near the top of the `<script>` in `index.html`:

```js
{ id: 1, title: "Viso", price: 900, w: 60, h: 76, sold: false,
  image: "images/viso.png",
  desc: "Oil on canvas. ..." },
```

1. Each painting uses two photos: `image:` — the display shot as photographed on the wall (shown on the front page, shop grid, and detail view), and `room:` — the same photo **cropped to the canvas/frame edge**, used for the room preview (a wall margin would show as a halo there). If you only have one photo, point both fields at it.
2. Drop the files in `images/` (cropped ones in `images/room/`).
3. Set `w` / `h` to the real canvas size **in centimetres** — the room preview uses them for true-to-scale display. Keep the w:h ratio close to the photo's ratio so nothing distorts.
4. Set `sold: true` to mark a painting as sold (visible but not buyable).
5. Replace `hello@example.com` (appears twice) with the real contact email.

## Room photos
The room previews use real interior photos in `rooms/` (Unsplash license). `ROOM_GROUPS` contains 4 room categories with 3 straight-on examples per category. Each example is calibrated with:
- `wallWidthCm` — how many real-world cm the photo's width spans at the wall (sets the painting's scale)
- `cx` — horizontal centre of the painting (% of stage width)
- `bottomY` — where the painting's bottom edge sits (% of stage height), just above the furniture
- `posY` — vertical band shown when the photo is taller than the 3:2 stage

To add a room: drop a photo in `rooms/`, add an example to a group in `ROOM_GROUPS`, estimate `wallWidthCm` from furniture of known size (sofa ≈ 200 cm, bathtub ≈ 170 cm), and eyeball `cx` / `bottomY`. Keep three examples per group so the controls remain balanced.
