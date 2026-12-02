/* All editable content lives here. Change text or image IDs without touching the logic. */
const img = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const SLIDES = [
  { image: img("1618221195710-dd6b41faaea6", 1800), title: "Calm, light-filled living rooms", text: "Layouts, textures and furniture chosen around how your family really lives." },
  { image: img("1556911220-bff31c812dba", 1800), title: "Kitchens built for daily cooking", text: "Smart storage, durable surfaces and lighting that works from breakfast to dinner." },
  { image: img("1631679706909-1844bbd07221", 1800), title: "Bedrooms made for real rest", text: "Soft palettes, layered lighting and custom wardrobes that keep things quiet." },
  { image: img("1497366216548-37526070297c", 1800), title: "Offices people want to work in", text: "Focused, flexible workplaces that reflect your brand and lift your team." },
  { image: img("1600585154340-be6161a56a0c", 1800), title: "Complete homes, handed over ready", text: "From the first sketch to the final cushion, one team looks after everything." }
];

const STATS = [
  { value: 12, suffix: "+", label: "Years of practice" },
  { value: 340, suffix: "+", label: "Projects delivered" },
  { value: 98, suffix: "%", label: "Client referrals" }
];

const SERVICES = [
  { icon: "fa-couch", title: "Residential design", image: img("1586023492125-27b2c045efd7", 800), text: "Complete interiors for apartments, villas and independent homes.", points: ["Concept and mood boards", "Furniture and decor sourcing", "Final styling and handover"] },
  { icon: "fa-building", title: "Commercial spaces", image: img("1524758631624-e2822e304c36", 800), text: "Offices, clinics, cafes and showrooms planned for flow and brand.", points: ["Brand-led layouts", "Acoustic and lighting planning", "Phased, low-disruption fit-out"] },
  { icon: "fa-utensils", title: "Modular kitchens", image: img("1556911220-bff31c812dba", 800), text: "Custom kitchens and wardrobes with hardware and finishes built to last.", points: ["Ergonomic work triangle", "Soft-close premium hardware", "Moisture-resistant materials"] },
  { icon: "fa-lightbulb", title: "Lighting design", image: img("1505691938895-1758d7feb511", 800), text: "Layered lighting that makes every room feel right at any hour.", points: ["Ambient, task and accent layers", "Smart dimming and scenes", "Energy-efficient fixtures"] },
  { icon: "fa-ruler-combined", title: "Space planning", image: img("1493663284031-b7e3aefcae8e", 800), text: "Furniture layouts and 3D views so you see the result before we build.", points: ["Measured floor plans", "Photo-realistic 3D renders", "Storage and circulation review"] },
  { icon: "fa-screwdriver-wrench", title: "Turnkey execution", image: img("1600607687939-ce8a6c25118c", 800), text: "Carpentry, electrical and finishing managed by our own site team.", points: ["Single point of contact", "Weekly progress reports", "Quality checks at every stage"] }
];

const WHY = [
  { icon: "fa-tags", title: "Clear, fixed pricing", text: "You get an itemised quote before work starts, and no surprise additions on site." },
  { icon: "fa-people-carry-box", title: "Our own site team", text: "Carpenters, electricians and painters who work with us full time, so quality stays consistent." },
  { icon: "fa-cube", title: "See it in 3D first", text: "Realistic renders let you walk through your space and change things before building." },
  { icon: "fa-shield-heart", title: "One-year service promise", text: "If something needs fixing after handover, we come back and take care of it." }
];

const PROJECTS = [
  { title: "Marina Residence", category: "Living", meta: "3 BHK apartment, 1,650 sq ft", image: img("1618221195710-dd6b41faaea6", 800) },
  { title: "Willow Suite", category: "Bedroom", meta: "Master bedroom with walk-in wardrobe", image: img("1631679706909-1844bbd07221", 800) },
  { title: "Copper Kitchen", category: "Kitchen", meta: "L-shaped modular kitchen", image: img("1556911220-bff31c812dba", 800) },
  { title: "Studio Hive", category: "Office", meta: "Creative agency, 40 seats", image: img("1497366216548-37526070297c", 800) },
  { title: "Garden Villa", category: "Living", meta: "Villa exterior and landscaped garden", image: img("1600596542815-ffad4c1539a9", 800) },
  { title: "Linen Retreat", category: "Bedroom", meta: "Guest bedroom, neutral palette", image: img("1615874959474-d609969a20ed", 800) },
  { title: "Slate and Steel", category: "Kitchen", meta: "Island kitchen with breakfast bar", image: img("1556912172-45b7abe8b7e1", 800) },
  { title: "Atlas Workspace", category: "Office", meta: "Consulting firm, reception and cabins", image: img("1524758631624-e2822e304c36", 800) },
  { title: "Sunroom Lounge", category: "Living", meta: "Family room with reading nook", image: img("1522708323590-d24dbb6b0267", 800) }
];

const STEPS = [
  { icon: "fa-comments", title: "Consultation", text: "We visit the site, listen to your needs and agree budget and timeline." },
  { icon: "fa-palette", title: "Concept", text: "Mood boards and material samples that show the look and feel." },
  { icon: "fa-cube", title: "3D design", text: "Layouts and realistic renders you can review and change." },
  { icon: "fa-hammer", title: "Execution", text: "Our team builds, installs and supervises every detail on site." },
  { icon: "fa-key", title: "Handover", text: "Final styling, a walkthrough and a one-year service promise." }
];

const TESTIMONIALS = [
  { quote: "They understood our budget and still delivered a home that feels far more expensive than it was. Handover was on the promised date.", name: "Priya Karthik", role: "Apartment owner", project: "Marina Residence" },
  { quote: "Our clinic now photographs beautifully and patients mention how calm it feels. The team was organised from day one.", name: "Dr. Meera Raman", role: "Clinic owner", project: "Atlas Workspace" },
  { quote: "Clear pricing, weekly updates and no surprises on site. I would hire them again for our next office.", name: "Arjun Natarajan", role: "Startup founder", project: "Studio Hive" },
  { quote: "The 3D views helped us change the kitchen layout before anything was built. That alone saved us a lot of money.", name: "Lakshmi Sundaram", role: "Homeowner", project: "Copper Kitchen" },
  { quote: "Our parents' bedroom is now their favourite room in the house. Every small detail was thought through.", name: "Vignesh Kumar", role: "Villa owner", project: "Willow Suite" },
  { quote: "Professional, punctual and genuinely creative. Even after handover they fixed a small issue within two days.", name: "Farhana Ali", role: "Cafe owner", project: "Garden Villa" }
];

const FAQS = [
  { q: "How long does a typical project take?", a: "A full 2 or 3 BHK home usually takes 45 to 75 days from design approval. Kitchens and single rooms take 3 to 5 weeks." },
  { q: "Do you offer a free consultation?", a: "Yes. The first site visit and discussion are free, and we share a rough budget range at the end of it." },
  { q: "Can I use my own furniture and decor?", a: "Of course. We plan around pieces you already love and source the rest to match." },
  { q: "How is the cost calculated?", a: "You get an itemised quote covering design, materials and labour. The price is agreed before work begins." },
  { q: "Do you work outside Madurai?", a: "Yes, we take projects across Tamil Nadu. For other states we can design remotely and supervise through local partners." }
];

/* Contact form: create a free form at formspree.io and paste the endpoint here. */
const FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxxx"
