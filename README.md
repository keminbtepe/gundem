# TUŞLU TELEFONLAR İÇİN HAZIRLANMIŞTIR

**ESKİ VE KÜÇÜK EKRANLI, İNTERNETLİ TUŞLU TELEFONLARDA KULLANILMAK ÜZERE YAPILMIŞTIR.**

Giriş kodlu, çok hafif bir sayfa. Cloudflare Workers üzerinde çalışır; JavaScript ve web fontu kullanmaz, tuşlarla gezilir. Arama motorlarına kapalıdır.

Hava, haberler (tam metin), trendler, döviz ve altın, depremler, mesaj ve günlük, küçük oyunlar, okuma bölümü, fotoğraf albümü ve tuş rehberi içerir.

## Ayarlar

| Ad | Zorunlu | Açıklama |
|---|---|---|
| `KOD` | evet | Giriş kodu. Uzun bir kod daha güvenlidir |
| `ANAHTAR` | evet | Çerez imzası için uzun, rastgele bir metin |
| `SEHIR`, `ENLEM`, `BOYLAM` | hayır | Hava durumunun yeri, varsayılan Ankara |
| `HEDEF` | hayır | Geri sayım tarihi, `YYYY-AA-GG` |
| `KIMLER` | hayır | Mesajlardaki iki gönderen adı, virgülle ayrılmış |

## Yerelde çalıştırma

Ayarları `.dev.vars` dosyasına `AD=değer` satırlarıyla yazın.

```sh
npm install
npm run dev
npm test
```

## Yayınlama

```sh
npx wrangler login
npm run deploy
npx wrangler secret put KOD
npx wrangler secret put ANAHTAR
```

`KOD` ve `ANAHTAR` tanımlanmadan site açılmaz. Giriş çerezle 30 gün hatırlanır. Diğer ayarlar da aynı komutla tanımlanır.

Albüm için foto/ klasörüne 1.jpg, 2.jpg gibi adlarla 240 piksel genişliğinde, konum bilgisi silinmiş fotoğraflar koyun.

Albüm ve fotoğraf bağlantıları siteye giriş gerektirir. HTTP bağlantısı şifrelenmez. Küçük ekran için foto/mini/ altındaki aynı numaralı JPEG dosyaları kullanılır. Bunlar en fazla 128 × 160 piksel olmalıdır. Mini dosya yoksa veya Büyüt seçilirse foto/ altındaki 240 piksel genişliğindeki sürüm açılır. Yayında foto/mini/ klasörünü de ekleyin. Fotoğraflar Git ile taşınmaz.

Ana sayfada 0 tuşu takvimi açar. `HEDEF` ayarlanırsa geri sayım görünür; Türkiye saatine göre hedef günü "Bugün!" yazar ve ertesi gün kalkar.


## Kulüp ve arkadaş erişimi

Ana menüde 3 ile Kulüp açılır. İlk girişte 2–15 karakterli bir takma ad seçilir. Oyuncu kimliği aynı tarayıcıda 90 gün süreli çerezle saklanır. Çerezleri silmek oyuncu hesabı ile bağlantıyı keser. Ayrı oyuncular ayrı tarayıcı oturumları kullanmalıdır.

Arkadaşlar için ana koddan farklı bir `OYUN_KODU` tanımlanabilir. Bu değer tanımlanmazsa yalnızca ana kodla giriş çalışır. Arkadaş kodu oyunları, kulüp panosunu, haberleri, futbolu ve okuma bölümünü açar. Özel albüm, fotoğraf dosyaları, mesajlaşma, günlük ve kişisel takvim yalnızca ana oturumla açılır. Ana kodu arkadaşlarla paylaşmayın. Paylaşılan telefonda daha önce açılmış ana oturumun çerezlerini de dikkate alın. HTTP trafiği şifrelenmez.

1. Kulüpte 1 ile oyun seçin. Kuralları okuduktan sonra açık veya özel bir oda oluşturun.
2. Altı haneli kodu diğer oyunculara söyleyin. Açık odalara 2 ile de ulaşılabilir.
3. Kurucu 5 ile katılımcıları yeniler ve başlatır. Oyun başladıktan sonra yeni oyuncu alınmaz.
4. Aynı telefonda 3 Oyunlarım ile devam edin. Rakip hamle yaptığında veya başka bir cihazdan katılım olduğunda 5 ile yenileyin. Sürekli arka plan bağlantısı kurulmaz.
5. Kulüpte 4 grup panosu, 6 turnuvalar, 7 sıralama, 8 profil, 9 oyunculardır. Pano tüm kulübe açıktır. Son 300 gönderi saklanır. Engelleme ortak panoyu ve yeni davetleri etkiler.
6. Eski kodlu kapışma bağımsız çalışır. Dört haneli tur veya beş haneli sonuç kodunu kullanır. Bu skorlar Kulüp sıralamasına yazılmaz.

### Depolama

`wrangler.jsonc` içinde `KULUP` bağlaması, `Kulup` sınıfı ve `kulup-v1` SQLite Durable Object geçişi tanımlıdır. Bu değişiklikler ancak Worker yayınlanınca uzak ortamda etkinleşir. Mevcut `KAYIT` alanı kişisel mesaj ve günlük içindir. Kulüp işlem ve depolama kotası hesaba bağlıdır. Bu çalışma hesap planını değiştirmez.

Grup odalarında sabit bir oyuncu sayısı sınırı yoktur. İkili oyunlar iki kişiliktir. Tek bir kulüp nesnesi girişleri ve hamleleri sıraya alır. Depolama boyutu, işlem süresi ve aynı ağdan giriş kotaları pratik sınırlar oluşturur. Giriş denemeleri aynı IP için dakikada 5, toplamda 10 ile sınırlıdır. Açık oda listesi son 300 oluşturulan odadan süzülür. Devam eden bir oyun kurucu tarafından, 24 saat hareketsizlikten sonra katılımcılardan biri tarafından puansız kapatılabilir.

## İçerik ve futbol

- Ana sayfada 2 futbol, 6 oyunlar, 8 okuma ve yıldız rastgele içeriktir. Kare tuşu ayarları açar. Ana ekranın sonunda son yayının tarihi ve Türkiye saati görünür.
- Futbol ekranında lig adı üzerinden lig değişir. Favori takım aynı telefonda hatırlanır. 5 ile yenileme yapılır. Türkiye saati kullanılır.
- [TFF](https://www.tff.org/) alt ligler ve kupa, [TRT Haber](https://www.trthaber.com/spor_articles.rss) haberler, ESPN maçlar ve istatistikler için kullanılır. Bu kaynaklarda gecikme ve eksiklik olabilir. Yayın, kadro ve eksik oyuncu bilgileri her ligde mevcut değildir.
- [OpenFootball](https://github.com/openfootball/worldcup.json) Dünya Kupası arşivi CC0 kapsamındadır. src/kupa.js içinde 1986–2022 arasındaki 604 maçın tarihi, takımları ve normal süre skoru bulunur.
- Tarih bölümü Wikimedia verileriyle çalışır. Uzak kaynaklara bağlantı yokken yerleşik oyunlar ve kitaplık kullanılabilir. Siteye erişmek için internet gerekir.
- Tek kişilik mini oyun ve kariyer kayıtları cihaz çerezlerindedir. Satranç kuralları sunucuda chess.js ile çalışır. Telefona JavaScript gönderilmez.

## 14 Aralık 2026 · Hafif açılış

Ana menüde sıcaklık, hava durumu ve ölçüm zamanı görünür. Hava satırı ayrıntıları açar. Son geçerli ölçüm en fazla 6 saat saklanır ve 15 dakika sonra gelen ilk istekte arka planda yenilenir. İlk ölçüm için açılışta en fazla 1 saniye beklenir. Kulüp bildirimleri Kulüp içinde gösterilir.

Tüm sayfalar mevcut adreste sade HTML ile açılır. Eski /hafif bağlantısı da çalışır ve aynı menüyü gösterir. Ortak stil bloğu yoktur. Son açılanlar kaydı varsayılan olarak kapalıdır ve ayarlardan açılabilir. Giriş ve oyun kayıtları için çerez gerekir. Arkadaş koduyla açılan menü kişisel hava konumunu ve takvimi göstermez.

Worker loglarında gundem: önekiyle giriş, ana menü, hava kaynağı, Kulüp ve sayfa hataları ayrılır. Uygulama bu kayıtlara kişisel içerik, adres, giriş kodu veya çerez eklemez. Sunucuya ulaşmayan telefon bağlantıları bu yöntemle teşhis edilemez.

## Söz Sırası

Oyunlar menüsündeki Söz Sırası tek telefonla da Kulüp odasında da oynanır. 12 konudaki 600 kart sunucuda kalır. Telefon yalnızca sıradaki kartı veya ipucunu alır. Gülme krizi, Flört ve gaflar, Arkadaş ortamı konuları 150 kartlık Komik karışım seçeneğinde bir aradadır.

Tek telefonda 1 doğru, 2 pas, 3 yasak. Beş karttan sonra ekran yeni kartı saklar ve telefonu devretmeyi ister. Puanı grup takip eder. Kulüpte yazılı ipuçları denetlenir, anlatıcı her tur bir kez pas geçebilir. Herkes tahmin gönderince cevap açıklanır ve sıra değişir. Bilene 2 puan, en az bir doğru tahmin varsa anlatıcıya 1 puan verilir. Türkçe karakterlerin düz harf karşılıkları kabul edilir. Kelime denetimi otomatik olduğundan bütün Türkçe ekleri ve eş anlamlıları ayırt edemez.
