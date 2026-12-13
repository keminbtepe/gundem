const ayir = (metin) => metin.split(',');

export const KELIMELER = {
  Şehir: ayir('adana,ankara,antalya,artvin,aydın,balıkesir,bursa,çanakkale,denizli,diyarbakır,edirne,elazığ,erzurum,eskişehir,gaziantep,giresun,hatay,isparta,istanbul,izmir,kastamonu,kayseri,konya,kütahya,malatya,manisa,mardin,mersin,muğla,nevşehir,ordu,rize,sakarya,samsun,sinop,sivas,tekirdağ,trabzon,şanlıurfa,zonguldak'),
  Hayvan: ayir('aslan,kaplan,zürafa,fil,gergedan,timsah,kanguru,penguen,yunus,ahtapot,kaplumbağa,sincap,kirpi,tavşan,ceylan,kartal,şahin,leylek,baykuş,papağan,karınca,kelebek,çekirge,yarasa,porsuk,samur,vaşak,balina,flamingo,devekuşu'),
  Yiyecek: ayir('mantı,baklava,künefe,menemen,pide,lahmacun,kebap,dolma,sarma,börek,gözleme,pilav,makarna,tarhana,helva,lokum,sütlaç,revani,kadayıf,simit,poğaça,ayran,turşu,pekmez,kaymak,sucuk,pastırma,içli köfte,mercimek çorbası,karnıyarık'),
  Eşya: ayir('anahtar,şemsiye,merdiven,pencere,koltuk,yastık,battaniye,çaydanlık,süzgeç,tencere,makas,çekiç,tornavida,fener,pusula,dürbün,saat,ayna,tarak,havlu,bavul,cüzdan,gözlük,kalem,defter,sandalye,dolap,perde,halı,ütü'),
};
