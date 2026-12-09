/* DRAWER$ static data: example home, Singapore places, translations. */
const ROOM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="750" viewBox="0 0 1000 750">
<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9D6"/><stop offset="1" stop-color="#FFD9C2"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A77A"/><stop offset="1" stop-color="#B9855A"/></linearGradient>
<linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B3F7A"/><stop offset="1" stop-color="#7B5CFF"/></linearGradient></defs>
<rect width="1000" height="600" fill="url(#w)"/><rect y="600" width="1000" height="150" fill="url(#f)"/>
<rect y="596" width="1000" height="8" fill="#C99A70"/>
<rect x="470" y="40" width="250" height="14" rx="4" fill="#9B6B45"/>
<g><rect x="490" y="62" width="22" height="58" fill="#FF5A5F"/><rect x="514" y="70" width="18" height="50" fill="#2FA8FF"/><rect x="534" y="58" width="26" height="62" fill="#FFC83D"/><rect x="562" y="66" width="20" height="54" fill="#00C27A"/><rect x="584" y="74" width="24" height="46" fill="#7B5CFF"/><rect x="612" y="90" width="80" height="14" fill="#FF8A3D"/><rect x="616" y="104" width="72" height="16" fill="#FF4FA3"/></g>
<rect x="470" y="120" width="250" height="12" rx="4" fill="#9B6B45"/>
<rect x="110" y="168" width="280" height="165" rx="10" fill="#1E1E2E"/><rect x="122" y="180" width="256" height="141" rx="4" fill="url(#scr)"/>
<rect x="240" y="333" width="20" height="40" fill="#1E1E2E"/><rect x="200" y="370" width="100" height="10" rx="4" fill="#1E1E2E"/>
<rect x="80" y="420" width="340" height="140" rx="10" fill="#F4F1EA" stroke="#D8D2C6" stroke-width="4"/><line x1="250" y1="424" x2="250" y2="556" stroke="#D8D2C6" stroke-width="4"/>
<rect x="95" y="556" width="14" height="44" fill="#9B6B45"/><rect x="391" y="556" width="14" height="44" fill="#9B6B45"/>
<rect x="160" y="392" width="150" height="28" rx="6" fill="#2A2A3A"/><rect x="170" y="400" width="130" height="3" fill="#3D3D55"/>
<path d="M322 404 q14 -10 28 0 q8 14 -4 16 l-6 -6 h-8 l-6 6 q-12 -2 -4 -16z" fill="#2A2A3A"/><path d="M358 408 q14 -10 28 0 q8 14 -4 16 l-6 -6 h-8 l-6 6 q-12 -2 -4 -16z" fill="#3B3B55"/>
<circle cx="55" cy="330" r="46" fill="#E7F4FF" stroke="#2FA8FF" stroke-width="6"/><path d="M55 330 l30 -18 l4 10z M55 330 l-8 34 l-10 -4z M55 330 l-26 -24 l8 -6z" fill="#2FA8FF"/><path d="M55 330 l22 30 l-4 4z" fill="#FF5A5F"/>
<rect x="51" y="376" width="8" height="216" fill="#9AA4B2"/><ellipse cx="55" cy="596" rx="38" ry="10" fill="#9AA4B2"/>
<rect x="520" y="470" width="440" height="22" rx="6" fill="#8A5A36"/><rect x="540" y="492" width="16" height="230" fill="#7A4D2C"/><rect x="924" y="492" width="16" height="230" fill="#7A4D2C"/>
<rect x="545" y="448" width="42" height="22" rx="6" fill="#4A4A5A"/><path d="M552 448 q14 -10 28 0" fill="#5C5C70"/><rect x="560" y="455" width="14" height="4" rx="2" fill="#00C27A"/>
<rect x="630" y="390" width="150" height="78" rx="6" fill="#C9CED6"/><rect x="638" y="397" width="134" height="64" rx="3" fill="#DDE6FF"/><rect x="610" y="466" width="190" height="6" rx="3" fill="#B5BBC4"/>
<rect x="812" y="420" width="28" height="50" rx="6" fill="#2B2B33"/><rect x="815" y="425" width="22" height="40" rx="3" fill="#FF8A8E"/><rect x="806" y="462" width="40" height="8" rx="2" fill="#6B6B78"/>
<rect x="896" y="462" width="40" height="8" rx="3" fill="#2B2B33"/><line x1="916" y1="462" x2="900" y2="390" stroke="#2B2B33" stroke-width="6"/><line x1="900" y1="390" x2="930" y2="356" stroke="#2B2B33" stroke-width="6"/><path d="M915 345 l40 20 l-14 22 z" fill="#FFC83D"/>
<rect x="660" y="510" width="140" height="120" rx="20" fill="#3A3A4A"/><rect x="650" y="620" width="160" height="30" rx="12" fill="#4A4A5C"/><rect x="723" y="650" width="14" height="50" fill="#6B6B78"/><path d="M660 712 h140" stroke="#6B6B78" stroke-width="10" stroke-linecap="round"/>
</svg>`;
const SAMPLE_PHOTO = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ROOM_SVG);

const SAMPLE_ITEMS = [
  { name: 'Apple iPhone 11', brand: 'Apple', model: 'iPhone 11 64GB', conf: 'sure', sub: '64GB, small scratches', cat: 'phone', room: 'Bedroom', x: .826, y: .59, w: .06, h: .09, cond: 'good', low: 160, high: 220, dep: .03, kg: .19, co2: 70, timing: 'Phones drop every September when new iPhones come out.' },
  { name: 'Sony PS4 Slim + 2 controllers', brand: 'Sony', model: 'PS4 Slim 500GB', conf: 'sure', sub: '500GB, works well', cat: 'console', room: 'Living room', x: .27, y: .545, w: .26, h: .08, cond: 'good', low: 180, high: 240, dep: .025, kg: 2.6, co2: 90, timing: 'Consoles sell best in Nov–Dec, before the holidays.' },
  { name: 'Samsung 43" Smart TV', brand: 'Samsung', model: 'UA43 (2019)', conf: 'guess', sub: '43 inch, remote included', cat: 'tv', room: 'Living room', x: .25, y: .34, w: .3, h: .3, cond: 'good', low: 150, high: 220, dep: .02, kg: 8, co2: 350, timing: 'TVs sell faster before big football tournaments.' },
  { name: 'Desk lamp', brand: '', model: '', conf: 'unknown', sub: 'Yellow shade, works', cat: 'lamp', room: 'Bedroom', x: .92, y: .54, w: .08, h: .17, cond: 'good', low: 5, high: 12, dep: .01, kg: 1, co2: 10, timing: 'Sells best in January and June, when students move.' },
  { name: 'KDK standing fan', brand: 'KDK', model: 'Standing fan 40cm', conf: 'guess', sub: 'One blade cracked', cat: 'fan', room: 'Living room', x: .055, y: .6, w: .11, h: .4, cond: 'broken', low: 5, high: 10, dep: .015, kg: 4, co2: 40, fixCost: 3, fixedValue: 30, fix: 'Replace the cracked blade', timing: 'Fans sell best in the hot months, March to May.' },
  { name: 'Apple MacBook Air 13"', brand: 'Apple', model: 'MacBook Air 2017', conf: 'guess', sub: '8GB / 128GB, battery OK', cat: 'laptop', room: 'Bedroom', x: .705, y: .57, w: .2, h: .12, cond: 'fair', low: 280, high: 380, dep: .025, kg: 1.35, co2: 180, timing: 'Laptops sell best in Dec–Jan, before school starts.' },
  { name: 'Stack of paperback novels', brand: '', model: '', conf: 'unknown', sub: 'About 10 books', cat: 'books', room: 'Living room', x: .59, y: .12, w: .25, h: .1, cond: 'fair', low: 10, high: 25, dep: .005, kg: 3, co2: 25, timing: 'Books sell any time; bundles go faster.' },
  { name: 'Xiaomi power bank', brand: 'Xiaomi', model: '10000mAh', conf: 'sure', sub: 'Case is bulging', cat: 'battery', room: 'Bedroom', x: .566, y: .61, w: .06, h: .05, cond: 'broken', low: 0, high: 0, dep: 0, kg: .25, co2: 8, hazard: 'Swollen battery: it can catch fire. Stop using and charging it.', timing: 'Take it to a battery bin this week.' },
  { name: 'Office chair', brand: 'IKEA', model: 'Markus', conf: 'guess', sub: 'Black, wheels OK', cat: 'furniture', room: 'Bedroom', x: .73, y: .81, w: .2, h: .28, cond: 'fair', low: 40, high: 70, dep: .01, kg: 16, co2: 70, timing: 'Furniture sells best at the end of the month, when people move.' },
];

const CAT_ICON = { phone: '📱', laptop: '💻', tablet: '📲', audio: '🎧', tv: '📺', console: '🎮', camera: '📷', appliance: '🔌', furniture: '🪑', lamp: '💡', fan: '🌀', books: '📚', clothes: '👕', toys: '🧸', kitchen: '🍳', bike: '🚲', battery: '🔋', other: '📦' };
const CAT_COLOR = { phone: '#7B5CFF', laptop: '#2FA8FF', tablet: '#7B5CFF', audio: '#FF4FA3', tv: '#2FA8FF', console: '#7B5CFF', camera: '#FF8A3D', appliance: '#00C27A', furniture: '#FF8A3D', lamp: '#FFC83D', fan: '#2FA8FF', books: '#FF5A5F', clothes: '#FF4FA3', toys: '#FFC83D', kitchen: '#00C27A', bike: '#00C27A', battery: '#FF5A5F', other: '#7B5CFF' };
const MARKET_CATS = ['All', 'Phones', 'Computers', 'TV & games', 'Home', 'Furniture', 'Books', 'Other'];
const CAT_GROUP = { phone: 'Phones', tablet: 'Phones', laptop: 'Computers', camera: 'Computers', audio: 'TV & games', tv: 'TV & games', console: 'TV & games', appliance: 'Home', lamp: 'Home', fan: 'Home', kitchen: 'Home', furniture: 'Furniture', books: 'Books' };
const ROOMS = ['Bedroom', 'Living room', 'Kitchen', 'Study', 'Store room', 'Other'];

/* Fix/sell timing: rough hours for each choice. */
const HOURS = { sell: 1.5, fix: 3, swap: 1, donate: .5, recycle: .5 };

const MRT_SPOTS = ['Tampines MRT, Exit A (outside the bus interchange)', 'Bishan MRT, Exit A (Junction 8 side)', 'Jurong East MRT, Exit C (JEM link bridge)', 'Toa Payoh MRT, Exit B (HDB Hub)', 'Ang Mo Kio MRT, Exit C (AMK Hub)', 'Woodlands MRT, Exit 7 (Causeway Point)', 'Punggol MRT, Exit B (Waterway Point)', 'Serangoon MRT, Exit E (NEX)', 'Dhoby Ghaut MRT, Exit B (Plaza Singapura)'];

/* Curated Singapore places. Check each site for opening hours before you go. */
const PLACES = [
  { name: 'Repair Kopitiam', what: 'Free monthly repair sessions run by volunteers. Bring your broken fan, lamp, clothes or gadget.', for: ['fix', 'fan', 'lamp', 'appliance', 'clothes', 'toys', 'audio', 'kitchen'], url: 'https://www.repairkopitiam.sg', kind: 'Repair café' },
  { name: 'ALBA E-Waste bins (NEA programme)', what: 'Free bins island-wide for phones, laptops, batteries and bulbs. Tape the ends of batteries first.', for: ['recycle', 'phone', 'laptop', 'tablet', 'battery', 'audio', 'camera', 'tv', 'appliance', 'console'], url: 'https://alba-ewaste.sg', kind: 'E-waste' },
  { name: 'NEA: where to recycle e-waste', what: 'Official guide to e-waste recycling points and large-item collection in Singapore.', for: ['recycle', 'tv', 'appliance', 'battery', 'fan'], url: 'https://www.nea.gov.sg/our-services/waste-management/3r-programmes-and-resources/e-waste-management', kind: 'E-waste' },
  { name: 'The Salvation Army Family Thrift Stores', what: 'Takes working household items, clothes, books and toys. Sales support their community work.', for: ['donate', 'books', 'clothes', 'toys', 'kitchen', 'furniture', 'lamp'], url: 'https://www.salvationarmy.org.sg', kind: 'Donation' },
  { name: 'Cloop', what: 'Textile recycling and clothes swaps around Singapore.', for: ['clothes', 'swap', 'donate'], url: 'https://www.cloop.co', kind: 'Clothes' },
];

const BLOCKS = ['Blk 123 Tampines St 11', 'Blk 456 Bishan St 22', 'Blk 789 Jurong West Ave 1', 'The Sail @ Marina Bay', 'Blk 10 Toa Payoh Lor 1'];

/* Small UI dictionary. English is the full UI; key labels are translated. */
const I18N = {
  en: { stuff: 'My stuff', market: 'Market', scan: 'Scan', deals: 'My deals', impact: 'Impact', worth: 'Your stuff is worth', waiting: 'Waiting costs you {x} every month.', doFirst: 'Do this first', sell: 'Sell it', fix: 'Fix & sell', swap: 'Swap it', donate: 'Give away', recycle: 'Recycle', made: "Money you've made", advice: 'Our advice', showHow: 'Show me how →' },
  zh: { stuff: '我的物品', market: '市场', scan: '扫描', deals: '我的交易', impact: '影响', worth: '你的物品价值', waiting: '每等一个月，你损失 {x}。', doFirst: '先做这个', sell: '卖掉', fix: '修好再卖', swap: '交换', donate: '送人', recycle: '回收', made: '你赚到的钱', advice: '我们的建议', showHow: '教我怎么做 →' },
  ms: { stuff: 'Barang saya', market: 'Pasar', scan: 'Imbas', deals: 'Urusan saya', impact: 'Impak', worth: 'Barang anda bernilai', waiting: 'Menunggu merugikan anda {x} setiap bulan.', doFirst: 'Buat ini dahulu', sell: 'Jual', fix: 'Baiki & jual', swap: 'Tukar', donate: 'Beri', recycle: 'Kitar semula', made: 'Wang yang anda peroleh', advice: 'Nasihat kami', showHow: 'Tunjuk caranya →' },
  ta: { stuff: 'என் பொருட்கள்', market: 'சந்தை', scan: 'ஸ்கேன்', deals: 'என் ஒப்பந்தங்கள்', impact: 'தாக்கம்', worth: 'உங்கள் பொருட்களின் மதிப்பு', waiting: 'காத்திருந்தால் மாதம் {x} இழப்பு.', doFirst: 'முதலில் இதைச் செய்யுங்கள்', sell: 'விற்கவும்', fix: 'சரிசெய்து விற்கவும்', swap: 'மாற்றவும்', donate: 'கொடுக்கவும்', recycle: 'மறுசுழற்சி', made: 'நீங்கள் சம்பாதித்தது', advice: 'எங்கள் ஆலோசனை', showHow: 'எப்படி என்று காட்டு →' },
};
