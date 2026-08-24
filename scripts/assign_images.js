const fs = require('fs');
const path = require('path');

// Curated wedding-related Unsplash photo URLs by category
// Using real Unsplash photo IDs that are wedding-themed
const CATEGORY_IMAGES = {
  'wedding-planner-book': [
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    'https://images.unsplash.com/photo-1524642176526-e62445d6bbd8?w=800&q=80',
    'https://images.unsplash.com/photo-1511285565822-3a1c3e3e3e3e?w=800&q=80',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800&q=80',
    'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800&q=80',
  ],
  'checklist': [
    'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
    'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80',
    'https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800&q=80',
    'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800&q=80',
    'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
  ],
  'budget-planner': [
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80',
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    'https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800&q=80',
    'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800&q=80',
    'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&q=80',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
  ],
  'ceremony': [
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1511285565822-3a1c3e3e3e3e?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
  ],
  'guest-book': [
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    'https://images.unsplash.com/photo-1524642176526-e62445d6bbd8?w=800&q=80',
    'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800&q=80',
    'https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800&q=80',
    'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    'https://images.unsplash.com/photo-1524642176526-e62445d6bbd8?w=800&q=80',
    'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&q=80',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
  ],
  'welcome-sign': [
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
  ],
  'table-numbers': [
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=800&q=80',
    'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
  ],
  'bridesmaid-gifts': [
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
  ],
  'bride-accessories': [
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80',
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80',
  ],
  'reception': [
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
  ],
  'decoration': [
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
    'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
  ],
  'photo-props': [
    'https://images.unsplash.com/photo-1511285565822-3a1c3e3e3e3e?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
    'https://images.unsplash.com/photo-1511285565822-3a1c3e3e3e3e?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
  ],
};

// General wedding images for variety
const WEDDING_IMAGES = [
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
  'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
  'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=800&q=80',
  'https://images.unsplash.com/photo-1460978897437-ef6c5c0c4d1b?w=800&q=80',
  'https://images.unsplash.com/photo-1511285565822-3a1c3e3e3e3e?w=800&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
  'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
  'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&q=80',
  'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80',
  'https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=800&q=80',
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
  'https://images.unsplash.com/photo-1524642176526-e62445d6bbd8?w=800&q=80',
  'https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800&q=80',
  'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800&q=80',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
  'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80',
];

const products = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'products.json'), 'utf8'));

let updated = 0;
products.forEach((product, idx) => {
  const catImages = CATEGORY_IMAGES[product.category] || WEDDING_IMAGES;
  // Assign 3 images per product, cycling through category images with offset
  const offset = idx % catImages.length;
  product.images = [
    catImages[offset % catImages.length],
    catImages[(offset + 1) % catImages.length],
    catImages[(offset + 2) % catImages.length],
  ];
  updated++;
});

fs.writeFileSync(path.join(__dirname, '..', 'data', 'products.json'), JSON.stringify(products, null, 2));
console.log(`Updated ${updated} products with wedding-themed images`);
console.log('Done!');
