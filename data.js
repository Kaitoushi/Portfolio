// This file is the "table of contents" for the whole site.
// Every time you add a new month, or add photos/letters to an existing
// month, update this file so the site knows the files exist.
//
// id     -> must match the folder name exactly (e.g. "2026-09" matches
//           the folders photos/2026-09 and letters/2026-09)
// label  -> what's shown on the site (e.g. "September 2026")
// photos -> just the filenames (must already be inside photos/<id>/)
// letters-> just the filenames of .txt files (must already be inside letters/<id>/)

const MONTHS = [
  {
    id: "2026-09",
    label: "September 2026",
    photos: ["Photo_1.jpg", "Photo_2.jpg", "Unknown-17.jpg", "Unknown-18.jpg","Unknown-19.jpg"],
    letters: [
      "welcome.txt", "september42026.txt", "sept62026.txt", "september92026.txt", "september212026.txt"
    ]
  },
  {
    id: "2026-10",
    label: "October 2026",
    photos: ["IMG_3620.JPG", "IMG_3621.JPG", "IMG_3622.JPG"],
    letters: []
  },
  {
    id: "2026-11",
    label: "November 2026",
    photos: ["IMG_3625.JPG", "IMG_3626.JPG", "IMG_3627.JPG", "IMG_3628.JPG", "IMG_3629.JPG", "IMG_3630.JPG","IMG_3631.JPG", "IMG_3632.JPG", "IMG_3633.JPG","IMG_3634.JPG", "IMG_3635.JPG", "IMG_3636.JPG"],
    letters: []
  },
  {
    id: "2026-12",
    label: "December 2026",
    photos: [],
    letters: []
  },

  // Add new months like this:
  // {
  //   id: "2026-11",
  //   label: "November 2026",
  //   photos: ["photo1.jpg", "photo2.jpg"],
  //   letters: ["letter1.txt"]
  // },
];