import { Store, Artist, Painting, Product, Surface, ClassRecord, InventoryRowItem, PayrollRow, PrivateParty, User } from '../types';

export const mockCurrentUser: User = {
  id_user: 1,
  cuser: 'admin',
  cnameuser: 'Alex Hernandez',
  cprofile: 'Administrator',
  id_profile: 1,
  id_masteruser: 1,
  id_system: 1,
  systemTitle: 'Paint & Sip Studio Management - Houston',
  id_artist: 101,
  mail: 'alex@pwathouston.com',
  bViewEveryoneInfo: true,
  bActive: true
};

export const mockStores: Store[] = [
  { id_store: 1, cstore: 'Heights Studio', caddress: '1111 Studewood St, Houston, TX 77008', cphone: '(713) 864-4473', cmail: 'heights@pwathouston.com', bActive: true },
  { id_store: 2, cstore: 'Cypress Studio', caddress: '12344 Barker Cypress Rd, Cypress, TX 77429', cphone: '(281) 256-9910', cmail: 'cypress@pwathouston.com', bActive: true },
  { id_store: 3, cstore: 'Sugar Land Studio', caddress: '16535 Southwest Fwy, Sugar Land, TX 77479', cphone: '(281) 491-7928', cmail: 'sugarland@pwathouston.com', bActive: true },
  { id_store: 4, cstore: 'Katy Studio', caddress: '2020 S Fry Rd, Katy, TX 77450', cphone: '(281) 578-8889', cmail: 'katy@pwathouston.com', bActive: true },
];

export const mockArtists: Artist[] = [
  { id_artist: 101, cname: 'Elena', clastname: 'Reyes', cmail: 'elena.r@pwathouston.com', cphone: '(832) 555-0142', id_store: 1, storeName: 'Heights Studio', bActive: true, hourlyRate: 22.50 },
  { id_artist: 102, cname: 'Marcus', clastname: 'Vance', cmail: 'marcus.v@pwathouston.com', cphone: '(832) 555-0189', id_store: 2, storeName: 'Cypress Studio', bActive: true, hourlyRate: 24.00 },
  { id_artist: 103, cname: 'Chloe', clastname: 'Bennett', cmail: 'chloe.b@pwathouston.com', cphone: '(713) 555-0199', id_store: 3, storeName: 'Sugar Land Studio', bActive: true, hourlyRate: 21.00 },
  { id_artist: 104, cname: 'Julian', clastname: 'Mercer', cmail: 'julian.m@pwathouston.com', cphone: '(713) 555-0123', id_store: 1, storeName: 'Heights Studio', bActive: true, hourlyRate: 23.00 },
  { id_artist: 105, cname: 'Sophia', clastname: 'Castillo', cmail: 'sophia.c@pwathouston.com', cphone: '(281) 555-0167', id_store: 4, storeName: 'Katy Studio', bActive: true, hourlyRate: 20.00 },
];

export const mockPaintings: Painting[] = [
  { id_painting: 501, cpainting: 'Starry Night Over Houston Skyline', difficulty: 'Medium', surfaceName: '16x20 Stretched Canvas', bActive: true },
  { id_painting: 502, cpainting: 'Midnight Blossom Magnolia', difficulty: 'Easy', surfaceName: '16x20 Stretched Canvas', bActive: true },
  { id_painting: 503, cpainting: 'Sunset Wine & Waves', difficulty: 'Easy', surfaceName: '10x30 Wood Plank', bActive: true },
  { id_painting: 504, cpainting: 'Rustic Farmhouse Cotton Wreath', difficulty: 'Medium', surfaceName: '18x18 Wood Cutout', bActive: true },
  { id_painting: 505, cpainting: 'Whimsical Fireflies in the Pines', difficulty: 'Hard', surfaceName: '16x20 Stretched Canvas', bActive: true },
  { id_painting: 506, cpainting: 'Neon Palm Twilight Glow', difficulty: 'Medium', surfaceName: '12x12 Black Canvas', bActive: true },
];

export const mockSurfaces: Surface[] = [
  { id_surface: 1, csurface: '16x20 Stretched Canvas', bActive: true },
  { id_surface: 2, csurface: '10x30 Long Canvas Plank', bActive: true },
  { id_surface: 3, csurface: '18x18 Wood Cutout Round', bActive: true },
  { id_surface: 4, csurface: 'Stemless Wine Glass Set (2)', bActive: true },
  { id_surface: 5, csurface: '12x12 Wood Pallet Board', bActive: true },
];

export const mockProducts: Product[] = [
  { id_product: 201, cproduct: '16x20 Stretched Cotton Canvas', id_category: 1, categoryName: 'Canvas', id_measure: 1, measureName: 'Case (20 units)', nprice: 45.00, bActive: true },
  { id_product: 202, cproduct: 'Artist Grade Acrylic - Magenta Berry', id_category: 2, categoryName: 'Paints', id_measure: 2, measureName: 'Gallon Bottle', nprice: 28.50, bActive: true },
  { id_product: 203, cproduct: 'Artist Grade Acrylic - Titanium White', id_category: 2, categoryName: 'Paints', id_measure: 2, measureName: 'Gallon Bottle', nprice: 26.00, bActive: true },
  { id_product: 204, cproduct: 'No. 8 Flat Hog Bristle Brushes', id_category: 3, categoryName: 'Brushes', id_measure: 3, measureName: 'Pack (12 units)', nprice: 18.00, bActive: true },
  { id_product: 205, cproduct: 'Natural Soy Wax Candle Kit', id_category: 4, categoryName: 'Candle Supplies', id_measure: 4, measureName: 'Kit (10 sets)', nprice: 65.00, bActive: true },
];

export const mockClasses: ClassRecord[] = [
  { id_historypainting: 1001, dtclass: '2026-11-14', id_store: 1, storeName: 'Heights Studio', id_artist: 101, artistName: 'Elena Reyes', id_assistant: 104, assistantName: 'Julian Mercer', id_painting: 501, paintingName: 'Starry Night Over Houston Skyline', iattendees: 28, bPreSketch: true, bPrePaint: false, bOffSite: false, id_surface: 1, surfaceName: '16x20 Stretched Canvas', nHours: 3.5, cnotes: 'Great energy, finished on time' },
  { id_historypainting: 1002, dtclass: '2026-11-14', id_store: 2, storeName: 'Cypress Studio', id_artist: 102, artistName: 'Marcus Vance', id_painting: 502, paintingName: 'Midnight Blossom Magnolia', iattendees: 19, bPreSketch: false, bPrePaint: true, bOffSite: false, id_surface: 1, surfaceName: '16x20 Stretched Canvas', nHours: 3.0 },
  { id_historypainting: 1003, dtclass: '2026-11-15', id_store: 3, storeName: 'Sugar Land Studio', id_artist: 103, artistName: 'Chloe Bennett', id_painting: 503, paintingName: 'Sunset Wine & Waves', iattendees: 24, bPreSketch: false, bPrePaint: false, bOffSite: false, id_surface: 2, surfaceName: '10x30 Wood Plank', nHours: 3.5, cnotes: 'Private birthday group' },
];

export const mockInventoryItems: InventoryRowItem[] = [
  { id_item: 1, cname: '16x20 Standard Canvas', category: 'canvas', nCurrentStock: 120, nPhysicalCount: 115, cUnit: 'Units' },
  { id_item: 2, cname: '10x30 Wood Plank', category: 'woodCutOut', nCurrentStock: 45, nPhysicalCount: 42, cUnit: 'Units' },
  { id_item: 3, cname: '18x18 Texas Round Cutout', category: 'woodCutOut', nCurrentStock: 30, nPhysicalCount: 30, cUnit: 'Units' },
  { id_item: 4, cname: 'Acrylic Palette Paper Pad', category: 'paper', nCurrentStock: 15, nPhysicalCount: 14, cUnit: 'Pads' },
  { id_item: 5, cname: 'Artist Apron - Plum Berry', category: 'apparel', nCurrentStock: 80, nPhysicalCount: 78, cUnit: 'Units' },
  { id_item: 6, cname: 'Studio Table Easels', category: 'easels', nCurrentStock: 65, nPhysicalCount: 65, cUnit: 'Units' },
  { id_item: 7, cname: 'Lavender Vanilla Fragrance Oil', category: 'candleFragrance', nCurrentStock: 8, nPhysicalCount: 7, cUnit: 'Bottles' },
  { id_item: 8, cname: 'Studio Water Rinse Cups', category: 'general', nCurrentStock: 200, nPhysicalCount: 190, cUnit: 'Units' },
];

export const mockPayroll: PayrollRow[] = [
  { id_artist: 101, artistName: 'Elena Reyes', regularHours: 32.5, offsiteHours: 4.0, totalHours: 36.5, hourlyRate: 22.50, classPayment: 821.25, bonuses: 60.00, royalties: 25.00, totalPayment: 906.25, bPaid: false },
  { id_artist: 102, artistName: 'Marcus Vance', regularHours: 28.0, offsiteHours: 0.0, totalHours: 28.0, hourlyRate: 24.00, classPayment: 672.00, bonuses: 40.00, royalties: 0.00, totalPayment: 712.00, bPaid: false },
  { id_artist: 103, artistName: 'Chloe Bennett', regularHours: 25.0, offsiteHours: 5.5, totalHours: 30.5, hourlyRate: 21.00, classPayment: 640.50, bonuses: 50.00, royalties: 15.00, totalPayment: 705.50, bPaid: false },
  { id_artist: 104, artistName: 'Julian Mercer', regularHours: 20.0, offsiteHours: 0.0, totalHours: 20.0, hourlyRate: 23.00, classPayment: 460.00, bonuses: 20.00, royalties: 0.00, totalPayment: 480.00, bPaid: true, dtPayment: '2026-11-10' },
  { id_artist: 105, artistName: 'Sophia Castillo', regularHours: 18.5, offsiteHours: 0.0, totalHours: 18.5, hourlyRate: 20.00, classPayment: 370.00, bonuses: 30.00, royalties: 0.00, totalPayment: 400.00, bPaid: false },
];

export const mockPrivateParties: PrivateParty[] = [
  {
    id_privateparty: 801,
    cHostName: 'Danielle Miller',
    cPhone: '(713) 555-8902',
    cEmail: 'danielle.m@gmail.com',
    dtEvent: '2026-11-20 18:30',
    id_store: 1,
    storeName: 'Heights Studio',
    bOffsite: false,
    iEstimatedAttendees: 22,
    id_painting: 501,
    paintingName: 'Starry Night Over Houston Skyline',
    cCardType: 'Visa',
    cCardLastFour: '4129',
    nDepositAmount: 150.00,
    cStatus: 'Confirmed',
    cNotes: '30th Birthday Celebration, wine and charcuterie permitted.'
  },
  {
    id_privateparty: 802,
    cHostName: 'Accenture Corporate Team',
    cPhone: '(281) 555-4411',
    cEmail: 'events@accenture-tx.com',
    dtEvent: '2026-11-22 14:00',
    id_store: 2,
    storeName: 'Cypress Studio',
    bOffsite: true,
    cEventAddress: '1000 Main St, Suite 400',
    cCity: 'Houston',
    cState: 'TX',
    cZipCode: '77002',
    iEstimatedAttendees: 40,
    id_painting: 502,
    paintingName: 'Midnight Blossom Magnolia',
    cCardType: 'Mastercard',
    cCardLastFour: '8831',
    nDepositAmount: 300.00,
    cStatus: 'Confirmed',
    cNotes: 'Offsite team-building event. Requires mobile sound setup.'
  },
  {
    id_privateparty: 803,
    cHostName: 'Sarah Jenkins',
    cPhone: '(832) 555-9014',
    cEmail: 'sarah.j@outlook.com',
    dtEvent: '2026-11-28 19:00',
    id_store: 3,
    storeName: 'Sugar Land Studio',
    bOffsite: false,
    iEstimatedAttendees: 15,
    nDepositAmount: 100.00,
    cStatus: 'Pending',
    cNotes: 'Bridal shower inquiry, awaiting final painting selection.'
  }
];
