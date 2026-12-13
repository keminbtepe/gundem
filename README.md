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

Albüm için `foto/` klasörüne `1.jpg`, `2.jpg`, ... adlarıyla 240 piksel genişliğinde, `foto/buyuk/` klasörüne aynı adlarla büyük hallerini koyun; konum bilgisi silinmiş olsun. Klasör git'e girmez.

Albüm ve fotoğraf bağlantıları siteye giriş gerektirir. HTTP bağlantısı şifrelenmez. Küçük ekran için foto/mini/ altındaki aynı numaralı JPEG dosyaları kullanılır. Bunlar en fazla 128 × 160 piksel olmalıdır. Mini dosya yoksa veya Büyüt seçilirse foto/ altındaki 240 piksel genişliğindeki sürüm açılır. Yayında foto/mini/ klasörünü de ekleyin. Fotoğraflar Git ile taşınmaz.

Ana sayfada 0 tuşu takvimi açar. `HEDEF` ayarlanırsa geri sayım görünür; Türkiye saatine göre hedef günü "Bugün!" yazar ve ertesi gün kalkar.
