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
| 3 | Vitamin ve mineraller | ✅ Var: 66 ürün için USDA FoodData Central'dan 10 vitamin/mineral, Türk Gıda Kodeksi NRV'sine göre % ve "kaynağı/yüksek" etiketleri | Muşmula ve kızılcık için USDA'da veri yok (TürKomp'tan eklenebilir) |
| 4 | Tohumdan ürüne | ✅ Var: `/mevsim/[slug]/yetistirme` sayfasında her aşama için kodla çizilmiş görsel (68 ürün, bitki tipine göre) | Çizimler sade/şematik; ileride illüstratör ya da gerçek fotoğrafla güçlendirilebilir |
| 5 | Evde yetiştirme sayfası | ✅ Var: `/evde-yetistir` (yer, zorluk, kategori ve ile göre "bu ay ekilebilir" filtresi) | — |
| 6 | Yemek önerileri | ✅ Var: `/tarifler` (tür, bu ay mevsiminde, listemdekilerle filtreleri) ve `/tarifler/[id]`: 55 tarif, malzeme, adım, püf noktası, "daha hafif" önerisi, mevsim malzemelerinin USDA besin katkısı | Tariflere gerçek yemek fotoğrafı yok (kapak ürün fotoğraflarından) |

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

Şu ana kadar: mevsim gezgini, ürün detayları, alışveriş listesi + paylaşma, "Ne pişirsem?", hasat takvimi (`/takvim`), blog, 68 ürün, bölgeye göre yetiştirme rehberleri ve aşama çizimleri, USDA vitamin/mineral verisi, `/evde-yetistir` ve 55 tariflik `/tarifler`. Altı hedefin hepsi temel düzeyde karşılandı.

Açık işler (altı hedefe göre):
- Hedef 3: muşmula ve kızılcık için TürKomp'tan vitamin/mineral verisi.
- Hedef 4: aşama çizimlerini illüstratör işi ya da gerçek fotoğrafla güçlendirmek; yetiştirme takvimlerinin doğrulanması.
- Hedef 6: daha fazla tarif (her ürün için en az bir), tarif fotoğrafları.
- Zayıf ürün fotoğraflarının değiştirilmesi, daha fazla blog yazısı.

## Claude için çalışma notları

- Her işi **altı temel hedeften** birine bağla. Önceliği 🟡 olan hedeflerin eksiklerine ver.
- Yeni özellik önerirken yukarıdaki ilkelere ve "yapmadıklarımız" listesine uy.
- Kullanıcıya görünen her metin Türkçe olmalı.
- Her değişiklik mobil uyumlu olmalı: önce telefon genişliğinde (≈360 px) kontrol et, sonra masaüstünde.
- Değişikliği `npm run lint`, `npx tsc --noEmit`, `npm run build` ile doğrula.
