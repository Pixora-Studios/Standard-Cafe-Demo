export const restaurant = {
  name: "Ember & Bloom",
  tagline: "Where Fire Meets Foliage",
  subTagline: "All-day dining, specialty coffee, and wood-fired plates in the heart of Bhubaneswar.",
  address: "Plot 12, Jaydev Vihar, Bhubaneswar, Odisha 751013",
  phone: "+91 96380 77241",
  email: "hello@emberandbloom.in",
  whatsapp: "919638077241",
  instagram: "@emberandbloom",
  established: "2021",
  hours: {
    weekday: "Tuesday – Friday: 8:00 AM – 11:00 PM",
    weekend: "Saturday – Sunday: 8:00 AM – 12:00 AM",
    closed: "Closed on Mondays",
  },
};

export const menuCategories = [
  {
    id: "coffee",
    label: "Specialty Coffee",
    tag: "All Day",
    items: [
      { name: "Ember Espresso", price: "₹180", desc: "Double shot over a brown sugar syrup base. Smoky, sweet, unapologetic.", tag: "Signature" },
      { name: "Bloom Cold Brew", price: "₹220", desc: "18-hour cold brew with a touch of cardamom and condensed milk.", tag: "Signature" },
      { name: "Saffron Cortado", price: "₹200", desc: "Equal parts espresso and silky saffron-infused milk.", tag: null },
      { name: "Turmeric Oat Latte", price: "₹190", desc: "Oat milk, golden turmeric, black pepper, and a honey drizzle.", tag: "Vegan" },
      { name: "Filter Coffee Tonic", price: "₹170", desc: "South Indian decoction over sparkling tonic water. Polarising. Perfect.", tag: null },
    ],
  },
  {
    id: "brunch",
    label: "Brunch Plates",
    tag: "8 AM – 3 PM",
    items: [
      { name: "Wood-Fired Shakshuka", price: "₹380", desc: "Eggs poached in a smoked tomato and harissa sauce. Served with sourdough.", tag: "Vegetarian" },
      { name: "Ember Chicken Toast", price: "₹420", desc: "Shredded wood-fired chicken, avocado cream, pickled onion on charcoal sourdough.", tag: "Bestseller" },
      { name: "Bloom Grain Bowl", price: "₹360", desc: "Quinoa, roasted sweet potato, crispy chickpeas, tahini, pomegranate.", tag: "Vegan" },
      { name: "Masala Frittata", price: "₹320", desc: "Open-faced egg bake with desi spices, cherry tomato, and fresh coriander.", tag: "Vegetarian" },
      { name: "Smoked Salmon Bagel", price: "₹480", desc: "Norwegian smoked salmon, cream cheese, capers, pickled cucumber.", tag: null },
    ],
  },
  {
    id: "dinner",
    label: "Evening Menu",
    tag: "6 PM – Close",
    items: [
      { name: "Wood-Fired Margherita", price: "₹520", desc: "San Marzano tomato, buffalo mozzarella, fresh basil. 90-second fire.", tag: null },
      { name: "Charred Lamb Chops", price: "₹890", desc: "Four French-trimmed chops, chimichurri, ember-roasted garlic mash.", tag: "Chef's Pick" },
      { name: "Truffle Mushroom Pasta", price: "₹580", desc: "Hand-rolled pappardelle, wild mushroom ragù, truffle oil, pecorino.", tag: "Vegetarian" },
      { name: "Grilled Sea Bass", price: "₹750", desc: "Whole fish, lemon-herb crust, caponata, crispy capers.", tag: null },
      { name: "The Bloom Platter", price: "₹1,200", desc: "A chef-curated board: 3 meze, flatbread, dips, house pickles. For two.", tag: "For Two" },
    ],
  },
  {
    id: "desserts",
    label: "Sweets & Desserts",
    tag: "All Day",
    items: [
      { name: "Ember Chocolate Fondant", price: "₹320", desc: "Warm dark chocolate core, gold-dusted, served with vanilla bean ice cream.", tag: "Signature" },
      { name: "Cardamom Panna Cotta", price: "₹260", desc: "Set cream with cardamom, mango coulis, edible marigold.", tag: "Vegetarian" },
      { name: "Pistachio Basque Cheesecake", price: "₹300", desc: "Burnt Basque style, pistachio cream, rose petal crumble.", tag: "Bestseller" },
      { name: "Gulab Jamun Tiramisu", price: "₹280", desc: "East-meets-West: espresso-soaked gulab jamun layered with mascarpone cream.", tag: "Signature" },
    ],
  },
];

export const testimonials = [
  {
    name: "Riya Pattnaik",
    role: "Food Blogger, Bhubaneswar",
    text: "Ember & Bloom is everything I didn't know Bhubaneswar needed. The Bloom Cold Brew alone is worth the trip. The indoor garden corner is perfect for content creation and just... breathing.",
    rating: 5,
  },
  {
    name: "Aryan Mishra",
    role: "Architect",
    text: "The space is designed with such intentionality. Dark, warm, layered — like eating inside a mood board. The wood-fired shakshuka is ridiculous in the best way.",
    rating: 5,
  },
  {
    name: "Sneha Dash",
    role: "Event Planner",
    text: "Hosted a private dinner here for 18 people. The team was seamless — the food came out perfectly timed, and the Bloom Platter had everyone talking. Will be back.",
    rating: 5,
  },
  {
    name: "Kabir Rath",
    role: "Startup Founder",
    text: "I come here every Tuesday for the Filter Coffee Tonic and to get work done. The playlist, the lighting, the quiet corner booths — it's a rare spot that makes you think clearly.",
    rating: 5,
  },
  {
    name: "Ananya Mohanty",
    role: "Interior Designer",
    text: "As someone who obsesses over spaces — Ember & Bloom is the best designed cafe in Odisha. The way they've done the bar lighting is genuinely inspiring. And the Gulab Jamun Tiramisu? Unforgettable.",
    rating: 5,
  },
  {
    name: "Priyesh Nanda",
    role: "Chef, Hyderabad",
    text: "Coming from a professional kitchen, I'm critical of food. The Charred Lamb Chops here were cooked with real restraint and confidence. Rare to find in a cafe setting.",
    rating: 5,
  },
];

export const team = [
  {
    name: "Vikram Sethi",
    role: "Executive Chef & Co-founder",
    bio: "Trained at Lavonne Bangalore and staged in kitchens in Dubai and Singapore. Vikram returned to Odisha with one obsession: fire. Every protein on the Ember & Bloom menu goes through live flame at some stage.",
  },
  {
    name: "Nandita Bose",
    role: "Head Barista & Coffee Director",
    bio: "Q-grader certified, SCA-trained. Nandita sources single-origin beans directly from Coorg and Wayanad and roasts them in-house every Thursday. She invented the Ember Espresso, now the cafe's most-ordered drink.",
  },
  {
    name: "Ritesh Pradhan",
    role: "Operations & Co-founder",
    bio: "Ritesh studied hospitality at IHM Mumbai and spent five years in five-star F&B management. At Ember & Bloom, he's responsible for making sure the experience matches the food — every time.",
  },
];

export const galleryItems = [
  { label: "The Bar", variant: "C" },
  { label: "Wood-Fire Station", variant: "A" },
  { label: "The Garden Corner", variant: "B" },
  { label: "Brunch Setup", variant: "E" },
  { label: "Private Dining", variant: "D" },
  { label: "Coffee Lab", variant: "C" },
  { label: "Dessert Counter", variant: "A" },
  { label: "Evening Ambience", variant: "D" },
  { label: "Outdoor Seating", variant: "B" },
];

export const marqueItems = [
  "Wood-Fired Cuisine",
  "Specialty Coffee",
  "All Day Dining",
  "Jaydev Vihar, Bhubaneswar",
  "Est. 2021",
  "Private Dining Available",
  "Open Tue – Sun",
  "Indoor Garden Seating",
];

export const stats = [
  { value: "3+", label: "Years Running" },
  { value: "25K+", label: "Guests Served" },
  { value: "40+", label: "Menu Items" },
  { value: "4", label: "Awards Won" },
];
