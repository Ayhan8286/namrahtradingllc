export interface InventoryItem {
  id: string;
  category: string;
  name: string;
  badge?: string;
  image: string;
  description: string;
}

export const inventoryData: InventoryItem[] = [
  // ── BIKES ──
  {
    id: 'bikes-001', category: 'Bikes', name: 'Keeta Delivery Bikes',
    badge: 'Exclusive Brand',
    image: '/inventory/bikes-001.jpg',
    description: 'Official Keeta urban delivery bikes — the only bike brand we carry. Purpose-built for last-mile logistics, fleet rental, and urban distribution across the UAE.'
  },

  // ── CARS (EXECUTIVE & FLEET) ──
  { id:'cars-001', category:'Cars', name:'Toyota', badge:'GCC Spec', image:'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800', description:'GCC-spec Toyota sedans including Camry, Corolla, and Yaris. Trusted reliability for corporate fleets and daily executive transit.' },
  { id:'cars-002', category:'Cars', name:'Mercedes-Benz', badge:'Luxury', image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800', description:'C-Class, E-Class, and S-Class sedans. German precision engineering for executive and luxury corporate fleets in the UAE and KSA.' },
  { id:'cars-003', category:'Cars', name:'BMW', badge:'Luxury', image:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800', description:'3 Series, 5 Series, and 7 Series. The ultimate driving machine — GCC-spec with full warranty, for corporate procurement.' },
  { id:'cars-004', category:'Cars', name:'Audi', badge:'Luxury', image:'/inventory/cars-004.jpeg', description:'A4, A6, and A8 sedans. Progressive German luxury with full GCC specs, sourced for executive fleets and premium procurement.' },
  { id:'cars-005', category:'Cars', name:'Lexus', badge:'Luxury', image:'/inventory/cars-005.webp', description:'ES, LS, and IS series sedans. Japanese luxury benchmark preferred by government and executive fleets across the Gulf.' },
  { id:'cars-006', category:'Cars', name:'Nissan', badge:'GCC Spec', image:'/inventory/cars-006.avif', description:'Altima, Sentra, and Sunny in full GCC specification. High-volume fleet procurement available for logistics and corporate operators.' },
  { id:'cars-007', category:'Cars', name:'Hyundai', badge:'GCC Spec', image:'/inventory/cars-007.jpeg', description:'Sonata, Elantra, and Accent. South Korean reliability at competitive price points, ideal for large-scale fleet sourcing in the GCC.' },
  { id:'cars-008', category:'Cars', name:'Kia', badge:'GCC Spec', image:'/inventory/cars-008.jpeg', description:'K5, Cerato, and Pegas sedans. Modern design with strong warranty packages, sourced for GCC corporate and government fleets.' },
  { id:'cars-009', category:'Cars', name:'Honda', badge:'GCC Spec', image:'/inventory/cars-009.jpeg', description:'Accord, Civic, and City. Renowned for engine longevity and fuel efficiency — a staple of GCC fleet operations.' },
  { id:'cars-010', category:'Cars', name:'Mitsubishi', badge:'GCC Spec', image:'/inventory/cars-010.jpeg', description:'Lancer and Mirage sedans. Cost-effective fleet vehicles well-suited for high-mileage corporate operations in the UAE and Saudi Arabia.' },
  { id:'cars-011', category:'Cars', name:'Mazda', badge:'GCC Spec', image:'/inventory/cars-011.avif', description:'Mazda 3 and Mazda 6. Award-winning interior quality and Skyactiv technology — sourced for premium mid-range fleet requirements.' },
  { id:'cars-012', category:'Cars', name:'Volkswagen', badge:'GCC Spec', image:'/inventory/cars-012.webp', description:'Passat, Jetta, and Polo. European engineering at accessible price points, fully GCC-spec with dealer support in UAE and KSA.' },
  { id:'cars-013', category:'Cars', name:'Suzuki', badge:'Fleet Ready', image:'/inventory/cars-013.jpeg', description:'Ciaz and Swift sedans. Japanese efficiency and compact footprint — highly cost-effective for last-mile and SME transport fleets.' },
  { id:'cars-014', category:'Cars', name:'Subaru', badge:'AWD Executive', image:'/inventory/cars-014.avif', description:'Legacy and Impreza. Symmetrical AWD reliability for executive fleets requiring superior handling and safety specs in the GCC.' },
  { id:'cars-015', category:'Cars', name:'Chrysler', badge:'Executive', image:'/inventory/cars-015.avif', description:'Chrysler 300 executive sedan. American luxury and presence for VIP and premium corporate chauffeur fleets in Riyadh and across KSA.' },
  { id:'cars-016', category:'Cars', name:'Dodge', badge:'GCC Spec', image:'/inventory/cars-016.jpeg', description:'Dodge Charger (Fleet & Executive specs). American power meets GCC utility for enterprise and government-level procurement.' },
  { id:'cars-017', category:'Cars', name:'Hongqi', badge:'Ultra-Luxury', image:'/inventory/cars-017.jpeg', description:'Hongqi H5 and H9. China\'s premier luxury brand — making a statement in UAE and Saudi corporate circles with heritage and high-tech specs.' },
  { id:'cars-018', category:'Cars', name:'Jetour', badge:'Modern Fleet', image:'/inventory/cars-018.webp', description:'Jetour Dashing sedans. Chery\'s premium lifestyle brand offering advanced infotainment and design at competitive fleet pricing.' },
  { id:'cars-019', category:'Cars', name:'Volvo', badge:'Safety Luxury', image:'/inventory/cars-019.jpeg', description:'Volvo S60 and S90. Scandinavian safety leadership for discerning executive fleets in the UAE and Saudi markets.' },
  { id:'cars-020', category:'Cars', name:'Peugeot', badge:'GCC Spec', image:'/inventory/cars-020.webp', description:'Peugeot 508 and 301. French sophistication and engine efficiency, available for high-volume GCC fleet procurement.' },

  // ── SUVs (LUXURY & INDUSTRIAL) ──
  { id:'suvs-001', category:'SUVs', name:'Toyota', badge:'GCC King', image:'/inventory/suvs-001.webp', description:'Land Cruiser 300 and Prado. The undisputed benchmark for GCC SUV procurement — unparalleled resale and off-road capability.' },
  { id:'suvs-002', category:'SUVs', name:'Nissan', badge:'GCC Legend', image:'/inventory/suvs-002.jpeg', description:'Patrol Titanium and Nismo. A Cultural icon in the Gulf — high-powered performance for desert and executive fleet utility.' },
  { id:'suvs-003', category:'SUVs', name:'Land Rover', badge:'Prestige', image:'/inventory/suvs-003.webp', description:'Defender 110/130 and Discovery. The choice for extreme terrain and premium executive fleets across the UAE and KSA.' },
  { id:'suvs-004', category:'SUVs', name:'Range Rover', badge:'VIP Sourcing', image:'/inventory/suvs-004.avif', description:'Range Rover Vogue and Sport. The ultimate status symbol in the GCC — sourced for royal and ultra-high-net-worth fleets.' },
  { id:'suvs-005', category:'SUVs', name:'Ford', badge:'American Power', image:'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&q=80&w=800', description:'Expedition and Explorer. Large-capacity sourcing for GCC corporate and government family-fleet requirements.' },
  { id:'suvs-006', category:'SUVs', name:'Chevrolet', badge:'Heavy Duty', image:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800', description:'Tahoe and Suburban. Proven American durability for large payload family and VIP security transport in the Gulf.' },
  { id:'suvs-007', category:'SUVs', name:'GMC', badge:'Premium Work', image:'/inventory/suvs-007.avif', description:'Yukon Denali. A regional favourite bridging the gap between work-duty and executive luxury SUV procurement.' },
  { id:'suvs-008', category:'SUVs', name:'Lexus', badge:'Executive', image:'/inventory/suvs-008.webp', description:'Lexus LX 600. The luxury off-road standard for government and diplomatic fleets in Riyadh.' },
  { id:'suvs-009', category:'SUVs', name:'Tank', badge:'Modern Rugged', image:'/inventory/suvs-009.avif', description:'Tank 300 and 500. GWM\'s specialized off-road brand disrupting the GCC market with high-spec features at massive value.' },
  { id:'suvs-010', category:'SUVs', name:'Mahindra', badge:'Industrial', image:'/inventory/suvs-010.jpeg', description:'Mahindra Scorpio Classic. Tough Indian engineering preferred for KSA industrial site transport and fleet utility.' },
  { id:'suvs-011', category:'SUVs', name:'Suzuki', badge:'Compact Utility', image:'/inventory/suvs-011.png', description:'Suzuki Jimny and Grand Vitara. Lightweight, efficient, and iconic — sourced for urban agile fleets and enthusiast desert utility.' },
  { id:'suvs-015', category:'SUVs', name:'Jeep', badge:'Off-Road Classic', image:'/inventory/suvs-015.jpeg', description:'Wrangler Rubicon and Grand Cherokee. American off-road heritage for GCC desert exploration and fleet utility.' },

  // ── PICKUPS (FLEETS & SITE DUTY) ──
  { id:'pickups-001', category:'Pickups', name:'Toyota', badge:'Undisputed #1', image:'/inventory/pickups-001.png', description:'Hilux Single and Double Cab 4x4. The backbone of every construction and logistics fleet in the Middle East.' },
  { id:'pickups-002', category:'Pickups', name:'Ford', badge:'Heavy Payload', image:'/inventory/pickups-002.avif', description:'F-150 and Ranger. American towing capability for GCC enterprise and construction fleet sourcing.' },
  { id:'pickups-003', category:'Pickups', name:'Nissan', badge:'Fleet Ready', image:'/inventory/pickups-003.avif', description:'Nissan Navara. Reliable Japanese mid-size pickup sourced for regional transport and site-supervision fleets.' },
  { id:'pickups-004', category:'Pickups', name:'Mahindra', badge:'Construction Work', image:'/inventory/pickups-004.jpeg', description:'Mahindra Bolero Pik-Up. Rugged workhorse preferred for Saudi Arabian site support and heavy cargo transport.' },
  { id:'pickups-005', category:'Pickups', name:'Mitsubishi', badge:'GCC Classic', image:'/inventory/pickups-005.jpeg', description:'L200 Triton. Highly popular compact utility pickup for SMEs and construction operators in KSA.' },
  { id:'pickups-006', category:'Pickups', name:'Isuzu', badge:'Extreme Reliability', image:'/inventory/pickups-006.jpeg', description:'D-MAX. Renowned for its fuel-efficient diesel performance — a cornerstone for large GCC logistics fleets.' },

  // ── TRAILERS & TRUCKS ──
  { id:'trailers-001', category:'Trailers', name:'Mercedes-Benz', badge:'Logistics King', image:'/inventory/trailers-001.jpeg', description:'Actros MP5 heavy-duty tractor. The standard for long-haul transport and heavy logistics across the GCC region.' },
  { id:'trailers-002', category:'Trailers', name:'Volvo', badge:'European Leader', image:'/inventory/trailers-002.jpeg', description:'Volvo FH / FM series. Exceptional fuel efficiency and Scandinavian safety for Middle Eastern inter-city distribution.' },
  { id:'trailers-003', category:'Trailers', name:'Ashok Leyland', badge:'UAE Workforce', image:'/inventory/trailers-003.avif', description:'Partner and Boss series. A dominant brand for industrial transport and workforce logistics across the UAE and KSA industrial zones.' },
  { id:'trailers-004', category:'Trailers', name:'Scania', badge:'Heavy Haulage', image:'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800', description:'Scania R series. Modular chassis engineering preferred for heavy construction and aggregate haulage in the Gulf.' },
  { id:'trailers-007', category:'Trailers', name:'Tata Motors', badge:'KSA Industrial', image:'/inventory/trailers-007.jpeg', description:'Tata Prima and Ultra trucks. Heavy-duty reliability sourced for industrial and construction fleets in Saudi Arabia.' },

  // ── HEAVY MACHINERY (BRAND CENTRIC) ──
  { id: 'machinery-001', category: 'Heavy Machinery', name: 'Caterpillar (CAT)', badge: 'Industrial King', image: '/inventory/machinery-001.jpg', description: 'Full range CAT sourcing — Excavators, Dozers, and Loaders for Middle Eastern giga-projects and infrastructure.' },
  { id: 'machinery-002', category: 'Heavy Machinery', name: 'Komatsu', badge: 'Mining & Utility', image: '/inventory/machinery-002.jpg', description: 'Legendary Japanese heavy machinery. Excavators and dump trucks for KSA mining and construction sectors.' },
  { id: 'machinery-003', category: 'Heavy Machinery', name: 'JCB', badge: 'Construction Essential', image: '/inventory/machinery-003.jpg', description: 'Global leader in Backhoe Loaders and Telehandlers. The primary choice for GCC site support and material handling.' },
  { id: 'machinery-004', category: 'Heavy Machinery', name: 'Hitachi', badge: 'Excavation Leader', image: '/inventory/machinery-004.jpg', description: 'Specialized hydraulic excavators. Hitachi sets the standard for earthmoving and extraction in Gulf infrastructure zones.' },
  { id: 'machinery-005', category: 'Heavy Machinery', name: 'Liebherr', badge: 'Cranes & Lifting', image: '/inventory/machinery-005.jpg', description: 'Premier sourcing for Tower and Mobile cranes. German engineering for the world\'s most ambitious GCC high-rise projects.' },
  { id: 'machinery-007', category: 'Heavy Machinery', name: 'Bobcat', badge: 'Compact Mastery', image: '/inventory/bobcat.png', description: 'The GCC benchmark for compact loaders and mini-excavators. Essential for urban developments and utility operations.' }
];
