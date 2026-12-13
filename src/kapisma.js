import { SORULAR } from './icerik.js';
import { karistir, uretec, yeniTohum } from './ortak.js';
import { baglanti, kacis } from './sayfa.js';

export function kapisma(soru) {
  const kod = (soru.get('kod') ?? '').trim();
  const cevap = soru.get('c') ?? '';
  const yeni = 1000 + (yeniTohum() % 9000);
  const sayfa = { baslik: 'Kapışma', yenile: false, geri: ['/kapisma', 'Kapışma'] };
  if (!/^[1-9]\d{3}[0-5]?$/.test(kod) || !/^[123]{0,5}$/.test(cevap)) {
    return {
      ...sayfa,
      geri: ['/oyun', 'Oyunlar'],
      icerik:
        (kod ? '<div>Kodu kontrol et.</div>' : '') +
        baglanti('1', '/kapisma?kod=' + yeni, 'Yeni tur') +
        '<div><form action="/kapisma" method="get"><label>Tur kodu<br><input name="kod" size="5" maxlength="5" inputmode="numeric"></label><p><input type="submit" value="Katıl"></p></form></div>' +
        '<div>4 haneli kodla aynı 5 soruyu çözün. Sonuçları kıyaslamak için biriniz diğerinin 5 haneli sonuç koduyla oynasın.</div>',
    };
  }
  const tur = kod.slice(0, 4);
  const rastgele = uretec(Number(tur));
  const sorular = karistir(SORULAR, rastgele)
    .slice(0, 5)
    .map((s) => {
      const [metin, ...siklar] = s.split('|');
      const secenekler = karistir(siklar, rastgele);
      return { metin, secenekler, dogru: String(secenekler.indexOf(siklar[0]) + 1) };
    });
  if (cevap.length === 5) {
    const puan = sorular.filter((s, i) => s.dogru === cevap[i]).length;
    const rakip = Number(kod[4]);
    const sonuc =
      kod.length === 4
        ? ''
        : `<p>Rakip ${rakip}/5</p><b>${puan === rakip ? 'Berabere' : puan > rakip ? 'Kazandın!' : 'Rakip kazandı'}</b>`;
    return {
      ...sayfa,
      icerik:
        `<div>Sen ${puan}/5${sonuc}</div><div>Sonuç kodun<br><b>${tur}${puan}</b><p>Arkadaşına söyle.</p></div>` +
        baglanti('1', '/kapisma?kod=' + yeni, 'Yeni tur') +
        baglanti('2', '/kapisma', 'Kod gir'),
    };
  }
  const s = sorular[cevap.length];
  return {
    ...sayfa,
    icerik:
      `<div>Tur <b>${tur}</b><br>Soru ${cevap.length + 1}/5<p><b>${kacis(s.metin)}</b></p></div>` +
      s.secenekler.map((ad, i) => baglanti(i + 1, `/kapisma?kod=${kod}&c=${cevap}${i + 1}`, ad)).join(''),
  };
}
