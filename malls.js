// =====================================================================
//  MALL LIFT TRACKER — DATA FILE
//  This is the only file you need to edit to update your data.
//
//  Each mall is one block between { and }. Rules:
//   - Keep text inside "double quotes".
//   - Keep the comma after each value and after each closing }.
//   - status must be exactly one of:
//       "Not contacted", "Contacted", "Meeting", "Proposal", "Won", "Lost"
//   - nextDate format: "YYYY-MM-DD"  (e.g. "2026-12-15"), or "" if none.
//   - lifts and liftAge are numbers (no quotes), or null if unknown.
//   - lat / lng are the map position (find them by right-clicking
//     the mall in Google Maps — the first number is lat, second is lng).
//
//  To add a mall: copy one whole block { ... }, paste it, change the values.
// =====================================================================

const MALLS = [
  { name: "ION Orchard", area: "Orchard", lat: 1.3040, lng: 103.8318,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Ngee Ann City", area: "Orchard", lat: 1.3024, lng: 103.8343,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Paragon", area: "Orchard", lat: 1.3039, lng: 103.8357,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "313@somerset", area: "Orchard", lat: 1.3010, lng: 103.8384,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Plaza Singapura", area: "Dhoby Ghaut", lat: 1.3006, lng: 103.8452,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Bugis Junction", area: "Bugis", lat: 1.2995, lng: 103.8556,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Raffles City", area: "City Hall", lat: 1.2937, lng: 103.8532,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Funan", area: "City Hall", lat: 1.2913, lng: 103.8500,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Suntec City", area: "Marina Centre", lat: 1.2950, lng: 103.8590,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The Shoppes at Marina Bay Sands", area: "Marina Bay", lat: 1.2838, lng: 103.8591,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "VivoCity", area: "HarbourFront", lat: 1.2644, lng: 103.8222,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Great World", area: "River Valley", lat: 1.2935, lng: 103.8317,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Jewel Changi Airport", area: "Changi", lat: 1.3602, lng: 103.9898,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Tampines Mall", area: "Tampines", lat: 1.3526, lng: 103.9447,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Parkway Parade", area: "Marine Parade", lat: 1.3016, lng: 103.9050,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "NEX", area: "Serangoon", lat: 1.3507, lng: 103.8723,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Waterway Point", area: "Punggol", lat: 1.4065, lng: 103.9022,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Northpoint City", area: "Yishun", lat: 1.4294, lng: 103.8358,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Causeway Point", area: "Woodlands", lat: 1.4361, lng: 103.7860,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Jurong Point", area: "Boon Lay", lat: 1.3397, lng: 103.7066,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },
];
