/**
 * pdf-export.js
 * Generator PDF Kalender Setahun Penuh (12 Bulan) siap cetak (Print-Ready)
 * Mendukung ukuran kertas A4, F4 (Folio), dan A3 (Portrait & Landscape)
 * Dilengkapi penjelasan rapi Ompo Uleng, Bilangan 3, Weton/Pasaran, dan Taqwim Hijriah.
 */

const PdfExportEngine = (() => {
  const PAPER_SIZES = {
    A4: { name: 'A4', label: 'A4 (210 × 297 mm)', widthMm: 210, heightMm: 297 },
    F4: { name: 'F4', label: 'F4 / Folio (215 × 330 mm)', widthMm: 215, heightMm: 330 },
    A3: { name: 'A3', label: 'A3 (297 × 420 mm)', widthMm: 297, heightMm: 420 }
  };

  const PASARAN_SHORT = {
    Legi: 'Lg',
    Pahing: 'Ph',
    Pon: 'Pn',
    Wage: 'Wg',
    Kliwon: 'Kl'
  };

  const MONTH_NAMES_UPPER = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  const DAY_SHORT = ['Ahd', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[n] + ' ';
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  /**
   * Merender Kalender 1 Tahun Penuh ke Canvas beresolusi tinggi
   */
  function renderYearCalendarToCanvas(year, paperKey = 'A4', orientation = 'portrait') {
    const paper = PAPER_SIZES[paperKey] || PAPER_SIZES.A4;
    const isLandscape = orientation === 'landscape';
    const pageWmm = isLandscape ? paper.heightMm : paper.widthMm;
    const pageHmm = isLandscape ? paper.widthMm : paper.heightMm;

    // 9 px/mm ~ 229 DPI (tajam untuk cetak & cepat dirender)
    const pxPerMm = 9;
    const W = Math.round(pageWmm * pxPerMm);
    const H = Math.round(pageHmm * pxPerMm);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Scale factor relatif terhadap lebar A4 Portrait (1890px)
    const s = W / 1890;

    // Background putih bersih untuk print
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    const margin = Math.round(8 * pxPerMm); // 8mm margin cetak aman
    const contentW = W - margin * 2;

    // 1. HEADER BANNER
    const headerH = isLandscape ? Math.round(H * 0.085) : Math.round(H * 0.072);
    const headerGrad = ctx.createLinearGradient(margin, margin, margin + contentW, margin + headerH);
    headerGrad.addColorStop(0, '#064e3b');
    headerGrad.addColorStop(1, '#059669');
    ctx.fillStyle = headerGrad;
    drawRoundedRect(ctx, margin, margin, contentW, headerH, 14 * s);
    ctx.fill();

    // Hitung rentang tahun Hijriah untuk tahun Masehi ini
    const startH = HijriEngine.fromGregorian(new Date(year, 0, 1), null, false);
    const endH = HijriEngine.fromGregorian(new Date(year, 11, 31), null, false);
    const hijriYearSpan = startH.hijriYear === endH.hijriYear
      ? `${startH.hijriYear} H`
      : `${startH.hijriYear} – ${endH.hijriYear} H`;

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = `bold ${Math.round(34 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(`KALENDER HIJRIAH & MASEHI ${year}`, margin + 28 * s, margin + headerH * 0.38);

    ctx.fillStyle = '#d1fae5';
    ctx.font = `600 ${Math.round(17 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(
      `Tahun Hijriah ${hijriYearSpan}  •  Taqwim Kemenag RI (Neo MABIMS)  •  Pasaran Jawa  •  Ompo Uleng  •  Bilangan 3`,
      margin + 28 * s,
      margin + headerH * 0.73
    );

    // Badge Ukuran Kertas di Kanan Header
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    const badgeW = 190 * s;
    const badgeH = 38 * s;
    drawRoundedRect(ctx, margin + contentW - badgeW - 22 * s, margin + (headerH - badgeH) / 2, badgeW, badgeH, 10 * s);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(16 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(`${paper.name} ${isLandscape ? 'Landscape' : 'Portrait'}`, margin + contentW - 36 * s, margin + headerH / 2);

    // 2. AREA GRID 12 BULAN & FOOTER PENJELASAN
    const gapAfterHeader = 16 * s;
    const footerH = isLandscape ? Math.round(H * 0.21) : Math.round(H * 0.195);
    const gapBeforeFooter = 16 * s;

    const gridTop = margin + headerH + gapAfterHeader;
    const gridH = H - margin - footerH - gapBeforeFooter - gridTop;

    const cols = isLandscape ? 4 : 3;
    const rows = isLandscape ? 3 : 4;
    const colGap = 16 * s;
    const rowGap = 14 * s;
    const cardW = (contentW - colGap * (cols - 1)) / cols;
    const cardH = (gridH - rowGap * (rows - 1)) / rows;

    for (let m = 1; m <= 12; m++) {
      const colIdx = (m - 1) % cols;
      const rowIdx = Math.floor((m - 1) / cols);
      const cx = margin + colIdx * (cardW + colGap);
      const cy = gridTop + rowIdx * (cardH + rowGap);

      drawMonthCard(ctx, year, m, cx, cy, cardW, cardH, s);
    }

    // 3. FOOTER PENJELASAN LENGKAP & RAPI
    const footerY = H - margin - footerH;
    drawFooterExplanations(ctx, margin, footerY, contentW, footerH, s);

    return {
      canvas,
      paper,
      orientation,
      year
    };
  }

  function drawMonthCard(ctx, year, month, x, y, w, h, s) {
    // Card border & background
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = Math.max(1, 1.5 * s);
    drawRoundedRect(ctx, x, y, w, h, 10 * s);
    ctx.fill();
    ctx.stroke();

    // Month header
    const mHeaderH = Math.max(28 * s, h * 0.145);
    ctx.fillStyle = '#f1f5f9';
    drawRoundedRect(ctx, x, y, w, mHeaderH, 10 * s);
    ctx.fill();
    // Square off bottom corners of month header
    ctx.fillRect(x, y + mHeaderH - 8 * s, w, 8 * s);

    // Hijri month span for this Gregorian month
    const daysInMonth = HijriEngine.getDaysInGregorianMonth(year, month);
    const firstH = HijriEngine.fromGregorian(new Date(year, month - 1, 1), null, false);
    const lastH = HijriEngine.fromGregorian(new Date(year, month - 1, daysInMonth), null, false);
    const hijriSpanText = firstH.hijriMonth === lastH.hijriMonth
      ? `${firstH.hijriMonthName} ${firstH.hijriYear} H`
      : `${firstH.hijriMonthName} – ${lastH.hijriMonthName}`;

    // Month Name
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(16 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(`${MONTH_NAMES_UPPER[month - 1]}`, x + 10 * s, y + mHeaderH * 0.36);

    ctx.fillStyle = '#047857';
    ctx.font = `600 ${Math.round(10.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(hijriSpanText, x + 10 * s, y + mHeaderH * 0.74);

    // Bilangan 3 badge in month header
    const b3Name = typeof Bilangan3Engine !== 'undefined' ? Bilangan3Engine.getTargetDayName(year, month) : null;
    if (b3Name) {
      const b3Text = `Bil.3: ${b3Name}`;
      ctx.font = `bold ${Math.round(10.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      const tw = ctx.measureText(b3Text).width + 14 * s;
      const bh = 20 * s;
      ctx.fillStyle = '#fee2e2';
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = Math.max(0.8, 1 * s);
      drawRoundedRect(ctx, x + w - tw - 8 * s, y + (mHeaderH - bh) / 2, tw, bh, 5 * s);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#b91c1c';
      ctx.textAlign = 'center';
      ctx.fillText(b3Text, x + w - tw / 2 - 8 * s, y + mHeaderH / 2);
    }

    // Weekday row
    const padX = 6 * s;
    const innerW = w - padX * 2;
    const cellW = innerW / 7;
    const dowRowH = Math.max(18 * s, h * 0.085);
    const dowY = y + mHeaderH;

    ctx.font = `bold ${Math.round(10.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let d = 0; d < 7; d++) {
      ctx.fillStyle = d === 0 ? '#dc2626' : (d === 5 ? '#059669' : '#64748b');
      ctx.fillText(DAY_SHORT[d], x + padX + d * cellW + cellW / 2, dowY + dowRowH / 2);
    }

    // Days 6x7 grid
    const gridTop = dowY + dowRowH;
    const gridBottomPad = 5 * s;
    const cellH = (h - mHeaderH - dowRowH - gridBottomPad) / 6;
    const firstDow = new Date(year, month - 1, 1).getDay();

    for (let day = 1; day <= daysInMonth; day++) {
      const slot = firstDow + (day - 1);
      const r = Math.floor(slot / 7);
      const c = slot % 7;

      const cellX = x + padX + c * cellW + 1.2 * s;
      const cellY = gridTop + r * cellH + 1.2 * s;
      const cw = cellW - 2.4 * s;
      const ch = cellH - 2.4 * s;

      const dateObj = new Date(year, month - 1, day);
      const hInfo = HijriEngine.fromGregorian(dateObj, null, false);
      const primbon = PrimbonEngine.getPasaran(dateObj);
      const holiday = HolidaysData.getHoliday(hInfo.hijriMonth, hInfo.hijriDay, month, day);

      const isOmpo = OmpoUlengEngine.isHighlightedDate(hInfo.hijriDay);
      const isB3 = typeof Bilangan3Engine !== 'undefined' && Bilangan3Engine.isBilangan3(dateObj);

      // Cell background
      if (isOmpo && isB3) {
        const splitGrad = ctx.createLinearGradient(cellX, cellY, cellX + cw, cellY + ch);
        splitGrad.addColorStop(0, '#fef9c3');
        splitGrad.addColorStop(0.49, '#fef9c3');
        splitGrad.addColorStop(0.51, '#fee2e2');
        splitGrad.addColorStop(1, '#fee2e2');
        ctx.fillStyle = splitGrad;
        ctx.strokeStyle = '#ef4444';
      } else if (isB3) {
        ctx.fillStyle = '#fee2e2';
        ctx.strokeStyle = '#f87171';
      } else if (isOmpo) {
        ctx.fillStyle = '#fef9c3';
        ctx.strokeStyle = '#eab308';
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#e2e8f0';
      }

      ctx.lineWidth = Math.max(0.7, 1 * s);
      drawRoundedRect(ctx, cellX, cellY, cw, ch, 4 * s);
      ctx.fill();
      ctx.stroke();

      // Top-left: Gregorian day
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = (c === 0 || holiday || isB3) ? '#dc2626' : '#0f172a';
      ctx.font = `bold ${Math.round(13.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(String(day), cellX + 3.5 * s, cellY + 3 * s);

      // Top-right: Hijri day
      ctx.textAlign = 'right';
      ctx.fillStyle = '#047857';
      ctx.font = `bold ${Math.round(9.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(String(hInfo.hijriDay), cellX + cw - 3.5 * s, cellY + 3.5 * s);

      // Bottom-left: Pasaran Jawa singkat
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = '#64748b';
      ctx.font = `500 ${Math.round(8.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(PASARAN_SHORT[primbon.pasaran] || primbon.pasaran, cellX + 3.5 * s, cellY + ch - 2.5 * s);

      // Bottom-right: B3 / Holiday indicator
      if (isB3) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#dc2626';
        ctx.font = `bold ${Math.round(8 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.fillText('B3', cellX + cw - 3 * s, cellY + ch - 2.5 * s);
      } else if (holiday) {
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(cellX + cw - 5.5 * s, cellY + ch - 6 * s, 2.5 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawFooterExplanations(ctx, x, y, w, h, s) {
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = Math.max(1, 1.5 * s);
    drawRoundedRect(ctx, x, y, w, h, 12 * s);
    ctx.fill();
    ctx.stroke();

    // Top strip: Legenda Warna & Simbol
    const legendH = Math.round(h * 0.22);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 12 * s, y + legendH, w - 24 * s, 1 * s);

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const ly = y + legendH / 2;
    let lx = x + 16 * s;

    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(12.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('LEGENDA:', lx, ly);
    lx += 82 * s;

    // Kuning Ompo Uleng
    ctx.fillStyle = '#fef9c3';
    ctx.strokeStyle = '#eab308';
    drawRoundedRect(ctx, lx, ly - 8 * s, 18 * s, 16 * s, 3 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.font = `600 ${Math.round(11.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Kuning: Tgl Ompo Uleng Khusus (2,6,10,14,18,22,26,30 H)', lx + 24 * s, ly);
    lx += 365 * s;

    // Merah Bilangan 3
    ctx.fillStyle = '#fee2e2';
    ctx.strokeStyle = '#f87171';
    drawRoundedRect(ctx, lx, ly - 8 * s, 18 * s, 16 * s, 3 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.fillText('Merah (B3): Hari Bilangan 3', lx + 24 * s, ly);
    lx += 205 * s;

    // Angka Hijau Hijriah
    ctx.fillStyle = '#047857';
    ctx.font = `bold ${Math.round(11.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Angka Kanan Atas: Tgl Hijriah', lx, ly);
    lx += 205 * s;

    // Titik Hari Besar
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.arc(lx + 6 * s, ly, 4.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.font = `600 ${Math.round(11.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Titik Oranye: Hari Besar Islam / Nasional', lx + 16 * s, ly);

    // 3 Kolom Penjelasan Singkat & Rapi
    const bodyY = y + legendH + 10 * s;
    const bodyH = h - legendH - 18 * s;
    const colGap = 14 * s;
    const col1W = w * 0.40;
    const col2W = w * 0.28;
    const col3W = w - col1W - col2W - colGap * 2 - 24 * s;

    const c1x = x + 12 * s;
    const c2x = c1x + col1W + colGap;
    const c3x = c2x + col2W + colGap;

    // --- KOLOM 1: OMPO ULENG ---
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cbd5e1';
    drawRoundedRect(ctx, c1x, bodyY, col1W, bodyH, 8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#065f46';
    ctx.font = `bold ${Math.round(12.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('1. OMPO ULENG (Tradisi Kalender Hijriah Bugis)', c1x + 10 * s, bodyY + 8 * s);

    ctx.fillStyle = '#334155';
    ctx.font = `400 ${Math.round(10.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    const nextY1 = wrapText(
      ctx,
      'Menentukan sifat waktu (06-09, 09-11, 11-01, 01-03, 03-06) berdasar siklus 5 baris tanggal Hijriah:',
      c1x + 10 * s,
      bodyY + 26 * s,
      col1W - 20 * s,
      14 * s
    );

    // Mini Status Badges inside Ompo Uleng box
    const statuses = [
      { sym: 'ا', name: 'Hidup (Baik/Berkah)', bg: '#22c55e', fg: '#ffffff' },
      { sym: 'ل', name: 'Mati (Pantangan)', bg: '#111827', fg: '#ffffff' },
      { sym: 'ج', name: 'Berisi (Rezeki)', bg: '#eab308', fg: '#1f2937' },
      { sym: 'م', name: 'Berdarah (Waspada)', bg: '#ef4444', fg: '#ffffff' },
      { sym: 'د', name: 'Kosong (Netral)', bg: '#06b6d4', fg: '#ffffff' }
    ];
    let sx = c1x + 10 * s;
    let sy = nextY1 + 3 * s;
    const itemW = (col1W - 24 * s) / 3;
    statuses.forEach((st, idx) => {
      const ix = sx + (idx % 3) * itemW;
      const iy = sy + Math.floor(idx / 3) * 20 * s;
      ctx.fillStyle = st.bg;
      drawRoundedRect(ctx, ix, iy, 16 * s, 16 * s, 3 * s);
      ctx.fill();
      ctx.fillStyle = st.fg;
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(10.5 * s)}px sans-serif`;
      ctx.fillText(st.sym, ix + 8 * s, iy + 2.5 * s);
      ctx.fillStyle = '#1e293b';
      ctx.textAlign = 'left';
      ctx.font = `600 ${Math.round(9.8 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(st.name, ix + 20 * s, iy + 3 * s);
    });

    ctx.fillStyle = '#475569';
    ctx.font = `500 ${Math.round(9.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    wrapText(
      ctx,
      'Siklus Baris: B1(1,6,11,16,21,26) Pagi Hidup • B2(2,7,12,17,22,27) Pagi Kosong • B3(3,8,13,18,23,28) Pagi Berdarah • B4(4,9,14,19,24,29) Pagi Berisi • B5(5,10,15,20,25,30) Pagi Mati.',
      c1x + 10 * s,
      sy + 44 * s,
      col1W - 20 * s,
      12.5 * s
    );

    // --- KOLOM 2: BILANGAN 3 ---
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#fca5a5';
    drawRoundedRect(ctx, c2x, bodyY, col2W, bodyH, 8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#b91c1c';
    ctx.font = `bold ${Math.round(12.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('2. BILANGAN 3 (Kotak Merah / B3)', c2x + 10 * s, bodyY + 8 * s);

    ctx.fillStyle = '#334155';
    ctx.font = `400 ${Math.round(10.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    const nextY2 = wrapText(
      ctx,
      'Hari perhatian/pantangan bulanan dalam tradisi kalender yang bergeser maju +2 hari setiap berganti bulan (acuan Jan 2026 = Jumat).',
      c2x + 10 * s,
      bodyY + 26 * s,
      col2W - 20 * s,
      14 * s
    );
    wrapText(
      ctx,
      'Setiap tanggal yang jatuh pada hari Bilangan 3 di bulan berjalan ditandai warna merah muda dan label "B3". Nama hari Bilangan 3 tiap bulan tertera di pojok kanan atas masing-masing kotak bulan.',
      c2x + 10 * s,
      nextY2 + 4 * s,
      col2W - 20 * s,
      13.5 * s
    );

    // --- KOLOM 3: PASARAN JAWA & TAQWIM ---
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#fcd34d';
    drawRoundedRect(ctx, c3x, bodyY, col3W, bodyH, 8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.font = `bold ${Math.round(12.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('3. WETON JAWA & TAQWIM HIJRIAH', c3x + 10 * s, bodyY + 8 * s);

    ctx.fillStyle = '#334155';
    ctx.font = `400 ${Math.round(10.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    const nextY3 = wrapText(
      ctx,
      'Pasaran (Neptu): Lg=Legi(5), Ph=Pahing(9), Pn=Pon(7), Wg=Wage(4), Kl=Kliwon(8). Neptu Hari: Ahad(5), Sen(4), Sel(3), Rab(7), Kam(8), Jum(6), Sab(9).',
      c3x + 10 * s,
      bodyY + 26 * s,
      col3W - 20 * s,
      13.5 * s
    );
    wrapText(
      ctx,
      'Taqwim Hijriah mengacu kriteria Neo MABIMS Kemenag RI. Awal bulan Ramadhan, Syawal & Dzulhijjah tetap mengikuti ketetapan resmi Sidang Isbat.',
      c3x + 10 * s,
      nextY3 + 4 * s,
      col3W - 20 * s,
      13.5 * s
    );
  }

  /**
   * Generate dan download file PDF langsung menggunakan jsPDF
   */
  async function downloadYearPdf(year, paperKey = 'A4', orientation = 'portrait') {
    const { canvas, paper } = renderYearCalendarToCanvas(year, paperKey, orientation);

    if (typeof window.jspdf === 'undefined' || !window.jspdf.jsPDF) {
      throw new Error('Library jsPDF belum dimuat. Pastikan koneksi internet tersedia atau gunakan tombol Print Langsung.');
    }

    const { jsPDF } = window.jspdf;
    const isLandscape = orientation === 'landscape';
    const formatArr = isLandscape ? [paper.heightMm, paper.widthMm] : [paper.widthMm, paper.heightMm];

    const doc = new jsPDF({
      orientation: orientation,
      unit: 'mm',
      format: formatArr,
      compress: true
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    doc.addImage(imgData, 'JPEG', 0, 0, formatArr[0], formatArr[1], undefined, 'FAST');
    doc.save(`Kalender-Hijriah-${year}-${paper.name}-${orientation}.pdf`);
  }

  /**
   * Cetak langsung via browser print dialog dengan ukuran kertas tepat
   */
  function printYearCalendar(year, paperKey = 'A4', orientation = 'portrait') {
    const { canvas, paper } = renderYearCalendarToCanvas(year, paperKey, orientation);
    const dataUrl = canvas.toDataURL('image/png');
    const isLandscape = orientation === 'landscape';
    const wMm = isLandscape ? paper.heightMm : paper.widthMm;
    const hMm = isLandscape ? paper.widthMm : paper.heightMm;

    const printWin = window.open('', '_blank');
    if (!printWin) {
      throw new Error('Pop-up diblokir oleh browser. Izinkan pop-up untuk mencetak langsung.');
    }

    printWin.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Cetak Kalender Hijriah ${year} (${paper.name})</title>
        <style>
          @page { size: ${wMm}mm ${hMm}mm; margin: 0; }
          html, body { margin: 0; padding: 0; width: 100%; height: 100%; background: #fff; }
          img { display: block; width: ${wMm}mm; height: ${hMm}mm; object-fit: contain; }
        </style>
      </head>
      <body>
        <img src="${dataUrl}" onload="window.focus(); setTimeout(() => { window.print(); }, 250);" />
      </body>
      </html>
    `);
    printWin.document.close();
  }

  return {
    PAPER_SIZES,
    renderYearCalendarToCanvas,
    downloadYearPdf,
    printYearCalendar
  };
})();

if (typeof window !== 'undefined') {
  window.PdfExportEngine = PdfExportEngine;
}
