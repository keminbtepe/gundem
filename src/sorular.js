import { maclar } from './kupa.js';
import { SORULAR, BILMECELER } from './icerik.js';
import { KELIMELER } from './kelimeler.js';
import { karistir, uretec } from './ortak.js';

const sehirler =
  'Adana,Adıyaman,Afyonkarahisar,Ağrı,Amasya,Ankara,Antalya,Artvin,Aydın,Balıkesir,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkari,Hatay,Isparta,Mersin,İstanbul,İzmir,Kars,Kastamonu,Kayseri,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Kahramanmaraş,Mardin,Muğla,Muş,Nevşehir,Niğde,Ordu,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Tekirdağ,Tokat,Trabzon,Tunceli,Şanlıurfa,Uşak,Van,Yozgat,Zonguldak,Aksaray,Bayburt,Karaman,Kırıkkale,Batman,Şırnak,Bartın,Ardahan,Iğdır,Yalova,Karabük,Kilis,Osmaniye,Düzce'.split(
    ',',
  );
const satir = (s) => s.split(';').map((a) => a.split('|'));
const ulke = satir(
  'Türkiye|Ankara|Kırmızı zeminde ay ve yıldız;Japonya|Tokyo|Beyaz zeminde kırmızı daire;Kanada|Ottawa|Akçaağaç yaprağı;Brezilya|Brasília|Yeşil üzerinde sarı eşkenar dörtgen;İtalya|Roma|Dikey yeşil, beyaz, kırmızı;Fransa|Paris|Dikey mavi, beyaz, kırmızı;Almanya|Berlin|Yatay siyah, kırmızı, sarı;İsveç|Stockholm|Mavi zeminde sarı haç;İsviçre|Bern|Kırmızı karede beyaz haç;Norveç|Oslo|Kırmızı zeminde beyaz çerçeveli mavi haç;Arjantin|Buenos Aires|Mavi beyaz çizgiler, ortada güneş;Hindistan|Yeni Delhi|Turuncu, beyaz, yeşil ve mavi çark;Yunanistan|Atina|Mavi beyaz çizgiler ve haç;Güney Kore|Seul|Beyaz zeminde kırmızı mavi daire ve dört siyah simge;Çin|Pekin|Kırmızı zeminde beş sarı yıldız;Finlandiya|Helsinki|Beyaz zeminde mavi haç;Ukrayna|Kiev|Üstte mavi altta sarı;Avustralya|Canberra|Mavi zeminde Britanya bayrağı ve altı yıldız',
);
const futbol = satir(
  'Messi|Barcelona, PSG, Inter Miami;Cristiano Ronaldo|Sporting, Manchester United, Real Madrid, Juventus;Hagi|Real Madrid, Brescia, Barcelona, Galatasaray;Drogba|Marsilya, Chelsea, Şanghay, Galatasaray;Alex de Souza|Palmeiras, Cruzeiro, Fenerbahçe, Coritiba;Sneijder|Ajax, Real Madrid, Inter, Galatasaray;Arda Turan|Galatasaray, Atletico Madrid, Barcelona;Quaresma|Sporting, Barcelona, Porto, Inter, Beşiktaş;Özil|Bremen, Real Madrid, Arsenal, Fenerbahçe;Neymar|Santos, Barcelona, PSG, Al Hilal;Zidane|Bordeaux, Juventus, Real Madrid;Ibrahimović|Ajax, Juventus, Inter, Barcelona, Milan, PSG;Eto’o|Mallorca, Barcelona, Inter, Antalyaspor;Van Persie|Feyenoord, Arsenal, Manchester United, Fenerbahçe;Pepe|Porto, Real Madrid, Beşiktaş;Arda Güler|Gençlerbirliği altyapısı, Fenerbahçe, Real Madrid;Haaland|Molde, Salzburg, Dortmund, Manchester City;Lewandowski|Lech Poznan, Dortmund, Bayern, Barcelona;Ronaldinho|Grêmio, PSG, Barcelona, Milan;Beckham|Manchester United, Real Madrid, LA Galaxy, Milan;Buffon|Parma, Juventus, PSG, Juventus, Parma;Kaká|São Paulo, Milan, Real Madrid, Milan;Henry|Monaco, Juventus, Arsenal, Barcelona;Salah|Basel, Chelsea, Fiorentina, Roma, Liverpool',
);
const film = satir(
  'Başlangıç|Rüya içinde rüya ve bir topaç;Titanik|Bir yolcu gemisi, bir ressam ve bir buzdağı;Yıldızlararası|Bir çiftçi uzaya çıkar, kızına saat bırakır;Matrix|Bir yazılımcı gerçekliğin simülasyon olduğunu öğrenir;Hababam Sınıfı|Özel Çamlıca Lisesi ve Mahmut Hoca;Tosun Paşa|Yeşil Vadi için iki ailenin rekabeti;G.O.R.A.|Bir halı satıcısının uzay macerası;Truman Show|Yaşadığı kasaba bir televizyon stüdyosudur;Yukarı Bak|Balonlarla uçan bir ev;Kayıp Balık Nemo|Bir baba Avustralya kıyılarında oğlunu arıyor',
);
const muzik = satir(
  'Gülpembe|Barış Manço, adında bir renk ve bir çiçek;Şımarık|Tarkan, öpücük sesiyle bilinen parça;Arkadaşım Eşek|Barış Manço ve dört ayaklı eski bir dost;Tükeneceğiz|Sezen Aksu, sonlu olmayı anlatan tek kelimelik başlık;Dönence|Barış Manço, coğrafi bir çizgi;Kuzu Kuzu|Tarkan, aynı hayvanın adı iki kere;Domates Biber Patlıcan|Barış Manço, üç sebze;Sarı Çizmeli Mehmet Ağa|Barış Manço, bir renk, bir ayakkabı ve bir isim',
);
const marka = satir(
  'Apple|Isırılmış elma;Nike|Tek bir kıvrık onay işareti;Adidas|Üç paralel şerit;Audi|Dört iç içe halka;Mercedes|Çember içinde üç kollu yıldız;Puma|Sıçrayan büyük kedi;Renault|İçi boş eşkenar dörtgen;Ferrari|Sarı zeminde şahlanan at',
);
const unlu = satir(
  'Barış Manço|7’den 77’ye, Adam Olacak Çocuk;Kemal Sunal|İnek Şaban ve Kibar Feyzo;Cem Yılmaz|G.O.R.A. ve A.R.O.G. filmlerinin senaristi;Tarkan|Kuzu Kuzu ve Şımarık;Canan Dağdeviren|Giyilebilir elektronik alanında çalışan Türk bilim insanı;Aziz Sancar|2015 Nobel Kimya Ödülü sahibi Türk bilim insanı',
);
const zaman = satir(
  'İlk Ay yürüyüşü|1969;İlk modern olimpiyat|1896;Cumhuriyetin ilanı|1923;İlk Dünya Kupası|1930;İstanbul’un fethi|1453;İlk insanlı uzay uçuşu|1961;Türkiye’de ilk televizyon yayını (İTÜ)|1952;Wikipedi’nin kuruluşu|2001;Berlin Duvarı’nın yıkılışı|1989;İlk iPhone tanıtımı|2007',
);
export const kelimeler = Object.values(KELIMELER)
  .flat()
  .filter((x) => !x.includes(' '));
export const testler = {
  bilgi: 'Bilgi yarışması',
  futbol: 'Futbolcuyu bul',
  bayrak: 'Bayrağı tanı',
  plaka: 'Plaka bil',
  film: 'Filmi bul',
  muzik: 'Şarkıyı bil',
  buyuk: 'Hangisi büyük?',
  eski: 'Hangisi önce?',
  dogru: 'Doğru mu?',
  eleme: 'Son kalan',
  gunluk: 'Günlük bulmaca',
  lig: 'Kültür ligi',
  hesap: 'Matematik',
  karisik: 'Karışık kelime',
  ulke: 'Ülkeyi bul',
  baskent: 'Başkent',
  unlu: 'Ünlüyü bil',
  marka: 'Logoyu tanı',
  bilmece: 'Bilmece',
  dizi: 'Sayı dizisi',
  fark: 'Farklı olan',
  eksik: 'Eksik kelime',
  mantik: 'Mantık',
  sifre: 'Şifreyi çöz',
  harf: 'Kelime düellosu',
  spor: 'Futbol bilgisi',
};
export function soruUret(tur, tohum) {
  const rng = uretec(tohum),
    say = (n) => Math.floor(rng() * n),
    al = (a) => a[say(a.length)];
  const yap = (metin, dogru, diger) => {
    const yanlis = karistir(
      [...new Set(diger.map(String))].filter((a) => a !== String(dogru)),
      rng,
    ).slice(0, 2);
    const sec = karistir([String(dogru), ...yanlis], rng);
    return { metin, sec, cevap: String(sec.indexOf(String(dogru)) + 1) };
  };
  const sayisal = (m, n) => yap(m, n, [n + 1, n + 2, n + 5, Math.max(0, n - 1)]);
  const ikili = (liste, ipucu = 1, sonuc = 0) => {
    const sat = al(liste);
    return yap(
      sat[ipucu],
      sat[sonuc],
      liste.map((a) => a[sonuc]),
    );
  };
  const a = 2 + say(39),
    b = 2 + say(12);
  switch (tur) {
    case 'futbol':
      return ikili(futbol);
    case 'spor': {
      if (tohum % 6 !== 0) {
        const [tarih, a, b, skor] = maclar[Math.floor((tohum * 5) / 6) % maclar.length];
        const [x, y] = skor.split('-').map(Number);
        return yap(
          tarih.split('-').reverse().join('.') + ' Dünya Kupası · ' + a + ' / ' + b + ' · 90 dakika skoru?',
          skor,
          [y + '-' + x, x + 1 + '-' + y, x + '-' + (y + 1), '0-0', '1-1'],
        );
      }
      if (say(2)) return ikili(futbol);
      const takim = al(futbol)[1].split(', ');
      const k = say(takim.length - 1);
      const oyuncu = futbol.find((o) => o[1] === takim.join(', '))[0];
      return yap(
        oyuncu + ' bu kariyer sıralamasında hangi kulüple devam etti? ' + takim.slice(0, k + 1).join(', '),
        takim[k + 1],
        futbol.flatMap((t) => t[1].split(', ')).filter((t) => !takim.includes(t)),
      );
    }
    case 'film':
      return ikili(film);
    case 'muzik':
      return ikili(muzik);
    case 'unlu':
      return ikili(unlu);
    case 'marka':
      return ikili(marka);
    case 'bayrak':
      return ikili(ulke, 2);
    case 'baskent':
      return ikili(ulke, 0, 1);
    case 'ulke':
      return ikili(ulke);
    case 'plaka': {
      const i = say(81);
      return say(2)
        ? yap(
            sehirler[i] + ' plakası?',
            i + 1,
            sehirler.map((_, j) => j + 1),
          )
        : yap(i + 1 + ' hangi il?', sehirler[i], sehirler);
    }
    case 'buyuk': {
      const aday = [
        [a + ' x ' + b, a * b],
        [a * b - 4 + ' + ' + b, a * b - 4 + b],
        [a * b + 5 + ' - ' + b, a * b + 5 - b],
      ];
      const sira = aday.sort((x, y) => y[1] - x[1]);
      if (sira[0][1] === sira[1][1]) return sayisal(a + ' x ' + b + ' = ?', a * b);
      return yap(
        'En büyük sonuç hangisi?',
        sira[0][0],
        sira.slice(1).map((v) => v[0]),
      );
    }
    case 'eski': {
      const sirali = karistir(zaman, rng)
        .slice(0, 3)
        .sort((x, y) => x[1] - y[1]);
      return yap(
        'En eski olay?',
        sirali[0][0],
        sirali.slice(1).map((x) => x[0]),
      );
    }
    case 'dogru': {
      const [m, d, y] = al(SORULAR).split('|'),
        dogru = say(2);
      return yap(m + ' Cevap ' + (dogru ? d : y) + '.', dogru ? 'Doğru' : 'Yanlış', ['Doğru', 'Yanlış']);
    }
    case 'hesap':
      return sayisal(a + ' x ' + b + ' + ' + b + ' = ?', a * b + b);
    case 'mantik':
      return sayisal(
        a + ' bisiklet ve ' + b + ' otomobilin toplam kaç tekeri var? Yedekleri sayma.',
        a * 2 + b * 4,
      );
    case 'dizi':
      return sayisal([a, a + b, a + 2 * b, '?'].join(', '), a + 3 * b);
    case 'sifre':
      return sayisal('Kural: ikiyle çarp, ' + b + ' ekle. Girdi ' + a + '.', 2 * a + b);
    case 'fark': {
      const [x, y] = karistir(Object.values(KELIMELER), rng);
      return yap('Ayrı gruptaki sözcük?', al(x), y);
    }
    case 'bilmece':
      return ikili(
        BILMECELER.map((x) => x.split('|')),
        0,
        1,
      );
    case 'harf':
    case 'karisik':
    case 'eksik': {
      const k = al(kelimeler);
      const j = say(k.length);
      return yap(
        tur === 'eksik' ? k.slice(0, j) + '_' + k.slice(j + 1) : karistir([...k], rng).join(' '),
        k,
        kelimeler.filter((x) => x.length === k.length),
      );
    }
    default: {
      const [m, d, ...y] = SORULAR[tohum % SORULAR.length].split('|');
      return yap(m, d, y);
    }
  }
}
