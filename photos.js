/* ==========================================================
   YOUR PHOTO LIST: the only file you need to edit to add prints.

   1. Put the image file in the matching folder:
        images/small/   -> Small prints  (6 × 8 in photo, 8 × 10 in mount)
        images/large/   -> Large prints  (8 × 10 in photo, 10 × 12 in mount)
        images/framed/  -> Framed prints (photos of your real framed pieces)
   2. Add one line to the matching list below.

   Small and large: upload the plain photo. The white mount is added
   automatically. Framed: upload your photo of the framed piece.

   Each line:  { file: 'name.webp', title: 'Title', edition: 'Edition of 10' },
   - edition is optional; it falls back to the group default below.
   - format is optional; add it to describe a single piece, e.g.
     format: 'Oak frame · 40 × 50 cm'
   - orientation is optional: add  orientation: 'landscape'  for wide photos
     (leave it out for portrait). The mount rotates to match.
     Small landscape = 8 × 6 in photo (4:3). Large landscape = 10 × 8 in (5:4).
   - Framed photos are shown uncropped: portrait 2:3, landscape 3:2.
   - price is optional per photo (falls back to the group price), e.g.
     price: '£60'. Write it exactly as you want it shown.
   - stock: false marks a photo as out of stock. The site then shows
     "Out of stock · enquire if desired". Leave it out when in stock.
   Keep the commas and quotes exactly as in the examples.
   ========================================================== */

const PHOTOS = {

  small: {
    label: 'Small',
    folder: 'images/small/',
    format: '6 × 8 in print · 8 × 10 in mount',
    edition: 'Edition of 10',
    price: '£45',
    items: [
      { file: 'small-1.webp', title: 'Still Water' },
      { file: 'small-2.webp', title: 'Salt Flat', orientation: 'landscape', stock: false },
      // { file: 'your-photo.webp', title: 'Your Title', orientation: 'landscape' },
    ]
  },

  large: {
    label: 'Large',
    folder: 'images/large/',
    format: '8 × 10 in print · 10 × 12 in mount',
    edition: 'Edition of 8',
    price: '£75',
    items: [
      { file: 'large-1.webp', title: 'Low Tide, Morning' },
      { file: 'large-2.webp', title: 'Fog Line', orientation: 'landscape' },
      // { file: 'your-photo.webp', title: 'Your Title' },
    ]
  },

  framed: {
    label: 'Framed, unique',
    folder: 'images/framed/',
    format: 'Framed original print',
    edition: 'Unique, one of one',
    price: '£150',
    items: [
      { file: 'framed-1.webp', title: 'Evening Field', price: '£180' },
      { file: 'framed-2.webp', title: 'Ember Dunes', orientation: 'landscape', price: '£220' },
      // { file: 'your-photo.webp', title: 'Your Title', format: 'Oak frame · 40 × 50 cm' },
    ]
  }

};
