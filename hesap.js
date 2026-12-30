// Ay ay: o ay ayrılan para, o günkü maliyete bölünür; paylar 1 olunca ev biter. Birikim her ocakta artar, maliyet her ay.
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const EN_COK = 12 * 60;
function hesapla({ aylik, artis, elde, maliyet, zam }, simdi = new Date()) {
  const ilk = simdi.getFullYear() * 12 + simdi.getMonth() + 1, z = Math.pow(1 + zam / 100, 1 / 12);
  let pay = Math.min(1, elde / maliyet), odenen = Math.min(elde, maliyet);
  const yillar = [];
  const ekle = (yil, p, tl) => { const s = yillar[yillar.length - 1]; if (s && s.yil === yil) { s.pay += p; s.tl += tl; } else yillar.push({ yil, pay: p, tl }); };
  if (pay > 0) ekle("Elindeki", pay, odenen);
  if (pay >= 1) return { bitti: true, ay: 0, tarih: "", odenen, yillar };
  for (let n = 1; n <= EN_COK; n++) {
    const t = ilk + n - 1, yil = Math.floor(t / 12), fiyat = maliyet * Math.pow(z, n);
    const para = aylik * Math.pow(1 + artis / 100, yil - Math.floor(ilk / 12)), kalan = 1 - pay, p = Math.min(para / fiyat, kalan);
    pay += p; odenen += p * fiyat; ekle(yil, p, p * fiyat);
    if (pay >= 1 - 1e-9) return { bitti: true, ay: n, yil, ayAdi: AYLAR[t % 12], odenen, yillar };
  }
  return { bitti: false, pay, odenen, yillar };
}
// Belirli ayda bitirmek için bugün ayda ne kadar ayırmak gerekir
function gereken(v, ay, simdi = new Date()) {
  const ilk = simdi.getFullYear() * 12 + simdi.getMonth() + 1; let birim = 0;
  for (let n = 1; n <= ay; n++) birim += Math.pow(1 + v.artis / 100, Math.floor((ilk + n - 1) / 12) - Math.floor(ilk / 12)) / (v.maliyet * Math.pow(1 + v.zam / 100, n / 12));
  return Math.max(0, 1 - v.elde / v.maliyet) / birim;
}
if (typeof module !== "undefined") module.exports = { hesapla, gereken };
