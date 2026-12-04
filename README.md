# Nomad Shutters — Photography by SM Fardin

A small static photography gallery site for **Nomad Shutters**, my photography page. Live site (GitHub Pages, once enabled): https://fardin6490.github.io/nomad-shutters/

## What is on the site

- An about section and the photos from my work at the **NASA Space Apps Challenge Bangladesh 2024** — the team photos, the event banner, and the Global Nominee recognition for AgroVision, our team project with The Astros.
- Filter buttons (All / Team / Event / Work) and a click-to-enlarge lightbox. No build step, no JavaScript framework — plain HTML, CSS and a little JavaScript.
- Links to the full photography page on Instagram, where new work goes up first: https://www.instagram.com/nomadshutters_me

The captions say what each photo shows. The full Nomad Shutters portfolio lives on Instagram; this site is a small gallery of the photos from the NASA event, which are the photos I have here.

## How to run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Adding a photo

1. Put the image file in `photos/`.
2. Add a `<figure>` block in `index.html` inside `#gallery`, with `data-cat` set to `team`, `event` or `work`, a descriptive `alt` text, and a caption saying what the photo shows and when it was taken.

## What I learned

- Building a filterable gallery and a lightbox with plain JavaScript.
- Writing honest captions and alt text, and keeping a static site fast (all photos here are under 250 KB each).

## Find me

- Portfolio: https://fardin6490.github.io/sm_fardin/
- Instagram: https://www.instagram.com/nomadshutters_me
- GitHub: https://github.com/Fardin6490
