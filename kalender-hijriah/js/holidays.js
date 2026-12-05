/**
 * holidays.js
 * Daftar Hari Libur Nasional, Hari Besar Keagamaan / Islam,
 * serta Cuti Bersama Resmi Pemerintah RI (SKB 3 Menteri) & Bank Indonesia (BI).
 */

const HolidaysData = (() => {
  // Hari Besar Islam berdasarkan kalender Hijriah (Bulan, Hari)
  const ISLAMIC_HOLIDAYS = [
    { month: 1, day: 1, name: 'Tahun Baru Islam (1 Muharram)', desc: 'Awal tahun baru kalender Hijriah.' },
    { month: 1, day: 9, name: 'Puasa Tasu\'a (9 Muharram)', desc: 'Puasa sunnah penyerta puasa Asyura.' },
    { month: 1, day: 10, name: 'Hari Asyura (10 Muharram)', desc: 'Puasa sunnah Asyura yang sangat utama.' },
    { month: 3, day: 12, name: 'Maulid Nabi Muhammad SAW', desc: 'Peringatan kelahiran Rasulullah SAW (12 Rabiul Awwal).' },
    { month: 7, day: 27, name: 'Isra Mi\'raj', desc: 'Peringatan perjalanan suci Nabi Muhammad SAW (27 Rajab).' },
    { month: 8, day: 15, name: 'Malam Nisfu Sya\'ban', desc: 'Malam penuh ampunan dan keberkahan (15 Sya\'ban).' },
    { month: 9, day: 1, name: 'Awal Ramadhan', desc: 'Permulaan ibadah puasa wajib di bulan suci Ramadhan.' },
    { month: 9, day: 17, name: 'Nuzulul Qur\'an', desc: 'Peringatan turunnya ayat suci Al-Qur\'an pertama kali.' },
    { month: 10, day: 1, name: 'Hari Raya Idul Fitri (1 Syawwal)', desc: 'Hari raya kemenangan umat Islam.' },
    { month: 10, day: 2, name: 'Hari Raya Idul Fitri Hari Ke-2', desc: 'Silaturahmi dan perayaan Idul Fitri.' },
    { month: 12, day: 9, name: 'Hari Arafah (9 Dzulhijjah)', desc: 'Puncak ibadah haji & puasa Arafah bagi yang tidak berhaji.' },
    { month: 12, day: 10, name: 'Hari Raya Idul Adha (10 Dzulhijjah)', desc: 'Hari raya kurban bagi umat Islam.' },
    { month: 12, day: 11, name: 'Hari Tasyrik 1 (11 Dzulhijjah)', desc: 'Hari menyembelih kurban, dilarang berpuasa.' },
    { month: 12, day: 12, name: 'Hari Tasyrik 2 (12 Dzulhijjah)', desc: 'Hari menyembelih kurban, dilarang berpuasa.' },
    { month: 12, day: 13, name: 'Hari Tasyrik 3 (13 Dzulhijjah)', desc: 'Hari menyembelih kurban, dilarang berpuasa.' }
  ];

  // Hari Libur Tetap Masehi (Bulan 1-12, Hari)
  const FIXED_GREGORIAN_HOLIDAYS = [
    { month: 1, day: 1, name: 'Tahun Baru Masehi' },
    { month: 5, day: 1, name: 'Hari Buruh Internasional' },
    { month: 6, day: 1, name: 'Hari Lahir Pancasila' },
    { month: 8, day: 17, name: 'Hari Kemerdekaan RI' },
    { month: 12, day: 25, name: 'Hari Raya Natal' }
  ];

  // Hari Libur Nasional Masehi Tidak Tetap (SKB 3 Menteri & BI) per Tahun
  const YEARLY_NATIONAL_HOLIDAYS = {
    2026: [
      { month: 2, day: 17, name: 'Tahun Baru Imlek 2577 Kongzili' },
      { month: 3, day: 19, name: 'Hari Suci Nyepi (Saka 1948)' },
      { month: 4, day: 3, name: 'Wafat Yesus Kristus' },
      { month: 4, day: 5, name: 'Kebangkitan Yesus Kristus (Paskah)' },
      { month: 5, day: 14, name: 'Kenaikan Yesus Kristus' },
      { month: 5, day: 31, name: 'Hari Raya Waisak 2570 BE' }
    ],
    2027: [
      { month: 2, day: 6, name: 'Tahun Baru Imlek 2578 Kongzili' },
      { month: 3, day: 8, name: 'Hari Suci Nyepi (Saka 1949)' },
      { month: 3, day: 26, name: 'Wafat Yesus Kristus' },
      { month: 3, day: 28, name: 'Kebangkitan Yesus Kristus (Paskah)' },
      { month: 5, day: 6, name: 'Kenaikan Yesus Kristus' },
      { month: 5, day: 20, name: 'Hari Raya Waisak 2571 BE' }
    ]
  };

  // Cuti Bersama Resmi Pemerintah RI (SKB 3 Menteri) & Operasional Bank Indonesia (BI)
  const CUTI_BERSAMA_BY_YEAR = {
    2026: [
      { month: 2, day: 16, name: 'Cuti Bersama Tahun Baru Imlek 2577' },
      { month: 3, day: 18, name: 'Cuti Bersama Hari Suci Nyepi 1948' },
      { month: 3, day: 20, name: 'Cuti Bersama Idulfitri 1447 H' },
      { month: 3, day: 23, name: 'Cuti Bersama Idulfitri 1447 H' },
      { month: 3, day: 24, name: 'Cuti Bersama Idulfitri 1447 H' },
      { month: 5, day: 15, name: 'Cuti Bersama Kenaikan Yesus Kristus' },
      { month: 5, day: 28, name: 'Cuti Bersama Iduladha 1447 H' },
      { month: 12, day: 24, name: 'Cuti Bersama Hari Raya Natal' }
    ],
    2027: [
      { month: 2, day: 5, name: 'Cuti Bersama Tahun Baru Imlek 2578' },
      { month: 3, day: 9, name: 'Cuti Bersama Idulfitri 1448 H' },
      { month: 3, day: 12, name: 'Cuti Bersama Idulfitri 1448 H' },
      { month: 3, day: 15, name: 'Cuti Bersama Idulfitri 1448 H' },
      { month: 3, day: 25, name: 'Cuti Bersama Wafat Yesus Kristus' },
      { month: 5, day: 18, name: 'Cuti Bersama Iduladha 1448 H' },
      { month: 5, day: 19, name: 'Cuti Bersama Hari Raya Waisak 2571' },
      { month: 12, day: 24, name: 'Cuti Bersama Hari Raya Natal' }
    ]
  };

  function getIslamicHoliday(hMonth, hDay) {
    return ISLAMIC_HOLIDAYS.find(h => h.month === hMonth && h.day === hDay) || null;
  }

  function getGregorianHoliday(gMonth, gDay, gYear = null) {
    const fixed = FIXED_GREGORIAN_HOLIDAYS.find(h => h.month === gMonth && h.day === gDay);
    if (fixed) return fixed;
    if (gYear && YEARLY_NATIONAL_HOLIDAYS[gYear]) {
      return YEARLY_NATIONAL_HOLIDAYS[gYear].find(h => h.month === gMonth && h.day === gDay) || null;
    }
    return null;
  }

  function getCutiBersama(gYear, gMonth, gDay) {
    if (gYear && CUTI_BERSAMA_BY_YEAR[gYear]) {
      const found = CUTI_BERSAMA_BY_YEAR[gYear].find(c => c.month === gMonth && c.day === gDay);
      if (found) return { ...found, isCutiBersama: true };
    }
    return null;
  }

  function getHoliday(hMonth, hDay, gMonth, gDay, gYear = null) {
    const islamic = getIslamicHoliday(hMonth, hDay);
    if (islamic) return { ...islamic, isIslamic: true, isCutiBersama: false };
    const gregorian = getGregorianHoliday(gMonth, gDay, gYear);
    if (gregorian) return { ...gregorian, isIslamic: false, isCutiBersama: false };
    return null;
  }

  return {
    ISLAMIC_HOLIDAYS,
    FIXED_GREGORIAN_HOLIDAYS,
    YEARLY_NATIONAL_HOLIDAYS,
    CUTI_BERSAMA_BY_YEAR,
    getIslamicHoliday,
    getGregorianHoliday,
    getCutiBersama,
    getHoliday
  };
})();

if (typeof window !== 'undefined') {
  window.HolidaysData = HolidaysData;
}
