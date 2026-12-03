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

  // ---- Added from Wikipedia: List of shopping malls in Singapore ----

  { name: "Alexandra Retail Centre", area: "Alexandra", lat: 1.2739, lng: 103.8015,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Bugis+", area: "Bugis", lat: 1.3000, lng: 103.8553,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Capitol Piazza", area: "City Hall", lat: 1.2930, lng: 103.8510,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Cathay Cineleisure Orchard", area: "Orchard", lat: 1.3015, lng: 103.8365,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The Centrepoint", area: "Orchard", lat: 1.3019, lng: 103.8397,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "City Square Mall", area: "Farrer Park", lat: 1.3114, lng: 103.8566,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "CityLink Mall", area: "City Hall", lat: 1.2922, lng: 103.8545,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Chinatown Point", area: "Chinatown", lat: 1.2852, lng: 103.8449,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Clarke Quay Central", area: "Clarke Quay", lat: 1.2886, lng: 103.8466,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Duo", area: "Bugis", lat: 1.2999, lng: 103.8570,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Far East Plaza", area: "Orchard", lat: 1.3071, lng: 103.8336,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "HDB Hub", area: "Toa Payoh", lat: 1.3320, lng: 103.8485,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Holland Village Shopping Mall", area: "Holland Village", lat: 1.3103, lng: 103.7954,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Jelita Mall", area: "Bukit Timah", lat: 1.3163, lng: 103.7866,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Junction 8", area: "Bishan", lat: 1.3506, lng: 103.8487,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Liat Towers", area: "Orchard", lat: 1.3051, lng: 103.8307,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Lucky Plaza", area: "Orchard", lat: 1.3046, lng: 103.8339,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Marina Bay Link Mall", area: "Marina Bay", lat: 1.2808, lng: 103.8540,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Marina Square", area: "Marina Centre", lat: 1.2913, lng: 103.8572,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Millenia Walk", area: "Marina Centre", lat: 1.2925, lng: 103.8596,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Mustafa Centre", area: "Little India", lat: 1.3101, lng: 103.8553,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Orchard Central", area: "Orchard", lat: 1.3006, lng: 103.8399,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Orchard Gateway", area: "Orchard", lat: 1.3006, lng: 103.8390,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Palais Renaissance", area: "Orchard", lat: 1.3067, lng: 103.8297,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "People's Park Centre", area: "Chinatown", lat: 1.2858, lng: 103.8440,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "People's Park Complex", area: "Chinatown", lat: 1.2841, lng: 103.8426,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Shaw House and Centre", area: "Orchard", lat: 1.3058, lng: 103.8315,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Sim Lim Square", area: "Bugis", lat: 1.3030, lng: 103.8530,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The South Beach", area: "City Hall", lat: 1.2950, lng: 103.8562,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Square 2", area: "Novena", lat: 1.3206, lng: 103.8442,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Tanjong Pagar Centre", area: "Tanjong Pagar", lat: 1.2770, lng: 103.8455,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Tekka Centre", area: "Little India", lat: 1.3062, lng: 103.8506,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Tiong Bahru Plaza", area: "Tiong Bahru", lat: 1.2864, lng: 103.8273,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Thomson Plaza", area: "Thomson", lat: 1.3546, lng: 103.8309,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Novena Square Shopping Mall", area: "Novena", lat: 1.3204, lng: 103.8438,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Landmark Orchard", area: "Orchard", lat: 1.3047, lng: 103.8306,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Wisma Atria", area: "Orchard", lat: 1.3037, lng: 103.8333,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Bedok Mall", area: "Bedok", lat: 1.3249, lng: 103.9292,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Century Square", area: "Tampines", lat: 1.3525, lng: 103.9438,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Changi City Point", area: "Changi", lat: 1.3343, lng: 103.9629,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Downtown East", area: "Pasir Ris", lat: 1.3773, lng: 103.9547,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Eastpoint Mall", area: "Simei", lat: 1.3424, lng: 103.9528,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Katong Shopping Centre", area: "Katong", lat: 1.3039, lng: 103.9012,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Kallang Wave Mall", area: "Kallang", lat: 1.3036, lng: 103.8728,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Leisure Park Kallang", area: "Kallang", lat: 1.3022, lng: 103.8766,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "i12 Katong", area: "Katong", lat: 1.3052, lng: 103.9050,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Our Tampines Hub", area: "Tampines", lat: 1.3531, lng: 103.9406,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Paya Lebar Quarter", area: "Paya Lebar", lat: 1.3169, lng: 103.8936,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Paya Lebar Square", area: "Paya Lebar", lat: 1.3186, lng: 103.8926,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "SingPost Centre", area: "Paya Lebar", lat: 1.3190, lng: 103.8948,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Tampines 1", area: "Tampines", lat: 1.3542, lng: 103.9451,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "White Sands", area: "Pasir Ris", lat: 1.3725, lng: 103.9497,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Pasir Ris Mall", area: "Pasir Ris", lat: 1.3737, lng: 103.9487,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "AMK Hub", area: "Ang Mo Kio", lat: 1.3694, lng: 103.8483,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Canberra Plaza", area: "Sembawang", lat: 1.4432, lng: 103.8306,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Sembawang Shopping Centre", area: "Sembawang", lat: 1.4419, lng: 103.8249,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Sun Plaza", area: "Sembawang", lat: 1.4480, lng: 103.8191,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Compass One", area: "Sengkang", lat: 1.3919, lng: 103.8950,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Heartland Mall", area: "Kovan", lat: 1.3595, lng: 103.8852,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Hougang Mall", area: "Hougang", lat: 1.3726, lng: 103.8938,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Oasis Terraces", area: "Punggol", lat: 1.4028, lng: 103.9132,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Punggol Plaza", area: "Punggol", lat: 1.3943, lng: 103.9129,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Punggol Coast Mall", area: "Punggol", lat: 1.4152, lng: 103.9090,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The Seletar Mall", area: "Sengkang", lat: 1.3917, lng: 103.8760,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Northshore Plaza I", area: "Punggol", lat: 1.4167, lng: 103.9021,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Northshore Plaza II", area: "Punggol", lat: 1.4179, lng: 103.9013,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Anchorvale Village", area: "Sengkang", lat: 1.3967, lng: 103.8884,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Sengkang Grand Mall", area: "Sengkang", lat: 1.3833, lng: 103.8922,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Hougang Village", area: "Hougang", lat: 1.3738, lng: 103.8862,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Bukit Panjang Plaza", area: "Bukit Panjang", lat: 1.3787, lng: 103.7621,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Dairy Farm Mall", area: "Bukit Panjang", lat: 1.3660, lng: 103.7751,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Fajar Shopping Centre", area: "Bukit Panjang", lat: 1.3835, lng: 103.7710,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Gek Poh Shopping Centre", area: "Jurong West", lat: 1.3493, lng: 103.6975,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Greenridge Shopping Centre", area: "Bukit Panjang", lat: 1.3853, lng: 103.7662,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Hillion Mall", area: "Bukit Panjang", lat: 1.3784, lng: 103.7633,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "IMM", area: "Jurong East", lat: 1.3346, lng: 103.7467,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Jem", area: "Jurong East", lat: 1.3333, lng: 103.7434,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Junction 10", area: "Bukit Panjang", lat: 1.3804, lng: 103.7601,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "HillV2", area: "Bukit Timah", lat: 1.3633, lng: 103.7643,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Le Quest", area: "Bukit Batok", lat: 1.3559, lng: 103.7412,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Limbang Shopping Centre", area: "Choa Chu Kang", lat: 1.3919, lng: 103.7432,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Lot 1", area: "Choa Chu Kang", lat: 1.3851, lng: 103.7450,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Pioneer Mall", area: "Jurong West", lat: 1.3417, lng: 103.6971,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Plantation Plaza", area: "Tengah", lat: 1.3575, lng: 103.7342,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Parc Point", area: "Bukit Batok", lat: 1.3607, lng: 103.7388,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Queensway Shopping Centre", area: "Queenstown", lat: 1.2875, lng: 103.8035,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The Clementi Mall", area: "Clementi", lat: 1.3150, lng: 103.7645,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The Rail Mall", area: "Bukit Timah", lat: 1.3592, lng: 103.7677,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Teck Whye Shopping Centre", area: "Choa Chu Kang", lat: 1.3808, lng: 103.7525,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "The Star Vista", area: "Buona Vista", lat: 1.3080, lng: 103.7884,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "West Coast Plaza", area: "West Coast", lat: 1.3038, lng: 103.7661,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Westgate", area: "Jurong East", lat: 1.3342, lng: 103.7429,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "West Mall", area: "Bukit Batok", lat: 1.3501, lng: 103.7493,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },

  { name: "Yew Tee Point", area: "Yew Tee", lat: 1.3971, lng: 103.7466,
    owner: "", lifts: null, liftBrand: "", liftAge: null,
    status: "Not contacted", nextStep: "", nextDate: "" },
];
