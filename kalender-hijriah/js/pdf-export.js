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
   * @param {boolean} isPreview - true untuk pratinjau cepat, false untuk cetak/PDF ultra-tajam (305-355 DPI)
   */
  function renderYearCalendarToCanvas(year, paperKey = 'A4', orientation = 'portrait', isPreview = false) {
    const paper = PAPER_SIZES[paperKey] || PAPER_SIZES.A4;
    const isLandscape = orientation === 'landscape';
    const pageWmm = isLandscape ? paper.heightMm : paper.widthMm;
    const pageHmm = isLandscape ? paper.widthMm : paper.heightMm;

    // 14 px/mm (~355 DPI) untuk A4/F4, 12 px/mm (~305 DPI) untuk A3, 6 px/mm untuk pratinjau cepat
    const pxPerMm = isPreview ? 6 : (paperKey === 'A3' ? 12 : 14);
    const W = Math.round(pageWmm * pxPerMm);
    const H = Math.round(pageHmm * pxPerMm);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Scale factor relatif terhadap lebar A4 Portrait standar (1890px pada 9 px/mm)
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
      `Tahun Hijriah ${hijriYearSpan}`,
      margin + 28 * s,
      margin + headerH * 0.73
    );

    // 2. AREA GRID 12 BULAN & FOOTER PENJELASAN
    const gapAfterHeader = 14 * s;
    const footerH = isLandscape ? Math.round(H * 0.23) : Math.round(H * 0.21);
    const gapBeforeFooter = 14 * s;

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
    drawFooterExplanations(ctx, year, margin, footerY, contentW, footerH, s);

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
      const holiday = HolidaysData.getHoliday(hInfo.hijriMonth, hInfo.hijriDay, month, day, year);
      const cutiBersama = HolidaysData.getCutiBersama(year, month, day);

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

      // Top-left: Gregorian day (diperbesar)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      if (c === 0 || holiday) {
        ctx.fillStyle = '#dc2626';
      } else if (cutiBersama) {
        ctx.fillStyle = '#ea580c';
      } else {
        ctx.fillStyle = '#0f172a';
      }
      ctx.font = `bold ${Math.round(16.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(String(day), cellX + 3 * s, cellY + 2 * s);

      // Top-right: Hijri day (sedikit diperbesar)
      ctx.textAlign = 'right';
      ctx.fillStyle = '#047857';
      ctx.font = `bold ${Math.round(11 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(String(hInfo.hijriDay), cellX + cw - 3 * s, cellY + 2.8 * s);

      // Bottom-left: Pasaran Jawa singkat
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = '#64748b';
      ctx.font = `500 ${Math.round(8.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(PASARAN_SHORT[primbon.pasaran] || primbon.pasaran, cellX + 3 * s, cellY + ch - 2 * s);

      // Bottom-right: B3 / Holiday / Cuti Bersama indicator
      if (isB3) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#dc2626';
        ctx.font = `bold ${Math.round(8 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.fillText('B3', cellX + cw - 3 * s, cellY + ch - 2 * s);
      } else if (cutiBersama) {
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(cellX + cw - 5.5 * s, cellY + ch - 5.5 * s, 2.5 * s, 0, Math.PI * 2);
        ctx.fill();
      } else if (holiday) {
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(cellX + cw - 5.5 * s, cellY + ch - 5.5 * s, 2.5 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  /**
   * Mengumpulkan daftar hari libur nasional, cuti bersama (SKB 3 Menteri & BI), & hari besar Islam dalam 1 tahun
   */
  function getHolidaysForYear(year) {
    const list = [];
    for (let m = 1; m <= 12; m++) {
      const daysInMonth = HijriEngine.getDaysInGregorianMonth(year, m);
      for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(year, m - 1, d);
        const hInfo = HijriEngine.fromGregorian(dateObj, null, false);
        const gHol = HolidaysData.getGregorianHoliday(m, d, year);
        const iHol = HolidaysData.getIslamicHoliday(hInfo.hijriMonth, hInfo.hijriDay);
        const cuti = HolidaysData.getCutiBersama(year, m, d);
        const dateLbl = `${d} ${MONTH_SHORT[m - 1]}`;
        if (gHol) {
          list.push({ dateLbl, name: gHol.name, isIslamic: false, isCutiBersama: false });
        }
        if (iHol) {
          const shortName = iHol.name
            .replace('Hari Raya ', '')
            .replace('Nabi Muhammad SAW', 'Nabi SAW')
            .replace('Hari Ke-2', 'Hari ke-2');
          list.push({ dateLbl, name: shortName, isIslamic: true, isCutiBersama: false });
        }
        if (cuti) {
          const shortCuti = cuti.name.replace('Cuti Bersama ', 'Cuti: ');
          list.push({ dateLbl, name: shortCuti, isIslamic: false, isCutiBersama: true });
        }
      }
    }
    return list;
  }

  function drawFooterExplanations(ctx, year, x, y, w, h, s) {
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = Math.max(1, 1.5 * s);
    drawRoundedRect(ctx, x, y, w, h, 12 * s);
    ctx.fill();
    ctx.stroke();

    // Top strip: Legenda Warna & Simbol
    const legendH = Math.round(h * 0.19);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 12 * s, y + legendH, w - 24 * s, 1 * s);

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const ly = y + legendH / 2;
    let lx = x + 14 * s;

    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(12 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('LEGENDA:', lx, ly);
    lx += 76 * s;

    // Kuning Ompo Uleng
    ctx.fillStyle = '#fef9c3';
    ctx.strokeStyle = '#eab308';
    drawRoundedRect(ctx, lx, ly - 7 * s, 15 * s, 13 * s, 3 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.font = `600 ${Math.round(10.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Kuning: Ompo Uleng (2,6,10,14,18,22,26,30 H)', lx + 19 * s, ly);
    lx += 282 * s;

    // Merah Bilangan 3
    ctx.fillStyle = '#fee2e2';
    ctx.strokeStyle = '#f87171';
    drawRoundedRect(ctx, lx, ly - 7 * s, 15 * s, 13 * s, 3 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.fillText('Merah (B3): Bilangan 3', lx + 19 * s, ly);
    lx += 146 * s;

    // Angka Hijau Hijriah
    ctx.fillStyle = '#047857';
    ctx.font = `bold ${Math.round(10.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Angka Hijau: Hijriah', lx, ly);
    lx += 126 * s;

    // Angka Oranye Cuti Bersama (Pemerintah & BI)
    ctx.fillStyle = '#ea580c';
    ctx.font = `bold ${Math.round(10.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Angka Oranye: Cuti Bersama (RI & BI)', lx, ly);
    lx += 216 * s;

    // Angka Merah & Titik Hari Besar / Tanggal Merah
    ctx.fillStyle = '#dc2626';
    ctx.font = `bold ${Math.round(10.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Angka Merah: Libur / Ahad', lx, ly);

    // 3 Kolom: [1] Tabel Matriks Ompo Uleng, [2] Bilangan 3 + Weton & Taqwim, [3] Hari Libur / Tanggal Merah
    const bodyY = y + legendH + 8 * s;
    const bodyH = h - legendH - 16 * s;
    const colGap = 10 * s;
    const col1W = w * 0.42;
    const col2W = w * 0.26;
    const col3W = w - col1W - col2W - colGap * 2 - 24 * s;

    const c1x = x + 12 * s;
    const c2x = c1x + col1W + colGap;
    const c3x = c2x + col2W + colGap;

    // --- KOLOM 1: TABEL MATRIKS RUMUS KALENDER HIJRIAH [OMPO ULENG] ---
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cbd5e1';
    drawRoundedRect(ctx, c1x, bodyY, col1W, bodyH, 8 * s);
    ctx.fill();
    ctx.stroke();

    const tblPad = 6 * s;
    const tblX = c1x + tblPad;
    const tblY = bodyY + tblPad;
    const tblW = col1W - tblPad * 2;
    const keyBarH = Math.max(18 * s, bodyH * 0.125);
    const tblH = bodyH - tblPad * 2 - keyBarH - 5 * s;

    // Total 11 columns (6 date cols + 5 time cols), 7 rows (2 header rows + 5 data rows)
    const numRows = 7;
    const rowH = tblH / numRows;
    const dateAreaW = tblW * 0.50;
    const timeAreaW = tblW * 0.50;
    const dateColW = dateAreaW / 6;
    const timeColW = timeAreaW / 5;

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    // Header Row 1: Waktu (Jam) -> | Sore | Siang (3 cols) | Pagi
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(tblX, tblY, dateAreaW, rowH);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(tblX + dateAreaW, tblY, timeAreaW, rowH);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = Math.max(0.6, 0.9 * s);
    ctx.strokeRect(tblX, tblY, dateAreaW, rowH);
    ctx.strokeRect(tblX + dateAreaW, tblY, timeColW, rowH);
    ctx.strokeRect(tblX + dateAreaW + timeColW, tblY, timeColW * 3, rowH);
    ctx.strokeRect(tblX + dateAreaW + timeColW * 4, tblY, timeColW, rowH);

    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(9.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Waktu (Jam) →', tblX + dateAreaW / 2, tblY + rowH / 2);
    ctx.fillText('Sore', tblX + dateAreaW + timeColW * 0.5, tblY + rowH / 2);
    ctx.fillText('Siang', tblX + dateAreaW + timeColW * 2.5, tblY + rowH / 2);
    ctx.fillText('Pagi', tblX + dateAreaW + timeColW * 4.5, tblY + rowH / 2);

    // Header Row 2: Kalender Hijriah [Ompo Uleng] ↓ | 3-6 | 1-3 | 11-1 | 9-11 | 6-9
    const r2Y = tblY + rowH;
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(tblX, r2Y, dateAreaW, rowH);
    ctx.strokeRect(tblX, r2Y, dateAreaW, rowH);

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(9 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Kalender Hijriah [Ompo Uleng] ↓', tblX + dateAreaW / 2, r2Y + rowH / 2);

    const timeLabels = ['3 - 6', '1 - 3', '11 - 1', '9 - 11', '6 - 9'];
    timeLabels.forEach((lbl, idx) => {
      const tx = tblX + dateAreaW + idx * timeColW;
      ctx.fillStyle = '#ffedd5';
      ctx.fillRect(tx, r2Y, timeColW, rowH);
      ctx.strokeRect(tx, r2Y, timeColW, rowH);
      ctx.fillStyle = '#0f172a';
      ctx.font = `bold ${Math.round(8.8 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(lbl, tx + timeColW / 2, r2Y + rowH / 2);
    });

    // 5 Data Rows persis gambar referensi
    const matrixRows = [
      {
        dates: [26, 21, 16, 11, 6, 1],
        yellowIdx: [0, 4],
        cells: [
          { sym: 'د', bg: '#06b6d4', fg: '#ffffff' },
          { sym: 'م', bg: '#ef4444', fg: '#ffffff' },
          { sym: 'ج', bg: '#eab308', fg: '#0f172a' },
          { sym: 'ل', bg: '#111827', fg: '#ffffff' },
          { sym: 'ا', bg: '#22c55e', fg: '#ffffff' }
        ]
      },
      {
        dates: [27, 22, 17, 12, 7, 2],
        yellowIdx: [1, 5],
        cells: [
          { sym: 'م', bg: '#ef4444', fg: '#ffffff' },
          { sym: 'ج', bg: '#eab308', fg: '#0f172a' },
          { sym: 'ل', bg: '#111827', fg: '#ffffff' },
          { sym: 'ا', bg: '#22c55e', fg: '#ffffff' },
          { sym: 'د', bg: '#06b6d4', fg: '#ffffff' }
        ]
      },
      {
        dates: [28, 23, 18, 13, 8, 3],
        yellowIdx: [2],
        cells: [
          { sym: 'ج', bg: '#eab308', fg: '#0f172a' },
          { sym: 'ل', bg: '#111827', fg: '#ffffff' },
          { sym: 'ا', bg: '#22c55e', fg: '#ffffff' },
          { sym: 'د', bg: '#06b6d4', fg: '#ffffff' },
          { sym: 'م', bg: '#ef4444', fg: '#ffffff' }
        ]
      },
      {
        dates: [29, 24, 19, 14, 9, 4],
        yellowIdx: [3],
        cells: [
          { sym: 'ل', bg: '#111827', fg: '#ffffff' },
          { sym: 'ا', bg: '#22c55e', fg: '#ffffff' },
          { sym: 'د', bg: '#06b6d4', fg: '#ffffff' },
          { sym: 'م', bg: '#ef4444', fg: '#ffffff' },
          { sym: 'ج', bg: '#eab308', fg: '#0f172a' }
        ]
      },
      {
        dates: [30, 25, 20, 15, 10, 5],
        yellowIdx: [0, 4],
        cells: [
          { sym: 'ا', bg: '#22c55e', fg: '#ffffff' },
          { sym: 'د', bg: '#06b6d4', fg: '#ffffff' },
          { sym: 'م', bg: '#ef4444', fg: '#ffffff' },
          { sym: 'ج', bg: '#eab308', fg: '#0f172a' },
          { sym: 'ل', bg: '#111827', fg: '#ffffff' }
        ]
      }
    ];

    matrixRows.forEach((rowObj, rIdx) => {
      const ry = tblY + (rIdx + 2) * rowH;

      // 6 date cells
      rowObj.dates.forEach((dVal, dIdx) => {
        const dx = tblX + dIdx * dateColW;
        const isYel = rowObj.yellowIdx.includes(dIdx);
        ctx.fillStyle = isYel ? '#fef08a' : '#ffffff';
        ctx.fillRect(dx, ry, dateColW, rowH);
        ctx.strokeRect(dx, ry, dateColW, rowH);
        ctx.fillStyle = '#0f172a';
        ctx.font = `bold ${Math.round(9 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.fillText(String(dVal), dx + dateColW / 2, ry + rowH / 2);
      });

      // 5 status cells
      rowObj.cells.forEach((cObj, cIdx) => {
        const cx = tblX + dateAreaW + cIdx * timeColW;
        ctx.fillStyle = cObj.bg;
        ctx.fillRect(cx, ry, timeColW, rowH);
        ctx.strokeRect(cx, ry, timeColW, rowH);
        ctx.fillStyle = cObj.fg;
        ctx.font = `bold ${Math.round(11 * s)}px sans-serif`;
        ctx.fillText(cObj.sym, cx + timeColW / 2, ry + rowH / 2);
      });
    });

    // Bottom 5-item key strip inside Column 1
    const keyY = tblY + tblH + 5 * s;
    const keyItems = [
      { label: 'Hidup : ا', bg: '#22c55e', fg: '#ffffff' },
      { label: 'Mati : ل', bg: '#111827', fg: '#ffffff' },
      { label: 'Berisi : ج', bg: '#eab308', fg: '#0f172a' },
      { label: 'Berdarah : م', bg: '#ef4444', fg: '#ffffff' },
      { label: 'Kosong : د', bg: '#06b6d4', fg: '#ffffff' }
    ];
    const kItemW = tblW / 5;
    keyItems.forEach((ki, idx) => {
      const kx = tblX + idx * kItemW;
      ctx.fillStyle = ki.bg;
      ctx.fillRect(kx, keyY, kItemW, keyBarH);
      ctx.strokeRect(kx, keyY, kItemW, keyBarH);
      ctx.fillStyle = ki.fg;
      ctx.font = `bold ${Math.round(8.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(ki.label, kx + kItemW / 2, keyY + keyBarH / 2);
    });

    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';

    // --- KOLOM 2: BILANGAN 3 (Atas) & WETON JAWA / TAQWIM (Bawah) ---
    const col2Gap = 8 * s;
    const box2aH = (bodyH - col2Gap) * 0.48;
    const box2bH = bodyH - col2Gap - box2aH;
    const box2bY = bodyY + box2aH + col2Gap;

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#fca5a5';
    drawRoundedRect(ctx, c2x, bodyY, col2W, box2aH, 8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#b91c1c';
    ctx.font = `bold ${Math.round(11 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('2. BILANGAN 3 (Kotak Merah / B3)', c2x + 9 * s, bodyY + 7 * s);

    ctx.fillStyle = '#334155';
    ctx.font = `400 ${Math.round(9.2 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    wrapText(
      ctx,
      'Hari pantangan/perhatian bulanan yang bergeser maju +2 hari tiap bulan (acuan Jan 2026 = Jumat). Ditandai kotak merah "B3" & tertulis di header tiap bulan.',
      c2x + 9 * s,
      bodyY + 23 * s,
      col2W - 18 * s,
      12 * s
    );

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#fcd34d';
    drawRoundedRect(ctx, c2x, box2bY, col2W, box2bH, 8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.font = `bold ${Math.round(11 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('3. WETON JAWA & TAQWIM HIJRIAH', c2x + 9 * s, box2bY + 7 * s);

    ctx.fillStyle = '#334155';
    ctx.font = `400 ${Math.round(9 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    wrapText(
      ctx,
      'Pasaran: Lg=Legi(5), Ph=Pahing(9), Pn=Pon(7), Wg=Wage(4), Kl=Kliwon(8). Taqwim mengacu Neo MABIMS Kemenag RI & ketetapan Sidang Isbat.',
      c2x + 9 * s,
      box2bY + 23 * s,
      col2W - 18 * s,
      12 * s
    );

    // --- KOLOM 3: HARI LIBUR / TANGGAL MERAH & HARI BESAR ---
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#f87171';
    drawRoundedRect(ctx, c3x, bodyY, col3W, bodyH, 8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#dc2626';
    ctx.font = `bold ${Math.round(11.5 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(`4. TANGGAL MERAH & HARI BESAR ${year}`, c3x + 10 * s, bodyY + 8 * s);

    const holidaysList = getHolidaysForYear(year);
    const listTopY = bodyY + 25 * s;
    const listAvailH = bodyH - 32 * s;
    const lineH = Math.min(13 * s, listAvailH / Math.max(1, Math.ceil(holidaysList.length / 2)));
    const subColW = (col3W - 20 * s) / 2;
    const halfCount = Math.ceil(holidaysList.length / 2);

    holidaysList.forEach((item, idx) => {
      const isRightCol = idx >= halfCount;
      const rowInCol = isRightCol ? idx - halfCount : idx;
      const hx = c3x + 10 * s + (isRightCol ? subColW + 4 * s : 0);
      const hy = listTopY + rowInCol * lineH;

      // Bullet warna: oranye terang (Cuti Bersama), merah (nasional), oranye gelap (Islam)
      ctx.fillStyle = item.isCutiBersama ? '#f97316' : (item.isIslamic ? '#d97706' : '#dc2626');
      ctx.beginPath();
      ctx.arc(hx + 3 * s, hy + 4.5 * s, 2.2 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = item.isCutiBersama ? '#ea580c' : '#0f172a';
      ctx.font = `bold ${Math.round(7.8 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      const dateStr = `${item.dateLbl}: `;
      ctx.fillText(dateStr, hx + 8 * s, hy);

      const dateW = ctx.measureText(dateStr).width;
      ctx.fillStyle = item.isCutiBersama ? '#c2410c' : '#334155';
      ctx.font = `400 ${Math.round(7.8 * s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      const maxNameW = subColW - 10 * s - dateW;
      let displayName = item.name;
      while (ctx.measureText(displayName).width > maxNameW && displayName.length > 4) {
        displayName = displayName.slice(0, -2) + '…';
      }
      ctx.fillText(displayName, hx + 8 * s + dateW, hy);
    });
  }

  /**
   * Generate dan download file PDF langsung menggunakan jsPDF
   */
  async function downloadYearPdf(year, paperKey = 'A4', orientation = 'portrait') {
    if (typeof HolidaysData !== 'undefined' && HolidaysData.syncYear) {
      await HolidaysData.syncYear(year);
    }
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

    const imgData = canvas.toDataURL('image/png');
    doc.addImage(imgData, 'PNG', 0, 0, formatArr[0], formatArr[1], undefined, 'NONE');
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
