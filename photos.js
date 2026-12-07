/* ==========================================================
   YOUR PHOTO LIST: the only file you need to edit to add prints.

   1. Put the image file in the matching folder:
        Small Photos/   -> Small prints  (6 × 8 in photo, 8 × 10 in mount)
        Large Photos/   -> Large prints  (8 × 10 in photo, 10 × 12 in mount)
        Framed Photos/  -> Framed prints (photos of your real framed pieces)
   2. Add one line to the matching list below.

   Small and large: upload the plain photo. The white mount is added
   automatically. Framed: upload your photo of the framed piece.

   Each line:  { file: 'name.jpg', title: 'Title' },
   - file must match the uploaded filename exactly (capitals, spaces, extension).
   - price is optional per photo (falls back to the group price), e.g.
     price: '£20'. Write it exactly as you want it shown.
   - stock: false marks a photo as out of stock. The site then shows
     "Currently out of Stock · Reach out for Availability". Leave it out when in stock.
   - orientation: 'landscape' for wide photos (leave out for portrait).
     Small landscape = 8 × 6 in photo (4:3). Large landscape = 10 × 8 in (5:4).
     Framed photos are shown uncropped: portrait 2:3, landscape 3:2.
   - format is optional; it describes a single piece. Framed lines use it for
     the outer frame size and stock code.
   - edition is optional; leave it out if you don't want one shown.
   Keep the commas and quotes exactly as in the examples.
   ========================================================== */

const PHOTOS = {

  small: {
    label: 'Small',
    folder: 'Small Photos/',
    format: '6 × 8 in print · 8 × 10 in mount',
    edition: '',
    price: '£15',
    items: [
      { file: 'Baboon-Small.jpg', title: 'Baboon' },
      { file: 'Barn Owel Left-Small.jpg', title: 'Barn Owl Left' },
      { file: 'Barn Owl Right-Small.jpg', title: 'Barn Owl Right', stock: false },
      { file: 'Bearded Tit F-Small.jpg', title: 'Bearded Tit Female' },
      { file: 'Bearded Tit Gold M-Small.jpg', title: 'Bearded Tit Male Gold' },
      { file: 'Bearded Tit Silver M-Small.jpg', title: 'Bearded Tit Male Silver' },
      { file: 'Bee-Small.jpg', title: 'Bee', orientation: 'landscape' },
      { file: 'Blue Tit Blue-Small.jpg', title: 'Blue Tit Blue' },
      { file: 'Blue Tit Green-Small.jpg', title: 'Blue Tit Green' },
      { file: 'Curvey Seal-Small.jpg', title: 'Curvy Seal', orientation: 'landscape' },
      { file: 'Dramatic Squirrel-Small.jpg', title: 'Dramatic Squirrel', orientation: 'landscape' },
      { file: 'Fox Cub-Small.jpg', title: 'Fox Cub' },
      { file: 'Golden Deer-Small.jpg', title: 'Golden Deer', orientation: 'landscape' },
      { file: 'Highland Cow F-Small.jpg', title: 'Highland Cow Female', orientation: 'landscape' },
      { file: 'Highland Cow Gold M-Small.jpg', title: 'Highland Cow Male Gold', stock: false },
      { file: 'Hummingbird-Small.jpg', title: 'Hummingbird', orientation: 'landscape' },
      { file: 'Kingfisher-Small.jpg', title: 'Kingfisher', orientation: 'landscape' },
      { file: 'Kung Fu Squirrel-Small.jpg', title: 'Kung Fu Squirrel' },
      { file: 'Log Squirrel-Small.jpg', title: 'Log Squirrel', orientation: 'landscape' },
      { file: 'Nibble Squirrel-Small.jpg', title: 'Nibble Squirrel' },
      { file: 'Pheasant-Small.jpg', title: 'Pheasant' },
      { file: 'Puffin Black Portrait-Small.jpg', title: 'Puffin Black Portrait', orientation: 'landscape' },
      { file: 'Puffin Green Portrain-Small.jpg', title: 'Puffin Green Portrait' },
      { file: 'Puffin Pastel Left-Small.jpg', title: 'Puffin Pastel Left', orientation: 'landscape' },
      { file: 'Puffin Portrait-Small.jpg', title: 'Puffin Portrait' },
      { file: 'Puffin Right Portraint-Small.jpg', title: 'Puffin Right Portrait', orientation: 'landscape' },
      { file: 'Red Deer Stag-Small.jpg', title: 'Red Deer Stag' },
      { file: 'Robin-Small.jpg', title: 'Robin' },
      { file: 'Stone Chat-Small.jpg', title: 'Stone Chat' },
      { file: 'Symmetrical Deer-Small.jpg', title: 'Symmetrical Deer' },
      { file: 'Triple Fox-Small.jpg', title: 'Triple Fox' },
      { file: 'Zebra Calf-Small.jpg', title: 'Zebra Calf' },
    ]
  },

  large: {
    label: 'Large',
    folder: 'Large Photos/',
    format: '8 × 10 in print · 10 × 12 in mount',
    edition: '',
    price: '£20',
    items: [
      { file: 'Barn Owl Left-Large.jpg', title: 'Barn Owl Left', stock: false },
      { file: 'Barn Owl Right-Large.jpg', title: 'Barn Owl Right', stock: false },
      { file: 'Bearded Tit F-Large.jpg', title: 'Bearded Tit Female' },
      { file: 'Bearded Tit Gold M-Large.jpg', title: 'Bearded Tit Male Gold' },
      { file: 'Bearded Tit Silver M-Large.jpg', title: 'Bearded Tit Male Silver' },
      { file: 'Bee-Large.jpg', title: 'Bee', orientation: 'landscape' },
      { file: 'Blue Tit Blue-Large.jpg', title: 'Blue Tit Blue' },
      { file: 'Curvy Seal-Large.jpg', title: 'Curvy Seal', orientation: 'landscape' },
      { file: 'Dramatic Squirrel-Large.jpg', title: 'Dramatic Squirrel', orientation: 'landscape' },
      { file: 'Fox Cub-Large.jpg', title: 'Fox Cub' },
      { file: 'Highland Cow F-Large.jpg', title: 'Highland Cow Female', orientation: 'landscape' },
      { file: 'Highland Cow Gold M-Large.jpg', title: 'Highland Cow Male Gold', stock: false },
      { file: 'Hummingbird-Large.jpg', title: 'Hummingbird', orientation: 'landscape' },
      { file: 'Kingfisher-Large.jpg', title: 'Kingfisher', orientation: 'landscape' },
      { file: 'Log Squirrel-Large.jpg', title: 'Log Squirrel', orientation: 'landscape' },
      { file: 'Nibble Squirrel-Large.jpg', title: 'Nibble Squirrel', stock: false },
      { file: 'Pheasant-Large.jpg', title: 'Pheasant' },
      { file: 'Puffin Pastel Right-Large.jpg', title: 'Puffin Pastel Right', orientation: 'landscape' },
      { file: 'Puffin Portrait Black-Large.jpg', title: 'Puffin Black Portrait', orientation: 'landscape' },
      { file: 'Puffin Portrait Green-Large.jpg', title: 'Puffin Green Portrait' },
      { file: 'Puffin Portrait-Large.jpg', title: 'Puffin Portrait' },
      { file: 'Red Deer Stag-Large.jpg', title: 'Red Deer Stag', stock: false },
      { file: 'Robin-Large.jpg', title: 'Robin' },
      { file: 'Symmetrical Deer-Large.jpg', title: 'Symmetrical Deer' },
      { file: 'Triple Fox-Large.jpg', title: 'Triple Fox' },
    ]
  },

  framed: {
    label: 'Framed, unique',
    folder: 'Framed Photos/',
    format: 'Framed original print',
    edition: 'Unique, one of one',
    items: [
      { file: 'Bearded Tit-VR29.jpg', title: 'Bearded Tit', format: 'Outer frame 10.75 × 5.75 in · Code VR29', price: '£20', orientation: 'landscape' },
      { file: 'Bearded Tit-VR37.jpg', title: 'Bearded Tit', format: 'Outer frame 13 × 11 in · Code VR37', price: '£35', orientation: 'landscape' },
      { file: 'Blue Tit-VR28.jpg', title: 'Blue Tit', format: 'Outer frame 9.5 × 7.5 in · Code VR28', price: '£30', orientation: 'landscape' },
      { file: 'Blue Tit-VR40.jpg', title: 'Blue Tit', format: 'Outer frame 25.3 × 19.5 in · Code VR40', price: '£70', orientation: 'landscape' },
      { file: 'Curve Seal-MR1.jpg', title: 'Curvy Seal', format: 'Outer frame 6.5 × 4.5 in · Code MR1', price: '£15', orientation: 'landscape' },
      { file: 'Fox Cub-VR12.jpg', title: 'Fox Cub', format: 'Outer frame 15.75 × 12.75 in · Code VR12', price: '£50', orientation: 'landscape' },
      { file: 'Fox Cub-VR20.jpg', title: 'Fox Cub', format: 'Outer frame 14.5 × 11 in · Code VR20', price: '£30', orientation: 'landscape' },
      { file: 'Fox Cub-VR21.jpg', title: 'Fox Cub', format: 'Outer frame 7.5 × 6.5 in · Code VR21', price: '£20', orientation: 'landscape' },
      { file: 'Fox Cub-VR33.jpg', title: 'Fox Cub', format: 'Outer frame 13.5 × 11.5 in · Code VR33', price: '£35', orientation: 'landscape' },
      { file: 'Hummingbird-VR5.jpg', title: 'Hummingbird', format: 'Outer frame 18 × 16 in · Code VR5', price: '£40', orientation: 'landscape' },
      { file: 'Hummingbird-VR44.jpg', title: 'Hummingbird', format: 'Outer frame 11.75 × 10 in · Code VR44', price: '£30', orientation: 'landscape' },
      { file: 'Kingfisher-VR43.jpg', title: 'Kingfisher', format: 'Outer frame 13 × 11 in · Code VR43', price: '£35', orientation: 'landscape' },
      { file: 'Puffin Black-VR34.jpg', title: 'Puffin Black', format: 'Outer frame 13.25 × 11.25 in · Code VR34', price: '£35', orientation: 'landscape' },
      { file: 'Puffin Right-VR38.jpg', title: 'Puffin Right', format: 'Outer frame 11.5 × 9.5 in · Code VR38', price: '£30', orientation: 'landscape' },
      { file: 'Red Deer Stag-VR41.jpg', title: 'Red Deer Stag', format: 'Outer frame 25.3 × 18.3 in · Code VR41', price: '£70', orientation: 'landscape' },
      { file: 'Seal-VR23.jpg', title: 'Seal', format: 'Outer frame 6.75 × 4.75 in · Code VR23', price: '£15', orientation: 'landscape' },
      { file: 'Squirrel Sign-VR47.jpg', title: 'Red Squirrel Sign', format: 'Outer frame 19.75 × 12.5 in · Code VR47', price: '£45', orientation: 'landscape' },
      { file: 'Squirrel-VR42.jpg', title: 'Red Squirrel', format: 'Outer frame 18.25 × 15.75 in · Code VR42', price: '£45', orientation: 'landscape' },
      { file: 'Symmetrical Deer -VS4.jpg', title: 'Symmetrical Deer', format: 'Outer frame 16.5 × 16.5 in · Code VS4', price: '£55', orientation: 'landscape' },
      { file: 'Triple Fox-VR13.jpg', title: 'Triple Fox', format: 'Outer frame 15.75 × 12.75 in · Code VR13', price: '£50', orientation: 'landscape' },
    ]
  }

};
