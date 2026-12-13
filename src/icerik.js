const satirlar = (metin) => metin.trim().split('\n');

// soru|doğru|yanlış|yanlış
export const SORULAR = satirlar(`
Türkiye’nin en büyük gölü hangisidir?|Van Gölü|Tuz Gölü|Beyşehir Gölü
Güneş sistemindeki en büyük gezegen hangisidir?|Jüpiter|Satürn|Neptün
İstiklal Marşı’nın şairi kimdir?|Mehmet Akif Ersoy|Yahya Kemal|Namık Kemal
Suyun kimyasal formülü nedir?|H2O|CO2|O2
Japonya’nın başkenti neresidir?|Tokyo|Kyoto|Osaka
Salda Gölü hangi ildedir?|Burdur|Isparta|Denizli
İnsan vücudundaki en büyük organ hangisidir?|Deri|Karaciğer|Akciğer
Ankara hangi yılda başkent oldu?|1923|1920|1938
Bir yüzyıl kaç aydır?|1200|120|1000
Ay’a ilk ayak basan insan kimdir?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin
Mimar Sinan’ın ustalık eserim dediği cami hangisidir?|Selimiye|Süleymaniye|Şehzade
Hangisi bir memelidir?|Yunus|Köpek balığı|Penguen
Çanakkale Boğazı hangi iki denizi bağlar?|Ege ve Marmara|Marmara ve Karadeniz|Ege ve Akdeniz
Altıgenin kaç kenarı vardır?|6|5|8
Güneş ışığıyla vücutta hangi vitamin üretilir?|D vitamini|C vitamini|B12 vitamini
Nasreddin Hoca’nın türbesi hangi ilçededir?|Akşehir|Beyşehir|Sivrihisar
Işık saniyede yaklaşık kaç kilometre yol alır?|300 bin|30 bin|3 milyon
Türkiye’de kaç il vardır?|81|79|67
Türkiye’nin en yüksek dağı hangisidir?|Ağrı Dağı|Erciyes|Süphan
Tamamı Türkiye içinde kalan en uzun akarsu hangisidir?|Kızılırmak|Fırat|Sakarya
Dünyanın en büyük okyanusu hangisidir?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu
Dünyanın en büyük kıtası hangisidir?|Asya|Afrika|Kuzey Amerika
Dünyanın en yüksek dağı hangisidir?|Everest|K2|Kilimanjaro
Yüzölçümü en büyük ülke hangisidir?|Rusya|Kanada|Çin
En küçük ülke hangisidir?|Vatikan|Monako|San Marino
Fransa’nın başkenti neresidir?|Paris|Lyon|Marsilya
İtalya’nın başkenti neresidir?|Roma|Milano|Venedik
İspanya’nın başkenti neresidir?|Madrid|Barselona|Sevilla
Almanya’nın başkenti neresidir?|Berlin|Münih|Frankfurt
Kanada’nın başkenti neresidir?|Ottawa|Toronto|Montreal
Avustralya’nın başkenti neresidir?|Canberra|Sidney|Melbourne
Brezilya’nın başkenti neresidir?|Brasilia|Rio de Janeiro|Sao Paulo
Mısır’ın başkenti neresidir?|Kahire|İskenderiye|Luksor
Azerbaycan’ın başkenti neresidir?|Bakü|Gence|Tiflis
Yunanistan’ın başkenti neresidir?|Atina|Selanik|Patras
Güney Kore’nin başkenti neresidir?|Seul|Busan|Pyongyang
Norveç’in başkenti neresidir?|Oslo|Bergen|Stockholm
Arjantin’in başkenti neresidir?|Buenos Aires|Santiago|Lima
Eyfel Kulesi hangi şehirdedir?|Paris|Londra|Brüksel
Piramitleriyle ünlü ülke hangisidir?|Mısır|Irak|Hindistan
Tac Mahal hangi ülkededir?|Hindistan|Pakistan|İran
Kolezyum hangi şehirdedir?|Roma|Atina|İstanbul
Pamukkale travertenleri hangi ildedir?|Denizli|Afyon|Muğla
Peribacaları en çok hangi ildedir?|Nevşehir|Konya|Sivas
Efes antik kenti hangi ildedir?|İzmir|Aydın|Manisa
Nemrut Dağı’ndaki dev heykeller hangi ildedir?|Adıyaman|Bitlis|Malatya
Sümela Manastırı hangi ildedir?|Trabzon|Rize|Artvin
Göbeklitepe hangi ildedir?|Şanlıurfa|Mardin|Diyarbakır
Anıtkabir hangi şehirdedir?|Ankara|İstanbul|İzmir
Mevlana Müzesi hangi ildedir?|Konya|Karaman|Kayseri
Safranbolu evleri hangi ildedir?|Karabük|Kastamonu|Bolu
Aspendos tiyatrosu hangi ildedir?|Antalya|Mersin|Muğla
Gülüyle ünlü ilimiz hangisidir?|Isparta|Burdur|Uşak
Çayıyla ünlü ilimiz hangisidir?|Rize|Ordu|Sinop
Kayısısıyla ünlü ilimiz hangisidir?|Malatya|Elazığ|Iğdır
Antep fıstığıyla ünlü il hangisidir?|Gaziantep|Kilis|Adana
Lületaşıyla ünlü ilimiz hangisidir?|Eskişehir|Kütahya|Bilecik
Çinileriyle ünlü ilçe hangisidir?|İznik|Avanos|Beypazarı
Cumhuriyet hangi yılda ilan edildi?|1923|1919|1924
İstanbul hangi yılda fethedildi?|1453|1451|1481
Malazgirt Savaşı hangi yıldadır?|1071|1076|1176
Yeni Türk harfleri hangi yılda kabul edildi?|1928|1925|1934
Soyadı Kanunu hangi yılda çıktı?|1934|1926|1938
Türkiye’de kadınlar milletvekili seçme hakkını hangi yıl aldı?|1934|1923|1950
Osmanlı Devleti’nin kurucusu kimdir?|Osman Bey|Orhan Bey|Ertuğrul Gazi
İlk Türkçe sözlük sayılan eser hangisidir?|Divanü Lügati’t-Türk|Kutadgu Bilig|Atabetü’l-Hakayık
Kutadgu Bilig’in yazarı kimdir?|Yusuf Has Hacib|Kaşgarlı Mahmud|Edip Ahmet
Seyahatname’nin yazarı kimdir?|Evliya Çelebi|Katip Çelebi|Piri Reis
Ünlü dünya haritasını çizen denizcimiz kimdir?|Piri Reis|Barbaros|Turgut Reis
Matbaayı Avrupa’da geliştiren kimdir?|Gutenberg|Galileo|Newton
Amerika’ya 1492’de ulaşan denizci kimdir?|Kolomb|Macellan|Vasco da Gama
Berlin Duvarı hangi yılda yıkıldı?|1989|1991|1985
Birinci Dünya Savaşı hangi yılda başladı?|1914|1918|1912
İkinci Dünya Savaşı hangi yılda bitti?|1945|1944|1948
Telefonu icat ettiği kabul edilen kimdir?|Graham Bell|Edison|Tesla
Yer çekimi yasasıyla tanınan kimdir?|Newton|Einstein|Darwin
Görelilik kuramı kime aittir?|Einstein|Hawking|Bohr
Penisilini kim buldu?|Fleming|Pasteur|Koch
Radyumu keşfeden kadın bilim insanı kimdir?|Marie Curie|Ada Lovelace|Rosalind Franklin
Evrim kuramıyla tanınan kimdir?|Darwin|Mendel|Linnaeus
Nobel ödüllü Türk bilim insanı kimdir?|Aziz Sancar|Cahit Arf|Oktay Sinanoğlu
Nobel Edebiyat Ödülü alan Türk yazar kimdir?|Orhan Pamuk|Yaşar Kemal|Aziz Nesin
İnce Memed romanının yazarı kimdir?|Yaşar Kemal|Orhan Kemal|Kemal Tahir
Çalıkuşu romanının yazarı kimdir?|Reşat Nuri Güntekin|Halide Edip|Peyami Safa
Kürk Mantolu Madonna kimin eseridir?|Sabahattin Ali|Sait Faik|Oğuz Atay
Tutunamayanlar kimin eseridir?|Oğuz Atay|Yusuf Atılgan|Ahmet Hamdi Tanpınar
Saatleri Ayarlama Enstitüsü kimin eseridir?|Ahmet Hamdi Tanpınar|Oğuz Atay|Haldun Taner
Sefiller romanının yazarı kimdir?|Victor Hugo|Balzac|Zola
Suç ve Ceza’nın yazarı kimdir?|Dostoyevski|Tolstoy|Çehov
Don Kişot’un yazarı kimdir?|Cervantes|Dante|Shakespeare
Romeo ve Juliet kimin eseridir?|Shakespeare|Goethe|Moliere
Küçük Prens’in yazarı kimdir?|Saint-Exupery|Jules Verne|Andersen
Mona Lisa tablosunu kim yaptı?|Leonardo da Vinci|Michelangelo|Raffaello
Yıldızlı Gece tablosu kimindir?|Van Gogh|Monet|Picasso
Kaplumbağa Terbiyecisi tablosu kimindir?|Osman Hamdi Bey|İbrahim Çallı|Fikret Mualla
Dokuzuncu Senfoni’yi besteleyen kimdir?|Beethoven|Mozart|Bach
Aşık Veysel hangi ildendir?|Sivas|Erzurum|Tokat
Hangi çalgı tellidir?|Bağlama|Ney|Kudüm
Ney hangi tür çalgıdır?|Üflemeli|Vurmalı|Telli
Güneş’e en yakın gezegen hangisidir?|Merkür|Venüs|Mars
Kızıl Gezegen hangisidir?|Mars|Jüpiter|Venüs
Halkalarıyla ünlü gezegen hangisidir?|Satürn|Uranüs|Neptün
Güneş sisteminde kaç gezegen vardır?|8|9|7
Güneş nedir?|Yıldız|Gezegen|Uydu
Dünya’nın uydusu hangisidir?|Ay|Titan|Europa
Dünya Güneş çevresini yaklaşık kaç günde dolanır?|365|360|300
Atmosferde en çok bulunan gaz hangisidir?|Azot|Oksijen|Karbondioksit
Bitkiler fotosentezde hangi gazı alır?|Karbondioksit|Azot|Hidrojen
Altının kimyasal simgesi nedir?|Au|Ag|Al
Demirin simgesi nedir?|Fe|De|F
Gümüşün simgesi nedir?|Ag|Gu|Si
Sofra tuzunun formülü nedir?|NaCl|KCl|CaCO3
En sert doğal madde hangisidir?|Elmas|Kuvars|Demir
Oda sıcaklığında sıvı olan metal hangisidir?|Cıva|Kurşun|Çinko
Su deniz seviyesinde kaç derecede kaynar?|100|90|120
Su kaç derecede donar?|0|4|-10
Ses hangisinde yayılmaz?|Boşlukta|Suda|Demirde
Yetişkin insanda kaç kemik vardır?|206|186|256
Yetişkinde kaç diş bulunur?|32|28|36
Kanı vücuda pompalayan organ hangisidir?|Kalp|Akciğer|Böbrek
Kanı süzen organ hangisidir?|Böbrek|Mide|Dalak
İnsülini üreten organ hangisidir?|Pankreas|Safra kesesi|Tiroit
Alyuvarlar ne taşır?|Oksijen|Hormon|Yağ
En uzun kemik hangisidir?|Uyluk kemiği|Kaval kemiği|Kol kemiği
Hangi kan grubuna genel verici denir?|0 negatif|AB pozitif|A pozitif
En büyük hayvan hangisidir?|Mavi balina|Fil|Zürafa
Karada en hızlı koşan hayvan hangisidir?|Çita|Aslan|At
En uzun boylu hayvan hangisidir?|Zürafa|Deve|Fil
Uçabilen tek memeli hangisidir?|Yarasa|Uçan sincap|Penguen
Örümceğin kaç bacağı vardır?|8|6|10
Böceklerin kaç bacağı vardır?|6|8|4
Bal yapan böcek hangisidir?|Arı|Eşek arısı|Karınca
İpek neyden elde edilir?|İpek böceği kozası|Pamuk|Keten
Kurbağanın yavrusuna ne denir?|İribaş|Palaz|Enik
Kedinin yavrusuna ne denir?|Enik|Sıpa|Buzağı
Kuzu hangi hayvanın yavrusudur?|Koyun|Keçi|İnek
Keçinin yavrusuna ne denir?|Oğlak|Tay|Malak
Atın yavrusuna ne denir?|Tay|Sıpa|Dana
7 kere 8 kaçtır?|56|54|64
9 kere 9 kaçtır?|81|72|99
144’ün karekökü kaçtır?|12|14|11
Bir üçgenin iç açıları toplamı kaç derecedir?|180|90|360
Dik açı kaç derecedir?|90|45|180
En küçük asal sayı hangisidir?|2|1|3
Pi sayısı yaklaşık kaçtır?|3,14|2,71|1,61
Bir düzine kaç tanedir?|12|10|20
Bir ton kaç kilogramdır?|1000|100|10000
Bir kilometre kaç metredir?|1000|100|500
Bir günde kaç dakika vardır?|1440|1240|3600
Artık yıl kaç gündür?|366|365|364
Romen rakamında L kaçtır?|50|100|500
Romen rakamında C kaçtır?|100|50|1000
Bir sayının yüzde 25’i neye eşittir?|Dörtte birine|Üçte birine|Beşte birine
Satrançta her oyuncu kaç taşla başlar?|16|12|18
Satranç tahtasında kaç kare vardır?|64|81|49
Satrançta L şeklinde giden taş hangisidir?|At|Fil|Kale
Basketbolda bir takım sahada kaç kişidir?|5|6|7
Voleybolda bir takım sahada kaç kişidir?|6|5|7
Olimpiyat bayrağında kaç halka vardır?|5|4|6
Yaz Olimpiyatları kaç yılda bir yapılır?|4|2|5
Tavla oyununda her oyuncunun kaç pulu vardır?|15|12|16
Gökkuşağında kaç renk sayılır?|7|6|8
Mavi ile sarı karışınca hangi renk olur?|Yeşil|Mor|Turuncu
Kırmızı ile mavi karışınca hangi renk olur?|Mor|Kahverengi|Yeşil
İskambil destesinde jokersiz kaç kart vardır?|52|54|48
Pusulanın iğnesi hangi yönü gösterir?|Kuzey|Güney|Doğu
Güneş hangi yönden doğar?|Doğu|Batı|Kuzey
Ekvator nedir?|Dünyayı ikiye bölen hayali çizgi|En uzun nehir|Bir çöl
Dünyanın en uzun nehirlerinden biri hangisidir?|Nil|Tuna|Ren
En büyük sıcak çöl hangisidir?|Sahra|Gobi|Atakama
Amazon ormanlarının büyük kısmı hangi ülkededir?|Brezilya|Peru|Kolombiya
Süveyş Kanalı hangi ülkededir?|Mısır|Panama|Ürdün
Avrupa ile Afrika’yı ayıran boğaz hangisidir?|Cebelitarık|Messina|Bering
Kanguruların anavatanı neresidir?|Avustralya|Güney Afrika|Hindistan
Pizza hangi ülkenin yemeğidir?|İtalya|Fransa|Yunanistan
Suşi hangi ülkenin yemeğidir?|Japonya|Çin|Tayland
Yoğurt neyden yapılır?|Süt|Un|Nişasta
Mantı hamurunun ana malzemesi nedir?|Un|Pirinç|Patates
Tahin neyden yapılır?|Susam|Fındık|Ayçiçeği
Pekmez en çok neyden yapılır?|Üzüm|Elma|Kiraz
Menemende hangisi bulunur?|Yumurta|Pirinç|Mercimek
Baklavanın arasına en çok ne konur?|Fıstık veya ceviz|Peynir|Zeytin
Bilgisayarda CPU ne demektir?|İşlemci|Ekran|Bellek
1 bayt kaç bittir?|8|4|16
İnternet adreslerindeki www neyi ifade eder?|Dünya çapında ağ|Geniş pencere|Kablosuz hat
Haftanın ilk günü hangisidir?|Pazartesi|Pazar|Salı
Şubat artık yılda kaç gün çeker?|29|28|30
Saatte 60 kilometreyle 2 saatte kaç kilometre gidilir?|120|90|180
Bir çeyrek saat kaç dakikadır?|15|25|10
İki yanı denizle çevrili kara parçasına değil, üç yanı denizle çevrili olana ne denir?|Yarımada|Ada|Körfez
Türkiye’nin güneyinde hangi deniz vardır?|Akdeniz|Karadeniz|Marmara
Van kedisinin gözleriyle ünlü özelliği nedir?|Farklı renkte olabilmesi|Geceleri kapalı kalması|Çok küçük olması
Hangi hayvan kış uykusuna yatar?|Ayı|At|Horoz
Kompostun yapıldığı şey nedir?|Organik atıklar|Cam|Metal
Ebru sanatı neyin üzerine yapılır?|Su|Cam|Taş
Hacivat’ın perdedeki arkadaşı kimdir?|Karagöz|Keloğlan|Pişekar
Halk hikâyelerindeki saçsız kahraman kimdir?|Keloğlan|Köroğlu|Dede Korkut
Deprem büyüklüğünü ölçen alet hangisidir?|Sismograf|Barometre|Altimetre
Hava basıncını ölçen alet hangisidir?|Barometre|Termometre|Higrometre
Uzaktaki cisimleri büyüten alet hangisidir?|Teleskop|Mikroskop|Periskop
`);

export const FIKRALAR = satirlar(`
Temel saatini tamire götürmüş. Usta “Pili bitmiş” demiş. Temel: “Yenisini takma, biraz dinlensin.”
Öğretmen: “Ödevin nerede?” Öğrenci: “Bulutta hocam.” Öğretmen: “Yağınca getirirsin.”
Adam doktora gitmiş: “Nereme dokunsam acıyor.” Doktor bakmış: “Parmağın kırık.”
“Garson, çorbamda sinek var!” “Merak etmeyin efendim, fazla içmez.”
İki domates yolda yürüyormuş. Biri geride kalmış. Öteki seslenmiş: “Hadi, salça olma!”
Telefonuma “Beni yarın erken kaldır” dedim. Şarjı bitti, o da uyuyakalmış.
Temel radyoyu açmış: “Sayın dinleyiciler...” Hemen kapatmış: “Saymayın beni, ben çıkıyorum.”
Doktor: “Günde üç kere yürüyün.” Hasta: “Zaten postacıyım.” Doktor: “O zaman günde üç kere oturun.”
Adam berbere sormuş: “Saçımı kaça keserim?” Berber: “İkiye keserseniz biri size kalır.”
Öğretmen: “Bana ‘ben’ ile başlayan cümle kur.” Ali: “Ben...” “Bravo, otur.” “Ama bitmedi hocam.” “Bitti bile.”
Temel balık tutamayınca marketten balık almış: “Satıcı, at da tutayım. Eve tuttum diyeceğim.”
Müşteri: “Bu karpuz olmuş mu?” Manav: “Olmasa burada olmazdı, hâlâ tarlada büyürdü.”
“Baba, matematik kitabım neden üzgün?” “Çünkü içi problem dolu.”
Adam fırıncıya: “Dünkü ekmek var mı?” “Var.” “İyi, demek yine satamamışsın.”
Kaplumbağa polise gitmiş: “İki salyangoz beni soydu.” Polis: “Nasıl oldu?” “Bilmiyorum, her şey çok hızlı gelişti.”
Temel’e sormuşlar: “Denizde kaç dalga var?” “Say saya bildiğin kadar, yanlışsa sen say.”
Patron: “Neden geç kaldın?” “Merdivende düştüm.” “O kadar uzun mu sürdü?” “Yukarı doğru düştüm.”
Çocuk: “Anne, ben görünmez oldum.” Anne: “Kim dedi onu?”
Adam aynaya bakmış: “Bu adamı bir yerden tanıyorum.” Karısı: “Tabii, bulaşık sırası onda.”
Kütüphaneci: “Sessiz olun!” Adam: “Aradığım kitap bağırarak okunuyor.” “Ne kitabı?” “Miting rehberi.”
İki balık akvaryumda konuşuyormuş: “Sence bu şeyin direksiyonu nerede?”
Temel asansöre binmiş, “Beşinci kat” yazısını görünce beklemiş: “Dördü nasıl geçeceğiz?”
“Doktor bey, unutkanlığım var.” “Ne zamandan beri?” “Ne ne zamandan beri?”
Hırsız eve girmiş, ev sahibi uyanmış: “Para ararsan haber ver, birlikte bakalım.”
Adam saatçiye: “Saatim geri kalıyor.” Saatçi: “Geçmişi seviyor demek.”
Öğretmen: “Su kaç derecede kaynar?” Öğrenci: “Çaydanlığın keyfine bağlı hocam, biz bekleyince hiç kaynamıyor.”
Temel tren biletini gidiş dönüş almış: “Biri kaybolursa öteki yedek.”
Lokantada: “Bu köfte dünden mi?” “Hayır efendim, dün gelseydiniz daha tazeydi.”
Sivrisinek annesine: “İlk uçuşum harikaydı, herkes beni alkışladı.”
Adam kapıyı çalmış, içeriden “Kim o?” demişler. “Benim.” “Bizim de benim, kusura bakma.”
Fil ile fare köprüden geçiyormuş. Fare dönmüş: “Gördün mü, köprüyü nasıl salladık!”
Kargocu: “Paketiniz var.” “Ne zaman gelir?” “Geldi ama siz evde yoktunuz diye yazdım.” “Şu an karşınızdayım!”
Temel diyete başlamış, buzdolabına not asmış: “Burada yemek yok, boşuna açma.” Akşam notu yemiş gibi mahzun durmuş.
Öğrenci: “Hocam yapmadığım bir şey için ceza alır mıyım?” “Elbette hayır.” “İyi, ödevi yapmadım.”
Teyze otobüste: “Evladım, bu otobüs beni hastaneye götürür mü?” Şoför: “Teyze, neyiniz var?” “Aktarmam.”
Adam papağan almış, hiç konuşmamış. Bir ay sonra papağan: “Yem vermeyi hiç düşündün mü?”
“Komşu, merdivenini verir misin?” “Veremem, o yukarıda.” “Nasıl indin?” “Henüz inmedim.”
Bilgisayar doktora gitmiş: “Virüs kaptım.” Doktor: “Bol bol kapatıp açın.”
Kalemtıraş kaleme demiş ki: “Seninle konuşunca hep sivri cevap veriyorsun.”
Temel fotoğrafçıya: “Büyütür müsün?” “Tabii.” “Ne zaman boyum uzar?”
Anne: “Ispanak ye, güçlü olursun.” Çocuk: “Güçlenince ispanağı masadan atabilir miyim?”
Adam manava: “Yarım karpuz olur mu?” “Olur.” “Çekirdeksiz yarısını ver.”
Güneş gözlüğü camcıya dert yanmış: “Herkes bana yazın değer veriyor.”
Takvim üzgünmüş: “Günlerim sayılı.”
Çorap tekine sormuşlar: “Eşin nerede?” “Çamaşır makinesine giren bir daha aynı dönmüyor.”
`);

export const HOCA = satirlar(`
Hoca göle yoğurt mayalıyormuş. “Göl maya tutar mı?” demişler. “Ya tutarsa?” demiş.
Hoca yüzüğünü evde düşürmüş, sokakta arıyormuş. “Neden burada?” demişler. “İçerisi karanlık” demiş.
Komşusu eşeğini istemiş. “Eşek evde yok” demiş Hoca. Ahırdan anırma gelmiş. “Bana mı inanacaksın, eşeğe mi?” demiş.
Hoca komşudan kazan almış, içinde küçük tencereyle vermiş: “Kazanın doğurdu.” İkinci sefer “Kazan öldü” demiş. “Doğurduğuna inandın da öldüğüne neden inanmıyorsun?”
Hoca eşeğe ters binmiş. Sorana: “Ben ters değilim, eşek yanlış yöne bakıyor.”
Hoca düğüne eski kılıkla gitmiş, kimse bakmamış. Kürkünü giyip dönünce baş köşeye oturtmuşlar. “Ye kürküm ye” demiş.
Damdan düşen Hoca, “Hekim çağıralım” diyenlere: “Bana damdan düşen birini bulun” demiş.
Hoca ciğer almış, tarifini de yazdırmış. Bir çaylak ciğeri kapmış. “Boşuna sevinme, tarif bende!” diye bağırmış.
Hırsız Hoca’nın eşyalarını götürürken Hoca da yorganı alıp peşine düşmüş: “Biz bu eve taşınmıyor muyuz?”
Hoca’ya “Dünyanın ortası neresi?” demişler. “Eşeğimin ayağını bastığı yer. İnanmazsan ölç.”
Hoca bindiği dalı kesiyormuş. Yolcu “Düşeceksin” demiş. Düşünce peşinden koşmuş: “Düşeceğimi bildin, başka ne biliyorsun?”
İki kişi davalaşmış. Hoca birine “Haklısın”, ötekine de “Haklısın” demiş. Karısı “İkisi birden olur mu?” deyince: “Sen de haklısın.”
Hoca kürsüye çıkmış: “Ne söyleyeceğimi biliyor musunuz?” “Hayır” demişler. “Bilmeyene ne anlatayım” deyip inmiş.
Hoca tavşanın suyunun suyunu isteyen misafire sıcak su getirmiş: “Bu da senin yakınlığın kadar.”
Hoca pazarda eşeğini kaybetmiş, şükrediyormuş: “Üstünde olsam ben de kaybolacaktım.”
Hoca’ya “Kaç yaşındasın?” demişler. “Kırk.” Yıllar sonra yine “Kırk” demiş: “Erkek adam sözünden dönmez.”
Hoca kuyuda ayın yansımasını görmüş, çengelle kurtarırken sırtüstü düşmüş. Ayı gökte görünce: “Çok zahmet ettim ama yerine koydum.”
Komşu ip istemiş. “İpe un serdim” demiş Hoca. “İpe un serilir mi?” “Vermeye gönlüm olmayınca serilir.”
Hoca kaybolan eşeğini türkü söyleyerek arıyormuş: “Bir umudum şu dağın ardında; orada da yoksa asıl o zaman görün feryadı.”
Misafir gece “Mum sağ yanında, ver” demiş. Hoca: “Karanlıkta sağımı solumu nasıl bileyim?”
Hoca pahalıya yumurta alıp ucuza haşlanmış satıyormuş. “Kârın ne?” demişler. “Dostlar alışverişte görsün.”
Hoca’ya “Ay mı faydalı güneş mi?” demişler. “Ay. Güneş gündüz çıkıyor, zaten aydınlık.”
Hoca leyleğin gagasını ve bacaklarını kısaltmış: “Hah, şimdi kuşa benzedin.”
Yağmurda koşan komşuya “Rahmetten kaçılır mı” demiş. Ertesi gün kendisi koşuyormuş: “Rahmete basmamak için.”
`);

// soru|cevap
export const BILMECELER = satirlar(`
Ben giderim o gider, içimde tık tık eder.|Kalp
Dal üstünde kilitli sandık.|Ceviz
Kanadı var uçamaz, sudan çıksa yaşayamaz.|Balık
Çarşıdan aldım bir tane, eve geldim bin tane.|Nar
Yer altında sakallı dede.|Pırasa
Alçacık boylu, kadife donlu.|Patlıcan
Ağzı var dili yok, nefesi var canı yok.|Körük
Kat kat elbisesi var, soyanı ağlatır.|Soğan
Dışı yeşil, içi kırmızı, çekirdeği kara.|Karpuz
Aldıkça büyüyen nedir?|Çukur
Söylendiği anda bozulan şey nedir?|Sessizlik
Hep önündedir ama göremezsin.|Gelecek
Kuruladıkça ıslanan nedir?|Havlu
Bir kuyum var, içinde iki türlü suyum var.|Yumurta
Ben giderim o kalır.|Ayak izi
Gündüz yatar, gece kalkar, gökte gezer.|Ay
Sarıdır safran gibi, okunur Kur’an gibi; ya bunu bileceksin ya bu gece öleceksin.|Altın
Küçücük fıçıcık, içi dolu turşucuk.|Limon
Yeşil mantolu, kırmızı entarili, kara düğmeli.|Karpuz
Ufacık mermer taşı, içinde beyler aşı, pişirirsen aş olur, pişirmezsen kuş olur.|Yumurta
Uzun kuyruk, ucunda delik.|İğne
Bir küçücük aslancık, ağzı dolu taşçık.|Diş
Ağaçtan düştüm düşeli, yeşil kürkümü deldim.|Ceviz
Kendi kendine yanar, ağlaya ağlaya biter.|Mum
Anahtarı var kapı açmaz, tuşu var ses çıkarır.|Piyano
Dört ayağı var ama yürüyemez.|Masa
Boynu var başı yok.|Şişe
Dişi var ama ısırmaz.|Tarak
Gözü var ama görmez, ipi takılır.|İğne
Yüzü var gözü yok, rakamları çok.|Saat
Her evin kapısında bekler, içeri hiç girmez.|Paspas
Kanatsız uçar, ağızsız ıslık çalar.|Rüzgâr
Gökten iner, camı döver, toprak onu sever.|Yağmur
Beyaz örtü yere serilir, güneş görünce dürülür.|Kar
Elle tutulmaz, gözle görülmez, onsuz yaşanmaz.|Hava
Yandıkça duman tüter, evi ısıtır kışın.|Soba
Ayakları yok koşar, ağzı yok çağlar.|Irmak
Ben seni görürüm, sen beni görürsün; bana dokunsan soğuktur yüzüm.|Ayna
Ağzını açar, dünyayı yutar; kapatınca karanlık olur.|Göz
İki kardeş yan yana, birbirini görmez.|Gözler
Bir evde otuz iki beyaz konuk.|Dişler
Mağarada kırmızı bir halı.|Dil
Beş kardeş, boyları ayrı ayrı.|Parmaklar
Geceleri gelir, gözlerine konar, sabah gider.|Uyku
Kimse görmeden büyür, herkes görür yaşlandığını.|İnsan
Kuyruğu var at değil, kanadı var kuş değil, havada ipiyle gezer.|Uçurtma
Sırtında evi, acelesi yok.|Salyangoz
Kırk yamalı bohça, hem de tostoparlak.|Lahana
Yazın giyinir, kışın soyunur.|Ağaç
Boyu küçük, işi büyük, toplar taşır yazdan kışa.|Karınca
Çalışır gece gündüz, evi petek, ürünü tatlı.|Arı
Sabah öter, herkesi kaldırır.|Horoz
Miyav der, fareyi kovalar.|Kedi
Ağzında taşır yavrusunu, cebinde büyütür.|Kanguru
Boynu uzun, yaprağı tepeden yer.|Zürafa
Çizgili pijamalı at.|Zebra
Hörgücünde azık, çölde yürür.|Deve
Dikenli top, dokunursan küser.|Kirpi
Gece gündüz sırtında zırh, yavaş yavaş gider.|Kaplumbağa
Kara kışta buzda yürür, smokinli gezer.|Penguen
Sarı yüzlü, güneşe döner.|Ayçiçeği
Kırmızı küçük, sapıyla küpe olur.|Kiraz
Tarlada püsküllü, patlayınca beyaz.|Mısır
Yerin altında turuncu, tavşanın dostu.|Havuç
Toprak altında yumru yumru, kızarınca çıtır.|Patates
Dışı tüylü, içi yeşil.|Kivi
Sarı elbiseli, soyunca bembeyaz, maymun sever.|Muz
Asmada salkım salkım.|Üzüm
Acısı dilde, rengi kırmızı ya da yeşil.|Biber
Beyaz tanecik, yemeğe tat verir, fazlası zarar.|Tuz
Sıcakken yumuşak, soğuyunca bayat.|Ekmek
İnce belli, sıcak içli.|Çay bardağı
Fokur fokur konuşur, buharı tüter.|Çaydanlık
İçine ne koysan soğutur.|Buzdolabı
Dumansız yanar, düğmeyle uyanır.|Ampul
Cebinde durur, uzaktakini konuşturur.|Telefon
Yağmurda açılır, güneşte kapanır.|Şemsiye
Yazdıkça kısalır.|Kalem
Yazdığını siler, sildikçe tükenir.|Silgi
Yaprağı var ağaç değil, konuşur ama sesi yok.|Kitap
Dört köşe kâğıt, dünyayı gezer.|Mektup
Tekeri iki, benzini yok, sen çevirirsin o gider.|Bisiklet
Rayda gider, düdük çalar.|Tren
Suda yüzer, karada durur.|Gemi
Demir kuş, bulutların üstünde uçar.|Uçak
Basarsın ses verir, kapıyı açtırır.|Zil
Basamak basamak, ne yürür ne koşar.|Merdiven
Bağlanır ayağına, seninle gezer.|Ayakkabı
Başa giyilir, rüzgârda uçar.|Şapka
Beş kapılı bir ev, kışın ısıtır.|Eldiven
Yatağa yatmadan başını koyarsın.|Yastık
Her gün bir yaprağı kopar.|Takvim
Sen koştukça o da koşar, ışık sönünce kaybolur.|Gölge
Ne kadar paylaşırsan o kadar çoğalır.|Sevgi
Bir ağacım var, on iki dalı, her dalda otuz yaprak.|Yıl
Ağlamadan gözyaşı döker, göğün pamuğudur.|Bulut
Yağmurdan sonra köprü kurar, yedi renklidir.|Gökkuşağı
Gece yanar söner, gökte sayılamaz.|Yıldız
Sarı sarı taneler, fırında ekmek olur.|Buğday
Küçük kutu, içinde bin bir ses.|Radyo
`);

// İngilizce=Türkçe; her gün beş tanesi gösterilir
export const SOZCUKLER = `
water=su|bread=ekmek|house=ev|friend=arkadaş|family=aile
window=pencere|door=kapı|table=masa|chair=sandalye|bed=yatak
morning=sabah|evening=akşam|night=gece|today=bugün|tomorrow=yarın
happy=mutlu|tired=yorgun|hungry=aç|thirsty=susamış|angry=kızgın
big=büyük|small=küçük|fast=hızlı|slow=yavaş|new=yeni
old=eski|hot=sıcak|cold=soğuk|clean=temiz|dirty=kirli
road=yol|city=şehir|village=köy|bridge=köprü|station=istasyon
sea=deniz|lake=göl|river=nehir|mountain=dağ|forest=orman
sun=güneş|moon=ay|star=yıldız|rain=yağmur|snow=kar
apple=elma|grape=üzüm|cheese=peynir|egg=yumurta|salt=tuz
work=çalışmak|sleep=uyumak|read=okumak|write=yazmak|walk=yürümek
buy=satın almak|sell=satmak|open=açmak|close=kapatmak|wait=beklemek
remember=hatırlamak|forget=unutmak|learn=öğrenmek|teach=öğretmek|ask=sormak
answer=cevap|question=soru|letter=mektup|news=haber|story=hikâye
money=para|price=fiyat|market=pazar|ticket=bilet|change=para üstü
health=sağlık|doctor=doktor|medicine=ilaç|head=baş|hand=el
brother=erkek kardeş|sister=kız kardeş|mother=anne|father=baba|child=çocuk
always=her zaman|never=asla|sometimes=bazen|early=erken|late=geç
near=yakın|far=uzak|left=sol|right=sağ|straight=düz
dream=rüya|hope=umut|peace=barış|freedom=özgürlük|patience=sabır
journey=yolculuk|return=dönmek|arrive=varmak|leave=ayrılmak|miss=özlemek
`.trim().split('\n').flatMap((s) => s.split('|'));

export const NOTLAR = satirlar(`
Bugün de bir gün daha eksildi. Aferin sana.
Bir bardak çay iç, kendine beş dakika ayır.
Seni düşünenler var, bunu unutma.
Zor günler de geçiyor, hem de sandığından hızlı.
Bugün birine güzel bir söz söyle.
Gökyüzüne bir bak; evden de aynı gökyüzü görünüyor.
Döndüğünde ilk ne yiyeceğini şimdiden düşün.
Su içmeyi unutma.
Küçük bir şeye gül, gün güzelleşsin.
Sabreden derviş muradına ermiş.
Bugün yeni bir kelime öğren.
Ayaklarını sıcak tut, üşütme.
Aklındaki güzel bir anıyı günlüğe yaz.
Evdekilere bir mesaj bırak, sevinecekler.
Her şey vaktiyle. Seninki de geliyor.
`);
