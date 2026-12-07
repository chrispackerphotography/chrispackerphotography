/* ==========================================================
   YOUR PHOTO LIST: the only file you need to edit to add prints.

   1. Put the image file in the matching folder:
        Small Photos/   -> Small prints  (6 Ã— 8 in photo, 8 Ã— 10 in mount)
        Large Photos/   -> Large prints  (8 Ã— 10 in photo, 10 Ã— 12 in mount)
        Framed Photos/  -> Framed prints (photos of your real framed pieces)
   2. Add one line to the matching list below.

   Small and large: upload the plain photo. The white mount is added
   automatically. Framed: upload your photo of the framed piece.

   Each line:  { file: 'name.jpg', title: 'Title' },
   - file must match the uploaded filename exactly (capitals, spaces, extension).
   - price is optional per photo (falls back to the group price), e.g.
     price: 'Â£20'. Write it exactly as you want it shown.
   - stock: false marks a photo as out of stock. The site then shows
     "Currently out of Stock Â· Reach out for Availability". Leave it out when in stock.
   - orientation: 'landscape' for wide photos (leave out for portrait).
     Small landscape = 8 Ã— 6 in photo (4:3). Large landscape = 10 Ã— 8 in (5:4).
     Framed photos are shown uncropped: portrait 2:3, landscape 3:2.
   - format is optional; it describes a single piece. Framed lines use it for
     the outer frame size and stock code.
   - popularity is optional: a number, higher = shown earlier (1-5 here).
     Photos with the same number are shuffled a little on each visit. A whole
     group can have one too (e.g. popularity: 3 on the framed group).
     Photos without one go last.
   - edition is optional; leave it out if you don't want one shown.
   Keep the commas and quotes exactly as in the examples.
   ========================================================== */

const PHOTOS = {

  small: {
    label: 'Small',
    folder: 'Small Photos/',
    format: '6 Ã— 8 in print Â· 8 Ã— 10 in mount',
    edition: '',
    price: 'Â£15',
    items: [
      { file: 'Baboon-Small.jpg', title: 'Baboon', popularity: 1 },
      { file: 'Barn Owel Left-Small.jpg', title: 'Barn Owl Left', popularity: 3 },
      { file: 'Barn Owl Right-Small.jpg', title: 'Barn Owl Right', popularity: 5, stock: false },
      { file: 'Bearded Tit F-Small.jpg', title: 'Bearded Tit Female', popularity: 1 },
      { file: 'Bearded Tit Gold M-Small.jpg', title: 'Bearded Tit Male Gold', popularity: 3 },
      { file: 'Bearded Tit Silver M-Small.jpg', title: 'Bearded Tit Male Silver', popularity: 2 },
      { file: 'Bee-Small.jpg', title: 'Bee', popularity: 5, orientation: 'landscape' },
      { file: 'Blue Tit Blue-Small.jpg', title: 'Blue Tit Blue', popularity: 5 },
      { file: 'Blue Tit Green-Small.jpg', title: 'Blue Tit Green', popularity: 3 },
      { file: 'Curvey Seal-Small.jpg', title: 'Curvy Seal', popularity: 4, orientation: 'landscape' },
      { file: 'Dramatic Squirrel-Small.jpg', title: 'Dramatic Squirrel', popularity: 4, orientation: 'landscape' },
      { file: 'Fox Cub-Small.jpg', title: 'Fox Cub', popularity: 5 },
      { file: 'Golden Deer-Small.jpg', title: 'Golden Deer', popularity: 2, orientation: 'landscape' },
      { file: 'Highland Cow F-Small.jpg', title: 'Highland Cow Female', popularity: 2, orientation: 'landscape' },
      { file: 'Highland Cow Gold M-Small.jpg', title: 'Highland Cow Male Gold', popularity: 4, stock: false },
      { file: 'Hummingbird-Small.jpg', title: 'Hummingbird', popularity: 1, orientation: 'landscape' },
      { file: 'Kingfisher-Small.jpg', title: 'Kingfisher', popularity: 4, orientation: 'landscape' },
      { file: 'Kung Fu Squirrel-Small.jpg', title: 'Kung Fu Squirrel', popularity: 3 },
      { file: 'Log Squirrel-Small.jpg', title: 'Log Squirrel', popularity: 3, orientation: 'landscape' },
      { file: 'Nibble Squirrel-Small.jpg', title: 'Nibble Squirrel', popularity: 3 },
      { file: 'Pheasant-Small.jpg', title: 'Pheasant', popularity: 1 },
      { file: 'Puffin Black Portrait-Small.jpg', title: 'Puffin Black Portrait', popularity: 3, orientation: 'landscape' },
      { file: 'Puffin Green Portrain-Small.jpg', title: 'Puffin Green Portrait', popularity: 3 },
      { file: 'Puffin Pastel Left-Small.jpg', title: 'Puffin Pastel Left', popularity: 3, orientation: 'landscape' },
      { file: 'Puffin Portrait-Small.jpg', title: 'Puffin Portrait', popularity: 1 },
      { file: 'Puffin Right Portraint-Small.jpg', title: 'Puffin Right Portrait', popularity: 3, orientation: 'landscape' },
      { file: 'Red Deer Stag-Small.jpg', title: 'Red Deer Stag', popularity: 4 },
      { file: 'Robin-Small.jpg', title: 'Robin', popularity: 5 },
      { file: 'Stone Chat-Small.jpg', title: 'Stone Chat', popularity: 3 },
      { file: 'Symmetrical Deer-Small.jpg', title: 'Symmetrical Deer', popularity: 5 },
      { file: 'Triple Fox-Small.jpg', title: 'Triple Fox', popularity: 2 },
      { file: 'Zebra Calf-Small.jpg', title: 'Zebra Calf', popularity: 2 },
    ]
  },

  large: {
    label: 'Large',
    folder: 'Large Photos/',
    format: '8 Ã— 10 in print Â· 10 Ã— 12 in mount',
    edition: '',
    price: 'Â£20',
    items: [
      { file: 'Barn Owl Left-Large.jpg', title: 'Barn Owl Left', popularity: 1, stock: false },
      { file: 'Barn Owl Right-Large.jpg', title: 'Barn Owl Right', popularity: 2, stock: false },
      { file: 'Bearded Tit F-Large.jpg', title: 'Bearded Tit Female', popularity: 1 },
      { file: 'Bearded Tit Gold M-Large.jpg', title: 'Bearded Tit Male Gold', popularity: 3 },
      { file: 'Bearded Tit Silver M-Large.jpg', title: 'Bearded Tit Male Silver', popularity: 2 },
      { file: 'Bee-Large.jpg', title: 'Bee', popularity: 5, orientation: 'landscape' },
      { file: 'Blue Tit Blue-Large.jpg', title: 'Blue Tit Blue', popularity: 4 },
      { file: 'Curvy Seal-Large.jpg', title: 'Curvy Seal', popularity: 4, orientation: 'landscape' },
      { file: 'Dramatic Squirrel-Large.jpg', title: 'Dramatic Squirrel', popularity: 4, orientation: 'landscape' },
      { file: 'Fox Cub-Large.jpg', title: 'Fox Cub', popularity: 5 },
      { file: 'Highland Cow F-Large.jpg', title: 'Highland Cow Female', popularity: 3, orientation: 'landscape' },
      { file: 'Highland Cow Gold M-Large.jpg', title: 'Highland Cow Male Gold', popularity: 5, stock: false },
      { file: 'Hummingbird-Large.jpg', title: 'Hummingbird', popularity: 1, orientation: 'landscape' },
      { file: 'Kingfisher-Large.jpg', title: 'Kingfisher', popularity: 5, orientation: 'landscape' },
      { file: 'Log Squirrel-Large.jpg', title: 'Log Squirrel', popularity: 3, orientation: 'landscape' },
      { file: 'Nibble Squirrel-Large.jpg', title: 'Nibble Squirrel', popularity: 4, stock: false },
      { file: 'Pheasant-Large.jpg', title: 'Pheasant', popularity: 1 },
      { file: 'Puffin Pastel Right-Large.jpg', title: 'Puffin Pastel Right', popularity: 2, orientation: 'landscape' },
      { file: 'Puffin Portrait Black-Large.jpg', title: 'Puffin Black Portrait', popularity: 2, orientation: 'landscape' },
      { file: 'Puffin Portrait Green-Large.jpg', title: 'Puffin Green Portrait', popularity: 3 },
      { file: 'Puffin Portrait-Large.jpg', title: 'Puffin Portrait', popularity: 1 },
      { file: 'Red Deer Stag-Large.jpg', title: 'Red Deer Stag', popularity: 5, stock: false },
      { file: 'Robin-Large.jpg', title: 'Robin', popularity: 5 },
      { file: 'Symmetrical Deer-Large.jpg', title: 'Symmetrical Deer', popularity: 4 },
      { file: 'Triple Fox-Large.jpg', title: 'Triple Fox', popularity: 1 },
    ]
  },

  framed: {
    label: 'Framed, unique',
    folder: 'Framed Photos/',
    format: 'Framed original print',
    edition: 'Unique, one of one',
    items: [
      { file: 'Bearded Tit-VR29.jpg', title: 'Bearded Tit', format: 'Outer frame 10.75 Ã— 5.75 in Â· Code VR29', price: 'Â£20', orientation: 'landscape' },
      { file: 'Bearded Tit-VR37.jpg', title: 'Bearded Tit', format: 'Outer frame 13 Ã— 11 in Â· Code VR37', price: 'Â£35', orientation: 'landscape' },
      { file: 'Blue Tit-VR28.jpg', title: 'Blue Tit', format: 'Outer frame 9.5 Ã— 7.5 in Â· Code VR28', price: 'Â£30', orientation: 'landscape' },
      { file: 'Blue Tit-VR40.jpg', title: 'Blue Tit', format: 'Outer frame 25.3 Ã— 19.5 in Â· Code VR40', price: 'Â£70' },
      { file: 'Curve Seal-MR1.jpg', title: 'Curvy Seal', format: 'Outer frame 6.5 Ã— 4.5 in Â· Code MR1', price: 'Â£15', orientation: 'landscape' },
      { file: 'Fox Cub-VR12.jpg', title: 'Fox Cub', format: 'Outer frame 15.75 Ã— 12.75 in Â· Code VR12', price: 'Â£50', orientation: 'landscape' },
      { file: 'Fox Cub-VR20.jpg', title: 'Fox Cub', format: 'Outer frame 14.5 Ã— 11 in Â· Code VR20', price: 'Â£30', orientation: 'landscape' },
      { file: 'Fox Cub-VR21.jpg', title: 'Fox Cub', format: 'Outer frame 7.5 Ã— 6.5 in Â· Code VR21', price: 'Â£20', orientation: 'landscape' },
      { file: 'Fox Cub-VR33.jpg', title: 'Fox Cub', format: 'Outer frame 13.5 Ã— 11.5 in Â· Code VR33', price: 'Â£35', orientation: 'landscape' },
      { file: 'Hummingbird-VR5.jpg', title: 'Hummingbird', format: 'Outer frame 18 Ã— 16 in Â· Code VR5', price: 'Â£40', orientation: 'landscape' },
      { file: 'Hummingbird-VR44.jpg', title: 'Hummingbird', format: 'Outer frame 11.75 Ã— 10 in Â· Code VR44', price: 'Â£30', orientation: 'landscape' },
      { file: 'Kingfisher-VR43.jpg', title: 'Kingfisher', format: 'Outer frame 13 Ã— 11 in Â· Code VR43', price: 'Â£35', orientation: 'landscape' },
      { file: 'Puffin Black-VR34.jpg', title: 'Puffin Black', format: 'Outer frame 13.25 Ã— 11.25 in Â· Code VR34', price: 'Â£35', orientation: 'landscape' },
      { file: 'Puffin Right-VR38.jpg', title: 'Puffin Right', format: 'Outer frame 11.5 Ã— 9.5 in Â· Code VR38', price: 'Â£30', orientation: 'landscape' },
      { file: 'Red Deer Stag-VR41.jpg', title: 'Red Deer Stag', format: 'Outer frame 25.3 Ã— 18.3 in Â· Code VR41', price: 'Â£70' },
      { file: 'Seal-VR23.jpg', title: 'Seal', format: 'Outer frame 6.75 Ã— 4.75 in Â· Code VR23', price: 'Â£15', orientation: 'landscape' },
      { file: 'Squirrel Sign-VR47.jpg', title: 'Red Squirrel Sign', format: 'Outer frame 19.75 Ã— 12.5 in Â· Code VR47', price: 'Â£45', orientation: 'landscape' },
      { file: 'Squirrel-VR42.jpg', title: 'Red Squirrel', format: 'Outer frame 18.25 Ã— 15.75 in Â· Code VR42', price: 'Â£45', orientation: 'landscape' },
      { file: 'Symmetrical Deer -VS4.jpg', title: 'Symmetrical Deer', format: 'Outer frame 16.5 Ã— 16.5 in Â· Code VS4', price: 'Â£55', orientation: 'landscape' },
      { file: 'Triple Fox-VR13.jpg', title: 'Triple Fox', format: 'Outer frame 15.75 Ã— 12.75 in Â· Code VR13', price: 'Â£50', orientation: 'landscape' },
    ]
  }

};
