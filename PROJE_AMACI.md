# Proje Amacı — mevsimin.de

> Bu dosya projenin **neden** var olduğunu ve hangi yöne gittiğini anlatır. Teknik yapı için `CLAUDE.md`, kurulum için `README.md`. Burada yazanlar ile kod çelişirse burası niyeti, kod mevcut durumu gösterir; sor, tahmin etme.

## Tek cümlede

Türkiye'de yaşayan birinin **"Bu ay ne alsam, nasıl seçsem, bana ne faydası var, ne pişirsem, evde yetiştirebilir miyim?"** sorularına tek yerden, hızlı ve güvenilir bir cevap veren, Türkçe, bağımsız (indie) bir web sitesi.

## Kimin için

- **Pazara/manava giden ev halkı:** Mevsiminde, taze ve uygun fiyatlı ürünü seçmek istiyor.
- **Ne pişireceğini düşünen kişi:** Elindeki/mevsimdeki ürünlerden yemek fikri arıyor.
- **Balkon/bahçe/hobi bahçıvanı:** Kendi ilinde neyi, ne zaman ekip ne zaman hasat edeceğini öğrenmek istiyor.
- **Sağlıklı beslenmeye ilgi duyan okur:** Besin değerleri ve mevsimsel beslenme üzerine sade içerik arıyor.

## Altı temel hedef

Her meyve ve sebze için kullanıcı şunları öğrenebilmeli:

1. **Ne zaman tüketilmeli?** Hangi mevsimde, hangi ayda hangi meyve ve sebzeler yenmeli.
2. **Pazarda nasıl seçilmeli?** Taze ve kaliteli ürünü nasıl tanırım, nasıl saklarım.
3. **Sağlığa faydası tam olarak ne?** Hangi vitaminleri ve mineralleri içeriyor, vücuda ne katıyor.
4. **Tohumdan ürüne nasıl yetişiyor?** Yetişme süreci, aşama aşama **görsellerle**.
5. **Evde yetiştirmeye ne kadar uygun?** Balkon, saksı ya da bahçede yetiştirilebilir mi, ne kadar zor? Kullanıcının bunu karşılaştırarak öğrenebileceği **ayrı bir sayfa**.
6. **Hangi yemekler yapılır?** Bu ürünlerle yapılabilecek lezzetli ve sağlıklı yemek önerileri.

### Hedeflerin bugünkü durumu

| # | Hedef | Durum | Eksik |
|---|-------|-------|-------|
| 1 | Mevsim / ay | ✅ Var: mevsim gezgini, `/takvim`, ana sayfa | — |
| 2 | Pazarda seçim | ✅ Var: ürün detayında seçim/saklama ipuçları, pazarcı ipucu | — |
| 3 | Vitamin ve mineraller | 🟡 Kısmen var | `NutritionalValues` içinde yalnızca kalori, makrolar ve C vitamini var. A, K, B grubu, folat, potasyum, demir, kalsiyum, magnezyum vb. eklenmeli ve faydalar bunlara bağlanmalı |
| 4 | Tohumdan ürüne | 🟡 Kısmen var | `/mevsim/[slug]/yetistirme` sayfasında aşamalar (`stages`) metin olarak var, **aşama görselleri yok** |
| 5 | Evde yetiştirme sayfası | 🟡 Veri var, sayfa yok | Her rehberde `difficulty`, `balcony.suitable`, `garden.suitable` var. Ama tüm ürünleri zorluk ve balkon/bahçe uygunluğuna göre listeleyip filtreleyen ayrı bir sayfa yok |
| 6 | Yemek önerileri | 🟡 Kısmen var | `src/data/dishes/tr.ts` ve "Ne pişirsem?" var. Tarif detayı (malzeme, adımlar) ve "sağlıklı" vurgusu genişletilebilir |

## Neyi çözüyor

- **Mevsim bilgisi dağınık ve genel.** Türkiye'ye özgü, ay ay, tek bakışta anlaşılır bir kaynak.
- **"Taze olanı nasıl seçerim?"** Pazarcı gözüyle seçim ve saklama ipuçları.
- **"Bu bana ne faydası var?"** Somut vitamin ve mineral içeriği.
- **Alışverişten mutfağa köprü.** Alışveriş listesi → "Ne pişirsem?" önerileri.
- **"Ben de yetiştirebilir miyim?"** Evde yetiştirmeye uygunluk, aşama aşama yetiştirme. Ekim takvimi bölgeye göre değişir: 81 il iklim bölgelerine bağlı.

## Ürün ilkeleri (karar verirken bunlara bak)

- **Türkçe ve Türkiye odaklı.** Arayüz, içerik, URL parametreleri, commit mesajları Türkçe. Saat, ay, mevsim hep Türkiye saatine göre.
- **Üyeliksiz ve gizlilik dostu.** Hesap yok, sunucu yok, takip yok. Liste ve konum seçimi cihazda (`localStorage`) kalır; konum cihazdan çıkmaz.
- **Basit ve hızlı.** Veritabanı/API yok; içerik TypeScript dosyalarında, sayfalar statik üretilir. Gereksiz bağımlılık ekleme.
- **Mobil uyumlu (responsive) olmak zorunlu.** Kullanıcı büyük ihtimalle pazarda, telefonda. Her sayfa ve bileşen önce telefon için (≈360 px genişlik) tasarlanır, sonra tablet ve masaüstüne genişletilir (Tailwind `md:`, `lg:`). Kurallar:
  - Yatay kaydırma olmamalı; tablolar ve takvimler telefona sığmalı ya da kendi içinde kaydırılabilmeli.
  - Dokunma alanları en az 44×44 px.
  - Yazılar telefonda okunur boyutta (gövde metni en az 14–16 px).
  - Görseller `next/image` ile, doğru `sizes` değeriyle; mobilde gereksiz büyük görsel indirilmemeli.
  - Yeni bir sayfa veya bileşen, telefon genişliğinde kontrol edilmeden bitmiş sayılmaz.
- **Paylaşılabilir.** Filtreler ve listeler URL ile paylaşılabilir (`?ay=`, `?paylas=`).
- **Sıcak, sade ton.** Doğal renk paleti (forest, sage, cream…), samimi ama bilgili bir dil; reklam/clickbait havası yok.
- **Dürüst içerik.** Yetiştirme rehberleri taslaktır, uzman onaylı değildir; belirsizlik varsa not olarak göster, kesinmiş gibi sunma.

## Yapmadıklarımız (şimdilik)

- Kullanıcı hesabı, giriş, sunucu tarafı veri saklama.
- E-ticaret / ürün satışı.
- Fiyat takibi veya canlı pazar verisi.
- Türkçe dışında dil (altyapı hazır ama aktif değil).

## Yön ve sıradaki adımlar

Şu ana kadar: mevsim gezgini, ürün detayları, alışveriş listesi + paylaşma, "Ne pişirsem?", hasat takvimi (`/takvim`), blog, 68 ürün ve bölgeye göre yetiştirme rehberleri.

Açık işler (altı hedefe göre):
- **Hedef 3:** Besin verisini vitamin ve minerallerle genişletmek, detay sayfasında göstermek.
- **Hedef 4:** Her ürün için yetişme aşaması görselleri (tohum → fide → çiçek → ürün). Ayrıca genel ürün görselleri: şu an emoji yer tutucu kullanılıyor, `public/images/` boş.
- **Hedef 5:** "Evde yetiştir" sayfası: zorluk, balkon/saksı/bahçe uygunluğu ve hasada kalan süreye göre filtrelenebilir liste.
- **Hedef 6:** Yemekleri tarif detayı ve sağlık notlarıyla zenginleştirmek.
- Yetiştirme takvimlerinin doğrulanması, daha fazla blog yazısı.

## Claude için çalışma notları

- Her işi **altı temel hedeften** birine bağla. Önceliği 🟡 olan hedeflerin eksiklerine ver.
- Yeni özellik önerirken yukarıdaki ilkelere ve "yapmadıklarımız" listesine uy.
- Kullanıcıya görünen her metin Türkçe olmalı.
- Her değişiklik mobil uyumlu olmalı: önce telefon genişliğinde (≈360 px) kontrol et, sonra masaüstünde.
- Değişikliği `npm run lint`, `npx tsc --noEmit`, `npm run build` ile doğrula.
