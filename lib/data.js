export const site = { phone: '+91 90000 00000', whatsapp: '919000000000', email: 'sales@example.com', address: 'Your address, India' };

export const categories = [
  { slug: 'office', img: '/images/office.jpg', name: 'Office furniture', intro: 'Chairs, desks and tables for teams of ten or a thousand.', color: '#cfdde6' },
  { slug: 'restaurant-cafe', img: '/images/restaurant.jpg', name: 'Restaurant and café', intro: 'Seating and tables that handle busy service and daily cleaning.', color: '#f1d9c4' },
  { slug: 'plastic-chairs', img: '/images/bluecafe.jpg', name: 'Plastic chairs in bulk', intro: 'Stackable chairs for events, canteens, halls and dealers.', color: '#f8e4a6' },
  { slug: 'school-institution', img: '/images/canteen.jpg', name: 'School and institution', intro: 'Sturdy furniture for classrooms, libraries and hostels.', color: '#cfe3d2' },
];

const make = (category, rows) => rows.map(([name, detail, moq]) => ({ id: name.toLowerCase().replaceAll(' ', '-'), category, name, detail, moq }));
export const products = [
  ...make('office', [['Mesh task chair', 'Breathable back, height adjust', 20], ['Linear workstation', 'Modular desk with cable tray', 10], ['Meeting table', 'Seats 6 to 12', 2]]),
  ...make('restaurant-cafe', [['Café shell chair', 'Moulded seat, metal legs', 24], ['Round bistro table', 'Compact two-seater top', 10], ['Bar stool', 'Footrest, indoor use', 12]]),
  ...make('plastic-chairs', [['Armless stacking chair', 'Light and easy to store', 100], ['Arm chair', 'Wide seat with armrests', 100], ['Plastic stool', 'Compact, anti-slip feet', 200]]),
  ...make('school-institution', [['Student desk and bench', 'Two-seater, steel frame', 30], ['Classroom chair', 'Rounded edges', 50], ['Library table', 'Six-seater reading table', 5]]),
];

export const posts = [
  { slug: 'choosing-cafe-chairs', img: '/images/bistro.jpg', title: 'How to choose chairs for a café', excerpt: 'Comfort, cleaning and floor space, in that order.', body: ['Start with how long guests sit. Quick-service counters can use firmer seats, while dine-in cafés need back support.', 'Pick surfaces that wipe clean, and check that legs will not scratch your flooring. Order a sample and use it for a week before buying in bulk.'] },
  { slug: 'bulk-plastic-chair-checklist', img: '/images/bluecafe.jpg', title: 'A checklist before buying plastic chairs in bulk', excerpt: 'What to confirm with any supplier before paying.', body: ['Ask for a sample and check leg stability, stacking fit and finish. Confirm the load rating and material in writing.', 'Agree on colour, delivery date, freight charges, GST and how damaged pieces are replaced.'] },
  { slug: 'classroom-furniture-planning', img: '/images/canteen.jpg', title: 'Planning furniture for a new classroom', excerpt: 'Size by age group and leave room to move.', body: ['Match seat and desk height to the age group using the classroom, not one size for the whole school.', 'Plan aisles first, then count desks. Rounded edges and steel frames reduce upkeep.'] },
];

const shots = ['/images/office.jpg', '/images/office.jpg', '/images/cabin.jpg', '/images/bistro.jpg', '/images/restaurant.jpg', '/images/bistro.jpg', '/images/bluecafe.jpg', '/images/restaurant.jpg', '/images/canteen.jpg', '/images/courtyard.jpg', '/images/canteen.jpg', '/images/courtyard.jpg'];
products.forEach((p, i) => { p.img = shots[i]; });

export const img = (n) => `/images/${n}.jpg`;
['s-office', 's-resto', 'bluecafe', 's-class'].forEach((n, i) => { categories[i].img = img(n); });
['s-office', 's-meet', 'cabin', 's-bistro', 's-cafe', 'bistro', 'bluecafe', 's-chairs', 's-hall', 's-desks', 's-class', 's-school'].forEach((n, i) => { products[i].img = img(n); });

export const collections = [
  { name: 'Executive cabin', img: img('cabin'), href: '/categories/office', text: 'Desks, lounge chairs and storage for leadership spaces.' },
  { name: 'Open workspace', img: img('office'), href: '/categories/office', text: 'Workstations and task seating for growing teams.' },
  { name: 'Outdoor lounge', img: img('lounge'), href: '/categories/restaurant-cafe', text: 'Relaxed seating for patios and terraces.' },
  { name: 'Café colours', img: img('bistro'), href: '/categories/restaurant-cafe', text: 'Bright shell chairs and compact tables.' },
  { name: 'Canteen and hall', img: img('canteen'), href: '/categories/plastic-chairs', text: 'Stackable chairs for high footfall.' },
  { name: 'Learning spaces', img: img('s-school'), href: '/categories/school-institution', text: 'Classroom and library furniture.' },
];
