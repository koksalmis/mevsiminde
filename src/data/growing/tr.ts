import type { GrowingGuide } from "@/types";

/** Ürün id'sine (src/data/foods/base.ts) göre yetiştirme rehberleri. Rehberi olmayan ürünlerde yetiştirme sayfası üretilmez. */
export const growingGuidesTr: Record<string, GrowingGuide> = {
  tomato: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık (bir sezon)",
    propagation: "Tohumdan fide ya da hazır fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 60–85 gün",
    sun: "Günde en az 6–8 saat doğrudan güneş",
    water: "Düzenli ve derin; toprak kurumadan, yaprakları ıslatmadan",
    soil: "Organik maddesi bol, süzek, hafif asidik–nötr (pH 6–7)",
    intro:
      "Domates, evde yetiştirmeye başlamak için en iyi sebzelerden biridir. Güneşli bir balkon bile yeter. Sıcağı sever, dona hiç dayanamaz; bu yüzden takvimi bölgenizin son don tarihine göre ayarlamak başarıyı belirler.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "5–10 gün",
        description:
          "Tohumlar viyole ya da küçük saksılara 0,5 cm derinliğe ekilir. 20–25 °C'de, nemli tutulan torfta çimlenir. Çimlenince hemen ışığa alınmalıdır; ışık yetersizse fideler incecik uzar.",
      },
      {
        title: "Fide dönemi",
        duration: "6–8 hafta",
        description:
          "Fide 4–6 gerçek yaprağa ve 15–20 cm boya ulaşana kadar içeride büyür. Dikimden önceki bir hafta, her gün biraz daha uzun süre dışarıda bekletilerek dış havaya alıştırılır (sertleştirme).",
      },
      {
        title: "Dikim ve kök tutma",
        duration: "1–2 hafta",
        description:
          "Son don geçtikten ve geceler 10 °C'nin üstüne çıktıktan sonra dikilir. Domates gövdesinden kök verebildiği için fide, alt yaprakları koparılıp biraz derine gömülür; kökler güçlenir.",
      },
      {
        title: "Büyüme ve çiçeklenme",
        duration: "Dikimden 3–5 hafta sonra",
        description:
          "Bitki hızla boylanır, herek ya da kafese bağlanır. Sırık çeşitlerde yaprak koltuklarından çıkan yan sürgünler (koltuk) alınarak enerji meyveye yönlendirilir.",
      },
      {
        title: "Meyve tutumu",
        duration: "Çiçeklenmeyle başlar",
        description:
          "Domates kendine tozlanır; rüzgâr ve arılar yeter, balkonda saksıyı hafifçe sallamak da işe yarar. Gece 13 °C'nin altı ya da gündüz 32 °C'nin üstü çiçek dökümüne yol açabilir.",
      },
      {
        title: "Olgunlaşma ve hasat",
        duration: "Meyve tutumundan 6–8 hafta",
        description:
          "Meyve tam renk alıp hafif yumuşadığında koparılır. Sezon sonunda kalan yeşil domatesler oda sıcaklığında, gazete arasında da kızarır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Güney ya da batıya bakan balkonda saksıda rahatça yetişir.",
      tips: [
        "Bitki başına en az 20–30 litrelik, altı delikli saksı kullanın. Küçük saksıda toprak hızla kurur ve meyve çatlar.",
        "Kiraz domates ve bodur (sınırlı büyüyen) çeşitler balkon için en zahmetsizleridir.",
        "Yazın saksı toprağı her gün kontrol edilmeli; sıcak günlerde sabah akşam sulamak gerekebilir.",
        "Çiçeklenmeden sonra 10–14 günde bir sıvı organik gübre (solucan gübresi çayı gibi) verimi artırır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede en verimli şekilde, sırık ya da kafes desteğiyle yetişir.",
      tips: [
        "Sıra arası 70–100 cm, sıra üzeri 40–60 cm bırakın; hava sirkülasyonu hastalığı azaltır.",
        "Aynı yere üst üste domates, biber, patlıcan ya da patates dikmeyin; en az 3 yıl ara verin.",
        "Toprağı saman ya da kuru otla örtmek (malçlama) nemi korur, yabani otu azaltır, sulama sıçramasını önler.",
        "Damla sulama ya da dipten sulama yaprakları kuru tutar; mildiyö riskini belirgin şekilde düşürür.",
      ],
    },
    calendar: {
      sicak: {
        sow: [1, 2],
        plant: [3, 4],
        harvest: [6, 7, 8, 9, 10],
        note: "Sonbahar ürünü için Temmuz'da tohum ekip Ağustos'ta ikinci kez dikim yapılabilir.",
      },
      guneydogu: {
        sow: [2, 3],
        plant: [4],
        harvest: [6, 7, 8, 9, 10],
        note: "Temmuz–Ağustos'ta öğleden sonra gölgeleme yapın; aşırı sıcakta çiçekler dökülür.",
      },
      iliman: {
        sow: [2, 3],
        plant: [4, 5],
        harvest: [7, 8, 9, 10],
        note: "Nisan ortasından önce dikiyorsanız soğuk gecelere karşı fideleri örtün.",
      },
      karasal: {
        sow: [3, 4],
        plant: [5],
        harvest: [7, 8, 9],
        note: "Dikim için Mayıs ortasını bekleyin; geç donlar bu kuşakta sık görülür.",
      },
      sert: {
        sow: [4],
        plant: [6],
        harvest: [8, 9],
        note: "Yaz kısa: erkenci ve kiraz çeşitleri seçin, mümkünse tünel ya da sera kullanın.",
      },
    },
    problems: [
      {
        name: "Meyvenin dibinde siyah leke (çiçek burnu çürüklüğü)",
        solution:
          "Hastalık değil, kalsiyumun meyveye ulaşamamasıdır. Asıl sebep düzensiz sulamadır: toprağı eşit nemde tutun, malç kullanın.",
      },
      {
        name: "Yapraklarda kahverengi lekeler, hızla yayılan çürüme (mildiyö)",
        solution:
          "Serin ve nemli havada çıkar. Yaprakları ıslatmadan sulayın, alt yaprakları temizleyin, hastalıklı yaprakları hemen uzaklaştırın.",
      },
      {
        name: "Meyvede çatlama",
        solution: "Kuraklıktan sonra gelen bol su ya da yağmur meyveyi çatlatır. Sulamayı düzenli yapın.",
      },
      {
        name: "Yaprak ve meyvede tüneller (domates güvesi)",
        solution:
          "Tuta absoluta zararlısıdır. Feromon tuzak asın, zarar görmüş yaprak ve meyveleri toplayıp imha edin.",
      },
    ],
  },

  apple: {
    difficulty: "Orta",
    lifespan: "Çok yıllık ağaç (bakımlı ağaç 30 yıldan fazla verir)",
    propagation: "Aşılı fidan (tohumdan yetiştirilmez)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidan dikiminden 2–6 yıl; anaca göre değişir",
    sun: "Tam güneş; günde en az 6 saat",
    water: "İlk 2 yıl düzenli; sonra kurak dönemlerde derin sulama",
    soil: "Derin, süzek, su tutmayan; pH 6–7",
    intro:
      "Elma bir sezonda yetişen sebzeler gibi değildir: doğru fidanı seçip birkaç yıl sabırla bakarsanız onlarca yıl meyve verir. Bahçede klasik ağaç olarak, balkonda ise bodur ya da sütun tipi çeşitlerle yetiştirilebilir.",
    stages: [
      {
        title: "Neden tohumdan değil?",
        duration: "Önemli not",
        description:
          "Elma çekirdeğinden çıkan ağaç, ana meyveye benzemez; genellikle küçük ve ekşi meyve verir, ürüne geçmesi de 6–10 yıl sürer. Bu yüzden istenen çeşit, kökü sağlayan bir anaç üzerine aşılanır. Fidanlıktan aldığınız her elma fidanı böyle aşılı bir fidandır.",
      },
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description:
          "Anaç, ağacın boyunu ve meyveye yatma süresini belirler: M9 gibi bodur anaçlar 2,5–3 m boyda kalıp 2–3 yılda meyve verir; güçlü anaçlar 5–6 m'ye ulaşır, 5–6 yılda ürüne geçer. Çoğu elma çeşidi kendine verimsizdir; yakında aynı dönemde çiçek açan farklı bir çeşit gerekir.",
      },
      {
        title: "Dikim ve kök tutma",
        duration: "İlk yıl",
        description:
          "Fidan, yaprak döktükten sonraki dinlenme döneminde dikilir. Aşı noktası toprağın 5–10 cm üstünde kalmalıdır; gömülürse aşılı çeşit kendi kökünü salar ve anacın etkisi kaybolur. İlk yıl hedef meyve değil, güçlü köktür.",
      },
      {
        title: "Şekil budaması",
        duration: "2.–3. yıl",
        description:
          "Kış sonunda yapılan budamayla ağaca güneşi içine alan bir iskelet kazandırılır. İlk yıllarda çıkan çiçeklerin bir kısmını almak ağacın yorulmasını önler.",
      },
      {
        title: "Kış dinlenmesi ve çiçeklenme",
        duration: "Her yıl Kasım–Nisan",
        description:
          "Elma, çiçek açabilmek için kışın belirli bir süre 7 °C'nin altında kalmak ister (soğuklama). İlkbaharda çiçek açar; geç bahar donları çiçekleri yakabilir, bu yüzden don cebi olan çukur yerlere dikilmemelidir.",
      },
      {
        title: "Meyve gelişimi ve hasat",
        duration: "Çiçeklenmeden 3–6 ay",
        description:
          "Ağaç fazla meyve tuttuysa Haziran'da seyreltme yapılır; kalan meyveler iri ve tatlı olur. Meyve hafifçe çevrildiğinde daldan kolayca ayrılıyorsa hasat zamanıdır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur anaçlı ya da sütun tipi elmalar büyük saksıda yetişir; klasik fidan balkona uygun değildir.",
      tips: [
        "En az 50–70 litrelik, geniş ve ağır bir saksı kullanın; rüzgârlı balkonlarda devrilmeye karşı sabitleyin.",
        "Sütun tipi elmalar yana dal yapmadan dik büyür; dar balkonlar için idealdir.",
        "Kendine verimli bir çeşit seçin ya da iki farklı çeşidi yan yana koyun; tek ağaç tozlanmayabilir.",
        "Saksıdaki ağaç kışın donmaya daha açıktır: soğuk bölgelerde saksıyı çuval ya da köpükle sarın.",
        "Her 2–3 yılda bir saksı toprağının üst kısmını yenileyin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Güneşli, suyu süzen bir bahçede en uzun ömürlü meyve ağaçlarından biridir.",
      tips: [
        "Dikim çukuru 60×60 cm açılmalı, toprak yanmış hayvan gübresiyle karıştırılmalıdır.",
        "Bodur anaçlı ağaçlar arasında 2–3 m, güçlü anaçlılar arasında 5–6 m bırakın.",
        "Bodur anaçların kökü zayıftır; ömür boyu bir kazığa bağlı kalmaları gerekir.",
        "Sonbaharda dökülen yaprakları toplayın; karaleke hastalığı bu yapraklarda kışlar.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [7, 8, 9],
        note: "Kış ılık olduğu için soğuklama ihtiyacı düşük çeşitler (ör. Anna, Dorsett Golden) seçilmelidir; standart çeşitler burada düzgün çiçek açmayabilir.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [8, 9, 10],
        note: "Sıcak ovalarda meyve kalitesi düşer; rakımı yüksek, serin yerlerde daha iyi sonuç verir.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [8, 9, 10],
        note: "Yazlık çeşitler Temmuz sonunda, kışlık çeşitler Ekim'de toplanır.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [8, 9, 10],
        note: "Elma için en uygun kuşaklardan biridir. Toprak donmadan sonbaharda ya da çözüldükten sonra ilkbaharda dikin.",
      },
      sert: {
        plant: [4, 5],
        harvest: [9, 10],
        note: "İlkbahar dikimini tercih edin; kışa dayanıklı ve geç çiçek açan çeşitler seçin.",
      },
    },
    problems: [
      {
        name: "Meyvede kurt (elma içkurdu)",
        solution:
          "En yaygın zararlıdır. Mayıs'ta feromon tuzak asın, dökülen kurtlu meyveleri toplayın, gövdeye oluklu karton bant sararak kozaları yakalayın.",
      },
      {
        name: "Yaprak ve meyvede kabuklu siyah lekeler (karaleke)",
        solution:
          "İlkbaharın yağışlı geçtiği yıllarda artar. Dökülen yaprakları toplayın, tacı havadar budayın, dayanıklı çeşit seçin.",
      },
      {
        name: "Yapraklarda beyaz un gibi tabaka (külleme)",
        solution: "Hastalıklı sürgün uçlarını budayıp uzaklaştırın; aşırı azotlu gübreden kaçının.",
      },
      {
        name: "Kıvrılan genç yapraklar (yaprak biti)",
        solution:
          "Uğur böcekleri doğal düşmanıdır. Az sayıdaysa tazyikli suyla, yoğunsa arapsabunlu suyla temizleyin.",
      },
    ],
  },

  strawberry: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık (3–4 yıl verimli)",
    propagation: "Köklü fide ya da ana bitkinin sürgünleri (stolon)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Sonbaharda dikilen fide ertesi ilkbahar; frigo fide 2–3 ay",
    sun: "Günde en az 6–8 saat güneş",
    water: "Sık ve az; meyveyi ıslatmadan, toprağı hep hafif nemli tutarak",
    soil: "Süzek, organik maddesi bol, hafif asidik (pH 5,5–6,5)",
    intro:
      "Çilek, küçük bir balkonda bile meyve verebilen ender meyvelerdendir. Bir kez dikildiğinde birkaç yıl ürün verir ve kendi sürgünleriyle çoğalır. Başarının sırrı doğru zamanda dikmek ve meyveyi topraktan uzak tutmaktır.",
    stages: [
      {
        title: "Fide seçimi",
        duration: "Dikimden önce",
        description:
          "Çilek tohumdan da yetişir ama yavaştır ve ana bitkiye benzemeyebilir; bu yüzden köklü fide ya da soğukta bekletilmiş frigo fide kullanılır. Bir kez yetişen yaz boyu meyve veren (dört mevsim) çeşitler balkon için idealdir.",
      },
      {
        title: "Dikim",
        duration: "1–2 hafta kök tutma",
        description:
          "Fidenin ortasındaki büyüme noktası (kök boğazı) tam toprak seviyesinde kalmalıdır. Çok derin dikilirse çürür, yüzeyde kalırsa kurur. Dikimden sonra bol can suyu verilir.",
      },
      {
        title: "Çiçeklenme",
        duration: "İlkbahar",
        description:
          "Beyaz çiçekler arılarla tozlanır. Çiçekler dona hassastır; soğuk bir gecede ortası kararan çiçek meyve vermez. Geç don beklenen gecelerde bitkileri örtün.",
      },
      {
        title: "Meyve ve hasat",
        duration: "Çiçeklenmeden ~30 gün",
        description:
          "Meyve sapına kadar tamamen kırmızılaştığında, sabah serininde sapıyla birlikte koparılır. Hasat döneminde 2–3 günde bir toplama yapılır.",
      },
      {
        title: "Sürgünle çoğalma ve yenileme",
        duration: "Yaz",
        description:
          "Hasattan sonra bitki uzun sürgünler salar; uçlarında yeni bitkicikler oluşur. Bunları küçük saksılara köklendirip yeni fide elde edebilirsiniz. Ana bitkiler 3–4 yılda yorulur, yerlerini bu genç bitkilere bırakmalıdır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Saksıda, balkon kutusunda ya da askılı saksıda rahatça yetişir.",
      tips: [
        "Bitki başına 3–5 litre toprak yeter; en az 15–20 cm derin kutular kullanın.",
        "Askılı saksı ve çilek kulesi, meyvenin toprağa değmesini önler; çürüme azalır.",
        "Dört mevsim (gündüz-nötr) çeşitler ilkbahardan sonbahara kadar az az ama sürekli meyve verir.",
        "Saksı toprağı yazın çabuk kurur; sıcak günlerde her gün kontrol edin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede yükseltilmiş sıralar ya da yastıklar üzerinde en iyi sonucu verir.",
      tips: [
        "Bitkiler arası 25–30 cm, sıra arası 60–80 cm bırakın.",
        "Toprağı saman ya da malç örtüsüyle kaplayın; meyve temiz kalır, nem korunur.",
        "Domates, patates, biber ya da patlıcan yetişmiş yere dikmeyin; aynı kök hastalıklarını paylaşırlar.",
        "Yatağı 3–4 yılda bir başka yere taşıyın.",
      ],
    },
    calendar: {
      sicak: { plant: [8, 9, 10], harvest: [3, 4, 5, 6], note: "Kıyıda kış ılık olduğu için örtü altında hasat Şubat'ta başlayabilir." },
      guneydogu: { plant: [9, 10], harvest: [4, 5, 6], note: "Yaz sıcağında bitkiler zorlanır; öğleden sonra gölge ve kalın malç fayda sağlar." },
      iliman: { plant: [3, 4, 8, 9], harvest: [5, 6, 7], note: "Sonbaharda dikilen fideler ertesi ilkbahar daha bol ürün verir." },
      karasal: { plant: [4, 5, 8], harvest: [6, 7], note: "Kışın bitkilerin üzerini saman ya da kuru yaprakla örtün." },
      sert: { plant: [5, 6], harvest: [7, 8], note: "Kalın kar örtüsü bitkiyi korur; karsız soğuklarda saman örtün. Dört mevsim çeşitler kısa yazı iyi değerlendirir." },
    },
    problems: [
      {
        name: "Meyvede gri, tüylü küf (kurşuni küf)",
        solution: "Nemli havalarda çıkar. Meyveyi topraktan uzak tutun, sık dikmeyin, çürüyen meyveleri hemen toplayın.",
      },
      {
        name: "Meyvelerde oyuklar (salyangoz ve sümüklü böcek)",
        solution: "Akşamları elle toplayın ya da toprağa gömülü bira tuzakları kullanın. Saman yerine kuru talaş da caydırıcıdır.",
      },
      {
        name: "Yapraklarda sararma ve ince ağlar (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada çoğalır. Yaprak altlarını suyla yıkayın, bitkiyi susuz bırakmayın.",
      },
      {
        name: "Kuşların meyveyi gagalaması",
        solution: "Meyveler renk almaya başlayınca üzerine ince bir kuş filesi gerin.",
      },
    ],
  },

  cherry: {
    difficulty: "Zor",
    lifespan: "Çok yıllık ağaç",
    propagation: "Aşılı fidan (tohumdan yetiştirilmez)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Bodur anaçta 3–4 yıl, güçlü anaçta 5–7 yıl",
    sun: "Tam güneş; günde en az 6–8 saat",
    water: "Derin ve seyrek; olgunlaşma döneminde düzenli",
    soil: "Derin, çok süzek; su tutan ağır toprağı hiç sevmez (pH 6–7,5)",
    intro:
      "Kiraz, Türkiye'nin dünyaya en çok ihraç ettiği meyvelerden biridir ama evde yetiştirmesi sabır ister. Kışın iyi bir soğuklama, ilkbaharda dondan korunan çiçekler ve kuşlardan korunan meyveler gerekir. Doğru anaç ve çeşitle küçük bir bahçede bile mümkündür.",
    stages: [
      {
        title: "Neden fidan?",
        duration: "Önemli not",
        description:
          "Kiraz çekirdeğinden çıkan ağaç ana meyveye benzemez ve ürüne çok geç geçer. İstenen çeşit, kökü sağlayan bir anaca aşılanır. Gisela 5 gibi bodur anaçlar ağacı 3 m civarında tutar ve erken meyve verir; kuş kirazı ve mahlep anaçlar büyük ve uzun ömürlü ağaç yapar.",
      },
      {
        title: "Tozlayıcı seçimi",
        duration: "Dikimden önce",
        description:
          "Çoğu kiraz çeşidi kendi çiçek tozuyla meyve tutmaz. Türkiye'nin meşhur çeşidi 0900 Ziraat de bir tozlayıcı ister. Tek ağaç dikecekseniz Lapins ya da Stella gibi kendine verimli bir çeşit seçin.",
      },
      {
        title: "Dikim ve ilk yıllar",
        duration: "1.–3. yıl",
        description:
          "Fidan, yaprak döktükten sonraki dinlenme döneminde, aşı noktası toprağın üstünde kalacak şekilde dikilir. Kiraz kökü suda kalırsa çabuk çürür; çukur yerlere değil hafif eğimli, süzek yerlere dikin.",
      },
      {
        title: "Budama",
        duration: "Yaz sonu",
        description:
          "Kiraz kış budamasına hassastır; yaralardan zamk akar ve hastalık girer. Şekil ve bakım budamasını hasattan sonra, kuru havada yapın; büyük kesimlerden kaçının.",
      },
      {
        title: "Kış dinlenmesi ve çiçeklenme",
        duration: "Kasım–Nisan",
        description:
          "Kiraz, düzgün çiçek açabilmek için uzun bir soğuk dönem ister. Mart–Nisan'da açan çiçekler geç donlara çok hassastır; don cebi oluşturan çukur yerler kirazın en büyük düşmanıdır.",
      },
      {
        title: "Hasat",
        duration: "Çiçeklenmeden 2–3 ay",
        description:
          "Kiraz koparıldıktan sonra olgunlaşmaz; tam renk ve tat aldığında sapıyla birlikte toplanır. Sapsız koparılan meyve hızla bozulur.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur anaçlı ve kendine verimli bir çeşitle büyük saksıda mümkündür.",
      tips: [
        "Gisela 5 anaçlı, Lapins ya da Stella gibi kendine verimli bir fidan seçin.",
        "En az 50–70 litrelik, drenajı çok iyi bir saksı kullanın; altına çakıl serin.",
        "Saksı kışın donmaya açıktır; soğuk bölgelerde saksıyı sarın ama ağacı içeri almayın, soğuğa ihtiyacı var.",
        "Meyve renk almaya başlayınca kuş filesi şarttır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Güneşli, süzek ve dona karşı korunaklı bir bahçede uzun yıllar verim verir.",
      tips: [
        "Bodur anaçlı ağaçlar arası 3–4 m, güçlü anaçlılar arası 6–8 m bırakın.",
        "Bahçenin en alçak, soğuk havanın biriktiği köşesine dikmeyin.",
        "Hasattan önceki haftalarda düzenli sulayın; kuraklıktan sonra gelen bol su meyveyi çatlatır.",
        "Gövdeyi çapa ve çim biçme makinesi yaralarından koruyun.",
      ],
    },
    calendar: {
      sicak: { plant: [12, 1, 2], harvest: [5, 6], note: "Kıyıda kış yeterince soğuk değildir; kiraz ancak 800 m üzerindeki yüksek kesimlerde verimli olur." },
      guneydogu: { plant: [11, 12, 2, 3], harvest: [5, 6], note: "Sıcak ovalar yerine rakımı yüksek, serin yerleri tercih edin." },
      iliman: { plant: [11, 12, 2, 3], harvest: [5, 6], note: "Erkenci çeşitler Mayıs sonunda, geç çeşitler Haziran sonunda toplanır." },
      karasal: { plant: [11, 3, 4], harvest: [6, 7], note: "Türkiye'nin kiraz merkezlerinin (Afyon, Konya, Isparta, Amasya) çoğu bu kuşaktadır." },
      sert: { plant: [4, 5], harvest: [7, 8], note: "Geç çiçek açan çeşitleri güneye bakan, korunaklı bir yamaca dikin." },
    },
    problems: [
      {
        name: "Meyvede kurt (kiraz sineği)",
        solution: "Meyveler sarı-pembe renk almaya başlarken sarı yapışkan tuzak asın; yere düşen meyveleri toplayıp imha edin.",
      },
      {
        name: "Meyvede çatlama",
        solution: "Hasat öncesi yağmur ve düzensiz sulama çatlatır. Toprağı eşit nemde tutun; mümkünse olgunlaşmada ağacı örtün.",
      },
      {
        name: "Gövde ve dallarda zamk akması",
        solution: "Yaralanma, kış budaması ve su tutan toprak sebep olur. Budamayı yazın yapın, kesik yerlerini macunlayın.",
      },
      {
        name: "Kuşların meyveyi yemesi",
        solution: "Bodur ağaçların üzerine file gerin; parlak bant ve korkuluklar ancak kısa süre işe yarar.",
      },
    ],
  },

  pomegranate: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık çalı ya da küçük ağaç",
    propagation: "Çelikle köklendirme ya da köklü fidan (aşı gerekmez)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 2–3 yıl; tam verim 5–6. yıl",
    sun: "Tam güneş; sıcağı çok sever",
    water: "Kuraklığa dayanıklı; meyve gelişirken düzenli",
    soil: "Seçici değil; kireçli ve hafif tuzlu topraklara da dayanır, yeter ki süzek olsun",
    intro:
      "Nar, Anadolu'nun binlerce yıllık meyvesidir ve evde yetiştirmesi en kolay meyve ağaçlarındandır. Aşı gerektirmez, dal parçasından kolayca köklenir, kurağa ve fakir toprağa dayanır. Tek şartı sıcak bir yaz ve çok sert olmayan bir kıştır.",
    stages: [
      {
        title: "Çelikten fidan",
        duration: "Şubat–Mart",
        description:
          "Beğendiğiniz bir nar ağacından, kış sonunda kalem kalınlığında 20–25 cm'lik bir yıllık dal kesip nemli toprağa iki boğumu gömülecek şekilde dikin; çoğu birkaç haftada köklenir. Tohumdan da nar çıkar ama meyvesi ana ağaca benzemeyebilir.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description:
          "Köklü fidan güneşli bir yere dikilir, ilk yaz düzenli sulanır. Nar soğuk rüzgârdan korunan, güneye bakan duvar önlerini sever.",
      },
      {
        title: "Şekil verme",
        duration: "2.–3. yıl",
        description:
          "Nar doğal olarak dipten çok gövdeli bir çalı olur. 3–5 gövdeli çalı ya da tek gövdeli ağaç şekli seçin; dipten çıkan fazla sürgünleri her yıl temizleyin.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mayıs–Temmuz",
        description:
          "Turuncu-kırmızı çiçekler uzun süre açar. Nar kendine verimlidir; tek ağaç meyve tutar. Erkek çiçekler (vazo biçimli olmayanlar) meyve vermeden dökülür, bu normaldir.",
      },
      {
        title: "Meyve ve hasat",
        duration: "Çiçeklenmeden 5–7 ay",
        description:
          "Kabuk tam renk aldığında ve vurulunca metalik bir ses verdiğinde hasat edilir. Nar koparıldıktan sonra olgunlaşmaz; ağaçta fazla bekletilirse yağmurla çatlar.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Güneşli balkonda büyük saksıda iyi yetişir; bodur süs narı da küçük meyve verir.",
      tips: [
        "En az 30–50 litrelik saksı kullanın; nar kök sıkışmasına dayanıklıdır.",
        "Bodur nar (Punica granatum 'Nana') küçük balkonlar için uygundur; meyveleri küçük ama yenebilir.",
        "Soğuk bölgelerde kışı serin ama donsuz bir yerde (merdiven boşluğu, kapalı balkon) geçirin; yaprak dökmesi normaldir.",
        "Meyve gelişirken toprağı eşit nemde tutun; aksi halde meyve çatlar.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak bölgelerde neredeyse bakımsız yetişir; çit olarak da kullanılabilir.",
      tips: [
        "Ağaçlar arası 4–5 m bırakın; çit için 1,5–2 m yeterlidir.",
        "Az gübre ister; fazla azot meyve yerine yaprak yaptırır.",
        "Kurak dönemde ayda 2–3 kez derin sulama yeterlidir.",
        "-12 °C'nin altındaki soğuklarda gövde zarar görebilir; genç ağaçları kışın sarın.",
      ],
    },
    calendar: {
      sicak: { plant: [11, 12, 1, 2, 3], harvest: [9, 10, 11], note: "Nar için ideal kuşak; Hicaz narı gibi iri çeşitler burada en iyi sonucu verir." },
      guneydogu: { plant: [11, 12, 2, 3], harvest: [9, 10, 11], note: "Uzun ve sıcak yaz nara çok uygundur; Siirt ve Şanlıurfa'nın narları bu yüzden ünlüdür." },
      iliman: { plant: [11, 2, 3], harvest: [10, 11], note: "Soğuk rüzgârdan korunan, güneye bakan bir köşe seçin." },
      karasal: { plant: [3, 4], harvest: [10], note: "Kış -12 °C'nin altına iniyorsa açıkta risklidir; saksıda yetiştirip kışı içeride geçirmek daha güvenlidir." },
      sert: { harvest: [], note: "Açıkta kışı geçiremez. Saksıda yetiştirip kışın donsuz bir yerde tutabilirsiniz ama yaz kısa olduğu için meyve olgunlaşmayabilir." },
    },
    problems: [
      {
        name: "Meyvede çatlama",
        solution: "Kuraklıktan sonra gelen yağmur ya da bol sulama sebep olur. Yaz boyu düzenli sulayın, olgun meyveyi bekletmeyin.",
      },
      {
        name: "Meyvenin içinde kurt (nar kurdu)",
        solution: "Kelebek, yumurtasını meyvenin taç kısmına bırakır. Meyve ceviz büyüklüğündeyken taç kısmını temizlemek ve feromon tuzak kullanmak zararı azaltır.",
      },
      {
        name: "Sürgün uçlarında yaprak biti",
        solution: "İlkbaharda genç sürgünlerde görülür. Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Meyvede güneş yanığı",
        solution: "Güneye bakan meyvelerde kahverengi, sert lekeler oluşur. Yaz budamasıyla meyveleri tamamen açıkta bırakmayın.",
      },
    ],
  },

  pear: {
    difficulty: "Orta",
    lifespan: "Çok yıllık ağaç (50 yıldan fazla yaşayabilir)",
    propagation: "Aşılı fidan (tohumdan yetiştirilmez)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Ayva anacında 3–4 yıl, armut anacında 6–8 yıl",
    sun: "Tam güneş; günde en az 6 saat",
    water: "İlk yıllarda düzenli; sonra kurak dönemlerde derin sulama",
    soil: "Derin, nemli ama su tutmayan; ağır topraklara elmadan daha dayanıklı",
    intro:
      "Armut, elmanın yakın akrabasıdır ve bakımı ona benzer; ama birkaç ilginç farkı vardır. En önemlisi: çoğu armut ağaçta değil, koparıldıktan sonra serinde bekleyerek olgunlaşır. Doğru anaç ve bir tozlayıcı ağaçla küçük bahçelerde bile bol ürün verir.",
    stages: [
      {
        title: "Anaç ve tozlayıcı",
        duration: "Dikimden önce",
        description:
          "Ayva anacına aşılı armutlar küçük kalır ve 3–4 yılda meyve verir; yabani armut (çöğür) anacı büyük, uzun ömürlü ve geç meyve veren ağaç yapar. Armut çeşitlerinin çoğu kendine verimsizdir; aynı dönemde çiçek açan ikinci bir çeşit gerekir.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description:
          "Fidan dinlenme döneminde, aşı noktası toprağın üstünde kalacak şekilde dikilir. Ayva anaçlı fidanlar kazığa bağlanır.",
      },
      {
        title: "Şekil budaması",
        duration: "2.–4. yıl",
        description:
          "Armut dik büyümeye eğilimlidir. Dalları ip ya da ağırlıkla yataya yakın açmak, meyve dalı oluşumunu hızlandırır.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mart–Nisan",
        description:
          "Armut elmadan önce çiçek açar; bu yüzden geç donlara daha açıktır. Arılar tozlanma için şarttır; çiçeklenme döneminde ilaçlama yapılmaz.",
      },
      {
        title: "Hasat ve olgunlaştırma",
        duration: "Temmuz–Ekim",
        description:
          "Yazlık armutlar ağaçta olgunlaşır. Kışlık armutlar (Deveci, Ankara gibi) meyve hafifçe kaldırıldığında daldan kolayca ayrılınca sertken toplanır ve serin bir yerde birkaç hafta bekletilerek yumuşar. Ağaçta bırakılan armut içten unlaşır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Ayva anaçlı bodur armutlar büyük saksıda yetişir; tozlayıcı ihtiyacına dikkat edin.",
      tips: [
        "En az 50–70 litrelik saksı ve ayva anaçlı (bodur) fidan seçin.",
        "Conference gibi kısmen kendine verimli çeşitler tek saksıda daha başarılıdır.",
        "Dar balkonlarda duvara yaslanan yelpaze (espalye) şekli yer kazandırır.",
        "Saksıyı kışın sarın ama içeri almayın; çiçek için soğuğa ihtiyacı vardır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede uzun ömürlü, verimli bir ağaçtır; ağır topraklara elmadan iyi dayanır.",
      tips: [
        "Bodur ağaçlar arası 3 m, güçlü anaçlılar arası 6–7 m bırakın.",
        "Yakında farklı bir armut çeşidi yoksa iki ağaç birden dikin.",
        "Yerde kalan yaprak ve meyveleri sonbaharda toplayın; hastalıklar orada kışlar.",
        "Ağır meyve yükünde dalları destekleyin; armut dalı kolay kırılır.",
      ],
    },
    calendar: {
      sicak: { plant: [11, 12, 1, 2], harvest: [7, 8, 9], note: "Ilık kışlarda soğuklama ihtiyacı düşük çeşitler seçin." },
      guneydogu: { plant: [11, 12, 2, 3], harvest: [8, 9, 10], note: "Yüksek ve serin kesimlerde daha kaliteli meyve verir." },
      iliman: { plant: [11, 12, 2, 3], harvest: [7, 8, 9, 10], note: "Yazlık çeşitler Temmuz'da, Deveci gibi kışlıklar Ekim'de toplanır." },
      karasal: { plant: [11, 3, 4], harvest: [8, 9, 10], note: "Çiçeklenme geç donlarla çakışabilir; don cebi olmayan yerlere dikin." },
      sert: { plant: [4, 5], harvest: [9, 10], note: "İlkbahar dikimini tercih edin; kışa dayanıklı, geç çiçek açan çeşitler seçin." },
    },
    problems: [
      {
        name: "Dal uçları yanmış gibi kararıyor (ateş yanıklığı)",
        solution: "Bakteriyel ve hızlı yayılan bir hastalıktır. Hastalıklı dalı sağlam kısmın 30 cm altından kesip yakın; her kesimden sonra makası alkolle silin.",
      },
      {
        name: "Yapraklarda yapışkanlık ve siyah is (armut psillidi)",
        solution: "Küçük emici böcekler bal özü salgılar. Kışın gövde ve dalları yazlık yağla, ilkbaharda arapsabunlu suyla temizleyin.",
      },
      {
        name: "Meyve ve yaprakta siyah lekeler (karaleke)",
        solution: "Dökülen yaprakları toplayın, taç içini havadar budayın.",
      },
      {
        name: "Meyvede kurt (içkurdu)",
        solution: "Feromon tuzak asın, dökülen kurtlu meyveleri toplayın.",
      },
    ],
  },

  orange: {
    difficulty: "Orta",
    lifespan: "Çok yıllık, her dem yeşil ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 3–4 yıl",
    sun: "Tam güneş; saksıdakiler kışın da aydınlık ister",
    water: "Düzenli ve derin; toprağın üst kısmı kuruyunca",
    soil: "Süzek, hafif asidik; kireçli toprakta demir eksikliği yaşar",
    intro:
      "Portakal sıcak seven, dona hassas bir narenciyedir: -3 °C bile genç ağaca zarar verebilir. Bu yüzden açıkta yalnızca Akdeniz ve güney Ege kıyılarında yetişir; geri kalan her yerde saksı narenciyesi olarak yetiştirilir. Kışı içeride doğru geçiren bir saksı portakalı yıllarca hem çiçek kokusu hem meyve verir.",
    stages: [
      {
        title: "Neden aşılı fidan?",
        duration: "Önemli not",
        description:
          "Portakal çekirdeğinden çıkan bitki güzel bir yeşil bitki olur ama meyveye geçmesi 7–10 yılı bulabilir. Fidanlıklarda satılan portakallar, hastalığa ve toprağa dayanıklı bir anaca aşılıdır ve birkaç yılda meyve verir.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar",
        description:
          "Narenciye donlar tamamen geçtikten sonra, ilkbaharda dikilir; sonbahar dikimi genç ağacı ilk kışta riske atar. Aşı noktası toprağın üstünde kalmalıdır.",
      },
      {
        title: "Büyüme ve besleme",
        duration: "Her yıl Mart–Eylül",
        description:
          "Narenciye bol besin ister. Büyüme döneminde narenciye gübresi verilir; yaprak damarları yeşil kalıp arası sararıyorsa demir eksikliğidir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mart–Mayıs",
        description:
          "Mis kokulu beyaz çiçekler açar; portakal kendine verimlidir, tek ağaç meyve tutar. Çiçek ve küçük meyvelerin bir kısmının dökülmesi doğaldır.",
      },
      {
        title: "Meyve olgunlaşması",
        duration: "Çiçekten 7–12 ay",
        description:
          "Meyve uzun sürede olgunlaşır; bazen ağaçta aynı anda hem çiçek hem geçen yılın meyvesi olur. Portakal ağaçta olgunlaşır ve aylarca dalda bekleyebilir; tadına bakarak toplayın.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Her bölgede saksıda yetişir; tek şart kışı donsuz ve aydınlık geçirmesidir.",
      tips: [
        "30–50 litrelik, altı delikli saksı ve narenciye toprağı kullanın.",
        "Kışı 5–12 °C arası serin ve aydınlık bir yerde (kapalı balkon, cam önü) geçirin; sıcak oda yaprak dökümüne yol açar.",
        "Yeni başlayanlar için kalamondin, kumkuat ya da Meyer limonu portakaldan daha kolaydır.",
        "Kireçli musluk suyu yerine mümkünse dinlendirilmiş ya da yağmur suyu verin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede açıkta yalnızca sıcak kıyı kuşağında yetişir.",
      tips: [
        "Ağaçlar arası 4–6 m bırakın.",
        "Rüzgâra kapalı, güneye bakan bir yer seçin; don beklenen gecelerde genç ağaçları örtün.",
        "Toprağı malçla örtün; narenciye kökleri yüzeye yakındır, çapalanmamalıdır.",
        "Sulamayı gövdeye değil taç izdüşümüne yapın.",
      ],
    },
    calendar: {
      sicak: { plant: [3, 4, 5], harvest: [11, 12, 1, 2, 3], note: "Washington gibi göbekli portakallar Kasım–Ocak, Valencia ilkbaharda olgunlaşır." },
      guneydogu: { harvest: [], note: "Kış donları narenciyeye zarar verir. Saksıda yetiştirip kışı donsuz, aydınlık bir yerde geçirin." },
      iliman: { harvest: [], note: "Açıkta risklidir. Saksıda yetiştirip kışı 5–12 °C'lik aydınlık bir yerde geçirin." },
      karasal: { harvest: [], note: "Yalnızca saksıda; Mayıs ortasından Ekim'e kadar balkonda, kışın içeride." },
      sert: { harvest: [], note: "Yalnızca saksıda; yaz kısa olduğu için ağacı mümkün olduğunca güneşli ve korunaklı tutun." },
    },
    problems: [
      {
        name: "Yapraklarda beyaz, pamuksu ya da kabuklu böcekler (koşnil, unlu bit)",
        solution: "Saksı narenciyesinin en yaygın sorunudur. Alkollü pamukla silin ya da arapsabunlu suyla yıkayın.",
      },
      {
        name: "Damarlar yeşil, yaprak arası sarı",
        solution: "Demir eksikliğidir; genellikle kireçli su ve topraktan kaynaklanır. Demir şelat verin, kireçsiz suyla sulayın.",
      },
      {
        name: "Kışın ani yaprak dökümü",
        solution: "Sıcak ve karanlık oda ya da aşırı sulama sebep olur. Daha serin ve aydınlık bir yere alın, sulamayı azaltın.",
      },
      {
        name: "Yapraklarda ince ağ ve solgunluk (kırmızı örümcek)",
        solution: "Kuru iç ortamda artar. Yaprakların altını düzenli yıkayın, ortam nemini artırın.",
      },
    ],
  },

  tangerine: {
    difficulty: "Orta",
    lifespan: "Çok yıllık, her dem yeşil ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 2–3 yıl",
    sun: "Tam güneş",
    water: "Düzenli ve derin; toprağın üst kısmı kuruyunca",
    soil: "Süzek, hafif asidik; kireçli toprakta demir eksikliği yaşar",
    intro:
      "Mandalina, narenciyenin soğuğa en dayanıklı olanlarındandır. Satsuma çeşitleri -7 °C'ye kadar dayanabildiği için Akdeniz kıyılarının yanında Doğu Karadeniz ve Marmara kıyılarının korunaklı köşelerinde de yetişir. Saksıda portakaldan daha kolay ve daha erken meyve verir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description:
          "Aşılı fidan alın; çekirdekten çıkan mandalina meyveye çok geç geçer. Soğuk bölgelerde Satsuma (Okitsu, Owari) gibi dayanıklı ve erkenci çeşitleri tercih edin.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar",
        description: "Donlar geçtikten sonra dikilir. Aşı noktası toprak seviyesinin üstünde kalmalıdır.",
      },
      {
        title: "Çiçeklenme",
        duration: "Nisan–Mayıs",
        description:
          "Kokulu çiçekler açar. Satsuma çekirdeksiz meyveyi tozlanmadan da verir; bazı çeşitler ise yakınındaki başka narenciyeden tozlanınca çekirdekli olur.",
      },
      {
        title: "Meyve tutumu ve seyreltme",
        duration: "Yaz",
        description:
          "Mandalina bir yıl çok, ertesi yıl az ürün vermeye (periyodisite) eğilimlidir. Çok yüklü yıllarda Temmuz'da meyvelerin bir kısmını almak dengeyi korur.",
      },
      {
        title: "Hasat",
        duration: "Ekim–Ocak",
        description:
          "Satsuma kabuğu hâlâ yeşilimsiyken bile tatlı olabilir; tadarak karar verin. Meyve, sapı makasla kesilerek toplanır; çekerek koparmak kabuğu yırtar.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Saksı narenciyesinin en kolaylarındandır; kışı donsuz ve aydınlık geçirmesi yeter.",
      tips: [
        "30–40 litrelik saksı yeterlidir; mandalina portakaldan daha küçük kalır.",
        "Kışı 5–12 °C arası, aydınlık bir yerde geçirin.",
        "Büyüme döneminde ayda bir narenciye gübresi verin.",
        "Kumkuat ve kalamondin de aynı bakımla balkonda bol meyve verir.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak kıyılarda ve dona dayanıklı çeşitlerle ılıman kıyılarda açıkta yetişir.",
      tips: [
        "Ağaçlar arası 3–5 m bırakın.",
        "Ilıman kuşakta güneye bakan, duvar ya da binayla soğuk rüzgârdan korunan bir yer seçin.",
        "Toprağı malçla örtün; kökler yüzeye yakındır.",
        "Sert soğuk beklenen gecelerde genç ağaçları örtü bezi ile sarın.",
      ],
    },
    calendar: {
      sicak: { plant: [3, 4, 5], harvest: [10, 11, 12, 1], note: "Satsuma Ekim'de, Klemantin ve geç çeşitler Aralık–Ocak'ta olgunlaşır." },
      guneydogu: { harvest: [], note: "Kış donları risklidir. Saksıda yetiştirip kışı donsuz bir yerde geçirin." },
      iliman: { plant: [4, 5], harvest: [10, 11, 12], note: "Yalnızca kıyıda ve dona dayanıklı Satsuma çeşitleriyle; Rize ve Artvin kıyıları bunun en iyi örneğidir. İç kesimlerde saksıda yetiştirin." },
      karasal: { harvest: [], note: "Yalnızca saksıda; kışın içeride serin ve aydınlık bir yerde." },
      sert: { harvest: [], note: "Yalnızca saksıda; yaz boyu güneşli ve korunaklı bir balkonda." },
    },
    problems: [
      {
        name: "Meyvede kurt (Akdeniz meyve sineği)",
        solution: "Olgunlaşan meyveye yumurta bırakır. Sinek tuzakları asın, dökülen meyveleri toplayıp imha edin.",
      },
      {
        name: "Yaprak altında beyaz uçuşan böcekler (beyaz sinek)",
        solution: "Sarı yapışkan tuzak ve arapsabunlu su ile kontrol edin.",
      },
      {
        name: "Kabuklu ya da pamuksu böcekler (koşnil, unlu bit)",
        solution: "Alkollü pamukla silin ya da yazlık yağla ilaçlayın.",
      },
      {
        name: "Yaprak sararması",
        solution: "Damar arası sarıysa demir eksikliğidir; demir şelat verin ve kireçsiz suyla sulayın.",
      },
    ],
  },

  watermelon: {
    difficulty: "Orta",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan ya da viyolde fide); üreticiler aşılı fide kullanır",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Tohumdan 80–100 gün",
    sun: "Tam güneş; günde 8 saat ve üzeri",
    water: "Derin ve düzenli; olgunlaşmaya yakın azaltılır",
    soil: "Kumlu-tınlı, sıcak, süzek (pH 6–7)",
    intro:
      "Karpuz sıcağı, güneşi ve geniş alanı sever. Bir bitki 2–3 m uzunluğunda kollar salar, bu yüzden en çok bahçede başarılı olur. Toprak ısınmadan ekilmez; ama sıcak bir yaz geçiren bahçede kendi yetiştirdiğiniz karpuzun tadı bambaşkadır.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "5–10 gün",
        description:
          "Tohum, toprak sıcaklığı 20 °C'yi geçince 2–3 cm derinliğe ekilir. Kısa yazlı bölgelerde içeride, saksılarda 3–4 hafta önceden fide hazırlanır.",
      },
      {
        title: "Fide ve dikim",
        duration: "3–4 hafta",
        description:
          "Karpuz kökü hassastır; fide, toprağı dağıtılmadan saksısından çıkarılıp dikilir. Dikimden sonra ilk günlerde güçlü güneşten korunur.",
      },
      {
        title: "Kol salma",
        duration: "Dikimden 3–5 hafta",
        description:
          "Bitki hızla yayılır. Ana kolun ucunu 5–6 yapraktan sonra almak yan kolları ve meyve sayısını artırır.",
      },
      {
        title: "Çiçek ve tozlanma",
        duration: "Yaz başı",
        description:
          "Erkek ve dişi çiçekler ayrıdır; dişi çiçeğin altında minik bir karpuz vardır. Tozlanma için arı şarttır; arı yoksa sabah erken saatte erkek çiçeğin tozunu fırçayla dişi çiçeğe sürün.",
      },
      {
        title: "Meyve gelişimi",
        duration: "Tozlanmadan 30–45 gün",
        description:
          "Her bitkide 2–3 meyve bırakmak irilik ve tadı artırır. Meyvenin altına tahta ya da saman koymak çürümeyi önler.",
      },
      {
        title: "Hasat",
        duration: "Yaz ortası–sonu",
        description:
          "Meyvenin sapına en yakın kıvrık bıyık kurur, toprağa değen alt kısmı kremsi sarıya döner ve tıklanınca tok, boş bir ses verir. Karpuz koparıldıktan sonra tatlanmaz.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: çok yer ve güneş ister. Mini karpuz çeşitleriyle büyük saksıda deneme yapılabilir.",
      tips: [
        "Denemek isterseniz Sugar Baby gibi küçük meyveli bir çeşit ve en az 40 litrelik saksı seçin.",
        "Kolları bir kafes ya da fileye yukarı doğru sardırın; meyveleri file torbayla taşıyın.",
        "Balkonda arı az olur; çiçekleri elle tozlayın.",
        "Bitki başına tek meyve bırakın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak ve güneşli bir bahçede, geniş alanda en iyi sonucu verir.",
      tips: [
        "Sıra arası 2 m, bitki arası 1 m bırakın.",
        "Siyah malç örtüsü toprağı ısıtır ve olgunlaşmayı hızlandırır; özellikle serin bölgelerde fark yaratır.",
        "Meyveler büyürken düzenli sulayın; hasattan 1–2 hafta önce sulamayı azaltmak tadı yoğunlaştırır.",
        "Aynı yere üst üste karpuz, kavun, kabak ya da hıyar dikmeyin.",
      ],
    },
    calendar: {
      sicak: { sow: [2, 3], plant: [3, 4], harvest: [6, 7, 8] },
      guneydogu: { sow: [3], plant: [4], harvest: [6, 7, 8, 9], note: "Uzun ve sıcak yaz karpuza çok uygundur; Diyarbakır karpuzu bu kuşağın ünlü örneğidir." },
      iliman: { sow: [3, 4], plant: [5], harvest: [7, 8, 9] },
      karasal: { sow: [4], plant: [5, 6], harvest: [8, 9], note: "Fideyi içeride hazırlayın; toprak ısınmadan dikmeyin." },
      sert: { sow: [5], plant: [6], harvest: [8, 9], note: "Zor: erkenci ve küçük meyveli çeşitler, siyah malç ve mümkünse tünel örtüsü kullanın." },
    },
    problems: [
      {
        name: "Bitkinin bir anda solması (fusaryum solgunluğu)",
        solution: "Toprak kaynaklı bir mantardır. Aynı yere yıllarca karpuz dikmeyin; aşılı fide kullanmak en etkili çözümdür.",
      },
      {
        name: "Yapraklarda beyaz tabaka (külleme)",
        solution: "Yaz ortasında çıkar. Bitkileri sık dikmeyin, hastalıklı yaprakları temizleyin.",
      },
      {
        name: "Çiçek açıyor ama meyve tutmuyor",
        solution: "Tozlanma eksiktir ya da ilk açanlar yalnızca erkek çiçektir. Sabah saatlerinde elle tozlayın.",
      },
      {
        name: "Yaprak altında yaprak biti",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin; uğur böceklerini koruyun.",
      },
    ],
  },

  pepper: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık (sıcak iklimde ve saksıda birkaç yıl yaşayabilir)",
    propagation: "Tohumdan fide ya da hazır fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 60–90 gün",
    sun: "Günde en az 6–8 saat doğrudan güneş",
    water: "Düzenli; toprak kurumadan ama çamurlaşmadan",
    soil: "Organik maddesi bol, süzek (pH 6–7)",
    intro:
      "Biber, domatesin yakın akrabasıdır ve bakımı ona benzer; ama sıcağa daha da düşkündür ve daha yavaş büyür. Sivri, çarliston, dolmalık ya da acı: hepsi balkonda saksıda bol ürün verir. Sık hasat edildikçe yeni çiçek açmaya devam eder.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "10–20 gün",
        description:
          "Biber tohumu yavaş ve sıcakta çimlenir: 25–30 °C idealdir. Viyolde 0,5 cm derine ekilir; kalorifer üstü gibi ılık bir yer çimlenmeyi hızlandırır.",
      },
      {
        title: "Fide dönemi",
        duration: "8–10 hafta",
        description:
          "Fideler domatesten daha yavaş büyür; bu yüzden tohum daha erken ekilir. Dikimden önce bir hafta dış havaya alıştırılır.",
      },
      {
        title: "Dikim",
        duration: "1–2 hafta kök tutma",
        description:
          "Geceler 12–15 °C'nin üstüne çıkınca dikilir; soğuk toprakta biber haftalarca büyümeden bekler. Domatesin aksine derine gömülmez, saksıdaki seviyesinde dikilir.",
      },
      {
        title: "Çiçeklenme ve meyve tutumu",
        duration: "Dikimden 3–6 hafta",
        description:
          "Biber kendine tozlanır. Gece 15 °C'nin altı ya da gündüz 32 °C'nin üstü çiçek dökümüne yol açar; çok sıcak günlerde hafif gölge yardımcı olur.",
      },
      {
        title: "Hasat",
        duration: "Yaz boyunca",
        description:
          "Biber yeşilken de, kırmızı ya da sarıya döndüğünde de toplanabilir; renk dönünce daha tatlı ve vitamin yönünden zengin olur. Makasla kesin; çekince dal kırılır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Güneşli balkonda saksıda en kolay yetişen sebzelerdendir.",
      tips: [
        "Bitki başına 10–15 litrelik saksı yeterlidir.",
        "Meyve yüküyle devrilmemesi için bir destek çubuğuna bağlayın.",
        "Sonbaharda saksıyı içeri, aydınlık serin bir yere alıp budarsanız ertesi yıl daha erken ürün verir.",
        "Süs biberi ve küçük acı biberler pencere önünde bile yetişir.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede sıcak ve rüzgârdan korunan bir köşede bol verir.",
      tips: [
        "Sıra arası 60–70 cm, bitki arası 40–50 cm bırakın.",
        "Domates, patlıcan ve patatesle aynı aileden olduğu için aynı yere üst üste dikmeyin.",
        "Malç toprağı nemli ve ılık tutar; biber düzensiz sulamayı sevmez.",
        "Tatlı ve acı biberleri ayrı dikmek isteyenler bilsin: tozlanma bu yılın meyvesini değil, tohumunu etkiler.",
      ],
    },
    calendar: {
      sicak: { sow: [12, 1], plant: [3, 4], harvest: [6, 7, 8, 9, 10] },
      guneydogu: { sow: [1, 2], plant: [4], harvest: [6, 7, 8, 9, 10], note: "İsot ve Maraş biberi bu kuşağın ünlü ürünleridir; yaz sıcağında düzenli sulama şart." },
      iliman: { sow: [2, 3], plant: [5], harvest: [7, 8, 9, 10] },
      karasal: { sow: [3], plant: [5, 6], harvest: [7, 8, 9], note: "Mayıs sonundan önce dikmeyin; soğuk geceler büyümeyi durdurur." },
      sert: { sow: [3, 4], plant: [6], harvest: [8, 9], note: "Örtü altında ya da güneye bakan duvar önünde yetiştirin." },
    },
    problems: [
      {
        name: "Yaprak altlarında yaprak biti",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Meyvenin ucunda kararma (çiçek burnu çürüklüğü)",
        solution: "Düzensiz sulamadan kaynaklanır; toprağı eşit nemde tutun.",
      },
      {
        name: "Yapraklarda solgunluk ve ince ağlar (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada artar. Yaprak altlarını yıkayın.",
      },
      {
        name: "Meyvede beyaz, kağıt gibi lekeler (güneş yanığı)",
        solution: "Yaprakları seyrek bitkilerde olur. Yaprakları budamayın, en sıcak saatlerde gölgeleyin.",
      },
    ],
  },

  spinach: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık, serin mevsim sebzesi",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 40–50 gün",
    sun: "Güneş ya da yarı gölge",
    water: "Düzenli; toprak hep hafif nemli",
    soil: "Azotça zengin, nemli, süzek (pH 6,5–7,5)",
    intro:
      "Ispanak serinliği seven, hızlı büyüyen bir yaprak sebzesidir. Dona dayanıklıdır ama sıcakta ve uzun günlerde hemen tohuma kaçar. Bu yüzden sıcak kıyılarda kış, soğuk bölgelerde ilkbahar ve sonbahar sebzesidir.",
    stages: [
      {
        title: "Tohum",
        duration: "7–14 gün çimlenme",
        description:
          "Tohumlar doğrudan toprağa, 1–2 cm derinliğe sıra halinde ekilir. 5–20 °C'de iyi çimlenir; 25 °C'nin üstünde çimlenme düşer.",
      },
      {
        title: "Seyreltme",
        duration: "2–3 hafta",
        description:
          "İlk gerçek yapraklar çıkınca bitkiler 8–10 cm aralıkla seyreltilir. Koparılan genç bitkiler salatada yenebilir.",
      },
      {
        title: "Yaprak dönemi",
        duration: "4–6 hafta",
        description: "Bitki rozet şeklinde yaprak verir. Azotlu gübre ve düzenli su yaprakları iri ve yumuşak yapar.",
      },
      {
        title: "Hasat",
        duration: "Ekimden 40–50 gün",
        description:
          "Ya dış yapraklar tek tek koparılır (bitki yeni yaprak verir) ya da bitki dipten kesilir. Sabah serininde hasat edilen yaprak daha uzun dayanır.",
      },
      {
        title: "Tohuma kaçma",
        duration: "Sıcak ve uzun günlerde",
        description:
          "Günler uzayıp hava ısınınca bitki ortadan sap verir, yapraklar küçülür ve acılaşır. Bu, hasadın sona erdiği işarettir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkon kutusunda kolayca yetişir; kışın balkonda yetiştirilebilecek en iyi sebzelerdendir.",
      tips: [
        "15–20 cm derin, geniş bir balkon kutusu yeterlidir.",
        "Yarı gölgeye dayanır; kuzey ve doğu balkonlarında da olur.",
        "2–3 haftada bir yeni sıra ekerseniz sürekli taze yaprak elde edersiniz.",
        "Yazın balkonda ekmeyin; hemen tohuma kaçar.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede serin aylarda kademeli ekimle uzun süre hasat verir.",
      tips: [
        "Sıra arası 25–30 cm, bitki arası 8–10 cm bırakın.",
        "Tohumu bir gece suda bekletmek çimlenmeyi hızlandırır.",
        "Sonbaharda ekilen ıspanak kışı geçirip ilkbaharda yeniden yaprak verir.",
        "Pancar ve pazıyla aynı aileden olduğu için aynı yere üst üste ekmeyin.",
      ],
    },
    calendar: {
      sicak: { sow: [10, 11, 12, 1, 2], harvest: [11, 12, 1, 2, 3, 4], note: "Kış sebzesidir; yazın ekilmez." },
      guneydogu: { sow: [10, 11, 2], harvest: [12, 1, 2, 3, 4] },
      iliman: { sow: [3, 4, 9, 10], harvest: [4, 5, 6, 10, 11, 12], note: "Sonbahar ekimi kışı geçirir ve ilkbaharda yeniden verir." },
      karasal: { sow: [3, 4, 8, 9], harvest: [5, 6, 10, 11], note: "Yaz ortası ekimi tohuma kaçar; Ağustos sonunu bekleyin." },
      sert: { sow: [5, 6, 7], harvest: [6, 7, 8, 9], note: "Serin yaz ıspanağa uygundur; 2–3 haftada bir ekerek yaz boyu hasat edin." },
    },
    problems: [
      {
        name: "Yaprak altında gri-mor küf (mildiyö)",
        solution: "Serin ve nemli havada çıkar. Sık ekmeyin, akşam sulamasından kaçının.",
      },
      {
        name: "Yapraklarda beyaz tüneller (yaprak galeri sineği)",
        solution: "Zarar gören yaprakları toplayın; tül örtü sineği uzak tutar.",
      },
      {
        name: "Erken tohuma kaçma",
        solution: "Geç ekim ve sıcaktan kaynaklanır. Ekim takvimine uyun, yazın gölgeli yer seçin.",
      },
      {
        name: "Yaprak biti",
        solution: "Tazyikli suyla yıkayın; yoğunsa arapsabunlu su kullanın.",
      },
    ],
  },

  leek: {
    difficulty: "Orta",
    lifespan: "İki yıllık, sebze olarak tek sezon yetiştirilir",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 100–150 gün",
    sun: "Tam güneş ya da hafif gölge",
    water: "Düzenli; uzun süre kuraklıkta kalmamalı",
    soil: "Derin, organik maddesi bol, nemli (pH 6–7,5)",
    intro:
      "Pırasa sabır isteyen ama zahmetsiz bir kış sebzesidir. Uzun bir yetişme süresi vardır; buna karşılık dona çok dayanıklıdır ve kış boyunca toprakta bekleyerek ihtiyaç oldukça hasat edilir. Beyaz ve uzun gövde elde etmenin sırrı derin dikim ve boğaz doldurmadır.",
    stages: [
      {
        title: "Tohum",
        duration: "10–14 gün çimlenme",
        description: "Tohumlar fidelik ya da viyollere sık ekilir. Çimlenen fideler ot gibi incedir.",
      },
      {
        title: "Fide dönemi",
        duration: "8–10 hafta",
        description: "Fideler kurşun kalem kalınlığına ve 15–20 cm boya geldiğinde dikime hazırdır.",
      },
      {
        title: "Dikim",
        duration: "1–2 hafta kök tutma",
        description:
          "Geleneksel yöntemde kökler ve yaprak uçları üçte bir oranında kısaltılır, fideler 15–20 cm derin çukurlara tek tek bırakılır ve çukura yalnızca su doldurulur. Toprak zamanla kendiliğinden dolar.",
      },
      {
        title: "Boğaz doldurma",
        duration: "Yaz sonu–sonbahar",
        description:
          "Bitki büyüdükçe gövdenin dibine toprak çekilir. Işık görmeyen kısım beyaz ve yumuşak kalır; beyaz gövde böylece uzar.",
      },
      {
        title: "Hasat",
        duration: "Sonbahar–kış",
        description:
          "Gövde 2–3 cm kalınlığa gelince hasat başlar. Pırasa toprakta bekleyebildiği için kış boyunca gerektikçe sökülür.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Derin bir saksıda yetişir ama uzun süre yer kaplar; ince pırasa elde edilir.",
      tips: [
        "En az 30 cm derin saksı kullanın.",
        "Bitkiler arası 10 cm yeterlidir; genç ve ince pırasa olarak erken hasat edebilirsiniz.",
        "Boğaz doldurmak yerine gövdeye karton rulo geçirerek beyaz kısmı uzatabilirsiniz.",
        "Kışın balkonda kalabilir; dona dayanıklıdır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kış sebzesi olarak en verimli şekilde yetişir.",
      tips: [
        "Sıra arası 40–50 cm, sıra üzeri 10–15 cm bırakın.",
        "Boğaz doldurma için sıralar arasında yeterli toprak bırakın.",
        "Soğan, sarımsak ve pırasayı aynı yere üst üste dikmeyin.",
        "Organik gübreyle zenginleştirilmiş toprak gövdeyi kalınlaştırır.",
      ],
    },
    calendar: {
      sicak: { sow: [6, 7], plant: [8, 9], harvest: [11, 12, 1, 2, 3] },
      guneydogu: { sow: [6, 7], plant: [8, 9], harvest: [11, 12, 1, 2, 3] },
      iliman: { sow: [3, 4, 5], plant: [6, 7], harvest: [10, 11, 12, 1, 2], note: "Kış boyunca toprakta bekletilip gerektikçe sökülebilir." },
      karasal: { sow: [3, 4], plant: [5, 6], harvest: [9, 10, 11], note: "Toprak donmadan hasat edin ya da boğazı toprakla doldurup üstünü samanla örtün." },
      sert: { sow: [4], plant: [6], harvest: [9, 10], note: "Fideyi içeride erken hazırlayın; yetişme mevsimi kısa." },
    },
    problems: [
      {
        name: "Yapraklarda tüneller ve çürüme (pırasa güvesi)",
        solution: "İnce tül örtü ile bitkileri kapatın; zarar gören yaprakları kesip uzaklaştırın.",
      },
      {
        name: "Yapraklarda gümüşi lekeler (trips)",
        solution: "Sıcak ve kuru havada artar. Düzenli sulama ve mavi yapışkan tuzaklar yardımcı olur.",
      },
      {
        name: "Yapraklarda turuncu kabarcıklar (pas)",
        solution: "Aşırı azotlu gübreden kaçının, ekim nöbeti uygulayın, hastalıklı yaprakları uzaklaştırın.",
      },
    ],
  },

  artichoke: {
    difficulty: "Orta",
    lifespan: "Çok yıllık (4–6 yıl verimli)",
    propagation: "Dip sürgünü ya da kök parçası (kütük); tohumdan da yetişir",
    plantLabel: "Sürgün/fide dikimi",
    timeToHarvest: "Yaz sonu dikilen sürgün ertesi ilkbahar",
    sun: "Tam güneş",
    water: "Büyüme döneminde düzenli; yaz dinlenmesinde az",
    soil: "Derin, süzek, organik maddesi bol; su tutan toprakta kökü çürür",
    intro:
      "Enginar, aslında açmamış bir çiçek tomurcuğudur ve devedikeni akrabası olan iri, gümüşi yapraklı çok yıllık bir bitkiden toplanır. Türkiye'de İzmir, Aydın ve Bursa çevresinde yaygındır. Ilık kışları sever; bir kez kurulduğunda yıllarca ilkbahar hasadı verir.",
    stages: [
      {
        title: "Sürgün ya da kütük seçimi",
        duration: "Dikimden önce",
        description:
          "Verimli bir ana bitkinin dibinden çıkan, kendi kökü olan sürgünler ayrılarak dikilir. Tohumdan yetiştirmek mümkündür ama bitkiler birbirinden farklı çıkar ve ilk yıl verim düşüktür.",
      },
      {
        title: "Dikim",
        duration: "Yaz sonu",
        description: "Sürgünler toprağın serinlemeye başladığı yaz sonunda dikilir ve ilk haftalarda düzenli sulanır.",
      },
      {
        title: "Yaprak dönemi",
        duration: "Sonbahar–kış",
        description:
          "Bitki büyük, gümüşi yapraklardan bir rozet oluşturur. Bu dönemde güçlü kök ve yaprak gelecek ilkbaharın hasadını belirler.",
      },
      {
        title: "Tabla oluşumu ve hasat",
        duration: "İlkbahar",
        description:
          "Ortadan çıkan saplarda tomurcuklar (tablalar) oluşur. Pullar sıkı ve kapalıyken sapıyla birlikte kesilir; açılmaya başlayan tabla serleşir ve sonunda mor bir çiçeğe dönüşür.",
      },
      {
        title: "Yaz dinlenmesi ve yenileme",
        duration: "Yaz",
        description:
          "Hasattan sonra yapraklar sararır; bitki dipten kesilir ve yaz sonuna kadar az sulanarak dinlendirilir. Bitkiler 4–6 yılda bir, dip sürgünleriyle yenilenir.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: bitki 1–1,5 m çapa ulaşır. Çok büyük bir saksıda (60 litre ve üstü) deneme yapılabilir ama verim düşüktür.",
      tips: [
        "Denemek isterseniz en az 60 litrelik derin bir saksı kullanın.",
        "Süzek toprak şarttır; saksı dibine çakıl serin.",
        "Gösterişli yaprakları ve açtırılırsa mor çiçeğiyle süs bitkisi olarak da değerlendirilebilir.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Ilık kışlı bölgelerde bahçede yıllarca verim veren gösterişli bir bitkidir.",
      tips: [
        "Bitkiler arası 1–1,5 m bırakın.",
        "Su tutan, ağır topraklarda yükseltilmiş yatak hazırlayın.",
        "Kış soğuklarında bitkinin dibini saman ya da kuru yaprakla örtün.",
        "Her bitkiden yılda 6–10 tabla beklenebilir; 3–4 bitki bir aile için yeterlidir.",
      ],
    },
    calendar: {
      sicak: { plant: [8, 9, 10], harvest: [2, 3, 4, 5], note: "Enginar için en uygun kuşak; hasat Şubat'ta başlayabilir." },
      guneydogu: { plant: [9, 10], harvest: [3, 4, 5], note: "Yazın aşırı sıcakta bitki dinlenmeye girer; bu normaldir." },
      iliman: { plant: [3, 8, 9], harvest: [4, 5, 6], note: "Kışın bitkinin dibini malçla koruyun." },
      karasal: { plant: [4, 5], harvest: [7, 8], note: "Sert kış kökü öldürebilir. Kalın malçla korumayı deneyin ya da her yıl ilkbaharda fideyle tek yıllık yetiştirin; ilk yıl verim düşüktür." },
      sert: { harvest: [], note: "Açıkta kışı geçiremez; önerilmez." },
    },
    problems: [
      {
        name: "Sap ve tabla altında siyah yaprak biti",
        solution: "İlkbaharda yoğunlaşır. Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Yapraklarda oyuklar (salyangoz ve sümüklü böcek)",
        solution: "Özellikle genç bitkilerde zararlıdır. Akşam elle toplayın, bira tuzağı kullanın.",
      },
      {
        name: "Bitkinin solup çökmesi (kök çürüklüğü)",
        solution: "Su tutan toprak ve yaz dinlenmesinde fazla sulama sebep olur. Süzek toprak hazırlayın.",
      },
    ],
  },

  zucchini: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa ya da fide)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 45–60 gün",
    sun: "Tam güneş",
    water: "Bol ve düzenli; yaprakları ıslatmadan dipten",
    soil: "Organik maddesi çok bol, nemli, süzek",
    intro:
      "Kabak, bahçenin en cömert sebzesidir: tek bir bitki yaz boyunca düzinelerce kabak verir. Hızlı büyür, tohumdan kolay çıkar ve yeni başlayanlara bile güven verir. Bonus olarak çiçekleri de dolması yapılarak yenir.",
    stages: [
      {
        title: "Tohum",
        duration: "5–10 gün çimlenme",
        description:
          "Toprak 15 °C'yi geçince 2–3 cm derinliğe, her ocağa 2–3 tohum ekilir; çıkanlardan en güçlüsü bırakılır. Kısa yazlı bölgelerde içeride saksıda fide hazırlanabilir.",
      },
      {
        title: "Büyüme",
        duration: "3–5 hafta",
        description: "Bitki iri yapraklarla hızla büyür. Bu dönemde bol su ve organik gübre ister.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ekimden 5–7 hafta",
        description:
          "Önce yalnızca erkek çiçekler açar, bir süre sonra dişiler gelir. Dişi çiçeğin dibinde minik bir kabak bulunur; erkeklerin ise ince bir sapı vardır.",
      },
      {
        title: "Tozlanma",
        duration: "Sabah saatleri",
        description:
          "Çiçekler yalnızca sabah açıktır. Arılar yoksa erkek çiçeği koparıp tozunu dişi çiçeğin ortasına sürün; tozlanmayan kabaklar küçükken sararıp çürür.",
      },
      {
        title: "Hasat",
        duration: "Yaz boyunca",
        description:
          "Kabaklar 15–20 cm'deyken, iki günde bir toplanır. Kaçırılan kabak çabucak dev boyuta ulaşır ve bitkinin yeni meyve vermesini yavaşlatır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur (çalı tipi) çeşitlerle büyük saksıda balkonda yetişir.",
      tips: [
        "Bitki başına en az 40 litrelik saksı kullanın.",
        "Tek bitki bile bir hane için yeterli ürün verir.",
        "Balkonda arı az olacağı için sabahları elle tozlayın.",
        "Sıcak günlerde her gün sulayın; saksıdaki kabak çok su içer.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede çok verimlidir; 2–3 bitki bir aile için yeter de artar.",
      tips: [
        "Bitkiler arası 80–100 cm bırakın.",
        "Dipten sulayın; ıslak yapraklar külleme hastalığını artırır.",
        "Ekim öncesi toprağa bol yanmış gübre ya da kompost karıştırın.",
        "Hıyar, kavun ve karpuzla aynı aileden olduğu için aynı yere üst üste ekmeyin.",
      ],
    },
    calendar: {
      sicak: { sow: [3, 4, 5, 8], harvest: [5, 6, 7, 8, 9, 10], note: "Ağustos'taki ikinci ekim sonbahar ürünü verir." },
      guneydogu: { sow: [3, 4, 8], harvest: [5, 6, 7, 8, 9, 10] },
      iliman: { sow: [4, 5, 6], harvest: [6, 7, 8, 9, 10] },
      karasal: { sow: [5, 6], harvest: [7, 8, 9], note: "Tohumu Mayıs ortasından önce toprağa ekmeyin." },
      sert: { sow: [5, 6], harvest: [8, 9], note: "Mayıs'ta içeride saksıya ekip Haziran'da dışarı dikmek hasadı öne çeker." },
    },
    problems: [
      {
        name: "Yapraklarda beyaz tabaka (külleme)",
        solution: "Yaz sonunda neredeyse kaçınılmazdır. Alt yaprakları temizleyin, dipten sulayın, bitkileri sık dikmeyin.",
      },
      {
        name: "Kabakların ucu küçükken sararıp çürüyor",
        solution: "Tozlanma yetersizdir. Sabahları elle tozlayın.",
      },
      {
        name: "Yapraklarda sarı-yeşil mozaik ve şekil bozukluğu (virüs)",
        solution: "Yaprak biti taşır ve tedavisi yoktur. Hastalıklı bitkiyi sökün, yaprak bitini kontrol altında tutun.",
      },
      {
        name: "Yaprak altında beyaz sinek ve yaprak biti",
        solution: "Sarı yapışkan tuzak ve arapsabunlu su kullanın.",
      },
    ],
  },

  broccoli: {
    difficulty: "Orta",
    lifespan: "Tek yıllık, serin mevsim sebzesi",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 60–90 gün",
    sun: "Tam güneş ya da hafif gölge",
    water: "Düzenli; baş oluşurken kuraklık çekmemeli",
    soil: "Azotça zengin, nemli, süzek (pH 6–7,5)",
    intro:
      "Brokoli serinliği seven bir lahana akrabasıdır. Sıcakta hızla çiçeğe kaçtığı için sıcak bölgelerde kış, serin bölgelerde ilkbahar ve yaz sonu sebzesidir. Ana baş kesildikten sonra yanlardan çıkan küçük başlarla haftalarca ürün vermeye devam eder.",
    stages: [
      {
        title: "Tohum",
        duration: "5–10 gün çimlenme",
        description: "Tohumlar viyol ya da fideliğe 1 cm derinliğe ekilir; 18–25 °C'de hızla çimlenir.",
      },
      {
        title: "Fide dönemi",
        duration: "4–6 hafta",
        description: "Fide 4–5 gerçek yaprağa ulaşınca dikime hazırdır.",
      },
      {
        title: "Dikim ve yaprak büyümesi",
        duration: "4–8 hafta",
        description:
          "Fideler saksıdaki seviyesinden biraz derine dikilir. Bitki önce güçlü yapraklar yapar; azotlu gübre bu dönemde verilir.",
      },
      {
        title: "Baş oluşumu",
        duration: "2–3 hafta",
        description: "Bitkinin ortasında sıkı, yeşil tomurcuklardan bir baş belirir. Bu dönemde kuraklık ve sıcak, başı gevşetir.",
      },
      {
        title: "Hasat ve yan sürgünler",
        duration: "Birkaç hafta",
        description:
          "Baş sıkı ve koyu yeşilken, sarı çiçekler görünmeden 10–15 cm sapıyla kesilir. Ardından yaprak koltuklarından küçük yan başlar çıkar ve haftalarca hasat edilebilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksıda balkonda yetişir; serin mevsimde daha başarılıdır.",
      tips: [
        "Bitki başına 20–30 litrelik saksı kullanın.",
        "Filiz brokoli ve küçük başlı çeşitler balkonda daha verimlidir.",
        "Lahana kelebeğine karşı saksıyı ince tülle örtün.",
        "Toprağı hiç kurutmayın; kuraklık başı küçültür.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede serin aylarda verimli bir sebzedir.",
      tips: [
        "Sıra arası 50–60 cm, bitki arası 40–50 cm bırakın.",
        "Lahana, karnabahar ve turp gibi akrabalarıyla aynı yere üst üste dikmeyin.",
        "Tül örtü, lahana kelebeği ve pire böceğine karşı en etkili korumadır.",
        "Malç toprağı serin ve nemli tutar.",
      ],
    },
    calendar: {
      sicak: { sow: [8, 9], plant: [9, 10], harvest: [11, 12, 1, 2, 3], note: "Kış sebzesidir; sıcakta baş oluşturmaz." },
      guneydogu: { sow: [8, 9], plant: [9, 10], harvest: [11, 12, 1, 2] },
      iliman: { sow: [2, 3, 7, 8], plant: [3, 4, 8, 9], harvest: [5, 6, 10, 11, 12], note: "Sonbahar yetiştiriciliği daha kolaydır; ilkbahar ekimini sıcak bastırmadan hasat edin." },
      karasal: { sow: [3, 6], plant: [5, 7], harvest: [6, 7, 9, 10], note: "İlkbaharda fideyi içeride hazırlayın; Haziran ekimi sonbahar hasadı verir." },
      sert: { sow: [4, 5], plant: [5, 6], harvest: [7, 8, 9], note: "Serin yaz brokoliye çok uygundur." },
    },
    problems: [
      {
        name: "Yapraklarda delikler ve yeşil tırtıllar (lahana kelebeği)",
        solution: "Tül örtü kullanın; yaprak altlarındaki sarı yumurta kümelerini ve tırtılları elle toplayın.",
      },
      {
        name: "Yaprak altında gri, unlu koloniler (lahana unlu biti)",
        solution: "Tazyikli su ve arapsabunlu suyla temizleyin.",
      },
      {
        name: "Başın erkenden gevşeyip sarı çiçek açması",
        solution: "Sıcak ve kuraklık sebep olur. Ekim takvimine uyun, düzenli sulayın, baş sıkıyken hasat edin.",
      },
    ],
  },
};
