// Her bölümde ilk iki yasak ortak, son üçü karta özgüdür.
// Alt çizgi birden fazla sözcükten oluşan ifadeleri bir arada tutar.
const kaynak = `
# Sofra
@ kahvaltı ekmek
peynir süt beyaz kaşar
zeytin siyah yeşil çekirdek
bal arı petek tatlı
reçel meyve çilek kavanoz
tereyağı süt sarı eritmek
menemen yumurta domates biber
simit susam halka gevrek
tahin susam pekmez ezme
kaymak süt yağ bal
sucuk et baharat yumurta
@ yemek tencere
pilav pirinç bulgur tane
makarna spagetti İtalya sos
çorba kaşık sıcak mercimek
dolma biber iç pirinç
sarma yaprak asma pirinç
mantı Kayseri yoğurt hamur
güveç toprak fırın et
kuru_fasulye pilav bakliyat beyaz
karnıyarık patlıcan kıyma imam
omlet yumurta tava peynir
@ tatlı şeker
baklava fıstık şerbet yufka
künefe peynir kadayıf Hatay
sütlaç pirinç süt fırın
dondurma külah soğuk erimek
lokum gül kahve pudra
helva irmik tahin un
çikolata kakao süt bitter
pasta doğum_günü mum dilim
puding süt kakao kaşık
tulumba şerbet kızartma hamur
@ meyve ağaç
elma kırmızı yeşil Newton
armut sap sarı deve
kiraz kırmızı çift sap
şeftali tüylü çekirdek yaz
limon ekşi sarı sıkmak
portakal turuncu sıkmak narenciye
muz sarı maymun kabuk
nar kırmızı tane bereket
incir kuru çekirdek Aydın
erik yeşil tuz ekşi
@ mutfak yemek
patates kızartma kumpir toprak
domates kırmızı salça sos
salatalık yeşil cacık turşu
havuç turuncu tavşan rende
soğan göz ağlamak kabuk
sarımsak diş koku yoğurt
patlıcan mor köz karnıyarık
mısır sarı patlamak koçan
biber acı yeşil dolma
mantar şapka orman yağmur
# Hayvanlar
@ hayvan orman
aslan kral yele kükremek
kaplan çizgi turuncu kedi
fil hortum kulak büyük
zürafa boyun uzun benek
maymun muz ağaç kuyruk
ayı bal kış uyku
tilki kurnaz turuncu kuyruk
kurt ulumak sürü köpek
geyik boynuz Noel karaca
sincap fındık kuyruk ağaç
@ hayvan çiftlik
inek süt mölemek dana
koyun yün kuzu sürü
keçi boynuz inat süt
at binmek nal kişnemek
eşek anırmak kulak yük
horoz sabah ötmek tavuk
tavuk yumurta civciv kümes
ördek vak göl yüzmek
kaz beyaz tüy ördek
tavşan havuç kulak zıplamak
@ kuş kanat
kartal Beşiktaş yüksek pençe
baykuş gece göz ötmek
papağan konuşmak renkli taklit
leylek bebek göç bacak
güvercin posta barış takla
serçe küçük parmak ötmek
martı simit vapur deniz
penguen buz kutup uçamamak
tavus_kuşu renkli kuyruk gösteriş
flamingo pembe bacak tek
@ deniz su
yunus balık zıplamak memeli
balina büyük okyanus memeli
köpek_balığı diş yüzgeç korku
ahtapot sekiz kol vantuz
yengeç kıskaç yan yürümek
istiridye inci kabuk midye
denizanası şeffaf yakmak jel
denizyıldızı beş kol yıldız
hamsi Karadeniz balık tava
fok buz bıyık balık
@ küçük hayvan
arı bal sokmak kovan
karınca çalışkan yuva sürü
kelebek tırtıl kanat renkli
sivrisinek kaşıntı kan vızıltı
uğur_böceği kırmızı benek şans
örümcek ağ sekiz bacak
çekirge zıplamak yeşil böcek
salyangoz yavaş kabuk iz
solucan toprak uzun yağmur
kurbağa yeşil göl zıplamak
# Ev
@ ev oda
koltuk oturmak kanepe salon
perde pencere tül güneş
halı yer kilim dokumak
avize ışık tavan lamba
dolap kapak kıyafet raf
ayna yansıma yüz cam
masa sandalye yemek ayak
sandalye oturmak masa sırt
kitaplık raf okumak kütüphane
sehpa küçük çay orta
@ ev uyku
yatak uzanmak döşek çift
yorgan örtü sıcak kış
yastık baş kılıf tüy
çarşaf beyaz yatak sermek
battaniye örtü sıcak koltuk
pijama gece giymek takım
komodin çekmece yatak başucu
çalar_saat sabah alarm uyanmak
beşik bebek sallamak ninni
rüya görmek gece düş
@ eşya mutfak
buzdolabı soğuk yiyecek dondurucu
fırın pişirmek sıcak tepsi
ocak ateş gaz tencere
tost_makinesi ekmek kaşar sıcak
çaydanlık demlik kaynamak çay
cezve kahve köpük sap
süzgeç delik makarna su
rende peynir metal havuç
oklava hamur açmak uzun
kavanoz cam kapak reçel
@ sofra yemek
kaşık çorba çatal ağız
çatal diş kaşık metal
tabak porselen yuvarlak servis
bardak su cam içmek
peçete silmek kâğıt ağız
sürahi su cam doldurmak
tuzluk beyaz delik dökmek
kase çorba yoğurt çukur
tepsi taşımak çay servis
kepçe çorba tencere büyük
@ ev temizlik
süpürge toz elektrik halı
paspas yer silmek kapı
deterjan köpük çamaşır toz
sabun el köpük yıkamak
sünger bulaşık köpük sarı
havlu kurulamak banyo ıslak
şampuan saç duş köpük
çamaşır_makinesi kıyafet yıkamak deterjan
ütü kırışık sıcak gömlek
mandal asmak ip çamaşır
# Sokak
@ ulaşım yol
otomobil direksiyon araba tekerlek
otobüs durak yolcu bilet
metro yeraltı istasyon tren
tramvay ray şehir elektrik
dolmuş minibüs ücret şoför
taksi sarı taksimetre şoför
bisiklet pedal iki tekerlek
motosiklet kask motor iki
kamyon yük kasa büyük
traktör tarla köy tekerlek
@ ulaşım yolcu
uçak hava kanat pilot
helikopter pervane pilot uçmak
tren ray vagon lokomotif
vapur deniz martı İstanbul
feribot araba deniz gemi
teleferik dağ kabin halat
asansör kat bina düğme
minibüs dolmuş küçük otobüs
füniküler ray yokuş kabin
zeplin hava balon uçmak
@ şehir sokak
kaldırım yaya yürümek taş
kavşak yol dönüş trafik
trafik_ışığı kırmızı yeşil sarı
yaya_geçidi çizgi karşı zebra
üst_geçit köprü merdiven yol
tünel karanlık dağ geçmek
köprü geçmek nehir boğaz
otopark araba bırakmak ücret
durak otobüs beklemek yolcu
meydan kalabalık açık merkez
@ alışveriş para
market sepet kasa ürün
bakkal mahalle veresiye dükkân
manav sebze meyve tezgâh
kasap et kıyma dükkân
fırıncı ekmek hamur pide
pazar tezgâh meyve sebze
mağaza kıyafet vitrin indirim
kasa ödeme sıra fiş
indirim ucuz fiyat kampanya
cüzdan cep kart deri
@ şehir bina
hastane doktor hasta sağlık
okul öğretmen öğrenci ders
kütüphane kitap okumak sessiz
müze tarih eser sergi
sinema film perde bilet
tiyatro sahne oyuncu perde
otel tatil oda kalmak
postane mektup pul göndermek
belediye başkan hizmet çöp
eczane ilaç reçete eczacı
# Spor
@ futbol maç
kaleci eldiven kale kurtarmak
hakem düdük kart karar
forvet gol hücum santrafor
defans savunma stoper geri
kaptan pazubent takım lider
taraftar tribün tezahürat takım
yedek kulübe oyuncu değişiklik
teknik_direktör taktik hoca takım
spiker anlatmak mikrofon yayın
maskot kostüm takım simge
@ futbol top
gol kale ağ skor
ofsayt çizgi bayrak ileri
penaltı nokta kale on_bir
korner köşe bayrak ortalamak
taç el çizgi dışarı
frikik serbest baraj vuruş
röveşata havada ters vuruş
çalım rakip geçmek ayak
pas arkadaş vermek takım
kafa_vuruşu alın zıplamak gol
@ spor oyun
basketbol pota smaç sayı
voleybol file servis smaç
tenis raket kort top
masa_tenisi pinpon raket küçük
badminton tüylü raket file
hentbol el kale top
beyzbol sopa top koşmak
golf delik çim sopa
bilardo ıstaka masa top
bowling labut top devirmek
@ spor yarış
yüzme havuz su kulaç
koşu ayak hız pist
maraton uzun mesafe koşmak
kayak kar dağ kış
paten tekerlek ayakkabı kaymak
sörf dalga tahta deniz
kürek tekne su çekmek
jimnastik esnek takla denge
halter ağırlık kaldırmak güçlü
tırmanış dağ kaya yükseklik
@ takım lig
forma numara giymek renk
tribün seyirci tezahürat stadyum
şampiyon kupa birinci kazanmak
puan üç beraberlik tablo
derbi rakip şehir maç
transfer oyuncu imza kulüp
kupa kaldırmak ödül şampiyon
deplasman rakip dış saha
beraberlik eşit skor puan
fikstür takvim hafta maç
# Teknoloji
@ telefon ekran
mesaj yazmak göndermek okumak
arama konuşmak numara açmak
rehber kişi isim numara
şarj pil kablo dolmak
bildirim uyarı ses gelmek
uygulama indirmek program simge
kamera fotoğraf video çekmek
selfie yüz ön fotoğraf
zil_sesi çalmak arama melodi
klavye harf tuş yazmak
@ bilgisayar teknoloji
fare tıklamak imleç sağ
monitör ekran görüntü masaüstü
yazıcı kâğıt çıktı mürekkep
kulaklık ses müzik takmak
hoparlör ses müzik yüksek
mikrofon ses konuşmak kayıt
işlemci beyin hız çekirdek
dizüstü taşımak laptop ekran
dosya klasör belge kaydetmek
şifre parola gizli giriş
@ internet bağlantı
modem ışık kutu kablosuz
tarayıcı site adres sayfa
e_posta mektup göndermek adres
video izlemek görüntü ses
yorum yazmak beğeni paylaşım
beğeni kalp tıklamak sosyal
takipçi hesap sosyal sayı
profil fotoğraf hesap isim
canlı_yayın izlemek anlık kamera
çevrimdışı kapalı aktif ulaşmak
@ oyun oynamak
konsol televizyon kol cihaz
oyun_kolu tuş kontrol konsol
seviye bölüm geçmek yükselmek
rekor puan yüksek kırmak
turnuva yarışma eleme final
liderlik sıralama birinci puan
bulmaca çözmek soru kelime
satranç şah mat taş
dama taş tahta çapraz
domino taş sıra devrilmek
@ elektrik cihaz
kumanda televizyon kanal tuş
priz fiş duvar takmak
pil enerji şarj kalem
kablo tel uzun bağlantı
ampul ışık duy lamba
vantilatör rüzgâr pervane yaz
klima soğuk sıcak hava
radyo frekans müzik haber
televizyon ekran kanal izlemek
fotoğraf_makinesi çekmek objektif poz
# Doğa
@ hava gökyüzü
güneş sıcak ışık sarı
ay gece hilal dolunay
yıldız gece parlak uzay
bulut beyaz yağmur pamuk
yağmur su damla şemsiye
kar beyaz soğuk kış
dolu buz yağmak tane
şimşek ışık fırtına çakmak
gökkuşağı renk yedi yağmur
sis görmek pus yol
@ doğa su
deniz mavi dalga tuz
göl kapalı kıyı tatlı
nehir akmak ırmak yatak
şelale yüksek akmak düşmek
ada etraf kara deniz
okyanus büyük deniz kıta
dalga kıyı deniz sörf
buzul soğuk kutup erimek
dere küçük akmak taş
kuyu derin kova çekmek
@ doğa toprak
dağ yüksek zirve kar
tepe yüksek yokuş çıkmak
vadi iki dağ dere
çöl kum sıcak deve
orman ağaç yeşil hayvan
mağara karanlık yarasa kaya
yanardağ lav sıcak patlamak
deprem sarsıntı fay bina
kum sahil tane deniz
çamur yağmur kir ayakkabı
@ bitki yeşil
ağaç dal yaprak gövde
çiçek koku renk bahçe
gül kırmızı diken romantik
lale Hollanda İstanbul çiçek
papatya beyaz sarı seviyor
kaktüs diken çöl su
çimen çim saha ot
yaprak ağaç sonbahar dökülmek
çam iğne kozalak ağaç
yonca dört şans yaprak
@ zaman takvim
sabah uyanmak güneş kahvaltı
öğle yemek gün orta
akşam karanlık güneş batmak
gece uyku ay yıldız
hafta yedi gün son
yıl on_iki ay sene
ilkbahar çiçek mevsim yaz
yaz sıcak tatil deniz
sonbahar yaprak sarı dökülmek
kış kar soğuk mevsim
# Günlük hayat
@ okul ders
öğretmen hoca öğrenci anlatmak
öğrenci sınıf öğretmen sınav
teneffüs zil ara bahçe
karne not dönem tatil
sınav soru cevap not
ödev ev yapmak öğretmen
tahta yazmak tebeşir sınıf
kantin tost para sıra
sıra oturmak masa sınıf
müdür yönetmek oda öğretmen
@ yazmak kâğıt
kalem uç mürekkep tükenmez
silgi yanlış düzeltmek kalem
defter sayfa çizgi kare
kitap okumak yazar sayfa
mektup zarf posta göndermek
imza ad soyad belge
gazete haber okumak manşet
dergi aylık kapak okumak
zarf mektup posta pul
takvim gün ay tarih
@ meslek iş
doktor hasta hastane muayene
hemşire hastane doktor bakım
avukat mahkeme hukuk dava
mimar bina çizim tasarım
mühendis proje hesap teknik
berber saç makas kesmek
terzi dikiş kumaş elbise
aşçı mutfak yemek pişirmek
garson masa sipariş servis
pilot uçak uçmak gökyüzü
@ giymek kıyafet
pantolon bacak kot cep
gömlek düğme yaka kol
ayakkabı ayak bağcık taban
çorap ayak çift koku
mont kış soğuk fermuar
atkı boyun kış yün
şapka baş güneş takmak
eldiven el parmak soğuk
kazak yün örgü kış
kravat boyun gömlek düğüm
@ insan vücut
göz görmek renk bakmak
kulak duymak ses dinlemek
burun koku nefes hapşırmak
ağız konuşmak yemek dudak
diş beyaz fırça çürük
dil tat konuşmak ağız
saç baş tarak berber
parmak el beş tırnak
dirsek kol bükmek masa
diz bacak kapak çökmek
# Gülme krizi
@ ses çıkarmak
horlama uyku burun gece
hıçkırık su tutmak nefes
hapşırık burun çok_yaşa alerji
geğirmek yemek gaz ağız
karın_gurultusu açlık mide yemek
osuruk koku gaz sessiz
kahkaha gülmek komik yüksek
esneme uyku ağız yorgun
ıslık dudak melodi üflemek
çığlık korku bağırmak yüksek
@ insan huy
sakar düşmek dökmek kırmak
üşengeç tembel kalkmak ertelemek
geveze konuşmak susmak çene
inatçı keçi diretmek fikir
pinti para cimri harcamak
uykucu yatak sabah alarm
obur yemek doymak aç
dalgın unutmak düşünmek dikkat
meraklı soru öğrenmek gizli
şakacı komik gülmek espri
@ komik olmak
pot_kırmak yanlış söz utanmak
rezil_olmak utanmak herkes mahcup
çam_devirmek pot söz yanlış
gülme_krizi tutmak kahkaha durmak
eşek_şakası korkutmak kötü arkadaş
soğuk_espri buz gülmek şaka
taklit benzemek ses yapmak
gaf söz dil hata
bıyık_altından_gülmek belli gizli dudak
şaka_kaldırmak kızmak alınmak espri
@ arkadaş konuşmak
boş_yapmak gereksiz laf saçma
laf_sokmak cevap iğnelemek söz
ayar_vermek cevap ders susturmak
çene_çalmak sohbet laf zaman
kafa_açmak sıkmak uzun anlatmak
goygoy muhabbet şaka eğlenmek
dedikodu arka sır yaymak
kulaktan_kulağa oyun fısıltı duymak
ağzından_kaçırmak sır yanlış söylemek
lafı_dolandırmak konu uzatmak söylemek
@ yüz görünmek
çift_çene gıdı fotoğraf boyun
kötü_saç_günü tarak sabah ayna
vesikalık fotoğraf kimlik ciddi
taş_surat ifadesiz duygu belli
kaş_almak cımbız ince şekil
sivilce ergenlik kırmızı sıkmak
bıyık dudak üst sakal
kel saç kafa parlak
pala_bıyık uzun kıvırmak uç
göz_altı_torbası uyku yorgun mor
# Flört ve gaflar
@ aşk kişi
hoşlanmak beğenmek kalp sevmek
platonik karşılıksız gizli söylemek
ilk_görüş bakmak anında tanışmak
flört mesaj tanışmak sevgili
eski_sevgili ayrılmak geçmiş unutmak
kıskançlık paylaşmak başkası güven
itiraf söylemek gizli duygu
kalp_çarpıntısı heyecan hızlı atmak
kelebekler mide karın heyecan
aşk_acısı ayrılık üzülmek kalp
@ sevgili buluşma
çiçek_almak buket gül hediye
mum_ışığı romantik akşam yemek
el_ele_tutuşmak parmak yürümek çift
ilk_öpücük dudak yanak heyecan
sarılmak kol kucak özlemek
göz_kırpmak tek bakmak işaret
iltifat güzel söz beğenmek
çıkma_teklifi sormak kabul ilişki
hesabı_ödemek para restoran kart
baş_başa yalnız iki birlikte
@ mesaj telefon
görüldü_atmak okumak cevap mavi
yanlış_kişiye_göndermek grup isim silmek
yazıyor beklemek üç_nokta silmek
çevrimiçi_yakalanmak aktif saat uyumak
kalp_atmak kırmızı emoji beğenmek
son_görülme saat gizlemek çevrimiçi
engellemek ulaşmak numara silmek
gece_mesajı uyumak uyanık saat
yanlışlıkla_beğenmek fotoğraf eski geri
ekran_görüntüsü kaydetmek fotoğraf paylaşmak
@ ilişki tartışmak
trip_atmak küsmek kızmak tavır
naz_yapmak istemek zor gönül
gönül_almak özür barışmak hediye
küsmek konuşmak darılmak barışmak
barışmak küs özür kavga
ayrılık bitmek sevgili üzülmek
kırgınlık kalp üzüntü alınmak
bahane mazeret uydurmak sebep
alttan_almak sakin haklı susmak
sessiz_kalmak konuşmak küsmek cevap
@ çekim yakın
elektrik_almak priz hoşlanmak kıvılcım
kıvılcım ateş başlangıç elektrik
ısınmak sıcak soğuk alışmak
erimek buz sıcak beğenmek
yanmak ateş sıcak alev
tutulmak âşık ay güneş
çarpılmak elektrik kalp şaşırmak
düşmek yer beğenmek aşağı
açılmak kapı duygu söylemek
bağlanmak ip internet alışmak
# Arkadaş ortamı
@ grup arkadaş
ortamın_şakacısı komik espri güldürmek
hesap_kilitlemek para ödemek kaçmak
beleşçi bedava para ısmarlamak
son_dilim pizza yemek paylaşmak
küsurat hesap bozuk para
ısmarlamak ödemek yemek benden
yancı yanında gelmek bedava
ekmek_parası çalışmak kazanmak geçim
borç_istemek para geri vermek
hesabı_bölüşmek eşit kişi ödemek
@ gece ev
uyurgezer uyku yürümek göz
yastık_savaşı yatak tüy vurmak
gece_atıştırması buzdolabı yemek açlık
buzdolabını_açmak mutfak kapak bakmak
çorap_teki kayıp çift makine
anne_terliği anne ayak kızmak
koltukta_uyumak televizyon yatak salon
battaniye_kavgası çekmek örtü üşümek
kapı_gıcırtısı ses menteşe açmak
sabah_alarmı ertelemek saat uyanmak
@ hareket yapmak
takla dönmek baş yuvarlanmak
amuda_kalkmak el ters ayak
göbek_atmak dans düğün müzik
kıvırmak dans bel bahane
çelme ayak düşmek takmak
kaymak buz düşmek zemin
tökezlemek ayak takılmak düşmek
parmak_şıklatmak ses el ritim
omuz_silkmek bilmemek kol umursamak
kaş_kaldırmak göz şaşırmak alın
@ gizli yapmak
çaktırmamak belli anlamak fark
sıvışmak kaçmak ortam gitmek
tüymek kaçmak gitmek hızla
kopya_çekmek sınav bakmak öğrenci
yakalanmak kaçmak suç görmek
kulağına_fısıldamak ses sır söylemek
kılık_değiştirmek kıyafet tanımak görünüş
numara_yapmak rol kandırmak hasta
gözden_kaybolmak görünmek kaçmak saklanmak
oyuna_getirmek kandırmak plan tuzak
@ söz anlam
taş_atmak cam laf dolaylı
çivi_çiviyi_söker unutmak eski yeni
ateşle_oynamak tehlike yanmak risk
keçileri_kaçırmak akıl deli hayvan
etekleri_zil_çalmak sevinmek mutlu ses
pabucu_dama_atılmak unutmak ayakkabı yeni
burnu_havada kibir yüksek kendini
ağzı_kulaklarında gülmek mutlu sevinç
ipe_un_sermek bahane kaçınmak iş
karnında_zil_çalmak açlık yemek mide
# Tatil ve eğlence
@ tatil deniz
plaj kum güneş kıyı
şezlong yatmak güneş uzanmak
şemsiye yağmur gölge açmak
kumsal kum ayak sahil
güneş_kremi yanmak sürmek koruma
şnorkel dalmak nefes boru
yüzme_simidi halka şişirmek havuz
kumdan_kale kova yapmak çocuk
mayo yüzmek plaj giymek
güneş_gözlüğü siyah cam takmak
@ yolculuk tatil
bavul kıyafet tekerlek valiz
pasaport ülke kimlik sınır
bilet koltuk uçak almak
harita yön bulmak şehir
pusula kuzey yön ibre
kamp çadır orman ateş
çadır kurmak uyumak kamp
sırt_çantası taşımak omuz eşya
kartpostal resim posta göndermek
hediyelik_eşya hatıra almak sevdik
@ müzik ses
gitar tel çalmak akor
piyano tuş siyah beyaz
keman yay tel çene
davul tokmak ritim düğün
flüt üflemek okul delik
bağlama saz türkü tel
koro şarkı topluluk söylemek
konser sahne seyirci bilet
orkestra şef çalgı topluluk
nota do re yazmak
@ eğlence çocuk
lunapark oyuncak dönmek bilet
dönme_dolap yükseklik kabin lunapark
salıncak sallanmak park ip
kaydırak park merdiven aşağı
saklambaç ebe saklanmak bulmak
körebe göz bağlamak yakalamak
seksek çizgi zıplamak taş
uçurtma ip rüzgâr gökyüzü
balon şişirmek hava patlamak
oyuncak_araba tekerlek kumanda küçük
@ film hikâye
senaryo yazmak metin karakter
yönetmen kamera çekmek sahne
oyuncu rol sahne karakter
fragman kısa tanıtım sinema
altyazı okumak çeviri ekran
dublaj ses konuşmak çeviri
figüran arka kalabalık rol
başrol ana karakter oyuncu
final son bitmek bölüm
devam_filmi ikinci seri çekmek
`;

export const kartlar = [];
export const kategoriler = [];
let ortak;
for (const satir of kaynak.trim().split(/\r?\n/)) {
  if (satir.startsWith('# ')) {
    kategoriler.push(satir.slice(2));
  } else if (satir.startsWith('@ ')) {
    ortak = satir.slice(2).split(' ');
  } else {
    const [hedef, ...ozel] = satir
      .trim()
      .split(/\s+/)
      .map((s) => s.replaceAll('_', ' '));
    kartlar.push({ hedef, yasak: [...ozel, ...ortak], kategori: kategoriler.length - 1 });
  }
}
