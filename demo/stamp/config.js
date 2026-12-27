// Edit this one file to change the business details, stamps, sizes and inks.
window.STAMP_SHOP = {
  name: "Your Stamp Shop",
  whatsapp: "",               // country code + number, digits only
  email: "",                  // where quote requests are sent
  hours: "Your opening hours",
  address: "Your shop address",
  types: [
    { id: "rubber", name: "Rubber stamp", note: "Wooden or plastic handle, used with a separate ink pad.",
      sizes: ["38 x 14", "47 x 18", "58 x 22", "R 30", "R 40"] },
    { id: "pre", name: "Pre-inked stamp", note: "Ink is held inside the stamp. Press and lift for a sharp print.",
      sizes: ["38 x 14", "58 x 22", "70 x 30", "R 38"] },
    { id: "self", name: "Self-inking stamp", note: "The plate flips onto a built-in pad after every press.",
      sizes: ["38 x 14", "47 x 18", "58 x 22", "60 x 40", "R 30", "R 40"] }
  ],                          // sizes in mm. "R 40" is a round stamp, 40 mm across
  inks: [
    { name: "Blue", hex: "#1f3fa8" }, { name: "Black", hex: "#1b1b1f" },
    { name: "Red", hex: "#c3202f" }, { name: "Green", hex: "#14693f" },
    { name: "Violet", hex: "#5b2a91" }
  ]
};
