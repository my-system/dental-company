import { Treatment, TreatmentSlug } from '../schemas';
import { ALBA_ASSETS } from './assets';

export const TREATMENTS: Treatment[] = [
  {
    slug: 'airflow-scaling',
    name: {
      id: 'Scaling AirFlow Tanpa Ngilu',
      en: 'AirFlow Guided Biofilm Scaling',
    },
    shortSummary: {
      id: 'Pembersihan karang gigi & noda kopi dengan semprotan air hangat dan bubuk erythritol halus.',
      en: 'Gentle plaque and coffee-stain removal using warm water and ultra-fine erythritol powder.',
    },
    anxietyFreeIntro: {
      id: 'Lupakan suara getaran scaler logam yang membuat ngilu. Protokol EMS AirFlow Swiss menggunakan air hangat 40°C yang ramah untuk gigi sensitif dan gusi mudah berdarah.',
      en: 'Say goodbye to cold metal scraping and loud vibrations. Swiss EMS AirFlow uses body-temperature warm water designed specifically for sensitive teeth and delicate gums.',
    },
    category: 'preventive',
    personaGroup: 'preventive',
    durationMinutes: 45,
    visitsLabel: { id: '1 Kunjungan', en: '1 Visit' },
    painComfortLabel: { id: 'Air Hangat · Minim Ngilu', en: 'Warm Water · Gentle Comfort' },
    priceMinIdr: 550000,
    priceMaxIdr: 850000,
    unitLabel: { id: 'per kunjungan', en: 'per visit' },
    specialistRole: 'Sp.Perio / drg.',
    insuranceEligible: true,
    image: ALBA_ASSETS.treatmentSuite,
    idealFor: [
      { id: 'Pasien dengan gigi sensitif atau trauma scaling konvensional', en: 'Patients with sensitive teeth or past scaling discomfort' },
      { id: 'Penumpukan noda kopi, teh, atau rokok yang membandel', en: 'Stubborn coffee, tea, or smoking surface stains' },
      { id: 'Gusi mudah berdarah saat menyikat gigi', en: 'Gums that bleed easily during brushing' },
      { id: 'Pemeliharaan rutin veneer, implan, dan pengguna aligner', en: 'Routine maintenance for veneers, implants, and aligner wearers' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Pewarnaan Biofilm & Pemeriksaan Gusi', en: 'Biofilm Disclosure & Gum Assessment' },
        description: {
          id: 'Dokter menggunakan pewarna organik aman untuk memetakan plak tak kasatmata secara presisi.',
          en: 'Your clinician applies a safe organic dye to map invisible plaque zones with precision.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Terapi AirFlow Hangat 40°C', en: '40°C Warm AirFlow Therapy' },
        description: {
          id: 'Semprotan air hangat dan bubuk erythritol 14 mikron mengangkat noda tanpa mengikis email gigi.',
          en: 'A warm jet of water and 14-micron erythritol powder lifts biofilm without scratching enamel.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Piezón No-Pain untuk Karang Keras', en: 'Piezón No-Pain for Hardened Calculus' },
        description: {
          id: 'Sensor pintar menyesuaikan daya ultrasonik hanya saat menyentuh karang gigi yang mengeras.',
          en: 'Smart feedback adjusts ultrasonic power only on contact with calcified tartar.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Poles Remineralisasi & Panduan Rumah', en: 'Remineralizing Polish & Home Plan' },
        description: {
          id: 'Lapisan pelindung email diaplikasikan bersama panduan perawatan rumahan yang personal.',
          en: 'Enamel-strengthening paste is applied alongside a calm, practical home care guide.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Air dipanaskan otomatis hingga 40°C, pilihan gel kebas topikal gratis untuk area gusi sensitif, serta headphone peredam bising.',
      en: 'Water automatically warmed to 40°C, complimentary topical numbing gel for sensitive gumlines, and active noise-canceling headphones.',
    },
    prepChecklist: [
      { id: 'Sikat gigi seperti biasa sebelum kedatangan; tidak perlu berpuasa.', en: 'Brush normally before arrival; no fasting required.' },
      { id: 'Informasikan jika Anda sedang hamil atau mengonsumsi obat pengencer darah.', en: 'Inform your clinician if you are pregnant or taking blood thinners.' },
      { id: 'Hindari kopi pekat atau teh selama 3 jam setelah tindakan agar hasil poles optimal.', en: 'Avoid dark coffee or tea for 3 hours post-visit to keep enamel freshly sealed.' },
    ],
    faqs: [
      {
        q: { id: 'Apakah Scaling AirFlow benar-benar tidak ngilu?', en: 'Is AirFlow Scaling genuinely comfortable for sensitive teeth?' },
        a: {
          id: 'Suhu air hangat 40°C dan partikel halus mengurangi rasa ngilu drastis dibanding scaling logam dingin. Untuk area super sensitif, dokter dapat mengoleskan gel kebas topikal.',
          en: 'Warm 40°C water and fine erythritol particles dramatically reduce sensitivity compared to cold metal tips. Topical numbing gel is also available upon request.',
        },
      },
      {
        q: { id: 'Berapa lama durasi perawatan?', en: 'How long does the appointment take?' },
        a: {
          id: 'Sekitar 45 menit termasuk pemeriksaan menyeluruh, sesi AirFlow, dan sesi tanya jawab tanpa terburu-buru.',
          en: 'Approximately 45 minutes including a thorough exam, AirFlow therapy, and unhurried Q&A.',
        },
      },
      {
        q: { id: 'Apakah ditanggung asuransi kesehatan?', en: 'Is this procedure covered by dental insurance?' },
        a: {
          id: 'Ya, perawatan preventif seperti scaling umumnya termasuk dalam manfaat rawat jalan gigi mayoritas asuransi rekanan cashless & reimbursement kami.',
          en: 'Yes, preventive scaling is generally eligible under outpatient dental benefits across most of our cashless and reimbursement insurance partners.',
        },
      },
      {
        q: { id: 'Seberapa sering sebaiknya dilakukan?', en: 'How often is AirFlow recommended?' },
        a: {
          id: 'Setiap 6 bulan sekali untuk menjaga gusi tetap sehat dan mencegah radang periodontal.',
          en: 'Every 6 months to maintain calm gum health and prevent periodontal inflammation.',
        },
      },
    ],
  },
  {
    slug: 'porcelain-veneers',
    name: {
      id: 'Veneer Porselen E.max Ultra-Tipis',
      en: 'Ultra-Thin Porcelain Veneers',
    },
    shortSummary: {
      id: 'Restorasi estetika porselen berlapis tipis dengan desain senyum 3D yang natural dan proporsional.',
      en: 'Hand-layered ultra-thin E.max porcelain restorations designed with 3D smile simulation for natural translucency.',
    },
    anxietyFreeIntro: {
      id: 'Kami menolak tampilan gigi "putih kapur" yang kaku. Setiap veneer dirancang bersama drg. Sp.Pros dengan preparasi minimal agar email asli Anda tetap terjaga dan hasilnya menyatu alami dengan wajah.',
      en: 'We reject artificial, opaque "piano-key" veneers. Each porcelain layer is crafted with our Prosthodontist using conservative enamel preparation for lifelike translucency.',
    },
    category: 'aesthetic',
    personaGroup: 'aesthetic-ortho',
    durationMinutes: 90,
    visitsLabel: { id: '2–3 Kunjungan (2–3 Minggu)', en: '2–3 Visits (2–3 Weeks)' },
    painComfortLabel: { id: 'Preparasi Minimal · Anestesi Mikro', en: 'Minimal Prep · Micro-Anesthesia' },
    priceMinIdr: 4500000,
    priceMaxIdr: 6500000,
    unitLabel: { id: 'per gigi', en: 'per tooth' },
    specialistRole: 'Sp.Pros',
    insuranceEligible: false,
    image: ALBA_ASSETS.caseVeneerAfter,
    idealFor: [
      { id: 'Celah antar gigi (diastema) atau tepi gigi yang aus/cuil', en: 'Spaces between teeth (diastema) or worn, chipped edges' },
      { id: 'Perubahan warna intrinsik yang tidak merespons bleaching', en: 'Intrinsic discoloration unresponsive to standard whitening' },
      { id: 'Bentuk gigi asimetris yang ingin diselaraskan secara natural', en: 'Asymmetrical tooth proportions seeking natural harmony' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Pemindaian 3D iTero & Digital Smile Trial', en: 'iTero 3D Scan & Digital Smile Trial' },
        description: {
          id: 'Anda mencoba simulasi bentuk senyum langsung di gigi (mock-up sementara) sebelum tindakan apa pun dilakukan.',
          en: 'Test-drive your new smile shape via a reversible intraoral mock-up before any tooth preparation begins.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Preparasi Konservatif Berbantuan Mikroskop', en: 'Conservative Enamel-Safe Preparation' },
        description: {
          id: 'Pengasahan ultra-minimal (0.3–0.5 mm) di bawah anestesi mikro yang lembut serta pemasangan veneer sementara.',
          en: 'Ultra-minimal 0.3–0.5 mm contouring under gentle micro-anesthesia with refined temporary veneers.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Pembuatan Porselen E.max oleh Master Ceramist', en: 'Bespoke E.max Porcelain Layering' },
        description: {
          id: 'Setiap veneer dilapis secara manual untuk meniru translusensi tepi gigi alami.',
          en: 'Each veneer is hand-layered to replicate natural incisal translucency and surface micro-texture.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Try-In Warna & Bonding Presisi', en: 'Shade Verification & Precision Bonding' },
        description: {
          id: 'Pengecekan warna di bawah cahaya natural dan perekatan permanen dengan isolasi rubber dam.',
          en: 'Natural-light shade check followed by rubber-dam isolated adhesive bonding.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Tanpa cetak sendok berlendir berkat pemindai 3D iTero 5D, gel kebas topikal sebelum anestesi mikro, serta hiburan langit-langit selama sesi.',
      en: 'Zero gagging impression putty thanks to iTero 5D optical scanning, warm topical gel prior to micro-anesthesia, and ceiling cinema.',
    },
    prepChecklist: [
      { id: 'Bawa referensi foto senyum alami yang Anda sukai untuk diskusi proporsi wajah.', en: 'Bring any natural smile references you admire to discuss facial proportions.' },
      { id: 'Lakukan scaling AirFlow terlebih dahulu bila terdapat radang gusi ringan.', en: 'Complete AirFlow scaling beforehand if mild gum inflammation is present.' },
      { id: 'Siapkan waktu 90 menit dengan tenang agar evaluasi warna dilakukan optimal.', en: 'Set aside an unhurried 90 minutes for meticulous shade and bite evaluation.' },
    ],
    faqs: [
      {
        q: { id: 'Apakah gigi asli harus diasah banyak?', en: 'Do my natural teeth need to be shaved down heavily?' },
        a: {
          id: 'Tidak. Kami menerapkan prinsip biomimetik konservatif (0.3–0.5 mm pada lapisan email) dan tidak melakukan teknik pemotongan gigi agresif.',
          en: 'No. We follow conservative biomimetic guidelines (0.3–0.5 mm within enamel) and never perform aggressive crown-style shaving for standard veneers.',
        },
      },
      {
        q: { id: 'Berapa lama daya tahan veneer porselen E.max?', en: 'How long do E.max porcelain veneers last?' },
        a: {
          id: 'Dengan perawatan harian yang baik, kontrol rutin 6 bulan, dan pelindung malam (nightguard) bila ada kebiasaan menggertakkan gigi, veneer porselen dapat bertahan 10–15 tahun.',
          en: 'With consistent hygiene, 6-month checkups, and a nightguard if you clench, E.max porcelain veneers typically last 10–15 years.',
        },
      },
      {
        q: { id: 'Apakah tersedia cicilan 0%?', en: 'Is 0% installment financing available?' },
        a: {
          id: 'Ya, tersedia cicilan 0% hingga 12 bulan untuk kartu kredit rekanan BCA, Mandiri, dan BNI.',
          en: 'Yes, 0% installment plans up to 12 months are available via partner BCA, Mandiri, and BNI credit cards.',
        },
      },
      {
        q: { id: 'Apakah veneer bisa dibuat sangat natural dan tidak terlalu putih?', en: 'Can the shade look completely natural rather than overly bright?' },
        a: {
          id: 'Tentu. Sebagian besar pasien Alba memilih warna natural BL4 atau A1 yang cerah namun tetap menyatu dengan sklera mata dan warna kulit.',
          en: 'Absolutely. Most Alba patients select natural BL4 or A1 shades harmonized to their complexion and natural enamel translucency.',
        },
      },
    ],
  },
  {
    slug: 'clear-aligners',
    name: {
      id: 'Aligner Transparan 3D',
      en: 'Digital Clear Aligners',
    },
    shortSummary: {
      id: 'Perapihan susunan gigi tanpa kawat logam, dapat dilepas saat makan, dan dirancang penuh oleh Sp.Ort.',
      en: 'Removable, nearly invisible orthodontic aligners digitally planned and supervised by our Orthodontist.',
    },
    anxietyFreeIntro: {
      id: 'Merapikan gigi kini tanpa sariawan kawat atau rasa canggung saat presentasi kerja. Dengan pemindaian 3D iTero 5D, Anda langsung melihat simulasi pergerakan gigi sejak kunjungan pertama.',
      en: 'Straighten your teeth without metal brackets or work-meeting self-consciousness. With iTero 5D scanning, preview your projected alignment during your very first visit.',
    },
    category: 'orthodontic',
    personaGroup: 'aesthetic-ortho',
    durationMinutes: 60,
    visitsLabel: { id: 'Kontrol tiap 6–8 Minggu (6–18 Bulan)', en: 'Check-ins every 6–8 Weeks (6–18 Months)' },
    painComfortLabel: { id: 'Tanpa Kawat · Tanpa Cetak Putty', en: 'Wire-Free · Digital 3D Scan' },
    priceMinIdr: 14500000,
    priceMaxIdr: 38000000,
    unitLabel: { id: 'per paket rahang/penuh', en: 'per arch / full case' },
    specialistRole: 'Sp.Ort',
    insuranceEligible: false,
    image: ALBA_ASSETS.caseAlignerAfter,
    idealFor: [
      { id: 'Gigi berjejal ringan hingga berat atau bercelah', en: 'Mild to complex crowding or spacing' },
      { id: 'Gigitan dalam (overbite), silang (crossbite), atau relaps pasca behel lama', en: 'Overbite, crossbite, or post-braces relapse' },
      { id: 'Profesional dan ekspatriat yang membutuhkan jadwal kontrol fleksibel', en: 'Professionals and expats needing flexible check-in intervals' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Pemindaian 3D iTero 5D & Foto Klinis', en: 'iTero 5D Optical Scan & Records' },
        description: {
          id: 'Pemindaian optik 3 menit memetakan seluruh rahang tanpa bahan cetak yang memicu mual.',
          en: 'A 3-minute optical scan maps both arches with zero messy impression trays.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Rencana Pergerakan Digital oleh Sp.Ort', en: 'Orthodontist-Led Digital Plan' },
        description: {
          id: 'drg. Sp.Ort menyusun tahapan pergerakan akar dan mahkota secara biomekanik aman.',
          en: 'Our Orthodontist customizes root and crown biomechanics to protect long-term gum health.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Pemasangan Attachment & Set Aligner Pertama', en: 'Attachment Placement & First Trays' },
        description: {
          id: 'Anda membawa pulang beberapa set aligner dengan panduan jadwal ganti mingguan.',
          en: 'Receive your custom aligner sets with a simple weekly tray-change guide.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Retensi Jangka Panjang', en: 'Long-Term Retention' },
        description: {
          id: 'Retainer bening presisi menjaga posisi gigi baru tetap stabil setelah perawatan selesai.',
          en: 'Precision clear retainers keep your newly aligned smile stable after completion.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Material medical-grade thermoplastic dengan potongan tepi gusi halus agar nyaman dipakai 20–22 jam sehari.',
      en: 'Smooth scalloped medical-grade thermoplastic trays engineered for comfortable 20–22 hour daily wear.',
    },
    prepChecklist: [
      { id: 'Bawa hasil rontgen panoramik terakhir bila ada (tersedia fasilitas CBCT di studio).', en: 'Bring recent panoramic X-rays if available (on-site CBCT imaging available).' },
      { id: 'Pastikan gigi berlubang ditangani sebelum cetak aligner dimulai.', en: 'Active cavities should be restored prior to starting aligner trays.' },
    ],
    faqs: [
      {
        q: { id: 'Apa bedanya paket Rp 14,5 jt dan Rp 38 jt?', en: 'What determines the Rp 14.5M vs Rp 38M range?' },
        a: {
          id: 'Biaya bergantung pada jumlah set aligner dan tingkat kompleksitas gigitan (Express/Lite untuk relaps ringan hingga Comprehensive untuk koreksi gigitan penuh).',
          en: 'Pricing reflects the number of aligner trays and bite complexity—from Express/Lite for minor relapse to Comprehensive full-arch bite correction.',
        },
      },
      {
        q: { id: 'Berapa jam aligner harus dipakai setiap hari?', en: 'How many hours per day must aligners be worn?' },
        a: {
          id: 'Idealnya 20–22 jam per hari dan hanya dilepas saat makan, minum selain air putih, dan menyikat gigi.',
          en: 'Ideally 20–22 hours daily, removed only for meals, non-water drinks, and brushing.',
        },
      },
      {
        q: { id: 'Apakah bisa kontrol jika sering bepergian ke luar kota/negeri?', en: 'Can I travel frequently while on clear aligners?' },
        a: {
          id: 'Ya, kunjungan tatap muka cukup setiap 6–8 minggu dan progres bisa dipantau secara berkala.',
          en: 'Yes, in-studio check-ins are typically spaced every 6–8 weeks with remote progress check-ins when traveling.',
        },
      },
    ],
  },
  {
    slug: 'root-canal',
    name: {
      id: 'Perawatan Saluran Akar Mikroskopik',
      en: 'Microscopic Root Canal Therapy',
    },
    shortSummary: {
      id: 'Menyelamatkan gigi berlubang dalam atau berdenyut dengan mikroskop Zeiss dan anestesi bebas nyeri.',
      en: 'Save deeply decayed or throbbing teeth comfortably using Zeiss dental microscopy and gentle anesthesia.',
    },
    anxietyFreeIntro: {
      id: 'Mitos perawatan saluran akar yang menyakitkan berasal dari teknologi lama. Dengan mikroskop pembesaran 25× dan anestesi mikro modern, tindakan ini terasa setenang penambalan biasa—dan langsung meredakan nyeri berdenyut.',
      en: 'Outdated myths about painful root canals belong in the past. With 25× Zeiss magnification and modern micro-anesthesia, treatment feels as calm as a routine filling—and stops throbbing pain.',
    },
    category: 'restorative',
    personaGroup: 'pain-urgent',
    durationMinutes: 60,
    visitsLabel: { id: '1–2 Kunjungan', en: '1–2 Visits' },
    painComfortLabel: { id: 'Anestesi Mikro · Mikroskop Zeiss', en: 'Micro-Anesthesia · Zeiss Scope' },
    priceMinIdr: 2800000,
    priceMaxIdr: 5200000,
    unitLabel: { id: 'per gigi', en: 'per tooth' },
    specialistRole: 'Sp.KG',
    insuranceEligible: true,
    image: ALBA_ASSETS.treatmentSuite,
    idealFor: [
      { id: 'Nyeri berdenyut spontan terutama saat malam hari', en: 'Spontaneous throbbing pain, especially at night' },
      { id: 'Ngilu berkepanjangan setelah minum panas atau dingin', en: 'Lingering sensitivity to hot or cold drinks' },
      { id: 'Gigi berlubang dalam atau retak yang ingin diselamatkan dari pencabutan', en: 'Deeply decayed or fractured teeth you wish to save from extraction' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Foto Digital & Verifikasi Kebas Penuh', en: 'Digital X-Ray & Full Comfort Numbing' },
        description: {
          id: 'Gel kebas topikal dilanjutkan anestesi mikro; dokter baru memulai setelah Anda memberi sinyal 100% nyaman.',
          en: 'Topical gel followed by micro-anesthesia; we only begin once you confirm complete numbness.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Isolasi Steril & Pembersihan Mikroskopik', en: 'Rubber Dam Isolation & Microscopic Cleaning' },
        description: {
          id: 'Saluran akar dibersihkan presisi menggunakan mikroskop Zeiss dan instrumen rotary fleksibel.',
          en: 'Root canals are thoroughly disinfected under Zeiss magnification with flexible rotary instruments.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Pengisian Biokompatibel Kedap Bakteri', en: 'Biocompatible 3D Canal Sealing' },
        description: {
          id: 'Saluran ditutup rapat untuk mencegah infeksi ulang.',
          en: 'Canals are sealed tightly to prevent bacterial re-entry.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Restorasi Akhir (Onlay / Crown)', en: 'Final Protective Restoration' },
        description: {
          id: 'Gigi diperkuat kembali agar aman dipakai mengunyah jangka panjang.',
          en: 'The tooth is structurally reinforced for comfortable long-term chewing.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Hand-signal berhenti kapan saja, anestesi bertahap tanpa sensasi menyengat, dan penopang rahang empuk agar mulut tidak pegal.',
      en: 'Stop-anytime hand signal agreement, buffered slow-release anesthesia without stinging, and a soft bite cushion to prevent jaw fatigue.',
    },
    prepChecklist: [
      { id: 'Makan secukupnya 1–2 jam sebelum tindakan karena bibir akan terasa kebas pasca perawatan.', en: 'Eat a light meal 1–2 hours beforehand as numbness lasts ~2 hours post-visit.' },
      { id: 'Catat obat pereda nyeri atau antibiotik yang sudah Anda konsumsi sebelumnya.', en: 'Note any painkillers or antibiotics you have already taken.' },
    ],
    faqs: [
      {
        q: { id: 'Apakah sakit saat tindakan berlangsung?', en: 'Will I feel pain during the root canal?' },
        a: {
          id: 'Tidak. Kami memastikan area saraf kebas menyeluruh sebelum bekerja dan Anda memiliki kendali penuh untuk meminta jeda kapan saja.',
          en: 'No. We verify complete numbness before proceeding and you can pause at any moment using a simple hand signal.',
        },
      },
      {
        q: { id: 'Apakah tersedia slot darurat di hari yang sama?', en: 'Are same-day emergency slots available?' },
        a: {
          id: 'Ya, setiap cabang menyediakan blok jadwal khusus setiap hari untuk nyeri akut atau pembengkakan.',
          en: 'Yes, every branch reserves dedicated daily blocks for acute toothaches or swelling.',
        },
      },
      {
        q: { id: 'Apakah perawatan saluran akar ditanggung asuransi?', en: 'Is root canal treatment covered by insurance?' },
        a: {
          id: 'Sebagian besar polis asuransi kesehatan dengan manfaat gigi menanggung perawatan konservasi saluran akar.',
          en: 'Most health policies with dental riders cover restorative endodontic treatment.',
        },
      },
    ],
  },
  {
    slug: 'dental-implants',
    name: {
      id: 'Implan Gigi 3D Guided',
      en: '3D-Guided Titanium Dental Implants',
    },
    shortSummary: {
      id: 'Pengganti akar gigi permanen berbahan titanium Swiss/Korea dengan panduan bedah CBCT 3D presisi tinggi.',
      en: 'Permanent biocompatible Swiss/Korean titanium tooth replacement placed with 3D CBCT surgical precision.',
    },
    anxietyFreeIntro: {
      id: 'Perencanaan 3D CBCT memungkinkan pemasangan implan dengan sayatan mikro minimal—sehingga pemulihan jauh lebih tenang dan cepat dibanding teknik konvensional.',
      en: 'Digital 3D CBCT planning enables minimally invasive placement with minimal tissue disruption—resulting in a noticeably calmer, faster recovery.',
    },
    category: 'surgical',
    personaGroup: 'restorative' as never, // replaced below
    durationMinutes: 90,
    visitsLabel: { id: '2 Tahap (3–4 Bulan Osseointegrasi)', en: '2 Stages (3–4 Months Healing)' },
    painComfortLabel: { id: 'Panduan 3D · Sayatan Mikro', en: '3D Guided · Minimally Invasive' },
    priceMinIdr: 16000000,
    priceMaxIdr: 26000000,
    unitLabel: { id: 'per implan + mahkota', en: 'per implant + crown' },
    specialistRole: 'Sp.B.M.M. / Sp.Pros',
    insuranceEligible: false,
    image: ALBA_ASSETS.techCbctRoom,
    idealFor: [
      { id: 'Kehilangan 1 atau lebih gigi permanen tanpa ingin mengasah gigi sebelahnya', en: 'Replacing 1 or more missing teeth without grinding adjacent healthy teeth' },
      { id: 'Mengganti gigi tiruan lepasan yang terasa longgar saat makan', en: 'Upgrading loose removable dentures to a stable fixed feel' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Pemindaian CBCT 3D & Evaluasi Tulang', en: '3D CBCT Bone Mapping' },
        description: {
          id: 'Mengukur ketebalan tulang rahang dan posisi saraf hingga ketelitian sub-milimeter.',
          en: 'Measures jawbone density and nerve proximity to sub-millimeter accuracy.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Pemasangan Titanium dengan Surgical Guide 3D', en: '3D Surgical-Guide Implant Placement' },
        description: {
          id: 'Kolaborasi Sp.B.M.M. dan Sp.Pros memasang implan dengan trauma jaringan sangat minimal.',
          en: 'Joint Oral Surgeon & Prosthodontist placement with minimal tissue trauma.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Fase Penyatuan Tulang (Osseointegrasi)', en: 'Natural Bone Integration Phase' },
        description: {
          id: 'Implan menyatu stabil dengan tulang sementara mahkota sementara menjaga estetika senyum.',
          en: 'The titanium post integrates naturally while a discreet temporary preserves your smile.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Pemasangan Mahkota Zirkonia Kustom', en: 'Custom Zirconia Crown Delivery' },
        description: {
          id: 'Mahkota porselen presisi terasa dan berfungsi menyerupai gigi asli.',
          en: 'A bespoke ceramic crown engineered to look and chew like a natural tooth.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Ruang bedah steril Class-B, anestesi lokal modern dengan opsi sedasi ringan, serta panduan pemulihan 24 jam via perawat WhatsApp.',
      en: 'Class-B sterile surgical suite, modern buffered anesthesia with optional mild sedation, and 24-hour nurse WhatsApp check-ins.',
    },
    prepChecklist: [
      { id: 'Informasikan riwayat diabetes, hipertensi, atau obat rutin saat konsultasi awal.', en: 'Share any diabetes, blood pressure, or regular medication history during consultation.' },
      { id: 'Istirahat cukup malam sebelumnya dan hindari merokok minimal 48 jam sebelum tindakan.', en: 'Rest well the night prior and avoid smoking for at least 48 hours beforehand.' },
    ],
    faqs: [
      {
        q: { id: 'Apakah harga sudah termasuk mahkota gigi di atasnya?', en: 'Does the price range include the final crown?' },
        a: {
          id: 'Ya, kisaran Rp 16–26 juta mencakup fixture implan (sistem Korea atau Swiss Straumann), abutment, dan mahkota porselen zirkonia akhir.',
          en: 'Yes, the Rp 16M–26M range covers the implant fixture (Korean or Swiss Straumann), abutment, and final zirconia porcelain crown.',
        },
      },
      {
        q: { id: 'Berapa lama waktu pemulihan setelah pemasangan?', en: 'What is recovery like after implant placement?' },
        a: {
          id: 'Sebagian besar pasien kembali bekerja keesokan harinya dengan bengkak minimal yang mereda dalam 2–3 hari.',
          en: 'Most patients return to desk work the next day, with mild swelling settling within 2–3 days.',
        },
      },
    ],
  },
  {
    slug: 'laser-whitening',
    name: {
      id: 'Bleaching Gigi Laser Cold-Light',
      en: 'Cold-Light Laser Whitening',
    },
    shortSummary: {
      id: 'Mencerahkan warna gigi 3–6 tingkat dalam 1 kunjungan dengan gel desensitizing pelindung email.',
      en: 'Brighten enamel 3–6 shades in a single calm visit with built-in potassium nitrate desensitizing protection.',
    },
    anxietyFreeIntro: {
      id: 'Protokol cahaya dingin kami tidak memanaskan saraf gigi dan selalu didahului pelapis pelindung gusi serta gel anti-ngilu, sehingga hasil cerah tetap nyaman.',
      en: 'Our cold-light LED protocol never overheats the nerve and always pairs with gingival barriers plus desensitizing serum for bright, comfortable results.',
    },
    category: 'aesthetic',
    personaGroup: 'aesthetic-ortho',
    durationMinutes: 60,
    visitsLabel: { id: '1 Kunjungan (60 Menit)', en: '1 Visit (60 Mins)' },
    painComfortLabel: { id: 'Gel Anti-Ngilu · Cold-Light', en: 'Desensitizing Gel · Cold-Light' },
    priceMinIdr: 3200000,
    priceMaxIdr: 4800000,
    unitLabel: { id: 'per sesi', en: 'per session' },
    specialistRole: 'Sp.Pros / Sp.Perio',
    insuranceEligible: false,
    image: ALBA_ASSETS.caseVeneerAfter,
    idealFor: [
      { id: 'Gigi menguning akibat kopi, teh, wine, atau faktor usia', en: 'Yellowing from coffee, tea, wine, or natural aging' },
      { id: 'Persiapan pernikahan, kelulusan, atau acara penting dalam waktu dekat', en: 'Upcoming weddings, portraits, or milestone events' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Pengukuran Warna Awal (Vita Shade)', en: 'Baseline Vita Shade Measurement' },
        description: {
          id: 'Dokumentasi warna gigi sebelum tindakan untuk memantau peningkatan secara objektif.',
          en: 'Objective baseline shade mapping prior to treatment.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Perlindungan Gusi & Bibir', en: 'Complete Gum & Lip Protection' },
        description: {
          id: 'Pelindung cair mengisolasi seluruh tepi gusi agar gel hanya bekerja pada email.',
          en: 'A light-cured barrier protects gums completely so gel touches enamel only.',
        },
      },
      {
        stepNumber: '03',
        title: { id: '3 Siklus Aktivasi Cold-Light', en: '3 Gentle Cold-Light Cycles' },
        description: {
          id: 'Tiga sesi 15 menit sambil bersantai menonton tayangan pilihan Anda.',
          en: 'Three relaxed 15-minute cycles while you unwind with ceiling entertainment.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Serum Remineralisasi Nano-Hydroxyapatite', en: 'Nano-Hydroxyapatite Relief Serum' },
        description: {
          id: 'Menutup pori mikro email segera setelah bleaching untuk meminimalkan ngilu.',
          en: 'Seals enamel micro-pores immediately afterward to minimize post-visit sensitivity.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Kombinasi formula pH netral + serum nano-hydroxyapatite pasca tindakan menjaga email tetap kuat dan nyaman.',
      en: 'Neutral-pH whitening formula paired with post-treatment nano-hydroxyapatite keeps enamel comfortable.',
    },
    prepChecklist: [
      { id: 'Disarankan melakukan Scaling AirFlow dalam 3 bulan terakhir agar gel meresap merata.', en: 'AirFlow scaling within the past 3 months is recommended for even shade lift.' },
      { id: 'Terapkan "White Diet" (hindari kopi, teh, kari, kecap) selama 48 jam pasca tindakan.', en: 'Follow a "White Diet" (avoid coffee, tea, curry, soy sauce) for 48 hours afterward.' },
    ],
    faqs: [
      {
        q: { id: 'Berapa tingkat kecerahan yang realistis dicapai?', en: 'How many shades brighter can I realistically expect?' },
        a: {
          id: 'Rata-rata 3–6 tingkat pada skala Vita dalam 1 kunjungan, tergantung warna dasar alami email masing-masing pasien.',
          en: 'Typically 3–6 shades on the Vita guide in a single session, depending on your natural enamel baseline.',
        },
      },
      {
        q: { id: 'Apakah aman untuk gigi sensitif?', en: 'Is it safe for sensitive teeth?' },
        a: {
          id: 'Ya, dokter menyesuaikan konsentrasi gel dan mengaplikasikan serum desensitizing sebelum serta sesudah sesi.',
          en: 'Yes, your clinician tailors gel concentration and applies desensitizing serum before and after each cycle.',
        },
      },
    ],
  },
  {
    slug: 'pediatric-dentistry',
    name: {
      id: 'Perawatan Gigi Anak Ramah Sensorik',
      en: 'Gentle Pediatric Dental Visit',
    },
    shortSummary: {
      id: 'Pengalaman ke dokter gigi yang hangat dan bebas trauma bersama drg. Sp.KGA di ruang khusus anak.',
      en: 'Warm, trauma-free kids dentistry with our Pediatric Specialist in a calm sensory-friendly studio.',
    },
    anxietyFreeIntro: {
      id: 'Kami menerapkan metode Tell–Show–Do tanpa paksaan. Anak-anak diperkenalkan secara santai dengan alat-alat "sikat angin & kamera gigi" agar mereka tumbuh tanpa takut ke dokter gigi.',
      en: 'We practice unhurried Tell–Show–Do dentistry with zero coercion—introducing kids gently to our "wind brush and tooth camera" so they grow up confident.',
    },
    category: 'pediatric',
    personaGroup: 'pediatric',
    durationMinutes: 30,
    visitsLabel: { id: '1 Kunjungan (30 Menit)', en: '1 Visit (30 Mins)' },
    painComfortLabel: { id: 'Metode Tell–Show–Do · Ruang Anak', en: 'Tell–Show–Do · Kids Sensory Room' },
    priceMinIdr: 350000,
    priceMaxIdr: 750000,
    unitLabel: { id: 'per kunjungan', en: 'per visit' },
    specialistRole: 'Sp.KGA',
    insuranceEligible: true,
    image: ALBA_ASSETS.branchBsd,
    idealFor: [
      { id: 'Kunjungan pertama anak usia 1–12 tahun', en: 'First dental visits for children aged 1–12' },
      { id: 'Anak yang pernah memiliki pengalaman kurang nyaman di klinik lain', en: 'Children who felt anxious at previous clinics' },
      { id: 'Aplikasi fluoride varnish, fissure sealant, dan pemantauan tumbuh kembang rahang', en: 'Fluoride varnish, fissure sealants, and jaw growth monitoring' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Adaptasi Santai di Kids Sensory Corner', en: 'Calm Arrival at Kids Sensory Corner' },
        description: {
          id: 'Anak bermain sejenak sambil mengenal dokter di ruang terang bernuansa kayu hangat.',
          en: 'Kids unwind in our sunlit play nook while meeting the dentist at their own pace.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Pemeriksaan Tell–Show–Do', en: 'Gentle Tell–Show–Do Exam' },
        description: {
          id: 'Setiap langkah dijelaskan dengan bahasa ramah anak dan diperlihatkan dulu di tangan mereka.',
          en: 'Every step is explained in kid-friendly terms and demonstrated gently on their hand first.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Pembersihan Lembut & Pelindung Fluoride', en: 'Gentle Polish & Fluoride Shield' },
        description: {
          id: 'Menghilangkan plak dengan pasta rasa buah alami dan melapisi email untuk mencegah karies.',
          en: 'Removes plaque with mild fruit-flavored paste and applies cavity-preventing fluoride varnish.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Laporan Tumbuh Kembang untuk Orang Tua', en: 'Growth & Brushing Guide for Parents' },
        description: {
          id: 'Panduan sikat gigi praktis dan jadwal kontrol berikutnya bersama orang tua.',
          en: 'Clear brushing coaching and developmental milestones shared with parents.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Ruang khusus dengan pencahayaan lembut, layar kartun di langit-langit, serta pendekatan psikologi anak oleh drg. Sp.KGA.',
      en: 'Soft-lit pediatric suite, ceiling cartoons, and child-centered behavioral care by our Pediatric Dental Specialist.',
    },
    prepChecklist: [
      { id: 'Ceritakan kunjungan ini sebagai "menghitung dan memoles gigi" tanpa menyebut kata "sakit" atau "suntik".', en: 'Frame the visit positively as "counting and polishing teeth"—avoid words like "hurt" or "shot".' },
      { id: 'Pilih jadwal pagi atau setelah tidur siang saat suasana hati anak paling segar.', en: 'Choose a morning or post-nap slot when your child is well-rested.' },
    ],
    faqs: [
      {
        q: { id: 'Usia berapa anak sebaiknya mulai ke dokter gigi?', en: 'At what age should a child first visit the dentist?' },
        a: {
          id: 'Ikatan Dokter Gigi Anak Indonesia (IDGAI) menyarankan kunjungan pertama saat gigi susu pertama tumbuh atau paling lambat usia 1 tahun.',
          en: 'Pediatric dental guidelines recommend the first visit when the first tooth erupts or by age 1.',
        },
      },
      {
        q: { id: 'Apakah orang tua boleh mendampingi di dalam ruangan?', en: 'Can parents stay inside the suite during the visit?' },
        a: {
          id: 'Tentu, orang tua sangat dipersilakan mendampingi di dalam suite selama seluruh proses pemeriksaan.',
          en: 'Always—parents are welcome right beside their child throughout the entire visit.',
        },
      },
    ],
  },
  {
    slug: 'wisdom-tooth-surgery',
    name: {
      id: 'Odontektomi Gigi Bungsu Tanpa Trauma',
      en: 'Painless Wisdom Tooth Surgery',
    },
    shortSummary: {
      id: 'Penanganan gigi bungsu impaksi oleh Dokter Bedah Mulut (Sp.B.M.M.) berpanduan CBCT 3D dengan pemulihan cepat.',
      en: 'Impacted wisdom tooth removal by our Oral & Maxillofacial Surgeon guided by 3D CBCT for smoother recovery.',
    },
    anxietyFreeIntro: {
      id: 'Gigi bungsu miring tidak perlu menjadi mimpi buruk. Pemetaan saraf 3D CBCT dan teknik piezoelektrik atraumatik membantu mengurangi bengkak pasca tindakan secara signifikan.',
      en: 'Impacted wisdom teeth do not need to feel intimidating. 3D CBCT nerve mapping and atraumatic ultrasonic techniques help keep post-op swelling remarkably low.',
    },
    category: 'surgical',
    personaGroup: 'pain-urgent',
    durationMinutes: 60,
    visitsLabel: { id: '1 Tindakan + 1 Kontrol Jahitan (Hari ke-7)', en: '1 Procedure + Day-7 Follow-Up' },
    painComfortLabel: { id: 'Sp.B.M.M. · Panduan Saraf CBCT 3D', en: 'Oral Surgeon · 3D Nerve Mapping' },
    priceMinIdr: 3500000,
    priceMaxIdr: 6800000,
    unitLabel: { id: 'per gigi', en: 'per tooth' },
    specialistRole: 'Sp.B.M.M.',
    insuranceEligible: true,
    image: ALBA_ASSETS.techCbctRoom,
    idealFor: [
      { id: 'Nyeri berulang atau bengkak di gusi belakang rahang', en: 'Recurring ache or gum swelling behind back molars' },
      { id: 'Gigi bungsu tumbuh miring menekan gigi sebelahnya', en: 'Angled or horizontally impacted wisdom teeth pressing adjacent molars' },
      { id: 'Rekomendasi ortodontis sebelum atau sesudah aligner', en: 'Orthodontic recommendation before or after alignment' },
    ],
    clinicalSteps: [
      {
        stepNumber: '01',
        title: { id: 'Pemetaan Akar & Saraf via CBCT 3D', en: '3D CBCT Root & Nerve Mapping' },
        description: {
          id: 'Menentukan posisi pasti saraf rahang bawah sebelum tindakan untuk keamanan maksimal.',
          en: 'Maps exact proximity to the mandibular nerve prior to surgery for safety.',
        },
      },
      {
        stepNumber: '02',
        title: { id: 'Anestesi Lokal Mendalam & Ruang Tenang', en: 'Deep Local Anesthesia & Calm Suite' },
        description: {
          id: 'Gel kebas topikal dan blok anestesi menyeluruh memastikan Anda hanya merasakan tekanan ringan.',
          en: 'Topical gel and full nerve-block anesthesia ensure you feel only gentle pressure.',
        },
      },
      {
        stepNumber: '03',
        title: { id: 'Ekstraksi Atraumatik & PRF (Opsional)', en: 'Atraumatic Removal & Healing Closure' },
        description: {
          id: 'Pengambilan presisi oleh Sp.B.M.M. untuk menjaga tulang sekitar dan mempercepat penyembuhan.',
          en: 'Precision removal by our Oral Surgeon preserving surrounding bone for faster healing.',
        },
      },
      {
        stepNumber: '04',
        title: { id: 'Kit Pemulihan & Check-In Perawat 24 Jam', en: 'Recovery Kit & 24-Hour Nurse Check-In' },
        description: {
          id: 'Anda pulang membawa kompres dingin, resep lengkap, dan pemantauan langsung via WhatsApp.',
          en: 'Go home with a cold pack, clear medication schedule, and proactive WhatsApp follow-up.',
        },
      },
    ],
    comfortProtocol: {
      id: 'Ditangani langsung oleh Dokter Spesialis Bedah Mulut (Sp.B.M.M.) dengan instrumen steril Class-B dan panduan obat pasca tindakan yang jelas.',
      en: 'Performed exclusively by a board-certified Oral & Maxillofacial Surgeon using Class-B sterilized instruments and clear recovery protocols.',
    },
    prepChecklist: [
      { id: 'Makan makanan bergizi 1–2 jam sebelum jadwal karena Anda akan mengonsumsi makanan lunak setelahnya.', en: 'Have a full meal 1–2 hours prior as you will transition to soft foods afterward.' },
      { id: 'Kenakan pakaian nyaman dan hindari aktivitas olahraga berat selama 48 jam setelah tindakan.', en: 'Wear comfortable attire and plan to skip strenuous exercise for 48 hours post-op.' },
    ],
    faqs: [
      {
        q: { id: 'Berapa lama bengkak setelah operasi gigi bungsu?', en: 'How long does swelling typically last?' },
        a: {
          id: 'Puncak bengkak ringan biasanya di hari ke-2 dan mulai surut cepat pada hari ke-4. Sebagian besar pasien kembali bekerja di hari ke-3.',
          en: 'Mild swelling peaks around day 2 and subsides noticeably by day 4. Most desk professionals return to work within 2–3 days.',
        },
      },
      {
        q: { id: 'Apakah bisa ditanggung asuransi rawat jalan/bedah minor?', en: 'Is impacted wisdom tooth surgery covered by insurance?' },
        a: {
          id: 'Ya, odontektomi gigi bungsu impaksi umumnya memenuhi syarat klaim bedah minor pada asuransi swasta rekanan kami.',
          en: 'Yes, impacted wisdom tooth removal typically qualifies under minor surgical dental benefits with partner insurers.',
        },
      },
    ],
  },
];

// Fix personaGroup for dental-implants cleanly so it matches 'aesthetic-ortho' | 'pain-urgent' | 'preventive' | 'pediatric'
const implantTreatment = TREATMENTS.find((t) => t.slug === 'dental-implants');
if (implantTreatment) {
  implantTreatment.personaGroup = 'aesthetic-ortho';
}

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}

export function getTreatmentOrDefault(slug: TreatmentSlug): Treatment {
  return TREATMENTS.find((t) => t.slug === slug) ?? TREATMENTS[0];
}
