// Everything you'll need to change is in this file. Save it and redeploy.
window.SEGZAH = {
  // Orders and bookings go to this WhatsApp number (country code, no + and no 0).
  // This is Sudais's number for the demo. Change it to Segzah's before launch.
  whatsapp: "2348029510110",

  // The "Call us" button.
  phone: "+2347033769746",

  // Opening day: year-month-day. The countdown uses this.
  opens: "2026-12-31",

  // Paste the exact Google Maps link for the branch here.
  map: "https://www.google.com/maps/search/?api=1&query=Madalla+Junction+Niger+State",

  // Shows the small "Sample design" note on the Visit page. Set to false at launch.
  sample: true,

  // true shows the Book page. false hides it.
  booking: true,

  // price: a number in naira, such as 3500. Leave it as null to hide it.
  // photo: a file in the img folder. Each dish needs photo.webp and photo-small.webp.
  dishes: [
    { name: "Shawarma",    line: "Wrapped hot. Tell us how you like it.",   photo: "shawarma",    price: null },
    { name: "African",     line: "Jollof, and the dishes you grew up on.",  photo: "african",     price: null },
    { name: "Grills",      line: "Straight off the fire.",                  photo: "grills",      price: null },
    { name: "Smoothies",   line: "Or a cold juice, if you prefer.",         photo: "smoothies",   price: null },
    { name: "Cakes",       line: "For a birthday, or for no reason.",       photo: "cakes",       price: null },
    { name: "Continental", line: "Something different today.",              photo: "continental", price: null },
    { name: "Pastries",    line: "From our own bakery.",                    photo: "pastries",    price: null },
    { name: "Ice cream",   line: "Eat it before it melts.",                 photo: "icecream",    price: null },
    { name: "Popcorn",     line: "Match night needs it.",                   photo: "popcorn",     price: null }
  ]
};
