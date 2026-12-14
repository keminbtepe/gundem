import {test} from 'node:test';
import assert from 'node:assert/strict';
import {kulup} from '../src/kulup.js';
import {oyunlar,baslat,sirada,oyna,gorunum,kural} from '../src/masa.js';
import {soruUret,testler} from '../src/sorular.js';
import {mini} from '../src/mini.js';
import {kariyer} from '../src/kariyer.js';
import {futbol} from '../src/futbol.js';
import {kitap} from '../src/kitap.js';
import {sayfa} from '../src/sayfa.js';

function grup(n){
 const db=new Map();db.put=db.set;
 const git=(id,query='',form)=>kulup(db,{query,token:'test'+id,form});
 const post=(id,is,ek={})=>git(id,'',{no:db.get('u'+id)?.no||0,is,...ek});
 for(let i=1;i<=n;i++)assert.equal(post(i,'kayit',{ad:'Test '+i}).don,'/kulup');
 const oda=(tip,format='',ozel='0')=>{
   const kod=post(1,'kur',{tip,format,ozel}).don.split('=')[1];
   for(let i=2;i<=n;i++)assert.ok(post(i,'katil',{kod}).don);
   assert.ok(post(1,'basla',{kod}).don);
   return kod;
 };
 return {db,git,post,oda};
}
test('30 ayrı oyuncu aynı beş soruyu çözer, çift yanıt işlenmez',()=>{
 const {db,git,post,oda}=grup(30);
 const kod=oda('bilgi'),r=db.get('o'+kod);
 for(let j=0;j<5;j++)for(let i=1;i<=30;i++){
   const eski=db.get('u'+i).no;
   const v=soruUret('bilgi',r.tohum+j).cevap;
   assert.ok(post(i,'oyna',{kod,v}).don);
   assert.ok(post(i,'oyna',{kod,v,no:eski}).hata);
 }
 assert.equal(r.durum,'bitti');
 assert.equal(r.puan.filter(a=>a===5).length,30);
 assert.equal(db.get('u1').skor.genel.mac,1);
 assert.match(git(10,'?s=puan').icerik,/5/);
 assert.match(git(10,'?s=gecmis').icerik,new RegExp(kod));
 assert.ok(post(1,'rovans',{kod}).don);
 assert.equal(db.get('u30').davet.length,1);
});
for(const format of ['lig','eleme'])for(const n of [2,3,5,8]){
 test(format+' turnuvası '+n+' kişi ile tamamlanır',()=>{
   const {db,post,oda}=grup(n);
   const kod=oda('bilgi',format),r=db.get('o'+kod);
   let adim=0;
   while(r.durum==='oyun'&&adim++<1000){
     const k=r.kisiler.findIndex((_,i)=>sirada(r,i));
     assert.ok(k>=0);
     assert.ok(post(k+1,'oyna',{kod,v:'1'}).don);
   }
   assert.equal(r.durum,'bitti');
   if(format==='lig')assert.deepEqual(r.puan,Array(n).fill(n-1));
   else assert.equal(r.puan.filter(a=>a>=n).length,1);
 });
}
test('özel oda, gizli seçim, tur ve engelleme',()=>{
 const {db,git,post}=grup(3);
 const kod=post(1,'kur',{tip:'penalti',ozel:'1'}).don.split('=')[1];
 assert.ok(!git(2,'?s=acik').icerik.includes(kod));
 assert.ok(post(2,'katil',{kod}).don);
 assert.ok(post(3,'katil',{kod}).hata);
 post(1,'basla',{kod});
 const once=git(2,'?oda='+kod).icerik;
 post(1,'oyna',{kod,v:'2'});
 const sonra=git(2,'?oda='+kod).icerik;
 assert.equal(once.replace('Test 1 · 0 · oynuyor','Test 1 · 0'),sonra);
 assert.ok(post(1,'oyna',{kod,v:'8'}).hata);
 post(2,'oyna',{kod,v:'8'});
 assert.deepEqual(db.get('o'+kod).puan,[1,0]);
 post(1,'paylas',{metin:'<selam>',tur:'anket'});
 assert.match(git(2,'?s=pano').icerik,/&lt;selam&gt;/);
 assert.ok(post(2,'sil',{m:1}).hata);
 post(2,'oy',{m:1,v:'1'});post(2,'oy',{m:1,v:'2'});
 assert.deepEqual(db.get('m1').oy,{2:'2'});
 post(2,'engel',{kisi:1});
 assert.doesNotMatch(git(2,'?s=pano').icerik,/selam/);
});
function oda(tip){
 const r={tip,kisiler:[1,2],tohum:381};
 baslat(r);return r;
}
test('tüm masa türleri kurala, ilk hamleye ve geçerli ekrana sahip',()=>{
 const hareket={satranc:'e2e4',dama:'a3b4',zincir:'orman',gizli:'kedi',asmaca:'a',anlat:'ipucu burada',soz:'bu bir deneme',sehir:'Ada Ankara at'};
 for(const t of Object.keys(oyunlar)){
   const r=oda(t);
   assert.ok(kural(t).length>20,t);
   assert.ok(gorunum(r,0).m,t);
   assert.equal(oyna(r,0,hareket[t]||'1'),true,t);
   if(sirada(r,1))assert.ok(gorunum(r,1).m,t);
 }
});
test('sıralı tahta oyunlarında kazanma ve geçersiz hamle',()=>{
 for(const [t,hamle] of [['xox','14253'],['dort','1212121']]){
   const r=oda(t);
   assert.equal(oyna(r,1,'1'),false);
   [...hamle].forEach((n,i)=>assert.ok(oyna(r,i%2,n)));
   assert.equal(r.durum,'bitti');
   assert.equal(r.puan[0],1);
 }
 const r=oda('satranc');
 assert.ok(!oyna(r,0,'a1h8'));
 ['f2f3','e7e5','g2g4','d8h4'].forEach((v,i)=>assert.ok(oyna(r,i%2,v)));
 assert.equal(r.durum,'bitti');
 assert.equal(r.puan[1],1);
});
test('mini oyunlar ve kariyerlerde kurallar, kayıt ve devam var',()=>{
 const istek=new Request('https://test');
 for(const [fn,yol,anahtar] of [[mini,'mini','k'],[kariyer,'kariyer','t']]){
   for(let j=0;j<(fn===mini?4:1);j++){
     const sec=fn(new URLSearchParams('p='+j),{istek});
     for(const [,ad] of sec.icerik.matchAll(new RegExp('href="/'+yol+'[?]'+anahtar+'=([a-z]+)"','g'))){
       const menu=fn(new URLSearchParams(anahtar+'='+ad),{istek});
       assert.match(menu.icerik,/Başla|Yeni oyun/);
       const q=new URL(menu.icerik.match(/href="([^"]+)"/)[1].replaceAll('&amp;','&'),istek.url).searchParams;
       const oyun=fn(q,{istek});
       assert.ok(oyun.cerez,ad);
       assert.doesNotMatch(oyun.icerik,/NaN|undefined/,ad);
       const devam=fn(new URLSearchParams(anahtar+'='+ad),{istek:new Request(istek.url,{headers:{cookie:oyun.cerez.split(';')[0]}})});
       assert.match(devam.icerik,/Devam et/,ad);
     }
   }
 }
});
test('kitaplık kayıtları açılır, soruların cevabı seçenekler arasındadır',()=>{
 const istek=new Request('http://test');
 for(const t of Object.keys(testler))for(let i=0;i<50;i++){
   const s=soruUret(t,i);
   assert.ok(s.metin&&s.sec[+s.cevap-1]&&s.sec.length>1,t);
 }
 const menu=kitap(new URLSearchParams(),{istek});
 for(const [,k] of menu.icerik.matchAll(/kitap[?]k=([a-z]+)&amp;n=0/g)){
   const html=kitap(new URLSearchParams('k='+k),{istek}).icerik;
   const adet=Number(html.match(/1 \/ (\d+)/)[1]);
   for(let n=0;n<adet;n++)assert.doesNotMatch(kitap(new URLSearchParams({k,n}),{istek}).icerik,/undefined|NaN/);
 }
});
test('fikstür Türkiye saatine göre tekilleşir, yalnız skorlar sunulur',async t=>{
 const zaman=new Date().toISOString();
 const c={status:{type:{state:'post'}},competitors:['A','B'].map((a,i)=>({team:{displayName:a},homeAway:i?'away':'home',score:i}))};
 t.mock.method(globalThis,'fetch',async()=>Response.json({events:[{date:zaman,id:123,competitions:[c]}]}));
 const sonuc=await futbol(new URLSearchParams('is=bugun'),{istek:new Request('http://test')});
 assert.equal(sonuc.icerik.match(/A 0 - 1 B/g)?.length,1);
});
