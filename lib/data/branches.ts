import { Branch, BranchId } from '../schemas';
import { ALBA_ASSETS } from './assets';

export const BRANCHES: Branch[] = [
  {
    id: 'senopati',
    code: 'SNP',
    name: 'Alba Senopati Flagship',
    shortName: 'Senopati',
    city: 'Jakarta Selatan',
    address: 'Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan 12190',
    openHour: 9,
    closeHour: 21,
    openDays: [0, 1, 2, 3, 4, 5, 6],
    hoursLabel: {
      id: 'Senin – Minggu, 09:00 – 21:00 WIB',
      en: 'Mon – Sun, 09:00 – 21:00 WIB',
    },
    phone: '(021) 5091-8820',
    sipClinicCode: '3174/KLINIK-UTAMA/2025/0412',
    image: ALBA_ASSETS.branchSenopati,
    parkingNote: {
      id: 'Layanan valet gratis & area parkir basement pribadi.',
      en: 'Complimentary valet & private basement parking.',
    },
    transitNote: {
      id: '6 menit berkendara dari Stasiun MRT Istora Mandiri & SCBD.',
      en: '6-minute drive from MRT Istora Mandiri & SCBD.',
    },
    facilities: [
      'CBCT 3D Room',
      'iTero 5D Suite',
      'Private Recovery Lounge',
      'Valet Parking',
      'Kids Corner',
    ],
    mapsQuery: 'Jl.+Senopati+No.+48+Kebayoran+Baru+Jakarta+Selatan',
    coordinates: { lat: -6.2305, lng: 106.8098 },
  },
  {
    id: 'pondok-indah',
    code: 'PIK',
    name: 'Alba Pondok Indah',
    shortName: 'Pondok Indah',
    city: 'Jakarta Selatan',
    address: 'Jl. Metro Pondok Indah Kav. II, Kebayoran Lama, Jakarta Selatan 12310',
    openHour: 9,
    closeHour: 20,
    openDays: [0, 1, 2, 3, 4, 5, 6],
    hoursLabel: {
      id: 'Senin – Minggu, 09:00 – 20:00 WIB',
      en: 'Mon – Sun, 09:00 – 20:00 WIB',
    },
    phone: '(021) 5091-8821',
    sipClinicCode: '3174/KLINIK-UTAMA/2025/0689',
    image: ALBA_ASSETS.branchPondokIndah,
    parkingNote: {
      id: 'Parkir basement luas dengan akses lift langsung ke lobi studio.',
      en: 'Spacious basement parking with direct elevator access to studio.',
    },
    transitNote: {
      id: '5 menit dari Pondok Indah Mall & Stasiun MRT Lebak Bulus.',
      en: '5 minutes from Pondok Indah Mall & MRT Lebak Bulus.',
    },
    facilities: [
      'Pediatric Sensory Room',
      'iTero 5D',
      'Basement Parking',
      'Wheelchair Access',
    ],
    mapsQuery: 'Jl.+Metro+Pondok+Indah+Kav.+II+Jakarta+Selatan',
    coordinates: { lat: -6.2655, lng: 106.7834 },
  },
  {
    id: 'menteng',
    code: 'MTG',
    name: 'Alba Menteng Heritage',
    shortName: 'Menteng',
    city: 'Jakarta Pusat',
    address: 'Jl. Teuku Umar No. 22, Menteng, Jakarta Pusat 10350',
    openHour: 9,
    closeHour: 20,
    openDays: [1, 2, 3, 4, 5, 6],
    hoursLabel: {
      id: 'Senin – Sabtu, 09:00 – 20:00 WIB',
      en: 'Mon – Sat, 09:00 – 20:00 WIB',
    },
    phone: '(021) 5091-8822',
    sipClinicCode: '3171/KLINIK-UTAMA/2025/0219',
    image: ALBA_ASSETS.branchMenteng,
    parkingNote: {
      id: 'Halaman parkir teduh pribadi dengan penjagaan keamanan 24 jam.',
      en: 'Shaded private courtyard parking with 24-hour security.',
    },
    transitNote: {
      id: '7 menit dari Bundaran HI & Stasiun MRT Bundaran HI.',
      en: '7 minutes from Bundaran HI & MRT Bundaran HI.',
    },
    facilities: [
      'Microscopic Endodontic Suite',
      'CBCT 3D',
      'Private Courtyard Parking',
    ],
    mapsQuery: 'Jl.+Teuku+Umar+No.+22+Menteng+Jakarta+Pusat',
    coordinates: { lat: -6.1912, lng: 106.8336 },
  },
  {
    id: 'bsd-city',
    code: 'BSD',
    name: 'Alba BSD City',
    shortName: 'BSD City',
    city: 'Tangerang',
    address: 'The Breeze Lifestyle Hub Unit L1-14, BSD City, Tangerang 15345',
    openHour: 10,
    closeHour: 21,
    openDays: [0, 1, 2, 3, 4, 5, 6],
    hoursLabel: {
      id: 'Senin – Minggu, 10:00 – 21:00 WIB',
      en: 'Mon – Sun, 10:00 – 21:00 WIB',
    },
    phone: '(021) 5091-8823',
    sipClinicCode: '3674/KLINIK-UTAMA/2025/0904',
    image: ALBA_ASSETS.branchBsd,
    parkingNote: {
      id: 'Parkir mall gratis di area danau The Breeze dengan akses stroller.',
      en: 'Complimentary lakeside mall parking at The Breeze, stroller friendly.',
    },
    transitNote: {
      id: '10 menit dari Tol Serpong–Balaraja & AEON Mall BSD.',
      en: '10 minutes from Serpong–Balaraja Toll Exit & AEON Mall BSD.',
    },
    facilities: [
      'Family Suites',
      'Pediatric Sensory Room',
      'iTero 5D',
      'Free Mall Parking',
    ],
    mapsQuery: 'The+Breeze+BSD+City+Tangerang',
    coordinates: { lat: -6.3017, lng: 106.6537 },
  },
];

export function getBranchById(id: BranchId): Branch {
  return BRANCHES.find((b) => b.id === id) ?? BRANCHES[0];
}
