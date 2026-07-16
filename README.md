# Arabic Wedding Invitation

This is a standalone Arabic wedding invitation. No installation or framework is required.

## Change the details

Open `js/site-config.js` in any text editor. Change the couple's names, date, story, venue, Google Maps link, and schedule. Keep `eventDate` in ISO format, for example `2027-05-14T18:00:00+03:00`.

## Replace the media

Replace files while keeping these exact filenames:

- Main image: `assets/images/hero-frame.png`
- Venue drawing: `assets/images/venue-sketch.png`
- Gallery: `assets/images/gallery-1.jpg` through `gallery-4.jpg`
- Music: `assets/audio/background-music.mp3`
- Opening video: `assets/video/opening.mp4`

For best results, use a portrait or tall hero image, similarly sized JPG gallery images, an MP3 track, and a short compressed MP4 video. Browsers require the visitor's first click before music can begin.

## Preview

You can open `index.html` directly. For the most reliable preview, run a basic local web server from this folder, such as `python -m http.server 8000`, then visit `http://localhost:8000`.

Upload the complete folder to any static website host. Do not omit the `assets`, `css`, or `js` folders.
