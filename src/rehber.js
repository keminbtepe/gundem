import { baglanti as b, kacis as e } from './sayfa.js';
export const yardim = {
  sudoku: [
    'Sudoku',
    'Her satır, sütun ve 3x3 kutuda 1–9 birer kez bulunmalı.',
    'Noktayı seç. Sonra rakama bas. Verilen sayılar değişmez. Örneğin bir satırda yalnız 6 eksikse boşluğa 6 yaz.',
  ],
  asmaca: [
    'Kelime bul',
    'Harf seçerek kelimeyi aç.',
    'Kategori seç, sonra harf seç. Doğru harf bütün yerlerinde açılır. Yanlış seçim bir hak götürür.',
  ],
  xox: [
    'XOX',
    'Üç X işaretini yan yana getir.',
    '1–9 tuşlarından boş olanı seç. Telefon O koyar. Satır, sütun veya köşegen tamamla. Tahta dolarsa berabere.',
  ],
  mayin: [
    'Gizli kareler',
    'Güvenli karelerin hepsini aç.',
    'Kareyi seç. Sayı, bitişik sekiz karede kaç gizli kare olduğunu gösterir. Sıfırın çevresi açılır. Gizli kareye basarsan oyun biter.',
  ],
  2048: [
    '2048',
    'Eşit taşları birleştirerek 2048 yap.',
    '2 yukarı, 4 sol, 6 sağ, 8 aşağı. Örneğin iki 4 birleşip 8 olur. Her geçerli hamlede yeni taş gelir.',
  ],
  onbes: [
    '15 taş',
    'Taşları soldan sağa 1–15 sırala.',
    '2, 4, 6, 8 ile taşı boşluğa kaydır. Sağ altta boşluk kalmalı. Önce üst satırı dizmeyi dene.',
  ],
  hafiza: [
    'Hafıza',
    'Aynı iki kartı bul.',
    'Bir kart seç, sonra ikincisini aç. Eşleşmeyenleri 1 ile kapat. Hepsini en az denemede eşleştir.',
  ],
  tahmin: [
    'Sayı tahmin',
    '1–100 arasında tutulan sayıyı bul.',
    '50 ile başla. Daha büyük denirse 75, küçük denirse 25 dene. Her defasında aralığı ikiye böl.',
  ],
  yarisma: [
    'Bilgi yarışması',
    'Doğru seçeneğin numarasına bas.',
    'Her doğru cevap 1 puan. Sonucu oku, 1 ile ilerle. Yıldız ile başa dönmek için onay istenir.',
  ],
  kapisma: [
    'Kodlu kapışma',
    'İki telefonda aynı beş soruyu çöz.',
    'Yeni tur aç. 4 haneli kodla aynı anda oynayabilirsiniz. Sırayla oynarsanız ilk bitiren 5 haneli sonuç kodunu verir. İkinci oyuncu bu kodla katılınca iki puanı görür. Kulüp sıralamasına yazılmaz.',
  ],
  hikaye: [
    'Sonunu sen seç',
    'Bir hikâye seç ve kararını numarayla ver.',
    'Seçtiğin yol farklı bir sona gider. Sonunda yeniden başlayıp başka bir yol dene.',
  ],
};
export const satir = (url, ad) => `<a href="${e(url)}">${e(ad)}</a><br>`;
export function kilavuz(q) {
  const k = q.get('k');
  if (Object.hasOwn(yardim, k)) {
    const [ad, amac, metin] = yardim[k];
    return {
      baslik: ad,
      icerik:
        `<div><b>${amac}</b><p>${metin}</p></div><div>Telefonun geri tuşu ile önceki ekrana dön. ${['kapisma', 'hikaye'].includes(k) ? 'Tur kodunu veya seçimini hatırla.' : 'Aynı telefonda oyunu menüden tekrar açınca kaydedilen konum gelir.'}</div>` +
        b(1, '/' + k, 'Oyuna dön'),
      yenile: false,
    };
  }
  return {
    baslik: 'Oyun rehberi',
    icerik:
      `<div><b>İlk kez mi?</b><p>3 ile Kulüp açılır. Bir takma ad seç. Oda kur veya arkadaşının 6 haneli kodunu gir. Kurucu 5 ile yenileyip başlatır.</p><p>5 ile rakibin hamlesini gör. Aradan sonra Kulüp, 3 Oyunlarım yolunu izle. Sadece sıran geldiğinde oyna.</p></div>` +
      satir('/soz', 'Söz Sırası · Yasaklı kelimeler') +
      satir('/kulup?s=kur', 'Grup oyunları ve kurallar') +
      satir('/kulup?s=ikili', 'İkili oyun kuralları') +
      satir('/kulup?s=turnuva', 'Turnuva kuralları') +
      satir('/mini', 'Mini oyunlar') +
      satir('/kariyer', 'Kariyerler') +
      Object.entries(yardim)
        .map(([k, v]) => satir('/kilavuz?k=' + k, v[0]))
        .join('') +
      satir('/rehber', 'Telefon tuşları'),
    yenile: false,
  };
}
// Eski dört haneli tercihin görünüm hanesi artık gerekmiyor.
export function ekranTercihi(istek) {
  return istek.headers.get('cookie')?.match(/(?:^|;\s*)ekran=([01]{3})[01]?(?:;|$)/)?.[1] || '000';
}
export function ayarlar(q, { istek }) {
  const secim = ekranTercihi(istek);
  const v = /^[01]{3,4}$/.test(q.get('v')) ? q.get('v').slice(0, 3) : secim;
  const ekran = ['Gece modu', 'Büyük yazı', 'Resimsiz']
    .map((ad, i) =>
      b(
        i + 1,
        '/ayar?v=' + [...v].map((x, j) => (j === i ? 1 - Number(x) : x)).join(''),
        ad + (v[i] === '1' ? ' açık' : ' kapalı'),
      ),
    )
    .join('');
  return {
    baslik: 'Ayarlar',
    icerik:
      '<div>Değiştirmek için seç. Tercihler bu telefonda saklanır.</div>' +
      ekran +
      satir('/kilavuz', 'Nasıl oynanır?') +
      satir('/yenilik', 'Yenilikler') +
      satir('/son', 'Son açılanlar'),
    ekran: v,
    cerez: v === secim ? undefined : 'ekran=' + v + '; Path=/; Max-Age=' + (v === '000' ? 0 : 2592000) + '; SameSite=Lax',
    yenile: false,
  };
}
