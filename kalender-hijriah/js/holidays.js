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

  const CACHE_PREFIX = 'kalender_hijriah_holidays_v1_';
  const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 hari
  const API_ENDPOINTS = [
    () => 'https://raw.githubusercontent.com/guangrei/APIHariLibur_V2/main/holidays.json',
    (year) => `https://date.nager.at/api/v3/PublicHolidays/${year}/ID`
  ];

  const syncedYears = new Set();
  const inFlightSync = new Map();
  const sourceStatusByYear = {};

  function getCacheKey(year) {
    return `${CACHE_PREFIX}${year}`;
  }

  function loadYearFromStorage(year) {
    try {
      if (typeof localStorage === 'undefined') return null;
      const raw = localStorage.getItem(getCacheKey(year));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.national) || !Array.isArray(parsed.cuti)) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveYearToStorage(year, payload) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(getCacheKey(year), JSON.stringify(payload));
    } catch (_) {
      // Abaikan jika storage penuh / private mode
    }
  }

  function applyYearData(year, data, sourceLabel) {
    if (Array.isArray(data.national) && data.national.length > 0) {
      YEARLY_NATIONAL_HOLIDAYS[year] = data.national;
    }
    if (Array.isArray(data.cuti) && data.cuti.length > 0) {
      CUTI_BERSAMA_BY_YEAR[year] = data.cuti;
    }
    sourceStatusByYear[year] = sourceLabel;
  }

  function normalizeApiPayload(year, payload) {
    let entries = [];
    if (Array.isArray(payload)) {
      entries = payload.map((item) => ({
        dateStr: item && (item.holiday_date || item.tanggal || item.date),
        name: item && (item.holiday_name || item.keterangan || item.localName || item.name),
        isCuti: Boolean(item && item.is_cuti === true),
        isNationalHoliday: item ? item.is_national_holiday : true
      }));
    } else if (payload && typeof payload === 'object') {
      entries = Object.entries(payload).map(([dateKey, val]) => ({
        dateStr: dateKey,
        name: val && (val.summary || val.name || val.keterangan),
        isCuti: Boolean(val && val.is_cuti === true),
        isNationalHoliday: true
      }));
    } else {
      return null;
    }

    const national = [];
    const cuti = [];
    const seenNational = new Set();
    const seenCuti = new Set();

    entries.forEach((item) => {
      const dateStr = String(item.dateStr || '').trim();
      const match = dateStr.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (!match) return;
      const y = parseInt(match[1], 10);
      const m = parseInt(match[2], 10);
      const d = parseInt(match[3], 10);
      if (y !== year || m < 1 || m > 12 || d < 1 || d > 31) return;

      const name = String(item.name || '').trim();
      if (!name) return;

      const key = `${m}-${d}`;
      const isCuti = item.isCuti || /cuti\s+bersama|joint\s+holiday/i.test(name);
      if (isCuti) {
        if (!seenCuti.has(key)) {
          seenCuti.add(key);
          cuti.push({ month: m, day: d, name });
        }
        return;
      }

      if (item.isNationalHoliday === false) return;
      const isFixed = FIXED_GREGORIAN_HOLIDAYS.some(f => f.month === m && f.day === d);
      if (!isFixed && !seenNational.has(key)) {
        seenNational.add(key);
        national.push({ month: m, day: d, name });
      }
    });

    if (national.length === 0 && cuti.length === 0) return null;
    return { national, cuti };
  }

  async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function syncYear(year, options = {}) {
    const targetYear = parseInt(year, 10);
    if (!targetYear || typeof fetch === 'undefined') return false;

    const force = Boolean(options.force);
    if (!force && syncedYears.has(targetYear)) return false;

    // Hydrate dari cache localStorage terlebih dahulu
    const cached = loadYearFromStorage(targetYear);
    if (cached) {
      applyYearData(targetYear, cached, 'cache');
      if (!force && (Date.now() - (cached.fetchedAt || 0)) < CACHE_TTL_MS) {
        syncedYears.add(targetYear);
        return false;
      }
    }

    if (inFlightSync.has(targetYear)) {
      return inFlightSync.get(targetYear);
    }

    const job = (async () => {
      for (const buildUrl of API_ENDPOINTS) {
        try {
          const raw = await fetchJsonWithTimeout(buildUrl(targetYear), 5000);
          const normalized = normalizeApiPayload(targetYear, raw);
          if (!normalized) continue;

          const payload = {
            fetchedAt: Date.now(),
            national: normalized.national,
            cuti: normalized.cuti
          };
          saveYearToStorage(targetYear, payload);
          applyYearData(targetYear, payload, 'api');
          syncedYears.add(targetYear);
          return true;
        } catch (_) {
          // Coba endpoint cadangan atau fallback ke data lokal
        }
      }
      syncedYears.add(targetYear);
      if (!sourceStatusByYear[targetYear]) {
        sourceStatusByYear[targetYear] = cached ? 'cache' : 'static';
      }
      return false;
    })().finally(() => {
      inFlightSync.delete(targetYear);
    });

    inFlightSync.set(targetYear, job);
    return job;
  }

  function hydrateCachedYears() {
    try {
      if (typeof localStorage === 'undefined') return;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith(CACHE_PREFIX)) continue;
        const y = parseInt(k.slice(CACHE_PREFIX.length), 10);
        if (!y) continue;
        const cached = loadYearFromStorage(y);
        if (cached) applyYearData(y, cached, 'cache');
      }
    } catch (_) {
      // Abaikan
    }
  }

  hydrateCachedYears();

  function getSourceStatus(year) {
    return sourceStatusByYear[year] || (YEARLY_NATIONAL_HOLIDAYS[year] || CUTI_BERSAMA_BY_YEAR[year] ? 'static' : 'none');
  }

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
    getHoliday,
    syncYear,
    getSourceStatus
  };
})();

if (typeof window !== 'undefined') {
  window.HolidaysData = HolidaysData;
}
