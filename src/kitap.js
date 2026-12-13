import { maclar } from './kupa.js';
import { baglanti as b, kacis as e } from './sayfa.js';
import { satir } from './rehber.js';
import { FIKRALAR, HOCA, BILMECELER, SORULAR } from './icerik.js';
import { vaka } from './kariyer.js';
import { soruUret, testler } from './sorular.js';
import { uretec, gunSirasi, yeniTohum } from './ortak.js';

const bol = (s) => s.split('|');
const ani = bol(
  'Görüntülü toplantıda bağlantı donmuş gibi yaptım. Arkamdaki kedi yürüyerek bütün planı bozdu.|Bakkala ekmek almaya gittim. Yolda babamı gördüm, birlikte eve döndük. Annem “İkinizden biri ekmek olsa bari” dedi.|Yan masadan biri bana el salladı. Ben de salladım. Meğer arkamdaki arkadaşına sesleniyormuş. Beni mahcup etmemek için yanıma gelip tanıştı.|Yeni komşuya asansörde “Kaçıncı kat?” dedim. “Üç” dedi. Üçüncü katta indim. Ben beşte oturuyorum.|Otobüsten inerken şoföre iyi dersler dedim. Öğretmenlik böyle bir şey. Şoför de hiç bozmadan “Ödev var mı?” diye sordu.|Çay ocağında herkesin siparişini ezberledim. Kendiminkini unuttum. On bardak geldi, ben şirkette misafir gibi su içtim.|Kardeşime saklambaçta iyi bir yer buldum. Öyle iyiymiş ki yarım saat sonra uyandırıp akşam yemeğine çağırdık.|Annem telefondan bir şey göstermemi istedi. Ekranı büyütmek için iki parmağımı açtım. Annem de gözlüğünü yana doğru çekti.',
);
const itiraf = bol(
  'Koşu uygulamasını en çok otobüse yetişmeye çalışırken kullanıyorum.|Kulaklığımda bazen müzik yok. Sadece berberin “Kısaltalım mı?” sorusunu düşünmek için vakit kazanıyorum.|Evde biri “Kim çay içer?” dediğinde cevabımı diğerlerinin sayısına göre veriyorum. Tek bardak için uğraşmasın diye.|Çocukken yol kenarındaki ayçiçeklerinin arabamızı takip ettiğini sanırdım.|Şifreyi unuttum seçeneği benim normal giriş yöntemim oldu.|Dizinin son bölümünü izlemiyorum ki hâlâ bir bölümüm kalmış olsun.|Bazen defterin ilk sayfası çok temiz diye ikinci sayfadan başlıyorum.|Birinden tarif isteyince yapmayacağımı biliyorum. Sadece çok beğendiğimi anlasın istiyorum.',
);
const gece = bol(
  'Son durakta şoför aynaya baktı. “İnmiyor musunuz?” Otobüste yalnızdım. Ayağa kalkınca arkamdan bir ses geldi. “Ben bir tur daha döneceğim.”|Saatçi dükkânındaki bütün saatler aynı anda durdu. Usta birini kulağına dayadı. “Yine biri dışarıda zamanı geri sarıyor.” Camdan baktım. Yağmur yukarı yağıyordu.|Kapının altından bir not geldi. “Bu kez açma.” Kâğıt benim defterimden koparılmıştı. Defterin eksik sayfasına bakarken kapının öbür tarafından kendi öksürüğümü duydum.|Boş evin elektrik sayacını her gece okudum. Bir akşam sayacın üstünde kurşun kalemle bir sayı vardı. O güne kadar pencerenin önünde kaç kez durduğumu doğru saymıştı.|Otelde odama çıkarken aynalı asansörde tek başımaydım. Kapı açıldı. Ben çıktım. Aynadaki ben inse mi kalıp bir kat daha çıksa mı diye düşündü.|Kasetin başında babam “Burada durdur” diyordu. Durdurdum. Oda sessizleşti. Sonra aynı ses bu kez koridordan geldi. “Aferin.”',
);
const gizem = bol(
  'Kapıda ıslak ayak izleri başlıyor ama içeri yalnız tek sıra gidiyordu. Evde iki kişi vardı. Nasıl?|Biri diğerini sırtında taşımıştı.;Kütüphanede elektrik kesildi. İpek kitabını okumaya devam etti. Odada hiç ışık yoktu.|Kabartma yazılı bir kitap okuyordu.;Bir fotoğrafta herkesin yüzü görünüyordu. Aynada kameranın izi bile yoktu. Neden?|Fotoğraf aynanın tam karşısından değil, yandan çekildi.;Kilitli bir kutunun içinden zil sesi geldi. Açıldığında yalnız anahtar vardı. Ses nereden gelmiş olabilir?|Kutunun altına telefon yapıştırılmıştı.;Dün gece kar yağdı. Sabah bahçedeki masanın üstü kuruydu. Üstünde çatı yoktu.|Masa sabah evden bahçeye taşınmıştı.'
    .replaceAll('|', '~')
    .replaceAll(';', '|'),
);
const nostalji = bol(
  'Bir şarkıyı Bluetooth ile gönderirken iki telefonu masada yan yana bekletmek. Son yüzde birde biri arayınca bütün masanın sessizleşmesi.|Kontör gitmesin diye bir kere çaldırıp kapatmak. İki kere çaldırmak bambaşka bir mesajdı.|Bilgisayar açılırken mutfağa gidip tost hazırlayabilmek. Döndüğünde daha masaüstü simgeleri yeni geliyordu.|Kaset kutusundaki küçücük kitapçıktan şarkı sözlerini okumak. Bir sonraki parçayı bulmak için ileri sarıp birkaç saniye dinlemek.|Mahalle maçında kale direğini mont yapmak. Montun sahibi eve çağrılınca sahanın aniden küçülmesi.|Bir tuşa üç kez basıp tek harf yazmak. Aynı tuştaki ikinci harf için sabırla beklemek.|Televizyonda sevdiğin klibi kaydetmek için parmağın kayıt tuşunda beklemek.|Fotoğraf makinesinde son bir poz kalınca herkesin aynı anda gözünü açık tutmaya çalışması.',
);
const olay = bol(
  'Bir günlüğüne görünmez olmak|Hayvanların ne dediğini anlamak|Her dili konuşmak|İstediğin yerde uyanmak|Zamanı günde bir dakika durdurmak|Yemekleri bakarak yapabilmek|Konuşan bir bisiklete sahip olmak|Her otobüsü tam zamanında yakalamak|Her şarkıyı bir dinleyişte çalmak|Her futbol maçında en iyi koltukta oturmak|Geçmişten bir günü tekrar yaşamak|Bir kitabın içine girebilmek|Her uyuduğunda yeni bir şehir görmek|Rüyalarını kaydedebilmek|Gelecekten bir mektup almak|Bütün oyunlarda bir bölümü atlamak|Yağmuru istediğin zaman başlatmak|Her filmi ilk kez izliyormuş gibi izlemek|Seçtiğin bir gezegeni görebilmek|Günde bir kez ışınlanmak|En sevdiğin müzisyenle düet yapmak|Dünyanın en sessiz odasında yaşamak|Kendi adana isim vermek|Bulutlara yazı yazabilmek|Kayıp eşyaları tek bakışta bulmak',
);
const ikilem = olay.flatMap((x, i) => olay.slice(i + 1).map((y) => [x, y]));
const tarzlar = [
  [
    'Plan',
    'Doğaçlama',
    [
      'Rota çizmek mi, keşfe çıkmak mı?',
      'Liste yapmak mı, akışa bırakmak mı?',
      'Takvime uymak mı, yeni fikri denemek mi?',
    ],
  ],
  [
    'Takım',
    'Bağımsız',
    [
      'İşi bölüşmek mi, tek başına bitirmek mi?',
      'Grupça seçmek mi, kararı kendin vermek mi?',
      'Birlikte prova mı, kendi hızın mı?',
    ],
  ],
  [
    'Merak',
    'Alışkanlık',
    [
      'Yeni bir tat mı, sevdiğin tarif mi?',
      'Bilmediğin sokak mı, kestirme mi?',
      'İlk kez dinlediğin bir şarkı mı, favorin mi?',
    ],
  ],
  [
    'Hız',
    'Özen',
    [
      'Hemen başlamak mı, önce incelemek mi?',
      'İlk çözüm mü, birkaç seçeneği karşılaştırmak mı?',
      'Çabuk sonuç mu, biraz daha uğraşmak mı?',
    ],
  ],
  [
    'Anlatıcı',
    'Dinleyici',
    [
      'İlk sözü almak mı, önce dinlemek mi?',
      'Hikâye anlatmak mı, soru sormak mı?',
      'Sunum yapmak mı, not tutmak mı?',
    ],
  ],
];
const konular = bol(
  'yolda|bir takımda|mutfakta|tatilde|bir yarışmada|yeni bir şehirde|bir projede|bir gezide|bir konserde|boş bir günde',
);

const dallar = bol(
  'eski bir iskelede|son trende|boş bir sinemada|sessiz bir kütüphanede|bir dağ otelinde|kapanan bir dükkânda|saat kulesinde|limanda|bir çatı katında|bir kitapçıda',
);
const notlar = bol(
  '“Saati beş dakika geri al.”|“Mavi kapıdan gir.”|“Yarın için bir isim yaz.”|“Üç kere ıslık çal.”|“Işıkları kapat ve ona kadar say.”',
);
const sonlar = bol(
  'Kule yeniden çalıyor. Kaybolan beş dakika içinde arkadaşının kaçırdığı trene yetiştiğini görüyorsun.|Kapının ardında çocukken çizdiğin ev var. Bahçede kurşun kalemle çizdiğin ağaç ilk meyvesini vermiş.|Ertesi gün yazdığın isimle bir kitap geliyor. İlk sayfası senin dün yaptıklarını anlatıyor.|Yıllardır kayıp olan eski muhabbet kuşun aynı ezgiyi tekrarlıyor. Ayağında küçük bir posta silindiri var.|Karanlıkta duvara çizilmiş fosforlu bir yıldız haritası beliriyor. Kuzeydeki işaret tam evini gösteriyor.',
);
const kitaplar = {
  ani: ['Komik anılar · kurgu', ani.length],
  itiraf: ['Kurgusal itiraflar', itiraf.length],
  fikra: ['Fıkralar', FIKRALAR.length + HOCA.length],
  bilmece: ['Bilmeceler', BILMECELER.length],
  gece: ['Gece öyküleri', gece.length],
  gizem: ['Gizemler', gizem.length],
  bilgi: ['Kısa bilgiler', SORULAR.length],
  nostalji: ['Nostalji', nostalji.length],
  ikilem: ['İkilemler', ikilem.length],
  vaka: ['Vaka defteri', 50],
  mantik: ['Mantık', 200],
  test: ['Tercih testi', 50],
  dal: ['Yolunu seç', 50],
  kupa: ['Dünya Kupası arşivi', maclar.length],
};
const turler = Object.keys(kitaplar);
const div = (x) => '<div>' + e(x) + '</div>';
const yol = (k, n) => '/kitap?k=' + k + '&n=' + n;
const oku = (istek, k) =>
  (istek.headers.get('cookie') || '')
    .split(';')
    .map((x) => x.trim())
    .find((x) => x.startsWith(k + '='))
    ?.slice(k.length + 1) || '';
const sakla = (k, v) => k + '=' + v + '; Path=/; Max-Age=2592000; SameSite=Lax';
export function kitap(q, { istek }) {
  const k = q.get('k'),
    n = Number(q.get('n') ?? 0);
  const say = (baslik, icerik, cerez) => ({ baslik, icerik, cerez, geri: ['/kitap', 'Kitaplık'], yenile: false });
  const favori = oku(istek, 'favori')
    .split(',')
    .filter((s) => /^\d{1,2}-\d{1,4}$/.test(s) && turler[Number(s.split('-')[0])])
    .slice(0, 30);
  if (k === 'favori')
    return say(
      'Favoriler',
      favori
        .map((s) => {
          const [i, j] = s.split('-').map(Number);
          return satir(yol(turler[i], j), kitaplar[turler[i]][0] + ' ' + (j + 1));
        })
        .join('') || div('Bir içerikte 7 ile ekle.'),
    );
  if (!Object.hasOwn(kitaplar, k) || !Number.isInteger(n) || n < 0 || n >= kitaplar[k][1])
    return {
      ...say(
        'Kitaplık',
        satir('/kitap?k=favori', 'Favoriler') +
          turler.map((t) => satir(yol(t, 0), kitaplar[t][0])).join('') +
          satir('/tarih', 'Tarihte bugün') +
          satir('/tarih?test=1', 'Hangi yıl?') +
          satir('/rastgele', 'Ansiklopedi'),
      ),
      geri: ['/okuma', 'Okuma'],
    };
  const [baslik, adet] = kitaplar[k],
    kod = turler.indexOf(k) + '-' + n,
    adres = yol(k, n);
  let cerez,
    html = '',
    metin = '',
    cevap = '';
  if (q.has('ekle')) {
    const kalan = favori.filter((x) => x !== kod);
    favori.splice(0, favori.length, ...(q.get('ekle') === '1' ? [kod, ...kalan].slice(0, 30) : kalan));
    cerez = sakla('favori', favori.join(','));
  }
  const c = q.get('c') || '';
  if (k === 'kupa') {
    const [tarih, a, d, skor] = maclar[n];
    html =
      div(tarih.split('-').reverse().join('.') + ' · ' + a + ' / ' + d) +
      (c ? div('90 dakika ' + skor) : b(1, adres + '&c=1', 'Skoru aç')) +
      div('Kaynak · OpenFootball, CC0');
  } else if (k === 'ikilem') {
    html = div('Birini seçsen?') + ikilem[n].map((a, i) => b(i + 1, adres + '&c=' + i, a)).join('');
    if (['0', '1'].includes(c)) html += div('Seçimin · ' + ikilem[n][+c]);
  } else if (k === 'vaka') {
    const v = vaka(n);
    html =
      div('Bir kişi doğru söylüyor. ' + v.yazi) + v.isim.map((a, i) => b(i + 1, adres + '&c=' + i, a)).join('');
    if (c) html += div((v.isim[c] === v.dogru ? 'Doğru! ' : 'Çözüm ' + v.dogru + '. ') + v.neden);
  } else if (k === 'test') {
    const h = /^[12]{0,3}$/.test(c) ? c : '';
    const [ilk, ikinci, sor] = tarzlar[Math.floor(n / 10)];
    html = div('Sen ' + konular[n % 10] + ' nasıl karar verirsin? Eğlencelik üç soru.');
    if (h.length === 3) html += div('Bu turda tercihin · ' + (h.split('1').length > 2 ? ilk : ikinci));
    else
      html +=
        div(sor[(n + h.length) % 3]) +
        b(1, adres + '&c=' + h + '1', 'İlk seçenek') +
        b(2, adres + '&c=' + h + '2', 'İkinci seçenek');
  } else if (k === 'dal') {
    html = div('Akşam ' + dallar[Math.floor(n / 5)] + ' cebinde bir not buldun. ' + notlar[n % 5]);
    if (!c) html += b(1, adres + '&c=1', 'Yazılanı yap') + b(2, adres + '&c=2', 'Notu ters çevir');
    else if (c === '2')
      html +=
        div('Arkasında yarının tarihi ve senin imzan var.') +
        b(1, adres + '&c=3', 'Notu sakla') +
        b(2, adres + '&c=1', 'Şimdi dene');
    else
      html += div(
        c === '1'
          ? sonlar[n % 5]
          : 'Sabah ' +
              dallar[Math.floor(n / 5)] +
              ' seni bekleyen bir yabancı var. Elindeki aynı notta bu kez onun imzası var.',
      );
  } else {
    if (k === 'bilmece') [metin, cevap] = BILMECELER[n].split('|');
    else if (k === 'gizem') [metin, cevap] = gizem[n].split('~');
    else if (k === 'bilgi') [metin, cevap] = SORULAR[n].split('|');
    else if (k === 'mantik') {
      const s = soruUret(['mantik', 'sifre', 'dizi', 'hesap'][n % 4], n);
      metin = s.metin;
      cevap = s.sec[+s.cevap - 1];
    } else metin = { ani, itiraf, gece, nostalji, fikra: [...FIKRALAR, ...HOCA] }[k][n];
    html = div(metin) + (cevap ? (c ? div(cevap) : b(1, adres + '&c=1', 'Cevabı gör')) : '');
  }
  const varmi = favori.includes(kod);
  return say(
    baslik,
    html +
      div(n + 1 + ' / ' + adet) +
      b(6, yol(k, (n + 1) % adet), 'Sonraki') +
      b(4, yol(k, (n + adet - 1) % adet), 'Önceki') +
      b(7, adres + '&ekle=' + Number(!varmi), varmi ? 'Favoriden çıkar' : 'Favoriye ekle') +
      b('*', '/sikildim?n=' + yeniTohum(), 'Rastgele'),
    cerez,
  );
}
export function karisik(q, { istek }) {
  const gecmis = oku(istek, 'gecmis')
    .split(',')
    .filter((x) => /^\d+-\d+$/.test(x))
    .slice(0, 40);
  const rng = uretec(yeniTohum() + gunSirasi());
  let i, n;
  do {
    i = Math.floor(rng() * turler.length);
    n = Math.floor(rng() * kitaplar[turler[i]][1]);
  } while (gecmis.includes(i + '-' + n));
  const oyun = Object.keys(testler)[Math.floor(rng() * Object.keys(testler).length)];
  const say = kitap(new URLSearchParams({ k: turler[i], n }), { istek });
  return {
    ...say,
    icerik: say.icerik + b(8, '/mini?k=' + oyun, 'Oyun: ' + testler[oyun]),
    cerez: sakla('gecmis', [i + '-' + n, ...gecmis].slice(0, 40).join(',')),
  };
}
