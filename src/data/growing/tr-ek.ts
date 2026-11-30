import type { GrowingGuide } from "@/types";

/** Sonradan eklenen ürünlerin yetiştirme rehberleri; src/lib/growing.ts içinde growingGuidesTr ile birleştirilir. */
export const growingGuidesTrEk: Record<string, GrowingGuide> = {
  apricot: {
    difficulty: "Orta",
    lifespan: "Çok yıllık ağaç",
    propagation: "Aşılı fidan (tohumdan yetiştirilmez)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 3–4 yıl",
    sun: "Tam güneş",
    water: "Kuraklığa dayanıklı; meyve gelişirken düzenli",
    soil: "Süzek, kireçli topraklara dayanıklı; su tutan toprağı sevmez",
    intro: "Kayısı kurak ve güneşli iklimleri sever; ağacı yetiştirmek zor değildir. Asıl zorluk, çok erken açan çiçeklerini geç donlardan korumaktır: Malatya'da bile bazı yıllar ürünün büyük kısmı bir don gecesinde kaybedilir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Çekirdekten çıkan kayısı ana ağaca benzemez; zerdali denen küçük meyveli ağaçlar çoğunlukla böyle oluşur. Aşılı fidan alın. Çoğu çeşit kendine verimlidir ama Malatya'nın Hacıhaliloğlu gibi çeşitleri tozlayıcı ister.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Fidan dinlenme döneminde, aşı noktası toprağın üstünde kalacak şekilde dikilir. Kayısı kökü suda kalırsa hızla ölür; süzek, hafif eğimli yerler seçin.",
      },
      {
        title: "Şekil budaması",
        duration: "2.–3. yıl",
        description: "Ortası açık, güneşi içeri alan bir taç oluşturulur. Kayısı budaması, hastalık girişini azaltmak için yaz sonunda yapılmalıdır.",
      },
      {
        title: "Çiçeklenme",
        duration: "Şubat–Mart",
        description: "Meyve ağaçlarının en erken açanlarındandır. Çiçek ve küçük meyveler -2 °C'de zarar görür; don beklenen gecelerde genç ağaçları örtmek ürünü kurtarabilir.",
      },
      {
        title: "Seyreltme ve hasat",
        duration: "Mayıs–Temmuz",
        description: "Çok meyve tuttuysa fındık büyüklüğündeyken meyveleri 8–10 cm aralıkla seyreltin. Kayısı ağaçta tam renk alınca toplanır; birkaç günde birçok meyve aynı anda olgunlaşır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur ve kompakt çeşitlerle büyük saksıda yetişebilir.",
      tips: [
        "En az 50 litrelik, drenajı iyi bir saksı ve kompakt/bodur bir çeşit seçin.",
        "Kendine verimli çeşit tercih edin; balkonda tozlayıcı bulmak zordur.",
        "Saksıdaki ağaç erken çiçek açabilir; don beklenen gecelerde içeri alın ya da örtün.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Kurak, güneşli bahçelerde az bakımla uzun yıllar verim verir.",
      tips: [
        "Ağaçlar arası 5–6 m bırakın.",
        "Bahçenin don cebi oluşturan en alçak noktasına dikmeyin; hafif eğimli, yüksek yerler daha güvenlidir.",
        "Az sulayın; fazla su zamk akmasına ve kök hastalıklarına yol açar.",
        "Kuzeye bakan yamaçlar çiçeklenmeyi birkaç gün geciktirerek don riskini azaltabilir.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [5, 6],
        note: "Mersin ve Antalya'nın erkenci kayısıları Mayıs'ta pazara çıkar; düşük soğuklamalı çeşitler seçin.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7],
        note: "Nemli kıyılarda mantar hastalıkları artar; havadar bir yer seçin.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [6, 7],
        note: "Malatya'nın da içinde olduğu, kayısı için en uygun kuşak. En büyük risk Mart–Nisan donlarıdır.",
      },
      sert: {
        plant: [4, 5],
        harvest: [7, 8],
        note: "Erken çiçeklenme nedeniyle geç donlar çoğu yıl ürünü alabilir; güneye bakan bir duvar önü seçin.",
      },
    },
    problems: [
      {
        name: "Çiçeklerin ve sürgün uçlarının kuruması (monilya)",
        solution: "Yağışlı çiçeklenme dönemlerinde görülür. Kuruyan dalları sağlam kısmından kesin, ağaçta kalan çürük meyveleri toplayın.",
      },
      {
        name: "Yapraklarda delikler, meyvede kırmızı çiller (çil hastalığı)",
        solution: "Sonbaharda yaprak dökümünde ve ilkbaharda tomurcuk kabarırken bakırlı ilaçla koruyun.",
      },
      {
        name: "Dallarda zamk akması ve kuruma",
        solution: "Su tutan toprak ve budama yaraları sebep olur. Budamayı kuru havada yapın, kesik yerlerini macunlayın.",
      },
      {
        name: "Don zararı",
        solution: "Çiçek ortası kararıyorsa don zarar vermiştir. Don gecelerinde örtü ve yağmurlama sulama koruma sağlar.",
      },
    ],
  },

  peach: {
    difficulty: "Orta",
    lifespan: "Çok yıllık ağaç (15–20 yıl verimli)",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 2–3 yıl",
    sun: "Tam güneş",
    water: "Düzenli; meyve büyürken bol",
    soil: "Süzek, kumlu-tınlı, hafif asidik–nötr",
    intro: "Şeftali hızlı büyüyen ve erken meyveye yatan bir ağaçtır; dikimden iki üç yıl sonra ilk ürün alınabilir. Karşılığında her yıl düzenli budama ve yaprak kıvırcıklığına karşı koruma ister.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Çekirdekten çıkan şeftali çoğu zaman meyve verir ama kalitesi ana ağaca benzemeyebilir; aşılı fidan daha güvenilirdir. Şeftali kendine verimlidir, tek ağaç yeter.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir; dikimden sonra fidan diz boyundan kesilerek dallanması sağlanır.",
      },
      {
        title: "Budama",
        duration: "Her yıl kış sonu",
        description: "Şeftali yalnızca bir önceki yıl büyüyen dallarda meyve verir. Bu yüzden her yıl dalların bir kısmı kısaltılarak yeni sürgün oluşması sağlanır; budanmayan ağaç birkaç yılda verimden düşer.",
      },
      {
        title: "Çiçeklenme ve seyreltme",
        duration: "Mart–Mayıs",
        description: "Pembe çiçekler erken açar. Meyveler ceviz büyüklüğündeyken 15–20 cm aralıkla seyreltilir; bu, iri ve tatlı meyve için şarttır.",
      },
      {
        title: "Hasat",
        duration: "Haziran–Eylül",
        description: "Sapa yakın zemin rengi yeşilden sarıya döndüğünde ve meyve kokmaya başladığında toplanır. Erkenci çeşitler Haziran'da, geççiler Eylül'de olgunlaşır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Genetik bodur şeftali çeşitleri büyük saksıda meyve verir.",
      tips: [
        "Bonanza gibi genetik bodur çeşitler 1,5 m civarında kalır; 40–50 litrelik saksı yeterlidir.",
        "Saksıyı yağmurdan korunan bir yere koymak yaprak kıvırcıklığını azaltır.",
        "Meyve tutumundan sonra seyreltmeyi atlamayın; saksıdaki ağaç fazla yükü taşıyamaz.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Güneşli bahçede hızlı büyür, erken ürün verir.",
      tips: [
        "Ağaçlar arası 4–5 m bırakın.",
        "Taç ortasını açık bırakan vazo (goble) şekli şeftali için idealdir.",
        "Yere düşen meyveleri toplayın; meyve sineği ve hastalıklar burada çoğalır.",
        "Sonbaharda yaprak dökümünden sonra bakırlı ilaç uygulaması kıvırcıklığı önler.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [5, 6, 7, 8],
        note: "Ilık kışlarda düşük soğuklamalı çeşitleri seçin.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7, 8],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7, 8, 9],
        note: "Bursa ve Çanakkale bu kuşağın önemli şeftali merkezleridir.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [7, 8, 9],
        note: "Erken çiçeklenme geç donlarla çakışabilir; don cebi olmayan yerlere dikin.",
      },
      sert: {
        plant: [4, 5],
        harvest: [8, 9],
        note: "Kış soğukları ve geç donlar risklidir; korunaklı, güneye bakan bir yer seçin.",
      },
    },
    problems: [
      {
        name: "Yaprakların kızarıp kabarması (yaprak kıvırcıklığı)",
        solution: "En yaygın şeftali hastalığıdır. Yaprak dökümünden sonra ve tomurcuklar kabarırken bakırlı ilaçla koruyun; çıktıktan sonra tedavisi zordur.",
      },
      {
        name: "Sürgün uçlarında solma ve meyvede kurt (şeftali güvesi)",
        solution: "Solan sürgün uçlarını kesip imha edin, feromon tuzak kullanın.",
      },
      {
        name: "Meyvede kahverengi çürüklük (monilya)",
        solution: "Çürüyen meyveleri ağaçtan ve yerden toplayın; seyreltme yaparak meyvelerin birbirine değmesini önleyin.",
      },
      {
        name: "Yaprak biti",
        solution: "İlkbaharda genç yapraklarda kıvrılma yapar. Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
    ],
  },

  plum: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 3–4 yıl",
    sun: "Tam güneş; yarı gölgeye de dayanır",
    water: "Orta; kurak dönemlerde derin sulama",
    soil: "Seçici değil; ağır topraklara da dayanır",
    intro: "Erik, meyve ağaçlarının en dayanıklı ve az bakım isteyenlerindendir. Soğuğa, ağır toprağa ve ihmale diğer çoğu meyveden iyi dayanır. Can erikten mürdüme kadar farklı çeşitlerle ilkbahardan sonbahara erik toplamak mümkündür.",
    stages: [
      {
        title: "Çeşit ve tozlayıcı seçimi",
        duration: "Dikimden önce",
        description: "Can erik ve Japon erikleri (Black Diamond, Santa Rosa) genellikle tozlayıcı ister. Stanley ve mürdüm gibi Avrupa erikleri çoğunlukla kendine verimlidir; tek ağaç için bunları tercih edin.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Fidan dinlenme döneminde dikilir. Kendi kökü üzerindeki erikler dipten sürgün verebilir; aşılı fidanlarda aşı noktasının altından çıkan sürgünleri temizleyin.",
      },
      {
        title: "Şekil budaması",
        duration: "2.–3. yıl",
        description: "Ortası açık bir taç oluşturulur. Erik, kiraz gibi kış budamasına hassastır; budamayı ilkbahar ya da yaz başında yapın.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mart–Nisan",
        description: "Beyaz çiçekler erken açar; arılar tozlanma için gereklidir.",
      },
      {
        title: "Hasat",
        duration: "Nisan–Eylül",
        description: "Can erik ekşi ve sertken, diğerleri tam renk alıp hafif yumuşadığında toplanır. Mürdüm gibi kurutmalık erikler ağaçta iyice olgunlaşınca toplanır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur anaçlı eriklerle büyük saksıda mümkündür.",
      tips: [
        "En az 50 litrelik saksı ve bodur anaç (ör. Pixy) üzerinde kendine verimli bir çeşit seçin.",
        "Meyve tutumu fazlaysa seyreltin; saksıdaki ağaç yorulur.",
        "Kışın saksıyı sarın ama ağacı içeri almayın; çiçek için soğuğa ihtiyacı vardır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede en zahmetsiz meyve ağaçlarından biridir.",
      tips: [
        "Ağaçlar arası 4–5 m bırakın.",
        "Tozlayıcı isteyen çeşitler için yakına farklı bir erik dikin; komşu bahçelerdeki erikler de iş görür.",
        "Ağır meyve yükünde dalları destekleyin.",
        "Dipten çıkan sürgünleri düzenli olarak kesin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [4, 5, 6, 7, 8],
        note: "Can erik Nisan'da başlar; ılık kışa uygun Japon erikleri tercih edin.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [5, 6, 7, 8],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [4, 5, 6, 7, 8, 9],
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [5, 6, 7, 8, 9],
        note: "Avrupa erikleri (mürdüm, papaz) soğuğa çok dayanıklıdır.",
      },
      sert: {
        plant: [4, 5],
        harvest: [7, 8, 9],
        note: "Kışa dayanıklı mürdüm tipi eriklerle başarılı olur.",
      },
    },
    problems: [
      {
        name: "Meyvede kurt (erik içkurdu)",
        solution: "Feromon tuzak asın, dökülen kurtlu meyveleri toplayıp imha edin.",
      },
      {
        name: "Meyvenin şişip içinin boş kalması (cep hastalığı)",
        solution: "Hastalıklı meyveleri toplayın; tomurcuk kabarırken bakırlı ilaçla koruyun.",
      },
      {
        name: "Yapraklarda beyaz unlu kümeler (unlu erik biti)",
        solution: "Arapsabunlu suyla yıkayın; uğur böceklerini koruyun.",
      },
      {
        name: "Meyvede kahverengi çürüklük (monilya)",
        solution: "Çürüyen meyveleri ağaçta bırakmayın; havadar budama yapın.",
      },
    ],
  },

  "sour-cherry": {
    difficulty: "Kolay",
    lifespan: "Çok yıllık küçük ağaç",
    propagation: "Aşılı fidan ya da dip sürgünü",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 3–4 yıl",
    sun: "Tam güneş; yarı gölgede de meyve verir",
    water: "Orta; olgunlaşmada düzenli",
    soil: "Süzek; kiraza göre daha seçici değil",
    intro: "Vişne, kirazdan çok daha kolay yetişir: soğuğa dayanıklıdır, küçük kalır ve çoğu çeşit tek başına meyve tutar. Karasal ve soğuk bölgelerde bile bahçenin en güvenilir meyve ağaçlarından biridir.",
    stages: [
      {
        title: "Fidan ya da sürgün",
        duration: "Dikimden önce",
        description: "Kendi kökü üzerindeki vişne ağaçları dipten sürgün verir; bu sürgünler köklüyse sökülüp yeni fidan olarak dikilebilir. Fidanlıktan alınan aşılı fidanlar daha erken ve düzenli ürün verir.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir. Vişne çoğunlukla kendine verimlidir; Kütahya ve Montmorency gibi çeşitler tek başına meyve tutar.",
      },
      {
        title: "Budama",
        duration: "Hasattan sonra",
        description: "Vişne bir yıllık dallarda meyve verir. Hasattan sonra yaşlı ve meyve vermiş dalların bir kısmını keserek yeni sürgün oluşmasını sağlayın.",
      },
      {
        title: "Çiçeklenme",
        duration: "Nisan",
        description: "Kirazdan biraz geç açar; bu da geç donlardan daha az etkilenmesini sağlar.",
      },
      {
        title: "Hasat",
        duration: "Haziran–Temmuz",
        description: "Meyve koyu kırmızıya dönüp tatlı-ekşi dengesine ulaşınca sapıyla toplanır. Vişne koparıldıktan sonra olgunlaşmaz.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Küçük kaldığı için büyük saksıda yetişebilir.",
      tips: [
        "En az 40–50 litrelik saksı kullanın.",
        "Kendine verimli bir çeşit seçin.",
        "Meyve olgunlaşırken kuş filesi gerin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Soğuk bölgelerde bile güvenilir bir bahçe ağacıdır.",
      tips: [
        "Ağaçlar arası 3–4 m yeterlidir.",
        "Dipten çıkan fazla sürgünleri temizleyin; aksi halde çalılaşır.",
        "Monilyaya karşı kuruyan sürgün uçlarını hemen kesin.",
        "Kuraklıkta derin sulayın; olgunlaşma döneminde su eksikliği meyveyi küçültür.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [5, 6],
        note: "Ilık kıyılarda soğuklama yetersiz kalabilir; serin, yüksek kesimler daha uygundur.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [6],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7],
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [6, 7],
        note: "Kütahya, Afyon ve Konya'nın ünlü vişneleri bu kuşaktadır.",
      },
      sert: {
        plant: [4, 5],
        harvest: [7, 8],
        note: "Soğuğa en dayanıklı sert çekirdekli meyvelerdendir.",
      },
    },
    problems: [
      {
        name: "Çiçek ve sürgün uçlarının kuruması (monilya)",
        solution: "Vişnenin en önemli hastalığıdır. Kuruyan dalları 15–20 cm sağlam kısımdan kesin; çiçeklenmede yağışlı havalarda ilaçlama gerekir.",
      },
      {
        name: "Meyvede kurt (kiraz sineği)",
        solution: "Meyveler renk almaya başlarken sarı yapışkan tuzak asın; dökülen meyveleri toplayın.",
      },
      {
        name: "Yaprakların sararıp erken dökülmesi (yaprak lekesi)",
        solution: "Dökülen yaprakları toplayıp imha edin; hasattan sonra koruyucu ilaçlama yapın.",
      },
      {
        name: "Kuşlar",
        solution: "Meyve renk almaya başlayınca ağacın üzerine file gerin.",
      },
    ],
  },

  fig: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık ağaç ya da büyük çalı",
    propagation: "Çelikle köklendirme (aşı gerekmez)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Köklü çelikten 2–3 yıl",
    sun: "Tam güneş; sıcağı çok sever",
    water: "Kuraklığa dayanıklı; meyve büyürken düzenli",
    soil: "Seçici değil; süzek, kireçli toprakları sever",
    intro: "İncir, evde yetiştirmesi en kolay meyve ağaçlarındandır: dal parçasından kolayca köklenir, kurağa ve fakir toprağa dayanır, budama ve ilaç neredeyse istemez. Tek zayıf noktası sert kış soğuklarıdır.",
    stages: [
      {
        title: "Çelikten fidan",
        duration: "Şubat–Mart",
        description: "Kış sonunda, bir yıllık dallardan 20–30 cm'lik çelikler kesilip nemli toprağa gömülür; çoğu birkaç haftada köklenir. Seçtiğiniz ağacın meyvesi aynen tekrarlanır.",
      },
      {
        title: "Tozlanma meselesi",
        duration: "Önemli not",
        description: "Aydın'ın Sarılop çeşidi gibi bazı incirler, ilek denen erkek incirdeki minik bir arı ile tozlanmadan meyve olgunlaştıramaz; üreticiler ağaçlara ilek dalı asar. Bahçe için Bursa Siyahı gibi tozlanma gerektirmeyen çeşitleri seçin.",
      },
      {
        title: "Dikim ve ilk yıllar",
        duration: "1.–2. yıl",
        description: "Sıcak, güneye bakan, rüzgârdan korunan bir yere dikin. İlk iki yıl düzenli sulayın, sonra kurak dönemler dışında az su yeterlidir.",
      },
      {
        title: "Meyve oluşumu",
        duration: "Yaz",
        description: "İncirin çiçekleri meyvenin içindedir, dışarıdan görünmez. Bazı çeşitler Haziran'da ilk ürünü (yazlık), Ağustos–Eylül'de ana ürünü verir.",
      },
      {
        title: "Hasat",
        duration: "Ağustos–Ekim",
        description: "Meyve yumuşayıp boynu hafifçe sarktığında, sapından süt gelmeden kopuyorsa olgundur. İncir koparıldıktan sonra olgunlaşmaz.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Saksıda iyi yetişir; kökün sınırlanması meyveyi bile artırır.",
      tips: [
        "40–60 litrelik saksı yeterlidir.",
        "Soğuk bölgelerde kışı donsuz ve serin bir yerde geçirin; yaprak dökmesi normaldir.",
        "Meyve döneminde düzenli sulayın; saksıda kuraklık meyve dökümüne yol açar.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak bölgelerde neredeyse bakımsız yetişir.",
      tips: [
        "Ağaç geniş yayılır; çevresinde 4–6 m boşluk bırakın.",
        "Kökleri güçlüdür; duvar ve boru hatlarına çok yakın dikmeyin.",
        "Sert kışlarda gövde donabilir ama kök genellikle yeniden sürer; genç ağaçları kışın sarın.",
        "Az gübre verin; fazla azot meyve yerine yaprak yaptırır.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2, 3],
        harvest: [7, 8, 9, 10],
        note: "İncir için ideal kuşak; Aydın ve İzmir dünyanın önemli incir merkezleridir.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [7, 8, 9],
        note: "Mardin ve Siirt'te yüzyıllık incir ağaçları vardır; yazın derin sulama yapın.",
      },
      iliman: {
        plant: [3, 4],
        harvest: [8, 9, 10],
        note: "İlkbahar dikimini tercih edin; Bursa Siyahı bu kuşağın yıldızıdır.",
      },
      karasal: {
        plant: [4, 5],
        harvest: [8, 9],
        note: "-10 °C'nin altındaki kışlarda açıkta risklidir; güney duvarı önüne dikin ya da saksıda yetiştirin.",
      },
      sert: {
        harvest: [],
        note: "Açıkta kışı geçiremez. Saksıda yetiştirip kışı donsuz bir yerde geçirebilirsiniz.",
      },
    },
    problems: [
      {
        name: "Meyvelerin ekşimesi",
        solution: "Sirke sinekleri ve böcekler olgun meyveye girer. Olgunlaşan meyveyi bekletmeden toplayın, yere düşenleri temizleyin.",
      },
      {
        name: "Kuşlar ve yaban arıları",
        solution: "Olgun meyveleri hedef alırlar. Küçük ağaçlarda file, tek tek meyvelerde tül torba kullanın.",
      },
      {
        name: "Don zararı",
        solution: "Genç sürgünler ve gövde donabilir. Kışın gövdeyi sarın; donmuş kısımları ilkbaharda yeni sürgün çıkınca kesin.",
      },
      {
        name: "Yapraklarda pas renkli lekeler (pas hastalığı)",
        solution: "Yaz sonunda nemli havalarda çıkar. Dökülen yaprakları toplayın, ağacı havadar tutun.",
      },
    ],
  },

  grape: {
    difficulty: "Orta",
    lifespan: "Çok yıllık sarılıcı (asma)",
    propagation: "Köklü çelik ya da aşılı asma fidanı",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Dikimden 2–3 yıl",
    sun: "Tam güneş",
    water: "Az ve derin; aşırı su tadı düşürür",
    soil: "Süzek, taşlı-kireçli topraklara bile uyum sağlar",
    intro: "Asma, bir çardağı ya da duvarı yıllarca gölgeleyen, hem meyvesi hem yaprağı kullanılan bir bitkidir. Yetiştirmesi zor değildir ama bol ve kaliteli üzüm için her kış doğru budama ve yazın mantar hastalıklarına karşı dikkat gerekir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Asma çelikle kolay köklenir; ama toprakta kök zararlısı filoksera bulunan bölgelerde, dayanıklı Amerikan anacına aşılı fidan tercih edilir. Çekirdeksiz ve sofralık çeşitlerle yaprağı sarmalık çeşitler farklıdır; amacınıza göre seçin.",
      },
      {
        title: "Dikim ve destek",
        duration: "İlk yıl",
        description: "Fidan dinlenme döneminde dikilir, yanına bir çardak, tel ya da duvar desteği kurulur. İlk yıl hedef güçlü bir gövde ve köktür.",
      },
      {
        title: "Kış budaması",
        duration: "Her yıl Şubat–Mart",
        description: "Üzüm bir yıllık sürgünlerden çıkan yeni dallarda meyve verir. Kışın bir önceki yılın dallarından birkaç tanesi 2–3 göz bırakılarak kısaltılır; budanmayan asma çok yaprak, az ve küçük üzüm verir.",
      },
      {
        title: "Yaprak ve çiçek",
        duration: "Mayıs–Haziran",
        description: "Sarmalık yapraklar çiçeklenme öncesinde, genç ve yumuşakken toplanır. Asma kendine verimlidir; çiçekler rüzgârla tozlanır.",
      },
      {
        title: "Ben düşme ve hasat",
        duration: "Temmuz–Ekim",
        description: "Taneler yumuşayıp renk almaya başladığında (ben düşme) olgunlaşma başlamıştır. Salkım, taneler tatlanınca makasla kesilir; üzüm koparıldıktan sonra tatlanmaz.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksıda ve bir kafes desteğiyle balkonda yetişebilir.",
      tips: [
        "En az 40–50 litrelik saksı ve sağlam bir kafes ya da tel kullanın.",
        "Güneşli bir balkon gerekir; gölgede çok yaprak, az üzüm olur.",
        "Kış budamasını atlamayın; saksıdaki asmada bırakılan dal sayısı az olmalı.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Çardakta, tel üzerinde ya da duvar dibinde yıllarca verim verir.",
      tips: [
        "Asmalar arası 1,5–2 m bırakın.",
        "Yapraklar arasında hava dolaşımını sağlamak için salkımların çevresindeki fazla yaprakları yaz ortasında alın.",
        "Az sulayın; özellikle olgunlaşma döneminde fazla su tadı düşürür ve taneleri çatlatır.",
        "Olgunlaşan salkımları eşek arısı ve kuşlara karşı tül torbayla koruyun.",
      ],
    },
    calendar: {
      sicak: {
        plant: [12, 1, 2, 3],
        harvest: [6, 7, 8, 9],
        note: "Manisa ve İzmir'in sultaniye üzümleri bu kuşaktadır; erkenciler Haziran sonunda başlar.",
      },
      guneydogu: {
        plant: [12, 1, 2, 3],
        harvest: [7, 8, 9, 10],
        note: "Uzun sıcak yaz üzüme çok uygundur; Şanlıurfa ve Gaziantep köklü bağ bölgeleridir.",
      },
      iliman: {
        plant: [2, 3, 4],
        harvest: [8, 9, 10],
        note: "Nemli yazlarda mildiyöye karşı yaprakları havadar tutun.",
      },
      karasal: {
        plant: [3, 4],
        harvest: [8, 9, 10],
        note: "Kapadokya ve Ankara'nın bağları bu kuşaktadır; soğuk kışlarda genç asmaları toprakla örtün.",
      },
      sert: {
        plant: [4, 5],
        harvest: [9, 10],
        note: "Erkenci çeşitler seçin; kışın asmayı yere yatırıp toprakla örtmek geleneksel ve etkili bir korumadır.",
      },
    },
    problems: [
      {
        name: "Yaprak ve salkımlarda beyaz un gibi tabaka (külleme)",
        solution: "Sıcak ve kuru havada da yayılır. Toz kükürt uygulaması ve havadar yaprak yapısı en etkili korumadır.",
      },
      {
        name: "Yaprak altında beyaz küf, salkımların kuruması (mildiyö)",
        solution: "Yağışlı ilkbahar ve yazlarda çıkar. Yaprakları ıslatmayın, bakırlı ilaçla koruyun.",
      },
      {
        name: "Tanelerde delik ve çürüme (salkım güvesi)",
        solution: "Feromon tuzakla izleyin; zarar görmüş salkımları temizleyin.",
      },
      {
        name: "Eşek arısı ve kuşlar",
        solution: "Olgun salkımları tül torbaya alın.",
      },
    ],
  },

  melon: {
    difficulty: "Orta",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan ya da viyolde fide)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Tohumdan 80–110 gün",
    sun: "Tam güneş",
    water: "Düzenli; olgunlaşmaya yakın azaltılır",
    soil: "Sıcak, süzek, kumlu-tınlı (pH 6–7)",
    intro: "Kavun, karpuz gibi sıcak, güneş ve geniş alan ister. Toprak ısınmadan ekilmez ve olgunlaşma döneminde az su ister: kurak ve sıcak geçen bir yazın kavunu en tatlısıdır.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "5–10 gün",
        description: "Toprak sıcaklığı 18–20 °C'yi geçince 2–3 cm derinliğe ekilir. Kısa yazlı bölgelerde içeride, saksıda 3–4 hafta önceden fide hazırlanır.",
      },
      {
        title: "Fide ve dikim",
        duration: "3–4 hafta",
        description: "Kökü hassastır; fide toprağı dağıtılmadan dikilir. Geceler 12 °C'nin üstüne çıkmadan dışarı çıkarılmaz.",
      },
      {
        title: "Kol salma ve uç alma",
        duration: "Dikimden 3–5 hafta",
        description: "Ana kolun ucunu 4–5 yapraktan sonra almak, meyve veren yan kolların çıkmasını hızlandırır.",
      },
      {
        title: "Çiçek ve meyve tutumu",
        duration: "Yaz başı",
        description: "Erkek ve dişi çiçekler ayrıdır, arılar tozlar. Bitki başına 3–4 meyve bırakmak irilik ve tadı artırır.",
      },
      {
        title: "Hasat",
        duration: "Yaz ortası–sonu",
        description: "Kokusu belirginleşir, sapın dibinde çatlak oluşur ve bazı çeşitlerde meyve hafif bir dokunuşla saptan ayrılır. Kavun koparıldıktan sonra tatlanmaz.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: çok yer ister. Küçük meyveli çeşitlerle büyük saksıda deneme yapılabilir.",
      tips: [
        "Denemek için en az 40 litrelik saksı ve küçük meyveli bir çeşit seçin.",
        "Kolları kafese yukarı doğru sardırın, meyveleri file torbayla taşıyın.",
        "Balkonda arı azsa sabahları elle tozlayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak ve güneşli bahçede bol ve tatlı ürün verir.",
      tips: [
        "Sıra arası 1,5–2 m, bitki arası 60–80 cm bırakın.",
        "Siyah malç toprağı ısıtır, yabani otu azaltır.",
        "Meyveler olgunlaşmaya başlayınca sulamayı azaltın; fazla su tadı sulandırır.",
        "Aynı yere üst üste kavun, karpuz, kabak ya da hıyar dikmeyin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [2, 3],
        plant: [3, 4],
        harvest: [6, 7, 8],
        note: "Manisa'nın Kırkağaç kavunu bu kuşağın ünlü örneğidir.",
      },
      guneydogu: {
        sow: [3],
        plant: [4],
        harvest: [6, 7, 8, 9],
      },
      iliman: {
        sow: [3, 4],
        plant: [5],
        harvest: [7, 8, 9],
      },
      karasal: {
        sow: [4],
        plant: [5, 6],
        harvest: [8, 9],
        note: "Polatlı ve Kırşehir kavunları kurak İç Anadolu yazının ürünüdür; toprak ısınmadan dikmeyin.",
      },
      sert: {
        sow: [5],
        plant: [6],
        harvest: [8, 9],
        note: "Zor: erkenci, küçük meyveli çeşitler ve siyah malç ya da tünel örtüsü kullanın.",
      },
    },
    problems: [
      {
        name: "Yapraklarda beyaz tabaka (külleme)",
        solution: "Yaz ortasında yaygındır. Sık dikmeyin, hastalıklı yaprakları temizleyin.",
      },
      {
        name: "Meyvede kurt (kavun sineği)",
        solution: "Meyve yumurta bırakılarak kurtlanır. Meyveler küçükken tül örtü kullanın, kurtlu meyveleri imha edin.",
      },
      {
        name: "Bitkinin aniden solması (fusaryum)",
        solution: "Ekim nöbeti uygulayın; sorunlu topraklarda aşılı fide kullanın.",
      },
      {
        name: "Yaprak biti",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
    ],
  },

  quince: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık küçük ağaç",
    propagation: "Aşılı fidan, çelik ya da dip sürgünü",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 3–4 yıl",
    sun: "Tam güneş",
    water: "Orta; nemli toprağı sever",
    soil: "Derin, nemli; ağır topraklara dayanıklı",
    intro: "Ayva, küçük kalan, geç çiçek açtığı için geç donlardan nadiren etkilenen ve tek başına meyve tutan bir ağaçtır. Pembe-beyaz iri çiçekleriyle süs ağacı kadar güzeldir. Tek ciddi derdi ateş yanıklığı hastalığıdır.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Ayva çelik ve dip sürgünleriyle de çoğaltılabilir; fidanlıktan alınan aşılı fidanlar ise belirli çeşidin meyvesini garanti eder. Ayva kendine verimlidir.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir. Nemli toprağı sever; ilk yıllarda düzenli sulama gerekir.",
      },
      {
        title: "Şekil verme",
        duration: "2.–3. yıl",
        description: "Doğal olarak çalımsı büyür. Tek gövdeli ağaç isteniyorsa dipten çıkan sürgünler düzenli kesilir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Nisan–Mayıs",
        description: "Ayva, meyve ağaçlarının en geç çiçek açanlarındandır; bu da onu geç donlara karşı güvenli kılar.",
      },
      {
        title: "Hasat",
        duration: "Eylül–Kasım",
        description: "Kabuk sarıya döner, tüyleri kolayca silinir ve meyve güçlü kokar. Ayva, toplandıktan sonra serin bir yerde birkaç hafta daha olgunlaşmaya devam eder.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksıda yetişebilir; çiçekleriyle balkonu süsler.",
      tips: [
        "En az 50–60 litrelik saksı kullanın.",
        "Saksıdaki ağaç kuraklığa hassastır; toprağı nemli tutun.",
        "Kışın saksıyı sarın ama içeri almayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede az bakımla düzenli ürün verir.",
      tips: [
        "Ağaçlar arası 4–5 m bırakın.",
        "Ateş yanıklığına karşı kararmış dalları hemen kesin ve aletleri dezenfekte edin.",
        "Çok yüklü yıllarda meyveleri seyreltin; dallar kırılabilir.",
        "Dökülen yaprakları toplayın; yaprak lekesi hastalığı burada kışlar.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [9, 10, 11],
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [9, 10, 11],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [10, 11],
        note: "Sakarya ve Bursa ayva için en uygun yerlerdendir.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [10, 11],
      },
      sert: {
        plant: [4, 5],
        harvest: [10],
        note: "Kısa yaz nedeniyle meyve tam olgunlaşmayabilir; erkenci çeşit ve korunaklı bir yer seçin.",
      },
    },
    problems: [
      {
        name: "Dal uçlarının yanmış gibi kararması (ateş yanıklığı)",
        solution: "Bakteriyel bir hastalıktır. Hastalıklı dalı sağlam kısmın 30 cm altından kesip imha edin; her kesimden sonra makası alkolle silin.",
      },
      {
        name: "Yapraklarda kahverengi lekeler ve erken döküm (yaprak lekesi)",
        solution: "Dökülen yaprakları toplayın, taç içini havadar tutun.",
      },
      {
        name: "Meyvede kurt (içkurdu)",
        solution: "Feromon tuzak asın, kurtlu meyveleri toplayın.",
      },
      {
        name: "Meyvede kahverengi çürüklük (monilya)",
        solution: "Çürük meyveleri ağaçta ve yerde bırakmayın.",
      },
    ],
  },

  mulberry: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık, uzun ömürlü ağaç",
    propagation: "Çelik ya da aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 2–4 yıl",
    sun: "Tam güneş",
    water: "Kuraklığa dayanıklı; meyve döneminde düzenli",
    soil: "Seçici değil; fakir ve kireçli topraklara dayanır",
    intro: "Dut, Türkiye'nin her köşesinde yetişebilen, soğuğa, kurağa ve ihmale dayanıklı bir ağaçtır. Büyüdükçe geniş bir gölge yapar. Kendine verimli çeşitler tek başına meyve verir; tek dezavantajı, düşen meyvelerin zemini lekelemesidir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Dut çelikle kolay köklenir; tohumdan çıkan ağaçlar ise erkek olabilir ve meyve vermeyebilir. Bilinen bir çeşidin çeliğinden ya da aşılı fidanından başlayın.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir. Ağaç büyük olacağı için evden, duvarlardan ve otoparktan uzak bir yer seçin; düşen meyveler leke bırakır.",
      },
      {
        title: "Şekil verme",
        duration: "2.–4. yıl",
        description: "Gövde ve ana dallar oluşturulur. Dut budamaya çok dayanıklıdır; kontrollü boyda tutmak için her kış kısaltılabilir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Nisan–Mayıs",
        description: "Çiçekler göze çarpmayan küçük başaklardır; çoğu ev çeşidi kendine verimlidir.",
      },
      {
        title: "Hasat",
        duration: "Haziran–Temmuz",
        description: "Olgun dutlar dalı sallayınca kendiliğinden düşer. Ağacın altına temiz bir örtü serip sabah erken silkeleyerek toplamak geleneksel yöntemdir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur dut çeşitleri büyük saksıda bol meyve verir.",
      tips: [
        "Bodur ya da sürekli meyve veren dut çeşitlerini 40–50 litrelik saksıda yetiştirin.",
        "Kış budamasıyla boyunu kontrol altında tutun.",
        "Meyvelerin balkonu lekeleyebileceğini hesaba katın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede gölge ve meyve için en kolay ağaçlardandır.",
      tips: [
        "Ağacın çevresinde 6–8 m boşluk bırakın.",
        "Yürüyüş yolu ve araç park yerinin üzerine gelmeyecek bir konum seçin.",
        "Beyaz dut kabuklu bitine karşı gövde ve dalları kış sonunda kontrol edin.",
        "Aşırı sulamayın; dut kurak koşullara alışıktır.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [5, 6],
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7],
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [6, 7],
        note: "Malatya ve Elazığ'ın dut kurusu ve pekmezi bu kuşağın ünlü ürünleridir.",
      },
      sert: {
        plant: [4, 5],
        harvest: [7, 8],
        note: "Soğuğa çok dayanıklıdır; Doğu Anadolu'nun alçak vadilerinde yaygındır.",
      },
    },
    problems: [
      {
        name: "Gövde ve dallarda beyaz kabuklar (beyaz dut kabuklu biti)",
        solution: "Dalları zayıflatır. Kış sonunda kalın kabuklu kısımları fırçalayın, yazlık yağ uygulayın.",
      },
      {
        name: "Yapraklarda ağ ve tırtıllar (Amerikan beyaz kelebeği)",
        solution: "Ağlarla birlikte tırtıl yuvalarını erken dönemde kesip imha edin.",
      },
      {
        name: "Kuşlar",
        solution: "Olgun meyveleri sever. Küçük ağaçlarda file kullanın, büyük ağaçta paylaşmayı kabul edin.",
      },
      {
        name: "Meyvelerin ekşimesi",
        solution: "Olgun dutlar hızla ekşir; sık aralıklarla toplayın, düşenleri temizleyin.",
      },
    ],
  },

  blackberry: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık çalı (sürgünler iki yıllık)",
    propagation: "Köklü fide ya da uç daldırma",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Dikimden sonraki yaz",
    sun: "Tam güneş; yarı gölgeye dayanır",
    water: "Düzenli; meyve döneminde bol",
    soil: "Organik maddesi bol, süzek, hafif asidik",
    intro: "Böğürtlen, bahçede en kolay ve en verimli meyvelerdendir. Kökü uzun yıllar yaşar ama her sürgün iki yıl ömürlüdür: ilk yıl büyür, ikinci yıl meyve verip kurur. Bu döngüyü bilmek budamayı çok kolaylaştırır.",
    stages: [
      {
        title: "Fide seçimi",
        duration: "Dikimden önce",
        description: "Bahçe için dikensiz çeşitleri (ör. Chester, Navaho) seçin; yabani böğürtlen hızla yayılır ve kontrolü zordur.",
      },
      {
        title: "Dikim ve destek",
        duration: "İlk yıl",
        description: "Fideler dinlenme döneminde dikilir; sürgünleri bağlamak için 1,5–1,8 m yükseklikte iki sıra tel gerilir.",
      },
      {
        title: "Birinci yıl sürgünleri",
        duration: "İlk yaz",
        description: "Yeni çıkan sürgünler bu yıl meyve vermez, gelecek yılın meyve dallarıdır. Tellere yelpaze gibi bağlanır.",
      },
      {
        title: "Çiçeklenme ve meyve",
        duration: "İkinci yıl",
        description: "Bir önceki yılın sürgünleri Mayıs–Haziran'da çiçeklenir; meyveler 6–8 hafta sonra olgunlaşır.",
      },
      {
        title: "Hasat ve budama",
        duration: "Temmuz–Eylül",
        description: "Meyve parlak siyah olup kolayca koptuğunda toplanır. Hasattan sonra meyve vermiş sürgünler dipten kesilir; yerine o yıl büyüyen sürgünler bağlanır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Dikensiz ve dik büyüyen çeşitler büyük saksıda yetişir.",
      tips: [
        "En az 30–40 litrelik saksı ve bir kafes desteği kullanın.",
        "Saksı başına tek bitki yeterlidir.",
        "Meyve döneminde toprağı kurutmayın; kuraklıkta meyve küçük ve kuru kalır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Tel üzerinde terbiye edilen bir sıra, aile için bol meyve verir.",
      tips: [
        "Bitkiler arası 1–1,5 m, sıra arası 2–2,5 m bırakın.",
        "Meyve vermiş sürgünleri her yıl hasattan sonra kesin.",
        "Toprağı malçla örtün; kökler yüzeye yakındır.",
        "Yayılan kök sürgünlerini düzenli olarak sökün.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [6, 7],
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7, 8],
        note: "Yaz sıcağında meyveler güneşte yanabilir; öğleden sonra gölge alan bir yer seçin.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [7, 8, 9],
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [7, 8, 9],
        note: "Sert kışlarda sürgünleri yere yatırıp örtmek bir sonraki yılın ürününü korur.",
      },
      sert: {
        plant: [4, 5],
        harvest: [8, 9],
        note: "Kışa dayanıklı çeşitler seçin; sürgünleri kışın kar ya da malçla örtün.",
      },
    },
    problems: [
      {
        name: "Meyvelerde gri küf (kurşuni küf)",
        solution: "Yağışlı havalarda çıkar. Sık dikmeyin, olgun meyveyi bekletmeden toplayın.",
      },
      {
        name: "Yaprak altında turuncu kabarcıklar (böğürtlen pası)",
        solution: "Hastalıklı yaprak ve sürgünleri temizleyin, bitkileri havadar tutun.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada artar; yaprak altlarını suyla yıkayın.",
      },
      {
        name: "Sürgün kuruması ve hastalık birikimi",
        solution: "Meyve vermiş sürgünleri hasattan sonra mutlaka dipten kesip uzaklaştırın.",
      },
    ],
  },

  raspberry: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık çalı (sürgünler iki yıllık)",
    propagation: "Köklü fide ya da kök sürgünü",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Dikimden sonraki yaz; sonbahar çeşitleri aynı yıl",
    sun: "Tam güneş; sıcak bölgelerde öğleden sonra gölge",
    water: "Düzenli; toprak kurumamalı",
    soil: "Organik maddesi bol, süzek, hafif asidik (pH 5,5–6,5)",
    intro: "Ahududu serin iklimleri sever ve bir kez kurulduğunda yıllarca meyve verir. Yazlık çeşitler bir önceki yılın sürgünlerinde, sonbahar çeşitleri ise aynı yılın sürgünlerinde meyve verir; sonbahar çeşitleri budaması en kolay olanlardır.",
    stages: [
      {
        title: "Çeşit seçimi",
        duration: "Dikimden önce",
        description: "Yazlık (Haziran–Temmuz) ve sonbahar (Ağustos–Ekim) çeşitleri vardır. Sonbahar çeşitleri (ör. Heritage, Polka) kışın dipten kesilir; yeni başlayanlar için en kolayıdır.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Fideler sığ dikilir, kökler 5–8 cm toprak altında kalır. Ağır ve su tutan toprakta kök çürür; gerekirse yükseltilmiş sıraya dikin.",
      },
      {
        title: "Sürgün gelişimi",
        duration: "İlkbahar–yaz",
        description: "Topraktan yeni sürgünler çıkar; tel ya da kazıklarla desteklenir. Bitki kök sürgünleriyle yana doğru yayılır.",
      },
      {
        title: "Çiçek ve meyve",
        duration: "Yaz",
        description: "Çiçekler arılarla tozlanır, meyveler yaklaşık bir ayda olgunlaşır.",
      },
      {
        title: "Hasat ve budama",
        duration: "Haziran–Ekim",
        description: "Meyve tam renk alıp kolayca kubbe şeklinde çıkıyorsa olgundur. Yazlık çeşitlerde meyve vermiş sürgünler hasattan sonra, sonbahar çeşitlerinde tüm sürgünler kış sonunda dipten kesilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Sonbahar çeşitleri geniş saksıda iyi sonuç verir.",
      tips: [
        "En az 40 cm çapında, geniş ve derin bir saksı kullanın.",
        "Sonbahar çeşidi seçin; kışın dipten kesmek yeterlidir.",
        "Saksı toprağını hep nemli tutun ve malçla örtün.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Serin ve nemli bahçelerde bol meyve verir.",
      tips: [
        "Bitkiler arası 40–50 cm, sıra arası 1,5–2 m bırakın.",
        "Sıranın iki yanına tel gererek sürgünleri destekleyin.",
        "Sıra dışına yayılan kök sürgünlerini düzenli sökün.",
        "Domates ve patates yetişmiş yere dikmeyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [5, 6],
        note: "Sıcak yazlar ahududuyu zorlar; yarı gölge ve düzenli sulama gerekir.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [6],
        note: "Kuru sıcak ahududuya uygun değildir; ancak serin yüksek kesimlerde ve gölgede denenebilir.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7, 9, 10],
        note: "Yazlık çeşitler Haziran–Temmuz, sonbahar çeşitleri Eylül–Ekim'de ürün verir.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [7, 8, 9],
      },
      sert: {
        plant: [4, 5],
        harvest: [7, 8, 9],
        note: "Serin yazlar ahududu için idealdir; kışa dayanıklıdır.",
      },
    },
    problems: [
      {
        name: "Meyvede kurt (ahududu böceği)",
        solution: "Çiçeklenme döneminde zararlıyı sabah erkenden silkeleyerek toplayın; kurtlu meyveleri imha edin.",
      },
      {
        name: "Meyvelerde gri küf (kurşuni küf)",
        solution: "Sık dikimden kaçının, olgun meyveyi bekletmeyin.",
      },
      {
        name: "Bitkilerin solup kuruması (kök çürüklüğü)",
        solution: "Su tutan toprakta görülür. Yükseltilmiş sıralara dikin, aşırı sulamayın.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada yaprak altlarını suyla yıkayın.",
      },
    ],
  },

  blueberry: {
    difficulty: "Orta",
    lifespan: "Çok yıllık çalı",
    propagation: "Köklü fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Dikimden 2–3 yıl",
    sun: "Tam güneş; sıcak yerlerde öğleden sonra gölge",
    water: "Düzenli; sığ köklüdür, kurumamalı",
    soil: "Mutlaka asidik (pH 4,5–5,5), organik maddesi bol, süzek",
    intro: "Yaban mersininin tek ama kesin bir şartı vardır: asidik toprak. Kireçli bahçe toprağında yaprakları sararır ve yavaş yavaş ölür. Bu yüzden Karadeniz dışında en kolay yol, asidik toprakla doldurulmuş saksı ya da yükseltilmiş yataktır.",
    stages: [
      {
        title: "Çeşit ve eş seçimi",
        duration: "Dikimden önce",
        description: "Kendine kısmen verimlidir; yan yana iki farklı çeşit dikmek verimi ve meyve iriliğini belirgin şekilde artırır. Ilık bölgeler için düşük soğuklamalı (güney tipi) çeşitler seçin.",
      },
      {
        title: "Toprak hazırlığı",
        duration: "Dikimden önce",
        description: "Bahçe toprağı kireçliyse çukuru torf, çam kabuğu ve asidik toprakla doldurun. Saksıda açelya ya da orman gülü toprağı kullanılabilir.",
      },
      {
        title: "Dikim ve ilk yıllar",
        duration: "1.–2. yıl",
        description: "Fidan dinlenme döneminde dikilir. İlk iki yıl çiçeklerin çoğunu almak, bitkinin güçlenmesini sağlar.",
      },
      {
        title: "Çiçeklenme",
        duration: "Nisan–Mayıs",
        description: "Çan şeklindeki beyaz çiçekler arılarla tozlanır.",
      },
      {
        title: "Hasat",
        duration: "Haziran–Ağustos",
        description: "Meyveler tamamen maviye döndükten birkaç gün sonra en tatlı hale gelir; salkımdaki meyveler birkaç hafta içinde sırayla olgunlaşır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Toprağı kontrol edilebildiği için saksı en kolay yöntemdir.",
      tips: [
        "En az 30–40 litrelik saksı ve asidik toprak (torf ağırlıklı) kullanın.",
        "Kireçli musluk suyu yerine yağmur suyu ya da dinlendirilmiş su verin; gerekirse birkaç damla sirke ekleyin.",
        "İki farklı çeşidi yan yana koyun.",
        "Asidik bitkiler için gübre kullanın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Toprağı asidikse ya da yükseltilmiş yatakla hazırlanırsa bahçede yetişir.",
      tips: [
        "Bitkiler arası 1–1,5 m bırakın.",
        "Toprağı çam kabuğu ya da iğne yaprakla malçlayın; hem nemi korur hem asitliği destekler.",
        "Kireçli bölgelerde mutlaka yükseltilmiş ve asidik toprakla doldurulmuş yatak kullanın.",
        "Meyveler renk alırken kuş filesi gerin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [5, 6],
        note: "Düşük soğuklamalı güney tipi çeşitler seçin; toprak kireçliyse saksıda yetiştirin.",
      },
      guneydogu: {
        harvest: [],
        note: "Kireçli toprak ve kuru sıcak nedeniyle açıkta zordur; asidik toprakla saksıda ve yarı gölgede yetiştirin.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [6, 7, 8],
        note: "Doğu Karadeniz'in asidik toprakları yaban mersini için idealdir.",
      },
      karasal: {
        plant: [3, 4],
        harvest: [7, 8],
        note: "İç Anadolu toprakları genellikle kireçlidir; saksı ya da yükseltilmiş asidik yatak şarttır.",
      },
      sert: {
        plant: [4, 5],
        harvest: [7, 8],
        note: "Soğuğa dayanıklı kuzey tipi çeşitler seçin; asidik toprak şartı burada da geçerlidir.",
      },
    },
    problems: [
      {
        name: "Yaprakların sararması, damarların yeşil kalması",
        solution: "Toprak yeterince asidik değildir; bitki demir alamaz. Asidik toprak ve yağmur suyu kullanın, kükürt ya da asitli gübre verin.",
      },
      {
        name: "Kuşlar",
        solution: "Olgun meyveleri hızla yer. Meyve renk almaya başlayınca file gerin.",
      },
      {
        name: "Yaprak uçlarında kuruma",
        solution: "Sığ kökler kurumuştur. Malç kullanın, yazın sık kontrol edin.",
      },
      {
        name: "Kök çürüklüğü",
        solution: "Su tutan toprakta görülür. Saksının drenajını ve bahçede yükseltilmiş yatağı ihmal etmeyin.",
      },
    ],
  },

  kiwi: {
    difficulty: "Orta",
    lifespan: "Çok yıllık sarılıcı",
    propagation: "Aşılı ya da köklü fide (dişi ve erkek bitki)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Dikimden 3–5 yıl",
    sun: "Tam güneş; genç bitkiler sıcak rüzgârdan korunmalı",
    water: "Bol ve düzenli; kuraklığa hassas",
    soil: "Derin, nemli, süzek, hafif asidik",
    intro: "Kivi, güçlü bir çardağa sarılan ve doğru kurulduğunda bir aileye fazlasıyla yetecek meyve veren bir asmadır. Bilinmesi gereken en önemli nokta: dişi ve erkek bitkiler ayrıdır; meyve için ikisi birlikte dikilmelidir.",
    stages: [
      {
        title: "Dişi ve erkek bitki",
        duration: "Dikimden önce",
        description: "Meyveyi dişi bitkiler verir, erkek bitki yalnızca tozlar. Her 6–8 dişi bitki için bir erkek bitki dikilir; ev bahçesinde bir dişi ve bir erkek yeterlidir. Kendine verimli çeşitler (ör. Jenny) tek başına ürün verir.",
      },
      {
        title: "Dikim ve çardak",
        duration: "İlk yıl",
        description: "Fidan ilkbaharda dikilir ve hemen 1,8–2 m yüksekliğinde sağlam bir çardak ya da T-tel sistemi kurulur. Kivi çok ağırlaşır; hafif destekler yıkılır.",
      },
      {
        title: "Şekil verme",
        duration: "2.–3. yıl",
        description: "Tek gövde çardağın üstüne kadar çıkarılır, oradan iki ana kol açılır. Meyve, bu kollardan çıkan bir yıllık sürgünlerde oluşur.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mayıs–Haziran",
        description: "Erkek ve dişi çiçekler aynı anda açmalıdır; arılar tozlanmayı sağlar. Genç sürgünler geç donlarda kolayca yanar.",
      },
      {
        title: "Hasat ve olgunlaştırma",
        duration: "Ekim–Kasım",
        description: "Kivi ağaçta yumuşamaz; meyve sertken, ilk donlardan önce toplanır ve serin bir yerde ya da elmayla birlikte bekletilerek olgunlaştırılır.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: çok büyür ve ağır bir çardak ister. Kendine verimli küçük çeşitler büyük saksıda denenebilir.",
      tips: [
        "Denemek için kendine verimli bir çeşit ve en az 60 litrelik saksı seçin.",
        "Sağlam bir pergola ya da balkon korkuluğuna sabit bir kafes gerekir.",
        "Saksıda kuraklığa çok hassastır; yazın her gün kontrol edin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Nemli ve ılıman bahçelerde güçlü bir çardakla bol ürün verir.",
      tips: [
        "Bitkiler arası 4–5 m bırakın.",
        "Sıcak ve kuru rüzgârdan korunan bir yer seçin.",
        "Her kış bir önceki yıl meyve vermiş dalları kısaltarak yeni sürgün alın.",
        "Erkek bitkiyi çiçeklenmeden sonra budayarak yer kaplamasını önleyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [12, 1, 2, 3],
        harvest: [10, 11],
        note: "Sıcak ve kuru yazlarda gölgeleme ve bol sulama gerekir; nemli kıyı ovaları daha uygundur.",
      },
      guneydogu: {
        harvest: [],
        note: "Kuru sıcak ve kireçli toprak kiviyi zorlar; önerilmez.",
      },
      iliman: {
        plant: [2, 3, 4],
        harvest: [10, 11],
        note: "Yalova, Ordu ve Rize Türkiye'nin kivi merkezleridir; bu kuşak için idealdir.",
      },
      karasal: {
        plant: [3, 4],
        harvest: [10, 11],
        note: "-12 °C'nin altındaki kışlarda gövde zarar görebilir; geç donlar genç sürgünleri yakar. Korunaklı bir duvar önü seçin.",
      },
      sert: {
        harvest: [],
        note: "Kış soğukları ve kısa yaz nedeniyle açıkta önerilmez.",
      },
    },
    problems: [
      {
        name: "İlkbaharda genç sürgünlerin kararması",
        solution: "Geç don zararıdır. Don beklenen gecelerde genç bitkileri örtün; çukur yerlere dikmeyin.",
      },
      {
        name: "Yaprak kenarlarında kahverengi yanıklar",
        solution: "Sıcak, kuru rüzgâr ve susuzluktan kaynaklanır. Düzenli sulayın, rüzgâr kırıcı kullanın.",
      },
      {
        name: "Bitkinin zayıflayıp solması (kök çürüklüğü)",
        solution: "Su tutan toprakta görülür; süzek toprak ve sırt üzerine dikim önler.",
      },
      {
        name: "Çiçek açtığı halde meyve olmaması",
        solution: "Erkek bitki yoktur ya da çiçeklenmeleri çakışmıyordur. Uygun bir erkek çeşit dikin.",
      },
    ],
  },

  lemon: {
    difficulty: "Orta",
    lifespan: "Çok yıllık, her dem yeşil ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 2–3 yıl",
    sun: "Tam güneş",
    water: "Düzenli ve derin; üst toprak kuruyunca",
    soil: "Süzek, hafif asidik; kireçli toprakta demir eksikliği yaşar",
    intro: "Limon, narenciyenin en dona hassas olanlarındandır: -2 °C bile genç ağaca zarar verir. Açıkta yalnızca sıcak kıyılarda yetişir; ama saksı narenciyesi olarak her bölgede balkonları süsler ve neredeyse yıl boyu meyve verebilir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Aşılı fidan alın; çekirdekten çıkan limon meyveye çok geç geçer. Saksı için Meyer limonu daha küçük kalır, soğuğa daha dayanıklıdır ve tatlıya yakın bir lezzeti vardır.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar",
        description: "Donlar tamamen geçtikten sonra dikilir; aşı noktası toprağın üstünde kalmalıdır.",
      },
      {
        title: "Büyüme ve besleme",
        duration: "Mart–Eylül",
        description: "Büyüme döneminde düzenli narenciye gübresi verilir. Dipten ve aşı noktasının altından çıkan dikenli sürgünler temizlenir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ana çiçeklenme ilkbahar",
        description: "Limon yılda birkaç kez çiçek açabilir; aynı ağaçta hem çiçek hem farklı olgunlukta meyve görülebilir. Kendine verimlidir.",
      },
      {
        title: "Hasat",
        duration: "Sonbahar–ilkbahar",
        description: "Limon ağaçta aylarca bekleyebilir; kabuk sarıya dönüp hafif yumuşadığında toplanır. Yeşil limon da sulu olabilir; tadına bakarak karar verin.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Her bölgede saksıda yetişir; tek şart kışı donsuz ve aydınlık geçirmesidir.",
      tips: [
        "30–50 litrelik, altı delikli saksı ve narenciye toprağı kullanın.",
        "Kışı 5–12 °C arası serin ve aydınlık bir yerde geçirin; sıcak oda yaprak dökümüne yol açar.",
        "Yeni başlayanlar için Meyer limonu en kolay seçenektir.",
        "Kireçli musluk suyu yerine mümkünse dinlendirilmiş ya da yağmur suyu verin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede açıkta yalnızca sıcak kıyı kuşağında yetişir.",
      tips: [
        "Ağaçlar arası 4–5 m bırakın.",
        "Rüzgâra kapalı, güneye bakan bir yer seçin; don gecelerinde genç ağaçları örtün.",
        "Toprağı malçla örtün; kökler yüzeye yakındır.",
        "Sulamayı gövdeye değil taç izdüşümüne yapın.",
      ],
    },
    calendar: {
      sicak: {
        plant: [3, 4, 5],
        harvest: [9, 10, 11, 12, 1, 2, 3, 4, 5],
        note: "Mersin ve Antalya'da açıkta yetişir; Interdonato gibi erkenci çeşitler Eylül'de başlar.",
      },
      guneydogu: {
        harvest: [],
        note: "Yalnızca saksıda; kışı donsuz, 5–12 °C'lik aydınlık bir yerde geçirin.",
      },
      iliman: {
        harvest: [],
        note: "Yalnızca saksıda; kışı donsuz, 5–12 °C'lik aydınlık bir yerde geçirin.",
      },
      karasal: {
        harvest: [],
        note: "Yalnızca saksıda; kışı donsuz, 5–12 °C'lik aydınlık bir yerde geçirin.",
      },
      sert: {
        harvest: [],
        note: "Yalnızca saksıda; kışı donsuz, 5–12 °C'lik aydınlık bir yerde geçirin.",
      },
    },
    problems: [
      {
        name: "Yapraklarda kabuklu ya da pamuksu böcekler (koşnil, unlu bit)",
        solution: "Alkollü pamukla silin ya da arapsabunlu suyla yıkayın.",
      },
      {
        name: "Genç yapraklarda gümüşi kıvrımlı tüneller (yaprak galeri güvesi)",
        solution: "Yeni sürgünlerde görülür; zararlı yaprakları temizleyin, aşırı azotlu gübreden kaçının.",
      },
      {
        name: "Damar arası sararma",
        solution: "Demir eksikliğidir; demir şelat verin, kireçsiz su kullanın.",
      },
      {
        name: "Kışın yaprak dökümü",
        solution: "Sıcak ve karanlık iç ortam ya da aşırı sulama sebep olur; serin ve aydınlık bir yere alın.",
      },
    ],
  },

  grapefruit: {
    difficulty: "Orta",
    lifespan: "Çok yıllık, her dem yeşil ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 3–4 yıl",
    sun: "Tam güneş; yüksek yaz sıcaklığı ister",
    water: "Düzenli ve derin",
    soil: "Süzek, hafif asidik",
    intro: "Greyfurt, tatlanmak için narenciyenin en çok sıcağa ihtiyaç duyanlarındandır ve büyük bir ağaç olur. Bu yüzden açıkta yalnızca Çukurova ve Akdeniz kıyılarında başarılıdır; saksıda yetiştirmek mümkün ama zordur.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Aşılı fidan alın. Kırmızı etli çeşitler (Star Ruby, Rio Red) daha tatlı ve renklidir.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar",
        description: "Donlar geçtikten sonra, güneşli ve rüzgâra kapalı bir yere dikilir.",
      },
      {
        title: "Büyüme",
        duration: "İlk yıllar",
        description: "Hızla büyür ve geniş bir taç yapar. Az budama ister; yalnızca kuru ve içe dönen dallar alınır.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mart–Nisan",
        description: "Kokulu beyaz çiçekler açar; kendine verimlidir.",
      },
      {
        title: "Hasat",
        duration: "Kasım–Mart",
        description: "Meyve ağaçta olgunlaşır ve uzun süre dalda bekleyebilir; beklendikçe tatlanır.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Mümkün ama zor: büyük bir ağaç olur ve tatlanmak için çok sıcak ister.",
      tips: [
        "Denemek için en az 60 litrelik saksı kullanın; kışı donsuz ve aydınlık bir yerde geçirin.",
        "Saksıda meyveler küçük ve ekşi kalabilir.",
        "Balkon için Meyer limonu, kumkuat ya da mandalina daha iyi sonuç verir.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede açıkta yalnızca sıcak kıyı kuşağında yetişir.",
      tips: [
        "Ağaçlar arası 6–7 m bırakın.",
        "Rüzgâra kapalı, güneye bakan bir yer seçin.",
        "Toprağı malçla örtün, kökleri çapalamayın.",
        "Kireçli topraklarda demir eksikliğine karşı demir şelat kullanın.",
      ],
    },
    calendar: {
      sicak: {
        plant: [3, 4, 5],
        harvest: [11, 12, 1, 2, 3],
        note: "Adana, Mersin ve Hatay'ın sıcak ovaları greyfurt için en uygun yerlerdir.",
      },
      guneydogu: {
        harvest: [],
        note: "Kış donları narenciyeye zarar verir; açıkta önerilmez.",
      },
      iliman: {
        harvest: [],
        note: "Yaz sıcaklığı tatlanma için yetersiz kalır; saksıda bile meyve ekşi kalabilir.",
      },
      karasal: {
        harvest: [],
        note: "Yalnızca saksıda; kışı donsuz, 5–12 °C'lik aydınlık bir yerde geçirin.",
      },
      sert: {
        harvest: [],
        note: "Yalnızca saksıda; kışı donsuz, 5–12 °C'lik aydınlık bir yerde geçirin.",
      },
    },
    problems: [
      {
        name: "Meyvede kurt (Akdeniz meyve sineği)",
        solution: "Sinek tuzakları asın, dökülen meyveleri toplayıp imha edin.",
      },
      {
        name: "Kabuklu ya da pamuksu böcekler (koşnil, unlu bit)",
        solution: "Yazlık yağ ya da arapsabunlu suyla kontrol edin.",
      },
      {
        name: "Damar arası sararma",
        solution: "Demir eksikliğidir; demir şelat verin.",
      },
      {
        name: "Don zararı",
        solution: "Don gecelerinde genç ağaçları örtün; zarar gören dalları ilkbaharda kesin.",
      },
    ],
  },

  banana: {
    difficulty: "Zor",
    lifespan: "Çok yıllık otsu bitki (her gövde bir kez meyve verir)",
    propagation: "Dip sürgünü (yavru) ya da doku kültürü fidesi",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Dikimden 12–18 ay",
    sun: "Tam güneş",
    water: "Bol ve düzenli",
    soil: "Derin, organik maddesi çok bol, süzek",
    intro: "Muz bir ağaç değil, dev bir otsu bitkidir: gövde sandığımız kısım iç içe sarılmış yaprak saplarıdır. Her gövde yalnızca bir kez meyve verir, sonra kesilir ve yerini dibinden çıkan yavrulara bırakır. Dona ve rüzgâra çok hassastır; Türkiye'de açıkta yalnızca Anamur–Alanya kıyı şeridinde yetişir.",
    stages: [
      {
        title: "Yavru seçimi",
        duration: "Dikimden önce",
        description: "Ana bitkinin dibinden çıkan, dar ve kılıç gibi yapraklı yavrular en güçlü fidelerdir. Fidanlıklardan doku kültürüyle üretilmiş hastalıksız fideler de alınabilir.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar–yaz başı",
        description: "Hava ve toprak iyice ısındığında, rüzgâra kapalı ve güneşli bir yere dikilir. Bol yanmış gübre ve sürekli nem ister.",
      },
      {
        title: "Gövde gelişimi",
        duration: "8–12 ay",
        description: "Bitki hızla boylanır, yapraklar büyür. Her bitkide bir ana gövde ve bir yedek yavru bırakılır; diğer yavrular kesilir.",
      },
      {
        title: "Çiçeklenme ve hevenk",
        duration: "Dikimden ~1 yıl",
        description: "Gövdenin tepesinden mor bir çiçek salkımı çıkar; tarakları oluşturan muzlar bunun üzerinde dizilir. Son taraklardan sonraki erkek çiçek kısmı (muz kalbi) kesilir.",
      },
      {
        title: "Hasat ve yenileme",
        duration: "Çiçeklenmeden 3–5 ay",
        description: "Muzlar dolgunlaşıp köşeleri yuvarlaklaştığında hevenk yeşilken kesilir ve serinde olgunlaştırılır. Meyve vermiş gövde dipten kesilir; yerini yavru alır.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: büyük saksıda yeşil bir süs bitkisi olarak yetişir ama meyve vermesi beklenmemeli.",
      tips: [
        "Bodur Cavendish gibi küçük çeşitler 60+ litrelik saksıda süs bitkisi olarak yetiştirilebilir.",
        "Kışı 12 °C'nin üzerinde, çok aydınlık bir yerde geçirmelidir.",
        "Rüzgâr yaprakları yırtar; korunaklı bir köşe seçin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede açıkta yalnızca Anamur–Alanya kıyı şeridinde yetişir.",
      tips: [
        "Bitkiler arası 2,5–3 m bırakın.",
        "Rüzgâr kırıcı (duvar, çit) şarttır; yırtılan yapraklar verimi düşürür.",
        "Bol organik gübre ve düzenli sulama yapın.",
        "Ağır hevenkler gövdeyi devirebilir; meyve dönemindeki bitkileri destekleyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [4, 5, 6],
        harvest: [10, 11, 12, 1, 2, 3, 4],
        note: "Açıkta yalnızca Anamur–Alanya arasındaki dar, donsuz kıyı şeridinde; diğer kıyılarda sera gerekir.",
      },
      guneydogu: {
        harvest: [],
        note: "Kış donları nedeniyle açıkta yetişmez.",
      },
      iliman: {
        harvest: [],
        note: "Açıkta yetişmez; büyük saksıda süs bitkisi olarak yetiştirilebilir.",
      },
      karasal: {
        harvest: [],
        note: "Açıkta yetişmez; büyük saksıda süs bitkisi olarak yetiştirilebilir.",
      },
      sert: {
        harvest: [],
        note: "Açıkta yetişmez.",
      },
    },
    problems: [
      {
        name: "Yaprakların kararması ve gövdenin yumuşaması",
        solution: "Soğuk zararıdır; 10 °C'nin altında büyüme durur, donda bitki ölür. Soğuk gecelerde örtün.",
      },
      {
        name: "Yaprakların şeritler halinde yırtılması",
        solution: "Rüzgâr zararıdır; rüzgâr kırıcı kurun.",
      },
      {
        name: "Bitkinin zayıflayıp devrilmesi (kök nematodları)",
        solution: "Hastalıksız doku kültürü fidesi kullanın, aynı yere sürekli muz dikmeyin.",
      },
      {
        name: "Meyve kabuğunda lekeler (trips)",
        solution: "Hevenk çıktığında poşetle örtmek meyveyi korur.",
      },
    ],
  },

  avocado: {
    difficulty: "Zor",
    lifespan: "Çok yıllık, her dem yeşil ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 3–4 yıl; çekirdekten 8–15 yıl",
    sun: "Tam güneş; genç ağaçlar sert güneşten korunmalı",
    water: "Düzenli ve derin; su birikmemeli",
    soil: "Çok süzek, havadar, hafif asidik; su tutan toprakta kök çürür",
    intro: "Avokado, dona ve suda kalmaya karşı çok hassas tropikal bir ağaçtır. Türkiye'de açıkta yalnızca Akdeniz kıyısının donsuz şeridinde yetişir. Mutfakta çimlendirilen çekirdekten güzel bir bitki çıkar ama meyve vermesi için yıllarca ve şanslı olmak gerekir.",
    stages: [
      {
        title: "Neden aşılı fidan?",
        duration: "Önemli not",
        description: "Çekirdekten çıkan avokado 8–15 yılda meyveye geçer ve meyvesi ana ağaca benzemeyebilir. Hass, Fuerte ve Bacon gibi bilinen çeşitlerin aşılı fidanları 3–4 yılda ürün verir.",
      },
      {
        title: "Çeşit ve tozlanma",
        duration: "Dikimden önce",
        description: "Avokado çiçekleri gün içinde önce dişi, sonra erkek evrede açılır; A ve B tipi iki farklı çeşidi yan yana dikmek (ör. Hass ile Fuerte) meyve tutumunu belirgin artırır.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar",
        description: "Donlar geçtikten sonra, rüzgâra kapalı ve suyu çok iyi süzen bir yere, hafif tümsek üzerine dikilir. İlk yaz gövde güneş yanığına karşı beyaz badana ya da gölgeyle korunur.",
      },
      {
        title: "Büyüme ve çiçeklenme",
        duration: "Şubat–Nisan",
        description: "Ağaç binlerce çiçek açar ama bunların çok azı meyveye dönüşür; bu normaldir.",
      },
      {
        title: "Hasat",
        duration: "Kasım–Mart",
        description: "Avokado ağaçta yumuşamaz. Meyve yeterli irilik ve yağ oranına ulaşınca sertken toplanır, oda sıcaklığında birkaç günde olgunlaşır. Ağaçta aylarca bekleyebilir.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: saksıda yeşil bir süs bitkisi olur ama meyve vermesi beklenmemeli.",
      tips: [
        "Çekirdeği kürdanlarla bir bardak suya yarı batırıp birkaç haftada çimlendirebilirsiniz.",
        "Saksı toprağı çok süzek olmalı; altında su biriktirmeyin.",
        "Kışı 10 °C'nin üzerinde ve aydınlık bir yerde geçirin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede açıkta yalnızca sıcak kıyı kuşağının donsuz kesimlerinde yetişir.",
      tips: [
        "Ağaçlar arası 6–8 m bırakın.",
        "Ağır topraklarda mutlaka tümsek üzerine dikin.",
        "Toprağı kalın malçla örtün; kökler yüzeye yakın ve hassastır.",
        "Rüzgâr kırıcı kullanın; dallar kolay kırılır.",
      ],
    },
    calendar: {
      sicak: {
        plant: [3, 4, 5],
        harvest: [11, 12, 1, 2, 3],
        note: "Alanya, Gazipaşa, Anamur ve Mersin kıyılarında yetişir; -2 °C'nin altındaki don genç ağacı öldürebilir.",
      },
      guneydogu: {
        harvest: [],
        note: "Kış donları nedeniyle açıkta yetişmez.",
      },
      iliman: {
        harvest: [],
        note: "Açıkta yetişmez; saksıda süs bitkisi olarak yetiştirilebilir.",
      },
      karasal: {
        harvest: [],
        note: "Açıkta yetişmez; saksıda süs bitkisi olarak yetiştirilebilir.",
      },
      sert: {
        harvest: [],
        note: "Açıkta yetişmez.",
      },
    },
    problems: [
      {
        name: "Yaprakların solup ağacın gerilemesi (kök çürüklüğü)",
        solution: "Avokadonun en ciddi sorunudur. Su tutan toprakta görülür; süzek toprak, tümsek dikim ve dikkatli sulama şarttır.",
      },
      {
        name: "Yaprak uçlarında kahverengi yanıklar",
        solution: "Tuzlu su ya da toprak, kuru rüzgâr veya aşırı gübre sebep olur. Derin sulamayla tuzları yıkayın.",
      },
      {
        name: "Don zararı",
        solution: "Genç ağaçlar soğuk gecelerde örtülmelidir.",
      },
      {
        name: "Meyve dökümü",
        solution: "Su stresi ve sıcak rüzgâr meyve dökümünü artırır; düzenli sulayın.",
      },
    ],
  },

  persimmon: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 3–4 yıl",
    sun: "Tam güneş",
    water: "Orta; meyve büyürken düzenli",
    soil: "Derin, süzek; seçici değil",
    intro: "Trabzon hurması, hastalık ve zararlıya az yakalanan, geç çiçek açtığı için geç donlardan etkilenmeyen ve çoğu çeşidi tek başına meyve tutan, bakımı kolay bir ağaçtır. Sonbaharda kızıl yaprakları ve turuncu meyveleriyle bahçenin en süslü ağacı olur.",
    stages: [
      {
        title: "Çeşit seçimi",
        duration: "Dikimden önce",
        description: "Buruk çeşitler (Hachiya tipi) tamamen yumuşayınca yenir; buruk olmayanlar (Fuyu tipi) elma gibi sertken yenebilir. Fidanlar genellikle karaelma (Diospyros lotus) anacına aşılıdır.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir. Kazık kökü derine gider; fidanı kökünü bozmadan, dikkatle dikin.",
      },
      {
        title: "Şekil verme",
        duration: "2.–3. yıl",
        description: "Dalları kırılgandır; kuvvetli ve geniş açılı ana dallar seçin. Az budama ister.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mayıs",
        description: "Geç ve göze çarpmayan çiçekler açar; çoğu çeşit tozlanmadan da çekirdeksiz meyve verir.",
      },
      {
        title: "Hasat",
        duration: "Ekim–Aralık",
        description: "Meyveler tam turuncu renge dönünce makasla, sapının bir kısmı bırakılarak kesilir. Yapraklar döküldükten sonra da ağaçta bekleyebilir; ama sert donlardan önce toplayın.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur çeşitlerle büyük saksıda yetişebilir.",
      tips: [
        "En az 50 litrelik saksı ve bodur bir çeşit seçin.",
        "Saksıda meyve dökümü olmaması için yazın toprağı kurutmayın.",
        "Kışın saksıyı sarın ama içeri almayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede az bakımla düzenli ve bol ürün verir.",
      tips: [
        "Ağaçlar arası 5–6 m bırakın.",
        "Ağır yükte dalları destekleyin; odunu kırılgandır.",
        "Fazla azotlu gübre meyve dökümünü artırır.",
        "Kuşlar olgun meyveyi sever; yumuşamaya başlayanları erken toplayın.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [10, 11, 12],
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [10, 11],
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [10, 11],
        note: "Karadeniz ve Marmara kıyılarında bahçelerin klasik ağacıdır.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [10, 11],
        note: "-15 °C'ye kadar dayanır; daha sert kışlarda genç ağaçları sarın.",
      },
      sert: {
        harvest: [],
        note: "Kış soğukları ve kısa yaz nedeniyle açıkta önerilmez.",
      },
    },
    problems: [
      {
        name: "Meyve dökümü",
        solution: "Yaz kuraklığı ve fazla azot sebep olur. Düzenli sulayın, gübreyi abartmayın.",
      },
      {
        name: "Dal kırılması",
        solution: "Odun kırılgandır; ağır yükte dalları destekleyin, meyveleri seyreltin.",
      },
      {
        name: "Kabuklu bit ve unlu bit",
        solution: "Dal ve meyvelerde görülür; kış sonunda yazlık yağ uygulayın.",
      },
      {
        name: "Kuşlar",
        solution: "Yumuşayan meyveleri hedef alır; meyveleri renk alınca toplayıp içeride yumuşatın.",
      },
    ],
  },

  medlar: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık küçük ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Fidandan 3–4 yıl",
    sun: "Tam güneş ya da yarı gölge",
    water: "Orta; kurak dönemlerde düzenli",
    soil: "Seçici değil; nemli ve hafif asidik toprakları sever",
    intro: "Muşmula, unutulmaya yüz tutmuş ama yetiştirmesi en kolay meyvelerdendir: soğuğa dayanıklıdır, az hastalanır, küçük kalır ve tek başına meyve verir. Tek farkı, meyvesinin ağaçta değil, toplandıktan sonra bekletilerek yenebilir hale gelmesidir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Tohumdan yetiştirmek mümkün ama yavaştır; aşılı fidanlar birkaç yılda meyve verir. Muşmula kendine verimlidir.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir. Yarı gölgeye dayandığı için bahçenin daha az güneş alan köşelerine de uygundur.",
      },
      {
        title: "Şekil verme",
        duration: "2.–3. yıl",
        description: "Doğal olarak yayvan ve dekoratif bir taç oluşturur; az budama yeterlidir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Mayıs",
        description: "İri beyaz çiçekleri geç açar; bu yüzden geç donlardan nadiren etkilenir.",
      },
      {
        title: "Hasat ve yumuşatma",
        duration: "Ekim–Kasım",
        description: "Meyveler ilk hafif donlardan sonra, sert ve buruk haldeyken toplanır. Serin bir yerde birkaç hafta bekletilerek kahverengileşip yumuşaması beklenir; buna yumuşatma denir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Küçük kaldığı için büyük saksıda yetişebilir.",
      tips: [
        "En az 40–50 litrelik saksı yeterlidir.",
        "Yarı gölgeli balkonlarda da meyve verir.",
        "Kışın saksıyı sarın; ağacın kendisi soğuğa dayanıklıdır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede neredeyse bakımsız yetişir.",
      tips: [
        "Ağaçlar arası 4–5 m bırakın.",
        "Az gübre ve az ilaç ister.",
        "Meyveleri ağaçta yumuşamaya bırakmayın; kuşlar ve çürüme sorun olur.",
        "Kuru ve çapraz dalları kışın temizleyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [11, 12],
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [10, 11],
        note: "Sıcak ve kuru ovalarda yazın düzenli sulama gerekir.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [10, 11, 12],
        note: "Karadeniz ve Marmara muşmulanın doğal yayılış alanıdır.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [10, 11],
      },
      sert: {
        plant: [4, 5],
        harvest: [10],
        note: "Soğuğa dayanıklıdır; kısa yaz nedeniyle meyveler küçük kalabilir.",
      },
    },
    problems: [
      {
        name: "Yapraklarda kahverengi lekeler (yaprak lekesi)",
        solution: "Dökülen yaprakları toplayın, taç içini havadar tutun.",
      },
      {
        name: "Meyvelerin ağaçta çürümesi",
        solution: "Hasatı geciktirmeyin; meyveler sertken toplanıp içeride yumuşatılmalıdır.",
      },
      {
        name: "Tırtıllar",
        solution: "İlkbaharda yaprakları yiyen tırtılları elle toplayın.",
      },
      {
        name: "Ateş yanıklığı",
        solution: "Nadir de olsa görülür; kararmış dalları sağlam kısımdan kesip imha edin.",
      },
    ],
  },

  chestnut: {
    difficulty: "Orta",
    lifespan: "Çok yıllık, çok büyük ve uzun ömürlü ağaç",
    propagation: "Aşılı fidan",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 4–6 yıl",
    sun: "Tam güneş",
    water: "Orta; kurak yazlarda derin sulama",
    soil: "Asidik–nötr, kireçsiz, derin ve süzek",
    intro: "Kestane, yüzyıllarca yaşayan ve 20–30 metreye ulaşabilen görkemli bir ağaçtır. Kireçli topraktan hiç hoşlanmaz ve tek başına meyve tutmaz; bu iki şart sağlanırsa geniş bir bahçede kuşaklar boyu ürün verir.",
    stages: [
      {
        title: "Toprak ve yer seçimi",
        duration: "Dikimden önce",
        description: "Kestanenin en önemli şartı kireçsiz topraktır; Karadeniz, Marmara ve Ege'nin dağlık kesimlerindeki asidik topraklar idealdir. Ağaç çok büyüyeceği için evden ve yapılardan uzak geniş bir alan gerekir.",
      },
      {
        title: "Fidan ve tozlayıcı",
        duration: "Dikimden önce",
        description: "Kestane kendine verimsizdir; en az iki farklı ağaç birbirine 30 metreden yakın dikilmelidir. Aşılı fidanlar tohumdan çıkanlara göre çok daha erken ve iri meyve verir.",
      },
      {
        title: "Dikim ve ilk yıllar",
        duration: "1.–4. yıl",
        description: "Dinlenme döneminde dikilir. İlk yıllarda düzenli sulama ve yabani ot kontrolü gerekir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Haziran",
        description: "Uzun, krem renkli ve güçlü kokulu çiçek başakları açar; tozlanma rüzgâr ve böceklerle olur.",
      },
      {
        title: "Hasat",
        duration: "Eylül–Kasım",
        description: "Dikenli kabuklar (kirpi) açılıp meyveler yere düşünce toplanır. Kalın eldiven kullanın; toplanan kestaneler serinde saklanır.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: çok büyük bir ağaç olur ve tozlayıcı ister.",
      tips: [
        "Saksıda uzun yıllar yaşayamaz ve meyve vermesi pek olası değildir.",
        "Kestane sevenler için en iyi yol, bahçe ya da bağ evi gibi geniş bir alandır.",
        "Fide olarak saksıda birkaç yıl büyütülüp sonra bahçeye aktarılabilir.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Geniş, kireçsiz topraklı bahçelerde kuşaklar boyu ürün verir.",
      tips: [
        "Ağaçlar arası en az 10–12 m bırakın.",
        "İki farklı ağaç dikmeyi unutmayın.",
        "Kabuk çatlaklarından giren dal kanserine karşı ağacı yaralamaktan kaçının; kesik yerleri macunlayın.",
        "Gal arısının oluşturduğu sürgün urlarını fark ederseniz il tarım müdürlüğüne bildirin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [10, 11],
        note: "Yalnızca serin, dağlık ve kireçsiz kesimlerde (ör. Ödemiş, Bozdağ, Aydın dağları); sıcak ve kireçli kıyı ovaları uygun değildir.",
      },
      guneydogu: {
        harvest: [],
        note: "Kireçli toprak ve kuru sıcak kestaneye uygun değildir; önerilmez.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [9, 10, 11],
        note: "Bursa, Sinop ve Karadeniz kıyıları kestanenin anavatanlarındandır.",
      },
      karasal: {
        plant: [3, 4],
        harvest: [10],
        note: "Toprağınız kireçliyse yetişmez; iç Karadeniz'in kireçsiz, serin yamaçlarında denenebilir.",
      },
      sert: {
        harvest: [],
        note: "Sert kışlar ve kısa yaz nedeniyle önerilmez.",
      },
    },
    problems: [
      {
        name: "Gövde ve dallarda turuncu çatlaklar, dal kuruması (kestane dal kanseri)",
        solution: "Türkiye'de kestaneliklerin en büyük sorunudur. Hastalıklı dalları kesip yakın, aletleri dezenfekte edin; ağacı yaralamaktan kaçının.",
      },
      {
        name: "Sürgünlerde urlar (kestane gal arısı)",
        solution: "Sürgün ve yapraklarda kırmızımsı urlar oluşturur; biyolojik mücadele için tarım müdürlüğüne başvurun.",
      },
      {
        name: "Meyvede kurt (kestane içkurdu)",
        solution: "Yere düşen meyveleri hızlı toplayın, kurtlu olanları imha edin.",
      },
      {
        name: "Yaprak sararması",
        solution: "Kireçli toprak demir alımını engeller; kestaneyi kireçli toprağa dikmeyin.",
      },
    ],
  },

  loquat: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık, her dem yeşil ağaç",
    propagation: "Aşılı fidan (çekirdekten de yetişir)",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 2–4 yıl; çekirdekten 6–8 yıl",
    sun: "Tam güneş",
    water: "Düzenli; meyve gelişirken bol",
    soil: "Seçici değil; süzek olsun",
    intro: "Yenidünya, kışın çiçek açıp ilkbaharda meyve veren ilginç bir ağaçtır. Ağacın kendisi soğuğa oldukça dayanıklı olsa da kış ortasında açan çiçekleri -3 °C'nin altındaki donlarda yanar; bu yüzden düzenli meyve için ılık kışlı kıyı bölgeleri gerekir.",
    stages: [
      {
        title: "Fidan seçimi",
        duration: "Dikimden önce",
        description: "Çekirdekten kolayca çimlenir ama meyveye geç geçer ve kalitesi değişkendir. İri ve tatlı meyve için aşılı fidan tercih edin. Çoğu çeşit kendine verimlidir.",
      },
      {
        title: "Dikim",
        duration: "İlkbahar ya da sonbahar",
        description: "Güneşli ve soğuk rüzgârdan korunan bir yere dikilir.",
      },
      {
        title: "Büyüme",
        duration: "İlk yıllar",
        description: "Yuvarlak, her dem yeşil ve iri yapraklı bir taç oluşturur; az budama ister. Hasattan sonra yapılan hafif budama gelecek yılın çiçeklenmesini destekler.",
      },
      {
        title: "Çiçeklenme",
        duration: "Kasım–Ocak",
        description: "Kokulu, krem renkli çiçek salkımları kışın açar. Don olan gecelerde çiçekler ve küçük meyveler zarar görebilir.",
      },
      {
        title: "Seyreltme ve hasat",
        duration: "Nisan–Haziran",
        description: "Salkım başına 4–6 meyve bırakmak meyveleri iri yapar. Meyve tam renk alıp hafif yumuşayınca salkımla birlikte kesilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksıda hem süs hem meyve ağacı olarak yetişir.",
      tips: [
        "En az 40–50 litrelik saksı kullanın.",
        "Soğuk bölgelerde kışı donsuz ve aydınlık bir yerde geçirirse çiçekleri korunur.",
        "Meyve gelişirken toprağı kurutmayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Ilık kışlı bahçelerde bakımı kolay bir meyve ve süs ağacıdır.",
      tips: [
        "Ağaçlar arası 5–6 m bırakın.",
        "Kış donlarından korunan, güneye bakan bir yer seçin.",
        "Meyve salkımlarını seyreltin.",
        "Olgunlaşan meyveleri kuşlara karşı erken toplayın.",
      ],
    },
    calendar: {
      sicak: {
        plant: [3, 4, 10],
        harvest: [4, 5],
        note: "Ilık kışlar yenidünyaya idealdir; erkenci meyveler Nisan'da başlar.",
      },
      guneydogu: {
        harvest: [],
        note: "Kış donları çiçekleri yaktığı için düzenli meyve vermez; korunaklı yerlerde süs ağacı olarak yetişebilir.",
      },
      iliman: {
        plant: [4, 5],
        harvest: [5, 6],
        note: "İstanbul ve Marmara kıyılarında yaygındır; sert geçen kışlarda çiçekler donar ve o yıl meyve az olur.",
      },
      karasal: {
        harvest: [],
        note: "Kış soğukları nedeniyle açıkta meyve vermez; saksıda yetiştirip kışı içeride geçirebilirsiniz.",
      },
      sert: {
        harvest: [],
        note: "Açıkta yetişmez.",
      },
    },
    problems: [
      {
        name: "Yaprak ve meyvede kara lekeler (yenidünya karalekesi)",
        solution: "Yağışlı kışlarda yaygınlaşır. Hastalıklı yaprakları toplayın, ağacı havadar tutun.",
      },
      {
        name: "Meyvede kurt (Akdeniz meyve sineği)",
        solution: "Sinek tuzakları kullanın, yere düşen meyveleri toplayın.",
      },
      {
        name: "Çiçeklerin kararması",
        solution: "Don zararıdır; soğuk gecelerde küçük ağaçları örtün.",
      },
      {
        name: "Ateş yanıklığı",
        solution: "Kararmış dalları sağlam kısımdan kesip imha edin.",
      },
    ],
  },

  "cornelian-cherry": {
    difficulty: "Kolay",
    lifespan: "Çok yıllık, çok uzun ömürlü çalı ya da küçük ağaç",
    propagation: "Aşılı fidan ya da köklü fide",
    plantLabel: "Fidan dikimi",
    timeToHarvest: "Aşılı fidandan 3–4 yıl",
    sun: "Tam güneş ya da yarı gölge",
    water: "Orta; kurak yazlarda düzenli",
    soil: "Seçici değil; kireçli topraklara da dayanır",
    intro: "Kızılcık, yüz yılı aşan ömrüyle, hastalığa ve soğuğa dayanıklılığıyla en zahmetsiz meyve çalılarındandır. Kış sonunda, yapraklar çıkmadan dalları sarı çiçeklerle kaplar; bahçede baharın ilk haberini verir.",
    stages: [
      {
        title: "Fidan ve eş seçimi",
        duration: "Dikimden önce",
        description: "Tohumdan yetişmesi çok yavaştır; aşılı ya da köklü fidan alın. Kendine kısmen verimsizdir; iki farklı bitki dikmek verimi belirgin artırır.",
      },
      {
        title: "Dikim",
        duration: "İlk yıl",
        description: "Dinlenme döneminde dikilir. Yarı gölgeye dayandığı için orman kenarı ya da büyük ağaçların yakını da uygundur.",
      },
      {
        title: "Büyüme",
        duration: "1.–4. yıl",
        description: "Yavaş büyür; ilk yıllarda düzenli sulama ve yabani ot temizliği yeterlidir. Çalı ya da tek gövdeli ağaç şeklinde yetiştirilebilir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Şubat–Mart",
        description: "Meyve ağaçlarının en erken çiçek açanıdır; çiçekleri soğuğa oldukça dayanıklıdır.",
      },
      {
        title: "Hasat",
        duration: "Ağustos–Eylül",
        description: "Meyve koyu kırmızıya dönüp hafifçe yumuşayınca toplanır; tam olgun meyveler dal sallanınca düşer.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksıda yetişebilir; kış çiçekleriyle balkonu süsler.",
      tips: [
        "En az 40 litrelik saksı kullanın.",
        "Yarı gölgeli balkonlarda da meyve verir.",
        "Verim için iki farklı bitkiyi yan yana koyun.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede bakım istemeyen, çok uzun ömürlü bir meyve çalısıdır.",
      tips: [
        "Bitkiler arası 3–4 m bırakın.",
        "Çit olarak da dikilebilir.",
        "Hastalık ve zararlı nadirdir; ilaçlama genellikle gerekmez.",
        "Kuru ve çapraz dalları kış sonunda temizleyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [8],
        note: "Sıcak kıyı ovalarında zayıf kalır; serin ve yüksek kesimlerde daha iyi sonuç verir.",
      },
      guneydogu: {
        plant: [11, 12, 2, 3],
        harvest: [8, 9],
        note: "Yazın düzenli sulama ve öğleden sonra gölge fayda sağlar.",
      },
      iliman: {
        plant: [11, 12, 2, 3],
        harvest: [8, 9],
        note: "Karadeniz ve Marmara'nın orman kenarları kızılcığın doğal yaşam alanıdır.",
      },
      karasal: {
        plant: [11, 3, 4],
        harvest: [8, 9],
      },
      sert: {
        plant: [4, 5],
        harvest: [9],
        note: "Soğuğa çok dayanıklıdır.",
      },
    },
    problems: [
      {
        name: "Meyve azlığı",
        solution: "Tozlayıcı eksikliğidir; yakına farklı bir kızılcık dikin.",
      },
      {
        name: "Kuşlar",
        solution: "Olgun meyveleri sever; hasatı geciktirmeyin.",
      },
      {
        name: "Yaprak biti",
        solution: "Genç sürgünlerde görülebilir; tazyikli suyla temizleyin.",
      },
      {
        name: "Yaprak lekesi",
        solution: "Nemli yıllarda görülür; dökülen yaprakları toplayın.",
      },
    ],
  },

  cucumber: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan ya da fide)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 50–65 gün",
    sun: "Tam güneş",
    water: "Bol ve düzenli; toprak kurumamalı",
    soil: "Organik maddesi bol, süzek, sıcak",
    intro: "Salatalık hızlı büyüyen, bir file ya da ip üzerine sarıldığında az yer kaplayan ve iyi bakılırsa her gün meyve veren bir sebzedir. Sıcağı sever, dona hiç dayanamaz ve düzensiz sulamayı acı meyveyle cezalandırır.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "4–8 gün",
        description: "Toprak 16 °C'nin üstüne ısınınca tohumlar 2 cm derinliğe, ocaklara 2–3 tane ekilir. Soğuk bölgelerde içeride, saksılarda 3–4 hafta önceden fide hazırlanabilir.",
      },
      {
        title: "Büyüme ve destek",
        duration: "2–4 hafta",
        description: "Bitki sülükleriyle tırmanır. Bir file, kafes ya da ip üzerinde yetiştirmek yer kazandırır, meyveleri düz ve temiz tutar, hastalığı azaltır.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ekimden 4–6 hafta",
        description: "Klasik çeşitlerde erkek ve dişi çiçekler ayrıdır, arılar tozlar. Beith Alpha tipi pek çok modern çeşit ise tozlanmadan meyve verir; balkon ve sera için idealdir.",
      },
      {
        title: "Hasat",
        duration: "Çiçekten 7–10 gün",
        description: "Meyveler genç ve sertken, 2 günde bir toplanır. Bitkide büyümeye bırakılan meyve hem acılaşır hem de yeni meyve oluşumunu yavaşlatır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkonda saksıda ve ip üzerinde rahatça yetişir.",
      tips: [
        "Bitki başına en az 20–30 litrelik saksı kullanın.",
        "Tozlanma gerektirmeyen (partenokarp) çeşitleri seçin.",
        "Bitkiyi yukarı doğru bir ip ya da fileye sardırın.",
        "Sıcak günlerde her gün sulayın; kuraklık meyveyi acılaştırır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede file ya da sırıkla bol ürün verir.",
      tips: [
        "File üzerinde bitki arası 30–40 cm, yerde yayılarak 60–90 cm bırakın.",
        "Damla sulama ve malç yaprakları kuru, toprağı nemli tutar.",
        "Kavun, karpuz ve kabakla aynı aileden olduğu için aynı yere üst üste dikmeyin.",
        "Yaz ortasında ikinci bir ekim yaparak sonbahara kadar hasat edin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [3, 4, 8],
        harvest: [5, 6, 7, 8, 9, 10],
        note: "Ağustos'taki ikinci ekim sonbahar ürünü sağlar.",
      },
      guneydogu: {
        sow: [3, 4],
        harvest: [5, 6, 7, 8, 9],
        note: "Temmuz–Ağustos sıcağında öğleden sonra gölgeleme yapın.",
      },
      iliman: {
        sow: [4, 5, 6],
        harvest: [6, 7, 8, 9],
      },
      karasal: {
        sow: [5, 6],
        harvest: [7, 8, 9],
        note: "Mayıs ortasından önce dışarı ekmeyin.",
      },
      sert: {
        sow: [6],
        harvest: [8, 9],
        note: "Mayıs'ta içeride fide hazırlayıp Haziran'da dikmek hasadı öne çeker.",
      },
    },
    problems: [
      {
        name: "Yapraklarda beyaz tabaka (külleme)",
        solution: "Yaz ortasında yaygındır. Bitkileri havadar tutun, hastalıklı yaprakları alın.",
      },
      {
        name: "Yaprak üstünde köşeli sarı lekeler, altında gri küf (mildiyö)",
        solution: "Nemli ve serin havalarda çıkar. Yaprakları ıslatmadan dipten sulayın.",
      },
      {
        name: "Acı meyve",
        solution: "Düzensiz sulama ve sıcak stresinden kaynaklanır. Toprağı eşit nemde tutun.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak, kuru havada yaprak altlarını suyla yıkayın.",
      },
    ],
  },

  eggplant: {
    difficulty: "Orta",
    lifespan: "Tek yıllık",
    propagation: "Tohumdan fide ya da hazır fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 70–90 gün",
    sun: "Tam güneş; bol sıcak",
    water: "Düzenli ve derin",
    soil: "Organik maddesi bol, süzek, sıcak (pH 6–7)",
    intro: "Patlıcan, domatesin akrabasıdır ama ondan daha çok sıcak ister: geceler soğuk olduğu sürece büyümez. Sıcak bir yaz ve güneşli bir köşe bulduğunda ise balkonda bile bol ürün verir.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "7–14 gün",
        description: "Tohumlar 25–30 °C'de, içeride viyollere ekilir; çimlenme domatesten yavaştır.",
      },
      {
        title: "Fide dönemi",
        duration: "8–10 hafta",
        description: "Fideler 4–6 yapraklı olana kadar sıcak ve aydınlık bir yerde büyütülür, dikimden önce bir hafta dış havaya alıştırılır.",
      },
      {
        title: "Dikim",
        duration: "Geceler 15 °C'yi geçince",
        description: "Soğuk toprakta patlıcan haftalarca durgun kalır; aceleye gerek yoktur. Dikimden sonra bir destek çubuğu konur.",
      },
      {
        title: "Çiçek ve meyve",
        duration: "Dikimden 4–6 hafta",
        description: "Mor çiçekler kendine tozlanır. Çok sıcak (35 °C üstü) ya da soğuk gecelerde çiçek dökümü olur.",
      },
      {
        title: "Hasat",
        duration: "Yaz boyu",
        description: "Kabuk parlakken, parmakla bastırınca hafifçe geri dönüyorsa toplanır. Mat kabuklu, sertleşmiş meyve fazla beklemiştir. Sapı makasla kesin.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Güneşli balkonda saksıda iyi ürün verir.",
      tips: [
        "Bitki başına en az 20 litrelik saksı kullanın.",
        "Kemer gibi ince ve uzun çeşitler saksıda daha verimlidir.",
        "Meyveler ağırlaşınca bitkiyi bir çubuğa bağlayın.",
        "Sıcak duvar önü gibi en sıcak köşeyi patlıcana ayırın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak bahçelerde yaz boyunca bol meyve verir.",
      tips: [
        "Sıra arası 70–80 cm, sıra üzeri 50–60 cm bırakın.",
        "Domates, biber ve patatesle aynı aileden olduğu için ekim nöbeti uygulayın.",
        "Toprağı malçla örtün; patlıcan nemli ve sıcak toprağı sever.",
        "İlk meyveleri erken toplamak bitkinin yeni meyve vermesini hızlandırır.",
      ],
    },
    calendar: {
      sicak: {
        sow: [12, 1],
        plant: [3, 4],
        harvest: [6, 7, 8, 9, 10],
      },
      guneydogu: {
        sow: [1, 2],
        plant: [4],
        harvest: [6, 7, 8, 9, 10],
        note: "Uzun ve sıcak yaz patlıcana çok uygundur; Temmuz–Ağustos'ta düzenli sulayın.",
      },
      iliman: {
        sow: [2, 3],
        plant: [5],
        harvest: [7, 8, 9, 10],
      },
      karasal: {
        sow: [3],
        plant: [5, 6],
        harvest: [7, 8, 9],
        note: "Geceler ısınmadan dikmeyin; Mayıs sonu–Haziran başı en güvenli dönemdir.",
      },
      sert: {
        sow: [3, 4],
        plant: [6],
        harvest: [8, 9],
        note: "Zor: kısa ve serin yaz yetmeyebilir; örtü altı ya da güney duvarı önü gerekir.",
      },
    },
    problems: [
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Patlıcanın en yaygın zararlısıdır. Yaprak altlarını suyla yıkayın, bitkiyi susuz bırakmayın.",
      },
      {
        name: "Yaprakları yiyen sarı-siyah çizgili böcekler (patates böceği)",
        solution: "Böcekleri ve yaprak altındaki turuncu yumurtaları elle toplayın.",
      },
      {
        name: "Bitkinin bir yanının solması (solgunluk)",
        solution: "Toprak kaynaklı mantardır; aynı yere 3–4 yıl domates, biber, patates ya da patlıcan dikmeyin.",
      },
      {
        name: "Yaprak altında beyaz uçuşan böcekler (beyaz sinek)",
        solution: "Sarı yapışkan tuzak ve arapsabunlu su kullanın.",
      },
    ],
  },

  "green-bean": {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 55–70 gün",
    sun: "Tam güneş",
    water: "Düzenli; çiçeklenme ve bakla döneminde bol",
    soil: "Süzek, orta verimli; fazla azot istemez",
    intro: "Fasulye, doğrudan toprağa ekilen, hızlı ve bereketli bir sebzedir. Kökleriyle havadaki azotu toprağa bağladığı için toprağı da iyileştirir. Sırık çeşitler dikey alanı, bodur (oturak) çeşitler ise küçük kutuları değerlendirir.",
    stages: [
      {
        title: "Ekim",
        duration: "Toprak ısınınca",
        description: "Tohumlar toprak 15 °C'nin üstüne ısınınca 3–4 cm derinliğe ekilir; soğuk ve ıslak toprakta çürür. Fasulye fideyle dikilmeyi pek sevmez, doğrudan ekim en iyisidir.",
      },
      {
        title: "Çimlenme ve destek",
        duration: "1–3 hafta",
        description: "Bitki çıktıktan sonra sırık çeşitler için 2 m'lik sırıklar ya da ip kurulur; bitki kendiliğinden sarılır. Bodur çeşitler destek istemez.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ekimden 5–7 hafta",
        description: "Beyaz ya da mor çiçekler kendine tozlanır. Aşırı sıcak ve kuraklık çiçek dökümüne yol açar.",
      },
      {
        title: "Hasat",
        duration: "Çiçekten 1–2 hafta",
        description: "Baklalar genç ve taneler belirginleşmeden toplanır. 2–3 günde bir hasat bitkinin daha çok bakla vermesini sağlar.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur çeşitler kutuda, sırık çeşitler balkon korkuluğunda yetişir.",
      tips: [
        "Bodur çeşitler için 20 cm derin balkon kutusu yeterlidir.",
        "Sırık çeşitleri bir ip ya da kafes yardımıyla yukarı sardırın.",
        "Toprağı nemli tutun ama su biriktirmeyin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kolay ve bol verimli bir sebzedir.",
      tips: [
        "Sırık çeşitlerde sıra arası 70–80 cm, sıra üzeri 30–40 cm bırakın.",
        "Ekimi 2–3 hafta arayla birkaç kez yaparak hasadı yaza yayın.",
        "Fazla azotlu gübre vermeyin; bakla yerine yaprak yapar.",
        "Hasattan sonra kökleri toprakta bırakmak toprağı zenginleştirir.",
      ],
    },
    calendar: {
      sicak: {
        sow: [3, 4, 8],
        harvest: [5, 6, 7, 10, 11],
        note: "Ağustos ekimi sonbahar ürünü verir; yaz ortası sıcağında çiçekler dökülebilir.",
      },
      guneydogu: {
        sow: [3, 4, 8],
        harvest: [5, 6, 7, 10],
      },
      iliman: {
        sow: [4, 5, 6, 7],
        harvest: [6, 7, 8, 9, 10],
      },
      karasal: {
        sow: [5, 6],
        harvest: [7, 8, 9],
        note: "Mayıs ortasından önce ekmeyin; soğuk toprakta tohum çürür.",
      },
      sert: {
        sow: [6],
        harvest: [8, 9],
        note: "Kısa yaz için bodur ve erkenci çeşitleri seçin.",
      },
    },
    problems: [
      {
        name: "Sürgün uçlarında siyah böcek kümeleri (yaprak biti)",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Baklalarda çökük kahverengi lekeler (antraknoz)",
        solution: "Islak bitkilerle çalışmayın, sağlıklı tohum kullanın, ekim nöbeti uygulayın.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada yaprak altlarını suyla yıkayın.",
      },
      {
        name: "Tohumların çimlenmeden çürümesi",
        solution: "Soğuk ve ıslak toprakta görülür; toprak ısınana kadar ekimi bekleyin.",
      },
    ],
  },

  pea: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 60–80 gün",
    sun: "Tam güneş; serin hava",
    water: "Düzenli; çiçek ve bakla döneminde bol",
    soil: "Süzek, orta verimli; fazla azot istemez",
    intro: "Bezelye serin havayı seven, hafif donlara dayanan bir sebzedir. Sıcak bastırınca verimi hızla düşer; bu yüzden ılık bölgelerde kışın, serin bölgelerde ilkbaharda ekilir. Kendi topladığınız bezelyenin şekeri, pazardakiyle kıyaslanamaz.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar 3–5 cm derinliğe, 5 cm arayla doğrudan toprağa ekilir. Ekimden önce bir gece suda bekletmek çimlenmeyi hızlandırır.",
      },
      {
        title: "Çimlenme ve destek",
        duration: "1–3 hafta",
        description: "Bitki sülükleriyle tırmanır; çalı dalları, file ya da ip desteği kurulur. Bodur çeşitler kısa destekle yetinir.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ekimden 6–8 hafta",
        description: "Beyaz ya da mor çiçekler kendine tozlanır.",
      },
      {
        title: "Hasat",
        duration: "Çiçekten 3 hafta",
        description: "Baklalar dolgun, parlak ve taneler tatlıyken toplanır. Sık hasat yeni bakla oluşumunu sürdürür; sararan baklalar unlaşmıştır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Bodur çeşitler balkon kutusunda kolayca yetişir.",
      tips: [
        "20–25 cm derinliğinde balkon kutusu yeterlidir.",
        "Kısa bir file ya da çalı dalıyla destekleyin.",
        "Kar bezelyesi ve şeker bezelyesi gibi kabuğuyla yenen çeşitler balkonda daha verimli kullanılır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede ilkbaharın ilk ürünlerinden biridir.",
      tips: [
        "Sıra arası 50–70 cm, sıra üzeri 5 cm bırakın.",
        "Kuşlar tohumları ve fideleri sever; ekimden sonra file örtün.",
        "Hasattan sonra köklerini toprakta bırakın; toprağa azot kazandırır.",
        "Aynı yere 3 yıl üst üste bezelye ekmeyin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [10, 11, 12, 1],
        harvest: [2, 3, 4],
        note: "Kış sebzesidir; sıcaklar başlayınca verim düşer.",
      },
      guneydogu: {
        sow: [11, 12, 1, 2],
        harvest: [3, 4, 5],
      },
      iliman: {
        sow: [2, 3, 11],
        harvest: [4, 5, 6],
        note: "Kasım ekimi kışı fide olarak geçirip erken ürün verir; Şubat–Mart ekimi daha güvenlidir.",
      },
      karasal: {
        sow: [3, 4],
        harvest: [5, 6, 7],
        note: "Toprak işlenebilir hale gelir gelmez ekin; hafif donlara dayanır.",
      },
      sert: {
        sow: [4, 5],
        harvest: [6, 7, 8],
        note: "Serin yaz bezelyeye çok uygundur.",
      },
    },
    problems: [
      {
        name: "Yapraklarda beyaz tabaka (külleme)",
        solution: "Mevsim sonuna doğru artar. Erken ekim ve dayanıklı çeşitler sorunu azaltır.",
      },
      {
        name: "Tanelerde kurt (bezelye güvesi)",
        solution: "Erken ekim ve ince tül örtü zararı azaltır.",
      },
      {
        name: "Yaprak biti",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Kuşların tohum ve fideleri yemesi",
        solution: "Ekimden sonra bitkiler büyüyene kadar file örtün.",
      },
    ],
  },

  "broad-bean": {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Sonbahar ekiminde 5–6 ay, ilkbahar ekiminde 3 ay",
    sun: "Tam güneş",
    water: "Orta; çiçeklenme ve bakla döneminde düzenli",
    soil: "Seçici değil; ağır topraklarda da yetişir",
    intro: "Bakla, sebzelerin en soğuğa dayanıklılarındandır; ılık bölgelerde sonbaharda ekilir, kışı tarlada geçirir ve baharın ilk taze sebzesi olur. Kökleri toprağa azot bağlar; ardından ekilecek sebzeler için toprağı hazırlar.",
    stages: [
      {
        title: "Ekim",
        duration: "Sonbahar ya da kış sonu",
        description: "İri tohumlar 5–7 cm derinliğe, 15–20 cm arayla ekilir. Ilık bölgelerde Ekim–Kasım, soğuk bölgelerde toprak çözülür çözülmez ekilir.",
      },
      {
        title: "Kışlama ve büyüme",
        duration: "Kış",
        description: "Genç bitkiler -10 °C'ye kadar dayanır. İlkbaharda hızla boylanır; uzun çeşitler rüzgârda yatmaması için iple desteklenir.",
      },
      {
        title: "Çiçeklenme ve uç alma",
        duration: "İlkbahar",
        description: "Siyah benekli beyaz çiçekler kokuludur, arıları çeker. İlk baklalar tutunca sürgün uçlarını koparmak hem siyah biti önler hem baklaları besler; bu uçlar sebze olarak da pişirilir.",
      },
      {
        title: "Hasat",
        duration: "Mart–Haziran",
        description: "Kabuğuyla pişirilecekse baklalar parmak kalınlığındayken, iç bakla için taneler dolgunlaşınca toplanır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Derin bir kutu ya da saksıda yetişebilir.",
      tips: [
        "En az 25–30 cm derin kutu ya da saksı kullanın.",
        "Bodur çeşitler balkon için daha uygundur.",
        "Rüzgârlı balkonlarda bitkileri bir iple destekleyin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kışı geçirip baharın ilk ürününü veren kolay bir sebzedir.",
      tips: [
        "Sıra arası 50–60 cm, sıra üzeri 15–20 cm bırakın.",
        "Baklalar tutunca sürgün uçlarını alın.",
        "Hasattan sonra kökleri toprakta bırakın.",
        "Ardından domates, biber ya da kabak dikmek için ideal bir ön bitkidir.",
      ],
    },
    calendar: {
      sicak: {
        sow: [10, 11, 12],
        harvest: [2, 3, 4],
        note: "Kışın tarlada büyür; Ege'nin zeytinyağlı baklası bu kuşaktadır.",
      },
      guneydogu: {
        sow: [10, 11],
        harvest: [3, 4, 5],
      },
      iliman: {
        sow: [10, 11, 2],
        harvest: [4, 5, 6],
      },
      karasal: {
        sow: [3, 4],
        harvest: [6, 7],
        note: "Sonbahar ekimi sert kışta zarar görebilir; toprak çözülür çözülmez ilkbaharda ekin.",
      },
      sert: {
        sow: [4, 5],
        harvest: [7, 8],
        note: "Soğuğa dayanıklıdır; serin yaz baklaya uygundur.",
      },
    },
    problems: [
      {
        name: "Sürgün uçlarında siyah bit kümeleri (bakla biti)",
        solution: "En yaygın sorundur. Sürgün uçlarını koparın, kalanları tazyikli suyla temizleyin.",
      },
      {
        name: "Yapraklarda çikolata renkli lekeler (çikolata lekesi)",
        solution: "Nemli ve sık ekimlerde çıkar. Bitkileri seyrek ekin, havadar tutun.",
      },
      {
        name: "Yapraklarda pas renkli kabarcıklar (pas)",
        solution: "Mevsim sonunda görülür; hastalıklı bitki artıklarını uzaklaştırın.",
      },
      {
        name: "Bitkilerin rüzgârda yatması",
        solution: "Sıranın iki yanına kazık çakıp ip gerin.",
      },
    ],
  },

  okra: {
    difficulty: "Orta",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 50–65 gün",
    sun: "Tam güneş; bol sıcak",
    water: "Düzenli; kuraklığa orta dayanıklı",
    soil: "Süzek, sıcak, organik maddeli",
    intro: "Bamya, ebegümecigillerden, gerçek bir sıcak sever: toprak iyice ısınmadan çimlenmez, serin yazlarda büyümez. Ama sıcak bir yazda hızla boylanır, hibiskus benzeri güzel çiçekler açar ve her gün yeni meyve verir.",
    stages: [
      {
        title: "Ekim",
        duration: "Toprak 20 °C'yi geçince",
        description: "Sert kabuklu tohumlar ekimden önce bir gece ılık suda bekletilir ve 2–3 cm derinliğe ekilir. Soğuk toprakta çimlenmez ya da çürür.",
      },
      {
        title: "Büyüme",
        duration: "4–6 hafta",
        description: "Bitki sıcak havada hızla boylanır; seyreltme ile bitkiler arasında 30–40 cm bırakılır.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ekimden 6–8 hafta",
        description: "Sarı, ortası bordo hibiskus benzeri çiçekler sadece bir gün açık kalır; kendine tozlanır.",
      },
      {
        title: "Hasat",
        duration: "Çiçekten 3–5 gün",
        description: "Bamya çok hızlı büyür; meyveler küçükken her gün ya da gün aşırı toplanır. Kaçırılan meyve bir iki günde sertleşir. Eldiven kullanın; tüyleri cildi kaşındırabilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Sıcak ve güneşli balkonda saksıda yetişir.",
      tips: [
        "Bitki başına en az 15–20 litrelik saksı kullanın.",
        "Bodur çeşitler balkona daha uygundur.",
        "Balkonun en sıcak, en güneşli köşesine koyun.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak bahçelerde yaz boyu her gün ürün verir.",
      tips: [
        "Sıra arası 60–70 cm, sıra üzeri 30–40 cm bırakın.",
        "Toprak ısınmadan ekmeyin; acele en sık yapılan hatadır.",
        "Her gün hasat yapın; meyve bırakılırsa verim düşer.",
        "Kuru bamya için sezon sonundaki küçük bamyaları ipe dizip gölgede kurutun.",
      ],
    },
    calendar: {
      sicak: {
        sow: [4, 5],
        harvest: [6, 7, 8, 9, 10],
      },
      guneydogu: {
        sow: [4, 5],
        harvest: [6, 7, 8, 9, 10],
        note: "Uzun sıcak yaz bamyaya idealdir.",
      },
      iliman: {
        sow: [5],
        harvest: [7, 8, 9],
      },
      karasal: {
        sow: [5, 6],
        harvest: [7, 8, 9],
        note: "Amasya ve Tokat gibi sıcak vadilerde başarılıdır; yüksek ve serin yerlerde verim düşer.",
      },
      sert: {
        harvest: [],
        note: "Yaz kısa ve serin olduğu için açıkta önerilmez.",
      },
    },
    problems: [
      {
        name: "Yaprak biti",
        solution: "Sürgün uçlarında ve yaprak altında görülür; arapsabunlu suyla temizleyin.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada artar; düzenli sulama ve yaprak yıkama işe yarar.",
      },
      {
        name: "Sert ve lifli meyveler",
        solution: "Hasat gecikmiştir; meyveleri küçükken her gün toplayın.",
      },
      {
        name: "Bitkinin solması (fusaryum solgunluğu)",
        solution: "Ekim nöbeti uygulayın, aynı yere üst üste bamya ekmeyin.",
      },
    ],
  },

  corn: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 70–100 gün",
    sun: "Tam güneş",
    water: "Düzenli; püskül ve koçan döneminde bol",
    soil: "Derin, verimli, bol organik maddeli",
    intro: "Mısır rüzgârla tozlanan bir bitkidir; bu yüzden tek uzun sıra yerine birkaç kısa sıradan oluşan bir blok halinde ekilmelidir. Toprak ısınınca hızla büyür; koparıldığı gün pişirilen şeker mısırın tatlılığı başka hiçbir yerde bulunmaz.",
    stages: [
      {
        title: "Ekim",
        duration: "Toprak 12–15 °C'yi geçince",
        description: "Tohumlar 3–5 cm derinliğe, ocaklara 2–3 tane ekilir, sonra en güçlü bitki bırakılır. En az 4 sıralık bir blok oluşturun.",
      },
      {
        title: "Büyüme",
        duration: "4–8 hafta",
        description: "Bitki hızla boylanır; dibine toprak çekmek rüzgârda yatmayı önler.",
      },
      {
        title: "Tozlanma",
        duration: "Ekimden 8–10 hafta",
        description: "Tepedeki tepe püskülü (erkek çiçek) tozunu, aşağıdaki koçanın püsküllerine rüzgârla bırakır. Her püskül bir taneyi döller; tozlanma eksikse koçanda boş yerler kalır.",
      },
      {
        title: "Hasat",
        duration: "Püsküllerden 3 hafta",
        description: "Püsküller kahverengileşip kurumaya başlayınca bir tane sıkılır: süt gibi sıvı çıkıyorsa hasat zamanıdır. Koçanı aşağı doğru bükerek koparın ve aynı gün pişirin.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: rüzgârla tozlanması için çok sayıda bitki gerekir.",
      tips: [
        "Denemek isterseniz büyük bir kutuda 9–12 bitkiyi bir arada yetiştirin.",
        "Bodur ya da mini koçanlı çeşitleri seçin.",
        "Tozlanmayı desteklemek için tepe püskülünü koçan püsküllerinin üzerine silkeleyin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede blok halinde ekildiğinde kolay ve bol ürün verir.",
      tips: [
        "Sıra arası 70–80 cm, sıra üzeri 25–30 cm bırakın; en az 4 sıra ekin.",
        "Şeker mısırını diğer mısır türlerinden uzak ekin; çapraz tozlanma tatlılığı azaltır.",
        "Koçanlar oluşurken kuraklık tane dolumunu bozar; düzenli sulayın.",
        "2–3 hafta arayla ekim yaparak hasadı yaza yayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [3, 4, 7],
        harvest: [6, 7, 8, 10],
        note: "Temmuz ekimi sonbahar ürünü verir.",
      },
      guneydogu: {
        sow: [4],
        harvest: [7, 8],
      },
      iliman: {
        sow: [4, 5, 6],
        harvest: [7, 8, 9],
        note: "Karadeniz'de mısır geleneksel bir üründür; nemli yazlar ona uygundur.",
      },
      karasal: {
        sow: [5],
        harvest: [8, 9],
      },
      sert: {
        sow: [5, 6],
        harvest: [8, 9],
        note: "Erkenci şeker mısırı çeşitleri seçin.",
      },
    },
    problems: [
      {
        name: "Koçan ucunda kurt (koçan kurdu)",
        solution: "Püsküller kururken koçan ucuna birkaç damla bitkisel yağ damlatmak ve kurtlu kısımları kesmek zararı azaltır.",
      },
      {
        name: "Sapta delik ve kırılma (mısır kurdu)",
        solution: "Hasattan sonra sapları toprağa gömün ya da uzaklaştırın; zararlı burada kışlar.",
      },
      {
        name: "Koçanda gri, şişkin urlar (rastık)",
        solution: "Urları patlamadan kesip imha edin.",
      },
      {
        name: "Seyrek taneli koçanlar",
        solution: "Tozlanma eksiktir; tek sıra yerine blok halinde ekin.",
      },
    ],
  },

  "black-eyed-pea": {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 60–80 gün",
    sun: "Tam güneş; bol sıcak",
    water: "Az–orta; kuraklığa fasulyeden dayanıklı",
    soil: "Seçici değil; fakir ve kumlu topraklarda da yetişir",
    intro: "Börülce, fasulyenin sıcak ve kurağa daha dayanıklı akrabasıdır. Fakir topraklarda bile ürün verir ve toprağı azotla zenginleştirir. Sıcak yazlı bölgelerde fasulyenin zorlandığı Temmuz–Ağustos'ta rahatça yetişir.",
    stages: [
      {
        title: "Ekim",
        duration: "Toprak 18 °C'yi geçince",
        description: "Tohumlar 3 cm derinliğe, 10–15 cm arayla ekilir. Soğuk toprakta çimlenmez.",
      },
      {
        title: "Büyüme ve destek",
        duration: "3–6 hafta",
        description: "Sarılıcı çeşitler için ip ya da sırık kurulur; çalı tipi çeşitler destek istemez.",
      },
      {
        title: "Çiçeklenme",
        duration: "Ekimden 6–8 hafta",
        description: "Mor-beyaz çiçekler kendine tozlanır.",
      },
      {
        title: "Hasat",
        duration: "Çiçekten 1–2 hafta",
        description: "Taze tüketim için baklalar ince ve kolay kırılırken, kuru börülce için baklalar bitkide kuruyunca toplanır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Güneşli balkonda kutuda ya da saksıda yetişir.",
      tips: [
        "20–25 cm derin kutu yeterlidir.",
        "Sarılıcı çeşitleri balkon korkuluğuna sardırabilirsiniz.",
        "Fazla sulamayın; börülce kurağa dayanıklıdır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Sıcak ve kurak bahçelerde zahmetsiz bir yaz sebzesidir.",
      tips: [
        "Sıra arası 50–60 cm, sıra üzeri 10–15 cm bırakın.",
        "Az gübre ister; fazla azot verimi düşürür.",
        "Sık hasat yeni bakla oluşumunu artırır.",
        "Hasattan sonra kökleri toprakta bırakın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [4, 5, 6],
        harvest: [6, 7, 8, 9],
        note: "Ege'de geleneksel bir yaz ürünüdür.",
      },
      guneydogu: {
        sow: [4, 5],
        harvest: [6, 7, 8, 9],
      },
      iliman: {
        sow: [5, 6],
        harvest: [7, 8, 9],
      },
      karasal: {
        sow: [5, 6],
        harvest: [8, 9],
        note: "Toprak tam ısınmadan ekmeyin.",
      },
      sert: {
        harvest: [],
        note: "Kısa ve serin yaz börülce için yetersizdir; önerilmez.",
      },
    },
    problems: [
      {
        name: "Siyah yaprak biti kümeleri",
        solution: "Sürgün uçlarında yoğunlaşır; tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak ve kuru havada yaprak altlarını suyla yıkayın.",
      },
      {
        name: "Kuru tanelerde delikler (börülce tohum böceği)",
        solution: "Kuru börülceyi saklamadan önce birkaç gün dondurucuda bekletin.",
      },
      {
        name: "Kök çürüklüğü",
        solution: "Su tutan toprakta görülür; aşırı sulamayın.",
      },
    ],
  },

  carrot: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık olarak yetiştirilir",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 70–100 gün",
    sun: "Tam güneş; yarı gölgeye dayanır",
    water: "Düzenli; çimlenme döneminde toprak hiç kurumamalı",
    soil: "Derin, gevşek, taşsız, kumlu-tınlı",
    intro: "Havuç, doğrudan toprağa ekilen ve sabır isteyen bir köktür: tohumları iki üç hafta geç çimlenir. Asıl başarı toprakta gizlidir: taşsız, gevşek ve taze gübre içermeyen bir toprakta düz, uzun ve tatlı havuçlar oluşur.",
    stages: [
      {
        title: "Toprak hazırlığı",
        duration: "Ekimden önce",
        description: "Toprak 25–30 cm derinliğe kadar gevşetilir, taşlar ayıklanır. Taze hayvan gübresi kökleri çatallandırır; yalnızca iyi yanmış kompost kullanın.",
      },
      {
        title: "Ekim ve çimlenme",
        duration: "10–21 gün",
        description: "Çok küçük tohumlar 1 cm derinliğe, sıralar halinde ekilir. Çimlenme süresince toprak yüzeyi nemli tutulmalıdır; kabuk bağlarsa fideler çıkamaz.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 3–5 hafta",
        description: "Fideler 5–8 cm aralık kalacak şekilde seyreltilir; seyreltilmezse kökler ince ve eğri kalır.",
      },
      {
        title: "Kök gelişimi",
        duration: "2–3 ay",
        description: "Kök omuzları toprak üstüne çıkarsa toprakla örtülür; aksi halde güneşte yeşillenir ve acılaşır.",
      },
      {
        title: "Hasat",
        duration: "Ekimden 70–100 gün",
        description: "Kök omzu parmak kalınlığını geçince deneme amaçlı bir havuç sökülür. Kış havuçları soğukta tatlanır; ılık bölgelerde toprağın içinde bekletilerek parça parça hasat edilebilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Derin bir kutuda kısa ve yuvarlak çeşitlerle yetişir.",
      tips: [
        "En az 25–30 cm derin kutu ya da saksı kullanın.",
        "Paris Market gibi yuvarlak ya da kısa çeşitleri seçin.",
        "Çimlenene kadar toprak yüzeyini nemli tutmak için üzerini ıslak bir bezle örtebilirsiniz.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Gevşek ve taşsız topraklı bahçelerde kolay yetişir.",
      tips: [
        "Sıra arası 25–30 cm, sıra üzeri 5–8 cm bırakın.",
        "Taze gübre kullanmayın; kökler çatallanır.",
        "Toprağı düzenli ve eşit sulayın; kuraklıktan sonra gelen bol su kökleri çatlatır.",
        "Soğan ya da pırasa ile karışık sıralar halinde ekmek havuç sineğini caydırabilir.",
      ],
    },
    calendar: {
      sicak: {
        sow: [8, 9, 10, 1, 2],
        harvest: [11, 12, 1, 2, 3, 4, 5],
        note: "Kış sebzesidir; yaz sıcağında kökler sertleşir.",
      },
      guneydogu: {
        sow: [8, 9, 10],
        harvest: [11, 12, 1, 2, 3],
      },
      iliman: {
        sow: [3, 4, 5, 7, 8],
        harvest: [6, 7, 8, 10, 11, 12],
        note: "Yaz sonu ekimleri kışa doğru tatlanan havuç verir.",
      },
      karasal: {
        sow: [4, 5, 6],
        harvest: [7, 8, 9, 10],
        note: "Konya Ereğli ve Beypazarı Türkiye'nin havuç merkezlerindendir.",
      },
      sert: {
        sow: [5, 6],
        harvest: [8, 9, 10],
      },
    },
    problems: [
      {
        name: "Kökte kahverengi tüneller (havuç sineği)",
        solution: "İnce tül örtüyle ekimden itibaren koruyun; seyreltme artıklarını bahçede bırakmayın, koku sineği çeker.",
      },
      {
        name: "Çatallı ve eğri kökler",
        solution: "Taşlı ya da taze gübreli toprak sebep olur. Toprağı iyi hazırlayın, yalnızca yanmış kompost kullanın.",
      },
      {
        name: "Köklerde çatlama",
        solution: "Düzensiz sulamadan kaynaklanır; toprağı eşit nemde tutun.",
      },
      {
        name: "Kök omuzlarının yeşillenmesi",
        solution: "Güneşe maruz kalmıştır; omuzları toprakla örtün.",
      },
    ],
  },

  potato: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık olarak yetiştirilir",
    propagation: "Yumru (tohumluk patates)",
    plantLabel: "Yumru dikimi",
    timeToHarvest: "Dikimden 70–120 gün",
    sun: "Tam güneş",
    water: "Düzenli; yumru oluşumunda bol",
    soil: "Gevşek, süzek, hafif asidik (pH 5,5–6,5)",
    intro: "Patates tohumla değil, gözleri olan yumrularla dikilir. Bir yumrudan sonbaharda bir kova dolusu patates çıkarmak, toprakta yapılabilecek en keyifli hasatlardandır. Yaprakları dona hassastır; yumruların güneş görmemesi için de üzerine toprak çekilmesi gerekir.",
    stages: [
      {
        title: "Tohumluk seçimi ve çimlendirme",
        duration: "Dikimden 3–4 hafta önce",
        description: "Hastalıksız, sertifikalı tohumluk patates kullanın. Yumruları aydınlık ve serin bir yerde bekleterek kısa, kalın ve yeşil filizler oluşturmak hasadı öne çeker.",
      },
      {
        title: "Dikim",
        duration: "Son donlara yakın",
        description: "Yumrular 10 cm derinliğe, filizler yukarı bakacak şekilde dikilir. Büyük yumrular her parçada 2–3 göz kalacak şekilde kesilip bir gün kurutulabilir.",
      },
      {
        title: "Boğaz doldurma",
        duration: "Bitkiler 20 cm olunca",
        description: "Bitkilerin dibine iki üç kez toprak çekilerek tümsek oluşturulur. Böylece yeni yumrular güneş görmez ve yeşillenmez.",
      },
      {
        title: "Çiçeklenme",
        duration: "Dikimden 6–8 hafta",
        description: "Çiçeklenme, toprak altında yumruların oluşmaya başladığını gösterir. Bu dönemde düzenli sulama verimi belirler. Bazen oluşan yeşil meyveler zehirlidir, yenmez.",
      },
      {
        title: "Hasat",
        duration: "Yapraklar sararınca",
        description: "Taze patates çiçeklenmeden 2–3 hafta sonra; saklanacak patates ise yapraklar tamamen sarardıktan iki hafta sonra sökülür. Sökülen patatesler birkaç saat gölgede kurutulup karanlıkta saklanır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksı, çuval ya da özel yetiştirme torbasında yetişir.",
      tips: [
        "40–50 litrelik bir torba ya da saksıya 3–4 yumru dikin.",
        "Bitkiler büyüdükçe üzerine toprak ekleyerek torbayı doldurun.",
        "Hasatta torbayı devirip patatesleri toplayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kolay ve bol verimli bir üründür.",
      tips: [
        "Sıra arası 60–70 cm, sıra üzeri 30–35 cm bırakın.",
        "Domates, biber ve patlıcanla aynı ailedendir; 3–4 yıl ekim nöbeti uygulayın.",
        "Kireç ve taze gübre kabuk hastalıklarını artırır.",
        "Hasattan sonra toprağı iyice tarayın; kalan yumrular gelecek yıl hastalık taşır.",
      ],
    },
    calendar: {
      sicak: {
        plant: [1, 2, 8],
        harvest: [4, 5, 6, 11, 12],
        note: "Kışlık patates Ocak–Şubat'ta, güzlük patates Ağustos'ta dikilir.",
      },
      guneydogu: {
        plant: [2, 3],
        harvest: [5, 6, 7],
      },
      iliman: {
        plant: [3, 4],
        harvest: [6, 7, 8],
      },
      karasal: {
        plant: [4, 5],
        harvest: [8, 9, 10],
        note: "Niğde ve Nevşehir Türkiye'nin patates ambarıdır.",
      },
      sert: {
        plant: [5],
        harvest: [8, 9],
        note: "Erzurum ve Bitlis yaylalarında serin yaz patatese uygundur; erkenci çeşitler seçin.",
      },
    },
    problems: [
      {
        name: "Yaprakları yiyen sarı-siyah çizgili böcekler (patates böceği)",
        solution: "Böcekleri, larvaları ve yaprak altındaki turuncu yumurta kümelerini düzenli olarak elle toplayın.",
      },
      {
        name: "Yapraklarda kahverengi lekeler ve çürüme (mildiyö)",
        solution: "Nemli ve serin havalarda hızla yayılır. Yaprakları ıslatmayın, hastalıklı bitkileri uzaklaştırın.",
      },
      {
        name: "Yumrularda tüneller (patates güvesi)",
        solution: "Boğaz doldurmayı ihmal etmeyin; açıkta kalan yumrulara yumurta bırakır.",
      },
      {
        name: "Yeşillenen yumrular",
        solution: "Işık gören yumrular solanin üretir; yeşil kısımları yemeyin, yumruları toprakla örtün.",
      },
    ],
  },

  onion: {
    difficulty: "Kolay",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Arpacık soğan ya da tohum",
    plantLabel: "Arpacık dikimi",
    timeToHarvest: "Arpacıktan 4–5 ay",
    sun: "Tam güneş",
    water: "Düzenli; hasattan önce kesilir",
    soil: "Gevşek, süzek, yabani otsuz",
    intro: "Soğan geleneksel olarak iki aşamada yetiştirilir: tohum ekilir, ilk yıl küçük arpacıklar elde edilir; bunlar ertesi yıl dikilerek iri kuru soğana dönüşür. Evde en kolay yol, pazardan ya da tohumculardan alınan arpacıkları dikmektir.",
    stages: [
      {
        title: "Arpacık ya da tohum",
        duration: "Dikimden önce",
        description: "Fındık büyüklüğündeki sağlam arpacıklar en kolay başlangıçtır. Tohumdan yetiştirmek de mümkündür; fideler kalem kalınlığına gelince yerlerine dikilir.",
      },
      {
        title: "Dikim",
        duration: "Serin mevsim",
        description: "Arpacıklar sivri ucu yukarıda kalacak şekilde, ucu toprak yüzeyine yakın olacak kadar sığ dikilir.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "2–3 ay",
        description: "Soğanın büyüklüğünü yaprak sayısı belirler. Bu dönemde yabani ot temizliği çok önemlidir; soğan rekabete dayanamaz.",
      },
      {
        title: "Baş oluşumu",
        duration: "Günler uzayınca",
        description: "Gün uzunluğu belirli bir süreye ulaşınca baş büyümeye başlar. Bu dönemde düzenli sulama gerekir; çiçek sapı çıkaranlar hemen kullanılmalıdır.",
      },
      {
        title: "Hasat ve kürleme",
        duration: "Yapraklar devrilince",
        description: "Yaprakların çoğu kendiliğinden yatınca sulama kesilir, bir hafta sonra soğanlar sökülür ve 2–3 hafta gölgede, havadar yerde kurutulur. İyi kurutulan soğan aylarca dayanır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Kutuda taze soğan olarak kolay; kuru soğan için yer kaplar.",
      tips: [
        "Kuru soğan için 20 cm derin, geniş bir kutuya 10 cm arayla arpacık dikin.",
        "Balkonda yetiştirmenin en verimli yolu taze soğan olarak sık hasat etmektir.",
        "Hasattan önce sulamayı kesin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kolay yetişir; iyi kurutulursa bütün kış saklanır.",
      tips: [
        "Sıra arası 25–30 cm, sıra üzeri 8–10 cm bırakın.",
        "Yabani otları düzenli temizleyin.",
        "Aynı yere 3–4 yıl üst üste soğan, sarımsak ya da pırasa dikmeyin.",
        "Havuç sıralarıyla karışık ekmek iki bitkinin zararlılarını da caydırabilir.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10],
        plant: [11, 12, 1],
        harvest: [5, 6],
        note: "Kısa gün çeşitleri seçin; kışın büyüyüp ilkbaharda baş bağlar.",
      },
      guneydogu: {
        sow: [9, 10],
        plant: [11, 12, 2],
        harvest: [6, 7],
      },
      iliman: {
        sow: [2, 3],
        plant: [3, 4, 10, 11],
        harvest: [7, 8],
      },
      karasal: {
        sow: [3, 4],
        plant: [3, 4],
        harvest: [8, 9],
        note: "Polatlı ve Amasya önemli soğan bölgeleridir.",
      },
      sert: {
        sow: [4],
        plant: [4, 5],
        harvest: [8, 9],
      },
    },
    problems: [
      {
        name: "Soğan başında kurtlar (soğan sineği)",
        solution: "İnce tül örtü kullanın, zarar gören bitkileri kökleriyle uzaklaştırın, ekim nöbeti uygulayın.",
      },
      {
        name: "Yapraklarda gümüşi lekeler (thrips)",
        solution: "Sıcak ve kuru havada artar; yaprakları suyla yıkayın, mavi yapışkan tuzak kullanın.",
      },
      {
        name: "Yapraklarda mor-gri küf (mildiyö)",
        solution: "Nemli havalarda çıkar; bitkileri sık dikmeyin.",
      },
      {
        name: "Depoda boyun çürüklüğü",
        solution: "İyi kurutulmamış soğanlarda görülür; hasattan sonra boyunlar tamamen kuruyana kadar kurutun.",
      },
    ],
  },

  garlic: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık olarak yetiştirilir",
    propagation: "Diş (baştan ayrılan dişler)",
    plantLabel: "Diş dikimi",
    timeToHarvest: "Sonbahar dikiminden 7–9 ay",
    sun: "Tam güneş",
    water: "Az–orta; hasattan önce kesilir",
    soil: "Gevşek, süzek, organik maddeli",
    intro: "Sarımsak, sonbaharda dikilip kışı toprakta geçiren ve yaz başında hasat edilen, bakımı en kolay sebzelerdendir. İri baş oluşturması için kışın soğuk bir dönem geçirmesi gerekir; bu yüzden ilkbahar dikimi genellikle küçük baş verir.",
    stages: [
      {
        title: "Diş seçimi",
        duration: "Dikimden önce",
        description: "Market sarımsakları filizlenmeyi geciktirici işlem görmüş ya da farklı iklime uygun olabilir. Yerel üreticiden ya da tohumculardan alınan iri başların dış dişlerini kullanın.",
      },
      {
        title: "Dikim",
        duration: "Sonbahar",
        description: "Dişler sivri ucu yukarıda, 4–5 cm derinliğe dikilir. Kıştan önce kök salıp birkaç yaprak çıkarması yeterlidir.",
      },
      {
        title: "Kışlama",
        duration: "Kış",
        description: "Soğuk dönem, baharda dişlere bölünmeyi tetikler. Çok sert kışlarda üzerini saman ile örtmek koruma sağlar.",
      },
      {
        title: "Büyüme ve sap",
        duration: "İlkbahar",
        description: "Yapraklar hızla büyür. Bazı çeşitler çiçek sapı çıkarır; bu kıvrık sapı koparmak enerjinin başa gitmesini sağlar ve sapın kendisi de pişirilerek yenir.",
      },
      {
        title: "Hasat ve kurutma",
        duration: "Haziran–Temmuz",
        description: "Alt yaprakların üçte biri sarardığında sökülür; fazla beklenirse baş dağılır. Sarımsaklar yapraklarıyla birlikte demetlenip 2–3 hafta gölgede kurutulur.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Kutuda kolayca yetişir; taze sarımsak olarak da kullanılabilir.",
      tips: [
        "15–20 cm derin bir kutuya 10 cm arayla diş dikin.",
        "Yeşil yaprakları taze soğan gibi kullanabilirsiniz.",
        "Kışı balkonda geçirmesine izin verin; soğuğa ihtiyaç duyar.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede az bakımla güvenilir ürün verir.",
      tips: [
        "Sıra arası 25–30 cm, sıra üzeri 10–15 cm bırakın.",
        "Yabani otları temizleyin; sarımsak rekabete zayıftır.",
        "Hasattan 2–3 hafta önce sulamayı kesin.",
        "Aynı yere soğan, pırasa ya da sarımsağı üst üste dikmeyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [10, 11, 12],
        harvest: [4, 5, 6],
        note: "Ilık kışlarda iri baş için soğuklama yetersiz kalabilir; yerel çeşitler daha başarılıdır.",
      },
      guneydogu: {
        plant: [10, 11],
        harvest: [5, 6],
      },
      iliman: {
        plant: [10, 11],
        harvest: [6, 7],
      },
      karasal: {
        plant: [10, 11, 3],
        harvest: [6, 7],
        note: "Taşköprü sarımsağı bu kuşağın ürünüdür; sonbahar dikimi en iri başları verir.",
      },
      sert: {
        plant: [9, 10, 4],
        harvest: [7, 8],
        note: "Toprak donmadan önce, Eylül–Ekim'de dikin ve üzerini malçlayın.",
      },
    },
    problems: [
      {
        name: "Köklerde beyaz küf ve çürüme (beyaz çürüklük)",
        solution: "Toprakta yıllarca kalır. Hastalıklı bitkileri imha edin, o alana uzun süre soğangil dikmeyin.",
      },
      {
        name: "Yapraklarda turuncu kabarcıklar (pas)",
        solution: "Nemli havalarda çıkar; seyrek dikin, hastalıklı yaprakları temizleyin.",
      },
      {
        name: "Yapraklarda gümüşi lekeler (thrips)",
        solution: "Sıcak ve kuru havada artar; yaprakları suyla yıkayın.",
      },
      {
        name: "Bölünmemiş, küçük başlar",
        solution: "Geç dikim ya da yetersiz soğuklamadan kaynaklanır; sonbaharda dikin.",
      },
    ],
  },

  "spring-onion": {
    difficulty: "Kolay",
    lifespan: "Tek yıllık olarak yetiştirilir",
    propagation: "Tohum ya da arpacık",
    plantLabel: "Arpacık dikimi",
    timeToHarvest: "Tohumdan 8–10 hafta, arpacıktan 4–6 hafta",
    sun: "Tam güneş; yarı gölgeye dayanır",
    water: "Düzenli; toprak kurumamalı",
    soil: "Gevşek, süzek, organik maddeli",
    intro: "Taze soğan, balkonda bile yetiştirilebilecek en hızlı ve en kolay sebzelerdendir. Arpacıklar birkaç haftada yeşerir; mutfakta kullanılan soğanların kökleri bile suda ya da toprakta yeniden sürer.",
    stages: [
      {
        title: "Ekim ya da dikim",
        duration: "Serin mevsim",
        description: "Tohumlar 1 cm derinliğe sık sıra halinde ekilir ya da arpacıklar 3–5 cm arayla dikilir.",
      },
      {
        title: "Çimlenme",
        duration: "1–2 hafta",
        description: "Tohumlar ince, saç teli gibi yapraklarla çıkar. Bu dönemde yabani otlarla rekabete çok zayıftır.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "4–8 hafta",
        description: "Yapraklar kalem kalınlığına gelene kadar düzenli sulanır.",
      },
      {
        title: "Hasat",
        duration: "Kalem kalınlığına gelince",
        description: "Bitkiler bütün olarak sökülür ya da yalnızca yaprakları kesilir; kesilen bitki yeniden yaprak verir. 2–3 haftada bir ekim yapmak sürekli taze soğan sağlar.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkonun en kolay sebzelerinden biridir.",
      tips: [
        "15 cm derin bir kutu yeterlidir.",
        "Mutfakta kalan köklü taze soğanları toprağa dikerek yeniden yetiştirebilirsiniz.",
        "Yaprakları kesip kökü bırakırsanız birkaç kez hasat alırsınız.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede sebze sıralarının arasına bile sığar.",
      tips: [
        "Sıra arası 15–20 cm, sıra üzeri 2–3 cm bırakın.",
        "Kademeli ekimle hasadı aylar boyuna yayın.",
        "Havuç ve marulun arasına ekmek yer kazandırır.",
        "Aynı yere üst üste soğangil dikmeyin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 12, 1],
        harvest: [11, 12, 1, 2, 3, 4],
        note: "Kışın en kolay yetişen yeşilliklerdendir.",
      },
      guneydogu: {
        sow: [9, 10, 2],
        harvest: [11, 12, 1, 2, 3, 4],
      },
      iliman: {
        sow: [2, 3, 4, 8, 9],
        harvest: [4, 5, 6, 10, 11],
      },
      karasal: {
        sow: [3, 4, 5, 8],
        harvest: [5, 6, 7, 10],
      },
      sert: {
        sow: [4, 5, 6],
        harvest: [6, 7, 8, 9],
      },
    },
    problems: [
      {
        name: "Soğan başında kurtlar (soğan sineği)",
        solution: "Tül örtü kullanın, zarar gören bitkileri uzaklaştırın.",
      },
      {
        name: "Yapraklarda gümüşi lekeler (thrips)",
        solution: "Yaprakları suyla yıkayın, mavi yapışkan tuzak kullanın.",
      },
      {
        name: "Yapraklarda gri-mor küf (mildiyö)",
        solution: "Seyrek ekin, akşam sulamasından kaçının.",
      },
      {
        name: "Çiçek sapı çıkarması",
        solution: "Sıcak ve uzun günlerde olur; bu bitkileri hemen hasat edin.",
      },
    ],
  },

  lettuce: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum ya da fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 45–75 gün",
    sun: "Tam güneş; sıcak bölgelerde yarı gölge",
    water: "Sık ve az; toprak hep nemli",
    soil: "Organik maddesi bol, süzek, nemli",
    intro: "Marul serin havayı sever ve hızlı büyür. Sıcak bastırıp günler uzayınca tohuma kalkar ve acılaşır; bu yüzden ılık bölgelerde kış sebzesi, serin bölgelerde ilkbahar ve sonbahar sebzesidir. Yaprakları tek tek koparılan çeşitler balkonda haftalarca salata verir.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar çok küçüktür ve çimlenmek için ışık ister; toprağın üzerine serpilip çok ince örtülür. 25 °C'nin üstünde çimlenme düşer.",
      },
      {
        title: "Fide ve dikim",
        duration: "3–5 hafta",
        description: "Fideler 4–5 yapraklı olunca 25–30 cm arayla dikilir ya da doğrudan ekilenler seyreltilir.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "4–8 hafta",
        description: "Düzenli ve az sulama, yaprakları gevrek tutar. Kuraklık ve sıcak acılaşmaya yol açar.",
      },
      {
        title: "Hasat",
        duration: "Göbek oluşunca ya da yaprak yaprak",
        description: "Göbek marullar baş sıkılaşınca kökten kesilir. Yaprak marullarda dış yapraklar koparılarak bitki haftalarca hasat edilebilir. Tohuma kalkmaya başlayan bitkiler hemen kullanılmalıdır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkon kutusunda en kolay salata yeşilliğidir.",
      tips: [
        "15–20 cm derin kutu yeterlidir.",
        "Yaprak yaprak hasat edilen kıvırcık çeşitler balkonda en verimlisidir.",
        "Yazın öğleden sonra gölge alan bir köşe seçin.",
        "2–3 haftada bir yeni ekim yaparak sürekli salata elde edin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede serin mevsimlerin hızlı ve kolay sebzesidir.",
      tips: [
        "Sıra arası 30 cm, sıra üzeri 25–30 cm bırakın.",
        "Salyangozlara karşı akşamları kontrol yapın.",
        "Damla sulama yaprak hastalıklarını azaltır.",
        "Yaz aylarında tohuma kalkmaya dayanıklı çeşitleri ve gölge ağlarını tercih edin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 12, 1],
        plant: [10, 11, 12, 1, 2],
        harvest: [11, 12, 1, 2, 3, 4],
        note: "Kış sebzesidir; yazın tohuma kalkar.",
      },
      guneydogu: {
        sow: [9, 10, 1],
        plant: [10, 11, 2],
        harvest: [12, 1, 2, 3, 4],
      },
      iliman: {
        sow: [2, 3, 8, 9],
        plant: [3, 4, 9, 10],
        harvest: [4, 5, 6, 10, 11, 12],
      },
      karasal: {
        sow: [3, 4, 8],
        plant: [4, 5, 8, 9],
        harvest: [5, 6, 9, 10],
        note: "Yaz ortası ekimlerinde gölge ağı kullanın.",
      },
      sert: {
        sow: [4, 5, 6],
        plant: [5, 6, 7],
        harvest: [6, 7, 8, 9],
        note: "Serin yaz marula uygundur; yaz boyu kademeli ekim yapılabilir.",
      },
    },
    problems: [
      {
        name: "Yapraklarda oyuklar ve sümüksü izler (salyangoz)",
        solution: "Akşamları elle toplayın, bira tuzakları kullanın.",
      },
      {
        name: "Yaprak biti",
        solution: "Genç yaprak ve göbekte yoğunlaşır; tazyikli suyla yıkayın.",
      },
      {
        name: "Acılaşma ve sap uzaması (tohuma kalkma)",
        solution: "Sıcak ve uzun günler sebep olur; zamanında ekin, yazın gölge sağlayın.",
      },
      {
        name: "Yaprak kenarlarında kahverengileşme (uç yanıklığı)",
        solution: "Düzensiz sulama ve kalsiyum eksikliğinden kaynaklanır; toprağı eşit nemde tutun.",
      },
    ],
  },

  arugula: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 3–5 hafta",
    sun: "Tam güneş ya da yarı gölge",
    water: "Düzenli; toprak kurumamalı",
    soil: "Seçici değil; nemli ve verimli toprağı sever",
    intro: "Roka, ekimden bir ay sonra hasada gelen en hızlı yeşilliklerdendir. Kesildikçe yeniden yaprak verir. Serin havada tatlı-acı, sıcakta ise çok acı ve sert olur; yazın hızla çiçeğe kalkar.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar 0,5–1 cm derinliğe sık sıralar halinde ya da serpme ekilir; birkaç günde çimlenir.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "3–4 hafta",
        description: "Düzenli sulama yaprakları yumuşak ve daha az acı tutar.",
      },
      {
        title: "Hasat",
        duration: "Yapraklar 8–10 cm olunca",
        description: "Yapraklar makasla toprağın birkaç cm üstünden kesilir; bitki 2–3 kez yeniden sürer.",
      },
      {
        title: "Çiçeklenme",
        duration: "Sıcaklar başlayınca",
        description: "Beyaz-krem çiçekler açınca yapraklar acılaşır. Çiçekler de yenir; birkaç bitkiyi tohuma bırakarak bir sonraki ekim için tohum toplayabilirsiniz.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkonda en hızlı sonuç veren yeşilliktir.",
      tips: [
        "10–15 cm derin bir kutu yeterlidir.",
        "Her 2–3 haftada bir küçük bir alan ekerek sürekli roka elde edin.",
        "Yazın yarı gölgeli bir köşe seçin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede sebze sıralarının arasında hızlı bir ara üründür.",
      tips: [
        "Sıra arası 15–20 cm yeterlidir.",
        "Pire böceğine karşı ince tül örtü kullanın.",
        "Yaz ortasında ekmeyin; hızla çiçeğe kalkar.",
        "Kendi kendine tohum dökerek bir sonraki sezon yeniden çıkabilir.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 12, 1, 2],
        harvest: [10, 11, 12, 1, 2, 3, 4],
      },
      guneydogu: {
        sow: [9, 10, 11, 2],
        harvest: [10, 11, 12, 1, 2, 3, 4],
      },
      iliman: {
        sow: [3, 4, 5, 8, 9, 10],
        harvest: [4, 5, 6, 9, 10, 11, 12],
      },
      karasal: {
        sow: [4, 5, 8, 9],
        harvest: [5, 6, 9, 10],
      },
      sert: {
        sow: [5, 6, 7, 8],
        harvest: [6, 7, 8, 9],
        note: "Serin yaz boyunca kademeli ekim yapılabilir.",
      },
    },
    problems: [
      {
        name: "Yapraklarda küçük delikler (pire böceği)",
        solution: "En yaygın sorundur. Ekimden itibaren ince tül örtü kullanın, toprağı nemli tutun.",
      },
      {
        name: "Çok acı ve sert yapraklar",
        solution: "Sıcak ve kuraklıktan kaynaklanır; serin mevsimde ekin ve düzenli sulayın.",
      },
      {
        name: "Erken çiçeklenme",
        solution: "Uzun ve sıcak günlerde olur; yazın ekimden kaçının ya da gölgede yetiştirin.",
      },
      {
        name: "Yaprak biti ve salyangoz",
        solution: "Yaprak bitini suyla yıkayın; salyangozları akşamları toplayın.",
      },
    ],
  },

  purslane: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum ya da sap çeliği",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 4–6 hafta",
    sun: "Tam güneş",
    water: "Az; kuraklığa çok dayanıklı",
    soil: "Seçici değil; fakir ve kumlu topraklarda da yetişir",
    intro: "Semizotu, sıcak ve kurak yazı seven, neredeyse hiç bakım istemeyen bir yaz yeşilliğidir. Etli yapraklarında su depolar, kesildikçe yeniden sürer. Kendi tohumlarını dökerek her yıl yeniden çıkabilir.",
    stages: [
      {
        title: "Ekim",
        duration: "Toprak ısınınca",
        description: "Çok küçük tohumlar toprağın üzerine serpilir ve hafifçe bastırılır; çimlenmek için ışık ve sıcak ister.",
      },
      {
        title: "Büyüme",
        duration: "3–4 hafta",
        description: "Bitki yere yayılarak büyür; seyreltme ile bitkiler arasında 15–20 cm bırakılır. Sap parçaları da toprağa basılınca kolayca köklenir.",
      },
      {
        title: "Hasat",
        duration: "Ekimden 4–6 hafta",
        description: "Saplar uçtan 10–15 cm kesilir; bitki yeniden sürer. Sabah toplanan semizotu daha ekşi, akşam toplanan daha tatlıdır.",
      },
      {
        title: "Çiçek ve tohum",
        duration: "Yaz sonu",
        description: "Küçük sarı çiçekler açar ve binlerce tohum döker. İstemiyorsanız çiçeklenmeden hasat edin.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Güneşli balkonda kutuda kolayca yetişir.",
      tips: [
        "10–15 cm derin kutu yeterlidir.",
        "Fazla sulamayın; etli yapraklar suyu depolar.",
        "Kestikçe yeniden sürer.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kendiliğinden çıkan, bakımsız bir yaz yeşilliğidir.",
      tips: [
        "Sıra arası 20–30 cm bırakın.",
        "Çiçeklenmeden hasat ederek yayılmasını kontrol edin.",
        "Gübre istemez; fakir toprakta bile yetişir.",
        "Domates ve biber sıralarının arasında örtü bitkisi gibi yetiştirilebilir.",
      ],
    },
    calendar: {
      sicak: {
        sow: [4, 5, 6, 7],
        harvest: [5, 6, 7, 8, 9],
      },
      guneydogu: {
        sow: [4, 5, 6],
        harvest: [5, 6, 7, 8, 9],
      },
      iliman: {
        sow: [5, 6, 7],
        harvest: [6, 7, 8, 9],
      },
      karasal: {
        sow: [5, 6, 7],
        harvest: [6, 7, 8, 9],
      },
      sert: {
        sow: [6, 7],
        harvest: [7, 8],
        note: "Kısa yazda hızlı büyür; en sıcak köşeye ekin.",
      },
    },
    problems: [
      {
        name: "Yaprak biti",
        solution: "Sürgün uçlarında görülür; suyla yıkayın.",
      },
      {
        name: "Salyangoz",
        solution: "Etli yaprakları sever; akşamları toplayın.",
      },
      {
        name: "Saplarda çürüme",
        solution: "Aşırı sulama ve su tutan topraktan kaynaklanır; az sulayın.",
      },
      {
        name: "İstenmeyen yayılma",
        solution: "Çiçeklenmeden hasat edin; tohum dökmesine izin vermeyin.",
      },
    ],
  },

  chard: {
    difficulty: "Kolay",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohum ya da fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 50–60 gün; aylarca hasat",
    sun: "Tam güneş ya da yarı gölge",
    water: "Düzenli",
    soil: "Organik maddesi bol, nemli, süzek",
    intro: "Pazı, ıspanağın daha dayanıklı akrabasıdır: hem sıcağa hem soğuğa daha iyi dayanır, kolay tohuma kalkmaz ve dış yaprakları koparıldıkça aylarca yeni yaprak verir. Kırmızı, sarı ve turuncu saplı çeşitleri bahçeyi süsler.",
    stages: [
      {
        title: "Ekim",
        duration: "İlkbahar ya da yaz sonu",
        description: "Pazı tohumu aslında birkaç tohum içeren bir kümedir; 2 cm derinliğe ekilir ve çıkan fideler seyreltilir.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 3–4 hafta",
        description: "Bitkiler arasında 25–30 cm kalacak şekilde seyreltilir; seyreltilen fideler salatada yenir.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "1–2 ay",
        description: "Düzenli sulama ve kompost yaprakları iri ve yumuşak tutar.",
      },
      {
        title: "Hasat",
        duration: "Aylarca",
        description: "Dış yapraklar sapın dibinden kesilir, ortadaki genç yapraklar bırakılır. Bitki bu şekilde aylarca ürün verir; ılık bölgelerde kışı da geçirir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkon kutusunda aylarca yaprak verir.",
      tips: [
        "20–25 cm derin kutu ya da saksı kullanın.",
        "Renkli saplı çeşitler balkonu süsler.",
        "Dış yaprakları kopararak sürekli hasat edin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede uzun süre hasat edilen kolay bir yeşilliktir.",
      tips: [
        "Sıra arası 40 cm, sıra üzeri 25–30 cm bırakın.",
        "Kompost ve düzenli sulamayla verim artar.",
        "Çiçek sapı çıkınca yapraklar sertleşir; bitkiyi yenileyin.",
        "Ispanak ve pancarla aynı ailedendir; ekim nöbeti uygulayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 2],
        harvest: [11, 12, 1, 2, 3, 4, 5],
        note: "Kışın en verimli yeşilliklerdendir.",
      },
      guneydogu: {
        sow: [9, 10, 2, 3],
        harvest: [11, 12, 1, 2, 3, 4, 5],
      },
      iliman: {
        sow: [3, 4, 8, 9],
        harvest: [5, 6, 7, 10, 11, 12],
        note: "Karadeniz'de yaz boyu yetiştirilir.",
      },
      karasal: {
        sow: [4, 5, 8],
        harvest: [6, 7, 8, 9, 10],
      },
      sert: {
        sow: [5, 6],
        harvest: [7, 8, 9],
      },
    },
    problems: [
      {
        name: "Yapraklarda kırmızı kenarlı yuvarlak lekeler (yaprak lekesi)",
        solution: "Hastalıklı yaprakları kesip uzaklaştırın; yaprakları ıslatmadan sulayın.",
      },
      {
        name: "Yaprak içinde kıvrımlı tüneller (yaprak galeri sineği)",
        solution: "Zarar görmüş yaprakları kesin, tül örtü kullanın.",
      },
      {
        name: "Yaprak biti",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Salyangoz",
        solution: "Akşamları elle toplayın.",
      },
    ],
  },

  cabbage: {
    difficulty: "Orta",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 70–120 gün",
    sun: "Tam güneş",
    water: "Düzenli ve bol",
    soil: "Verimli, organik maddesi bol, nötr–hafif kireçli",
    intro: "Lahana serin havayı seven, soğuğa dayanıklı ve iştahlı bir sebzedir: bol besin ve su ister. Sonbaharda dikilen lahanalar kışın soğuğunda tatlanır. En büyük düşmanı yapraklarını delik deşik eden lahana kelebeği tırtıllarıdır.",
    stages: [
      {
        title: "Tohum ve fide",
        duration: "4–6 hafta",
        description: "Tohumlar fidelik ya da viyollere 1 cm derinliğe ekilir; 4–6 yapraklı fideler dikime hazırdır.",
      },
      {
        title: "Dikim",
        duration: "Serin mevsim",
        description: "Fideler ilk yaprağa kadar gömülerek 50–60 cm arayla dikilir. Dikimden hemen sonra tül örtü kelebeklerden korur.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "1–2 ay",
        description: "Bitki geniş dış yapraklar oluşturur; bu dönemde azotlu besin ve düzenli su ihtiyacı yüksektir.",
      },
      {
        title: "Baş bağlama",
        duration: "Dikimden 2–3 ay",
        description: "Ortadaki yapraklar sıkıca kapanarak baş oluşturur. Bu dönemde kuraklıktan sonra bol su başı çatlatır.",
      },
      {
        title: "Hasat",
        duration: "Baş sıkılaşınca",
        description: "Baş elle bastırıldığında sert geliyorsa dipten kesilir. Kesilen sapın üzerinde bırakılan birkaç yaprak küçük yan başlar verebilir.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: çok yer kaplar ve uzun süre alanı meşgul eder.",
      tips: [
        "Denemek isterseniz mini lahana çeşitlerini 20–30 litrelik saksıda yetiştirin.",
        "Balkonda da tırtıllara karşı tül örtü gerekir.",
        "Balkon için karalahana ya da pazı daha verimli seçeneklerdir.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kışın en verimli sebzelerindendir.",
      tips: [
        "Sıra arası 60–70 cm, sıra üzeri 50–60 cm bırakın.",
        "Lahanagilleri (brokoli, karnabahar, turp) aynı yere 3–4 yıl üst üste dikmeyin.",
        "İnce tül örtü tırtıl zararını neredeyse tamamen önler.",
        "Asidik topraklarda kireç uygulaması kök urunu azaltır.",
      ],
    },
    calendar: {
      sicak: {
        sow: [7, 8],
        plant: [8, 9, 10],
        harvest: [11, 12, 1, 2, 3],
        note: "Kış sebzesidir; yaz sıcağında baş bağlamaz.",
      },
      guneydogu: {
        sow: [7, 8],
        plant: [9, 10],
        harvest: [11, 12, 1, 2],
      },
      iliman: {
        sow: [6, 7],
        plant: [7, 8],
        harvest: [10, 11, 12, 1],
        note: "Kışın tarlada bekleyebilir; hafif donlar tadını tatlandırır.",
      },
      karasal: {
        sow: [3, 4, 6],
        plant: [4, 5, 7],
        harvest: [7, 8, 9, 10],
      },
      sert: {
        sow: [4],
        plant: [5, 6],
        harvest: [8, 9, 10],
        note: "Serin yaz lahanaya çok uygundur.",
      },
    },
    problems: [
      {
        name: "Yaprakları yiyen yeşil tırtıllar (lahana kelebeği)",
        solution: "Kelebekler yaprak altına sarı yumurta kümeleri bırakır. Bitkileri ince tül örtüyle koruyun, yumurta ve tırtılları elle toplayın.",
      },
      {
        name: "Yaprak altında gri-mavi unlu bit kümeleri (lahana unlu biti)",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin; uğur böceklerini koruyun.",
      },
      {
        name: "Başın çatlaması",
        solution: "Kuraklıktan sonra gelen yağmur ya da bol sulama sebep olur; olgun başları bekletmeden hasat edin.",
      },
      {
        name: "Köklerde urlar ve solgunluk (kök uru)",
        solution: "Toprak kaynaklı bir hastalıktır. Uzun ekim nöbeti uygulayın, asidik topraklarda kireçleyin.",
      },
    ],
  },

  cauliflower: {
    difficulty: "Zor",
    lifespan: "Tek yıllık",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 60–100 gün",
    sun: "Tam güneş",
    water: "Düzenli ve bol; kesintisiz",
    soil: "Verimli, organik maddesi bol, nemli",
    intro: "Karnabahar, lahanagillerin en nazlısıdır: büyüme döneminde susuzluk, sıcak ya da soğuk stresi yaşarsa küçük ve gevşek başlar verir. Sabit bir serinlik, bol besin ve düzenli suyla ise iri, bembeyaz başlar oluşturur.",
    stages: [
      {
        title: "Tohum ve fide",
        duration: "4–6 hafta",
        description: "Tohumlar viyollere ekilir; fideler kesintisiz büyümeli, saksıda bekleyip sertleşmemelidir.",
      },
      {
        title: "Dikim",
        duration: "Serin mevsim",
        description: "Fideler 50–60 cm arayla dikilir, dikimden sonra bol can suyu verilir.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "1–2 ay",
        description: "Büyük bir yaprak tacı, büyük bir baş demektir. Bu dönemde azotlu besin ve düzenli su çok önemlidir.",
      },
      {
        title: "Baş oluşumu ve ağartma",
        duration: "Baş görününce",
        description: "Baş yumurta büyüklüğüne gelince dış yapraklar başın üzerine kapatılıp bağlanır; güneş görmeyen baş beyaz ve tatlı kalır.",
      },
      {
        title: "Hasat",
        duration: "Baş sıkıyken",
        description: "Baş iri ve sıkıyken, tomurcuklar ayrılmaya başlamadan birkaç yaprakla birlikte kesilir. Geciken baş gevşer ve tanelenir.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: çok yer kaplar ve saksıda nadiren iyi baş bağlar.",
      tips: [
        "Denemek için mini çeşitleri 30 litrelik saksıda yetiştirin.",
        "Saksıda kuraklık stresi küçük başlara yol açar; her gün kontrol edin.",
        "Tırtıllara karşı tül örtü kullanın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Serin ve verimli bahçelerde iri başlar verir.",
      tips: [
        "Sıra arası 60–70 cm, sıra üzeri 50–60 cm bırakın.",
        "Kesintisiz sulama ve kompost başarının anahtarıdır.",
        "Başları yapraklarla örterek beyaz tutun.",
        "Lahanagillerle ekim nöbeti uygulayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [7, 8],
        plant: [8, 9],
        harvest: [11, 12, 1, 2, 3],
      },
      guneydogu: {
        sow: [7, 8],
        plant: [9],
        harvest: [12, 1, 2],
      },
      iliman: {
        sow: [6, 7],
        plant: [7, 8],
        harvest: [10, 11, 12],
      },
      karasal: {
        sow: [4, 6],
        plant: [5, 7],
        harvest: [7, 9, 10],
        note: "Yaz ortası sıcağında baş bağlamaz; hasadı serin aylara denk getirin.",
      },
      sert: {
        sow: [4, 5],
        plant: [5, 6],
        harvest: [8, 9],
      },
    },
    problems: [
      {
        name: "Yaprakları yiyen yeşil tırtıllar (lahana kelebeği)",
        solution: "Kelebekler yaprak altına sarı yumurta kümeleri bırakır. Bitkileri ince tül örtüyle koruyun, yumurta ve tırtılları elle toplayın.",
      },
      {
        name: "Yaprak altında gri-mavi unlu bit kümeleri (lahana unlu biti)",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin; uğur böceklerini koruyun.",
      },
      {
        name: "Küçük ve erken açılan başlar",
        solution: "Susuzluk, sıcak ya da fidenin saksıda bekletilmesi gibi streslerden kaynaklanır; fideleri genç dikin, düzenli sulayın.",
      },
      {
        name: "Başın sararması ya da morarması",
        solution: "Güneş görmüştür; baş görününce yaprakları üzerine kapatın.",
      },
    ],
  },

  celeriac: {
    difficulty: "Zor",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 100–120 gün",
    sun: "Tam güneş ya da yarı gölge",
    water: "Bol ve kesintisiz",
    soil: "Verimli, organik maddesi bol, nemli",
    intro: "Kereviz sabır isteyen bir sebzedir: tohumları çok küçüktür ve geç çimlenir, fideler yavaş büyür, yumru oluşumu aylar alır. Karşılığında soğuğa dayanıklıdır ve kışın tarlada bekleyerek taze hasat edilebilir.",
    stages: [
      {
        title: "Tohum ve çimlenme",
        duration: "2–3 hafta",
        description: "Toz gibi tohumlar toprağın üzerine serpilir, örtülmez; çimlenmek için ışık ve sürekli nem ister.",
      },
      {
        title: "Fide dönemi",
        duration: "8–10 hafta",
        description: "Fideler çok yavaş büyür; 5–6 yapraklı olunca dikime hazırdır.",
      },
      {
        title: "Dikim",
        duration: "Son donlardan sonra",
        description: "Fideler yumru kısmı gömülmeyecek şekilde sığ dikilir. Fideler 10 °C'nin altında uzun süre kalırsa tohuma kalkabilir.",
      },
      {
        title: "Yumru gelişimi",
        duration: "3–4 ay",
        description: "Düzenli ve bol sulama şarttır. Yaz sonunda alt yaprakları ve yumrunun yanlarından çıkan kök saçaklarını temizlemek yumruyu düzgünleştirir.",
      },
      {
        title: "Hasat",
        duration: "Sonbahar–kış",
        description: "Yumrular 10 cm çapa ulaşınca sökülür. Ilıman bölgelerde kışın tarlada bekletilip ihtiyaç oldukça hasat edilebilir.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: uzun süre yer kaplar ve saksıda küçük kalır.",
      tips: [
        "Denemek için derin ve geniş bir saksıda tek bitki yetiştirin.",
        "Yaprak kereviz (sap kereviz) balkonda daha kolay ve hızlı sonuç verir.",
        "Toprağı hiç kurutmayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede uzun bir sezon boyunca bakımla iri yumrular verir.",
      tips: [
        "Sıra arası 50–60 cm, sıra üzeri 35–40 cm bırakın.",
        "Kompost ve malç toprağın nemini korur.",
        "Kuraklık yumruları boş ve odunsu yapar.",
        "Havuç, maydanoz ve dereotuyla aynı ailedendir; ekim nöbeti uygulayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [6, 7],
        plant: [8, 9],
        harvest: [12, 1, 2, 3],
        note: "Kışın yetiştirilir; yaz sıcağında zorlanır.",
      },
      guneydogu: {
        sow: [6, 7],
        plant: [8, 9],
        harvest: [12, 1, 2],
      },
      iliman: {
        sow: [2, 3],
        plant: [5, 6],
        harvest: [10, 11, 12],
      },
      karasal: {
        sow: [2, 3],
        plant: [5, 6],
        harvest: [9, 10, 11],
        note: "Fideleri içeride erken hazırlayın; sert donlardan önce hasat edin.",
      },
      sert: {
        sow: [3],
        plant: [6],
        harvest: [9, 10],
        note: "Uzun sezon ister; yumrular küçük kalabilir.",
      },
    },
    problems: [
      {
        name: "Yapraklarda kahverengi lekeler (yaprak lekesi)",
        solution: "Hastalıklı yaprakları temizleyin, yaprakları ıslatmadan sulayın.",
      },
      {
        name: "Yumruda tüneller (havuç sineği)",
        solution: "İnce tül örtü kullanın.",
      },
      {
        name: "Boş ve odunsu yumrular",
        solution: "Düzensiz sulama ve kuraklıktan kaynaklanır.",
      },
      {
        name: "Yumrunun içinin kararması",
        solution: "Bor eksikliğinin işareti olabilir; kompost kullanın, toprağı test ettirin.",
      },
    ],
  },

  beet: {
    difficulty: "Kolay",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 55–70 gün",
    sun: "Tam güneş; yarı gölgeye dayanır",
    water: "Düzenli",
    soil: "Gevşek, süzek, nötr; asidik toprağı sevmez",
    intro: "Pancar, hem kökü hem yaprakları yenen, kolay ve hızlı bir sebzedir. Pancar tohumu aslında birkaç tohum içeren küçük bir kümedir; her ekim noktasından birden fazla fide çıkar ve mutlaka seyreltilmelidir.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar ekimden önce birkaç saat suda bekletilip 2 cm derinliğe, 5–8 cm arayla ekilir.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 3–4 hafta",
        description: "Her kümeden çıkan fidelerden en güçlüsü bırakılır, bitkiler arası 8–10 cm olur. Seyreltilen fideler salatada yenir.",
      },
      {
        title: "Kök gelişimi",
        duration: "1–2 ay",
        description: "Düzenli sulama kökü yumuşak ve tatlı tutar; kuraklık odunlaştırır.",
      },
      {
        title: "Hasat",
        duration: "Kök 4–8 cm olunca",
        description: "Pancarlar golf topu ile tenis topu arasındayken en lezzetlidir. Yapraklar gerektikçe dıştan koparılabilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Derin bir kutuda hem kök hem yaprak için yetiştirilebilir.",
      tips: [
        "20–25 cm derin kutu yeterlidir.",
        "Yuvarlak ve küçük çeşitler balkona daha uygundur.",
        "Genç yaprakları salatada kullanabilirsiniz.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kolay ve hızlı bir sebzedir.",
      tips: [
        "Sıra arası 25–30 cm, sıra üzeri 8–10 cm bırakın.",
        "Seyreltmeyi atlamayın.",
        "Kademeli ekimle hasadı uzatın.",
        "Ispanak ve pazıyla aynı ailedendir; ekim nöbeti uygulayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 2, 3],
        harvest: [11, 12, 1, 2, 3, 4, 5],
      },
      guneydogu: {
        sow: [9, 10, 2, 3],
        harvest: [11, 12, 1, 4, 5],
      },
      iliman: {
        sow: [3, 4, 5, 7, 8],
        harvest: [5, 6, 7, 9, 10, 11],
      },
      karasal: {
        sow: [4, 5, 6, 7],
        harvest: [6, 7, 8, 9, 10],
      },
      sert: {
        sow: [5, 6],
        harvest: [7, 8, 9],
      },
    },
    problems: [
      {
        name: "Yapraklarda kırmızı kenarlı lekeler (yaprak lekesi)",
        solution: "Hastalıklı yaprakları temizleyin, bitkileri sık ekmeyin.",
      },
      {
        name: "Yaprak içinde tüneller (yaprak galeri sineği)",
        solution: "Zarar gören yaprakları alın, tül örtü kullanın.",
      },
      {
        name: "Odunsu ve lifli kökler",
        solution: "Geç hasat ve kuraklıktan kaynaklanır; kökleri orta boyda toplayın.",
      },
      {
        name: "Kökün ortasında kararma",
        solution: "Bor eksikliğinin işareti olabilir; kompost kullanın.",
      },
    ],
  },

  radish: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Kırmızı turp 25–35 gün; kış turpu 60–90 gün",
    sun: "Tam güneş; yarı gölgeye dayanır",
    water: "Düzenli; toprak kurumamalı",
    soil: "Gevşek, süzek, taşsız",
    intro: "Kırmızı turp, ekimden bir ay sonra sofraya gelen en hızlı sebzedir; çocuklarla ilk sebze denemesi için idealdir. Siyah ve beyaz kış turpları ise yaz sonunda ekilir ve kış boyunca toprakta ya da serinde saklanır.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar 1–2 cm derinliğe, 3–5 cm arayla doğrudan ekilir. Birkaç günde çimlenir.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 1–2 hafta",
        description: "Kırmızı turplarda 3–5 cm, kış turplarında 10–15 cm aralık kalacak şekilde seyreltilir.",
      },
      {
        title: "Kök gelişimi",
        duration: "3–10 hafta",
        description: "Düzenli sulama gereklidir; kuraklık turpu acı ve odunsu yapar.",
      },
      {
        title: "Hasat",
        duration: "Kök olgunlaşınca",
        description: "Kırmızı turplar tam boyuna ulaşır ulaşmaz toplanmalıdır; birkaç gün geç kalınırsa süngerleşir. Kış turpları sert donlardan önce sökülür ya da ılık bölgelerde toprakta bekletilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkonun en hızlı sebzesidir.",
      tips: [
        "Kırmızı turp için 15 cm derin bir kutu yeterlidir.",
        "Her 2 haftada bir küçük bir ekim yaparak sürekli turp elde edin.",
        "Toprağı nemli tutun.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede ara ürün olarak boşlukları değerlendirir.",
      tips: [
        "Sıra arası 15–25 cm bırakın.",
        "Yavaş çimlenen havucun sırasına birkaç turp tohumu karıştırmak sırayı işaretler.",
        "Pire böceğine karşı tül örtü kullanın.",
        "Yaz ortası ekimlerinde turp hızla tohuma kalkar.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 12, 1, 2],
        harvest: [10, 11, 12, 1, 2, 3, 4],
      },
      guneydogu: {
        sow: [9, 10, 11, 2],
        harvest: [10, 11, 12, 1, 2, 3, 4],
      },
      iliman: {
        sow: [3, 4, 8, 9],
        harvest: [4, 5, 10, 11, 12],
        note: "Kış turpları Ağustos'ta ekilir.",
      },
      karasal: {
        sow: [4, 5, 8],
        harvest: [5, 6, 9, 10],
      },
      sert: {
        sow: [5, 6, 7],
        harvest: [6, 7, 8, 9],
      },
    },
    problems: [
      {
        name: "Yapraklarda küçük delikler (pire böceği)",
        solution: "Ekimden itibaren ince tül örtü kullanın, toprağı nemli tutun.",
      },
      {
        name: "Kökte kurtlar (lahana sineği)",
        solution: "Tül örtü ve ekim nöbeti uygulayın.",
      },
      {
        name: "Acı, odunsu ya da süngerleşmiş turp",
        solution: "Sıcak, kuraklık ve geç hasattan kaynaklanır.",
      },
      {
        name: "Kökte çatlama",
        solution: "Düzensiz sulama sebep olur.",
      },
    ],
  },

  turnip: {
    difficulty: "Kolay",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 45–60 gün",
    sun: "Tam güneş",
    water: "Düzenli",
    soil: "Gevşek, süzek, verimli",
    intro: "Şalgam, turp ve lahananın akrabası olan, hızlı büyüyen bir serin mevsim sebzesidir. Yaz sonunda ekilip soğuklar başlarken hasat edildiğinde en tatlı halindedir. Genç yaprakları da yenir.",
    stages: [
      {
        title: "Ekim",
        duration: "Yaz sonu ya da ilkbahar",
        description: "Tohumlar 1–2 cm derinliğe sıralar halinde ekilir.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 2–3 hafta",
        description: "Bitkiler arası 10–15 cm kalacak şekilde seyreltilir; seyreltilen fideler yeşillik olarak pişirilir.",
      },
      {
        title: "Kök gelişimi",
        duration: "4–8 hafta",
        description: "Düzenli sulama kökü yumuşak tutar.",
      },
      {
        title: "Hasat",
        duration: "Kök 5–8 cm olunca",
        description: "Küçük ve orta boy şalgamlar en lezzetlisidir. Ilık bölgelerde kışın toprakta bekletilebilir; soğuk bölgelerde sert donlardan önce sökülür.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Derin bir kutuda küçük çeşitlerle yetişir.",
      tips: [
        "20 cm derin kutu yeterlidir.",
        "Küçük, yuvarlak çeşitleri seçin.",
        "Yapraklarını da yeşillik olarak kullanabilirsiniz.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede hızlı ve kolay bir sonbahar sebzesidir.",
      tips: [
        "Sıra arası 25–30 cm, sıra üzeri 10–15 cm bırakın.",
        "Yaz hasadı biten alanlara ikinci ürün olarak ekilebilir.",
        "Lahanagillerle ekim nöbeti uygulayın.",
        "Pire böceğine karşı tül örtü kullanın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11],
        harvest: [11, 12, 1, 2, 3],
      },
      guneydogu: {
        sow: [9, 10],
        harvest: [11, 12, 1, 2],
      },
      iliman: {
        sow: [3, 8, 9],
        harvest: [5, 10, 11, 12],
      },
      karasal: {
        sow: [4, 7, 8],
        harvest: [6, 9, 10, 11],
      },
      sert: {
        sow: [5, 6, 7],
        harvest: [7, 8, 9],
      },
    },
    problems: [
      {
        name: "Yapraklarda küçük delikler (pire böceği)",
        solution: "İnce tül örtü kullanın.",
      },
      {
        name: "Kökte kurtlar (lahana sineği)",
        solution: "Tül örtü ve ekim nöbeti uygulayın.",
      },
      {
        name: "Köklerde urlar (kök uru)",
        solution: "Uzun ekim nöbeti uygulayın, asidik toprağı kireçleyin.",
      },
      {
        name: "Acı ve odunsu kökler",
        solution: "Geç hasat ve sıcaktan kaynaklanır; kökleri genç toplayın.",
      },
    ],
  },

  pumpkin: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan ya da fide)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 100–120 gün",
    sun: "Tam güneş",
    water: "Düzenli ve derin; meyve olgunlaşırken azaltılır",
    soil: "Çok verimli, organik maddesi bol",
    intro: "Bal kabağı, uzun kollarıyla bahçeyi saran, yaz boyu büyüyüp sonbaharda hasat edilen bir kış kabağıdır. Dona hiç dayanamaz ama hasattan sonra doğru kürlenirse aylarca bozulmadan saklanır.",
    stages: [
      {
        title: "Ekim",
        duration: "Toprak ısınınca",
        description: "Toprak 15 °C'yi geçince tohumlar 2–3 cm derinliğe, ocaklara 2–3 tane ekilir. Soğuk bölgelerde içeride, saksılarda 3 hafta önceden fide hazırlanır.",
      },
      {
        title: "Kol salma",
        duration: "1–2 ay",
        description: "Bitki 3–5 m'lik kollar salar. Bol kompost ve düzenli sulama ister.",
      },
      {
        title: "Çiçek ve tozlanma",
        duration: "Yaz",
        description: "Erkek ve dişi çiçekler ayrıdır, arılarla tozlanır. Tozlanmayan küçük kabaklar sararıp düşer.",
      },
      {
        title: "Meyve gelişimi",
        duration: "Yaz sonu",
        description: "Bitki başına 2–4 meyve bırakmak iriliği artırır. Meyvelerin altına tahta ya da saman koymak çürümeyi önler.",
      },
      {
        title: "Hasat ve kürleme",
        duration: "Sonbahar, ilk donlardan önce",
        description: "Kabuk tırnakla çizilemeyecek kadar sertleşip sap kuruyunca, sapın bir kısmı bırakılarak kesilir. 1–2 hafta güneşli ve kuru bir yerde bekletilen kabaklar aylarca saklanır.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: kolları metrelerce uzar ve çok yer kaplar.",
      tips: [
        "Denemek için küçük meyveli çeşitleri 50 litrelik saksıda ve sağlam bir kafeste yetiştirin.",
        "Meyveleri file torbalarla destekleyin.",
        "Balkonda arı azsa çiçekleri elle tozlayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Geniş bahçelerde kolay ve bereketli bir sonbahar ürünüdür.",
      tips: [
        "Ocaklar arası 1,5–2 m bırakın.",
        "Kompost yığınının yanı bal kabağı için idealdir.",
        "Yaprakları ıslatmadan dipten sulayın; külleme riskini azaltır.",
        "Aynı yere üst üste kabak, hıyar ya da kavun dikmeyin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [3, 4, 5],
        harvest: [8, 9, 10],
      },
      guneydogu: {
        sow: [4, 5],
        harvest: [8, 9, 10],
        note: "Yaz sıcağında düzenli derin sulama şarttır.",
      },
      iliman: {
        sow: [4, 5],
        harvest: [9, 10],
      },
      karasal: {
        sow: [4, 5],
        plant: [5, 6],
        harvest: [9, 10],
        note: "Fideyi içeride hazırlayıp donlar bitince dikin; ilk sonbahar donlarından önce hasat edin.",
      },
      sert: {
        sow: [5],
        plant: [6],
        harvest: [9, 10],
        note: "Kısa yaz için erkenci ve küçük meyveli çeşitler seçin.",
      },
    },
    problems: [
      {
        name: "Yapraklarda beyaz tabaka (külleme)",
        solution: "Yaz sonunda yaygındır; bitkileri havadar tutun, yaprakları ıslatmayın.",
      },
      {
        name: "Küçük kabakların sararıp düşmesi",
        solution: "Tozlanma eksiktir; sabahları erkek çiçeğin tozunu dişi çiçeğe sürün.",
      },
      {
        name: "Meyve altından çürüme",
        solution: "Meyvelerin altına tahta ya da saman koyun.",
      },
      {
        name: "Yapraklarda mozaik desen ve büzülme (virüs)",
        solution: "Yaprak bitleri taşır; bitleri kontrol edin, hastalıklı bitkileri sökün.",
      },
    ],
  },

  asparagus: {
    difficulty: "Orta",
    lifespan: "Çok yıllık (15–20 yıl verimli)",
    propagation: "Kök (pençe) ya da tohum",
    plantLabel: "Kök (pençe) dikimi",
    timeToHarvest: "Dikimden 2–3 yıl",
    sun: "Tam güneş",
    water: "Düzenli; özellikle ilk yıllarda",
    soil: "Derin, gevşek, süzek; kumlu toprağı sever",
    intro: "Kuşkonmaz sabır isteyen ama bir kez kurulduğunda 15–20 yıl her bahar ürün veren bir sebzedir. İlk iki yıl hasat yapılmaz; bitkinin güçlü bir kök sistemi kurmasına izin verilir. Bahçede kalıcı bir köşe ayırmak gerekir.",
    stages: [
      {
        title: "Pençe seçimi",
        duration: "Dikimden önce",
        description: "Tohumdan da yetişir ama bir yıl kaybettirir; bir yaşındaki köklerden (pençe) başlamak daha hızlıdır. Erkek bitkiler tohum yapmadığı için daha verimlidir; erkek ağırlıklı çeşitleri seçin.",
      },
      {
        title: "Dikim",
        duration: "Kış sonu–ilkbahar",
        description: "20 cm derinliğinde hendek açılır, pençeler kökleri yayılmış şekilde dibe yerleştirilir ve birkaç cm toprakla örtülür. Sürgünler büyüdükçe hendek yavaş yavaş doldurulur.",
      },
      {
        title: "Kurulma yılları",
        duration: "1.–2. yıl",
        description: "Sürgünlerin hepsi büyüyüp tüylü, eğrelti benzeri yapraklara dönüşmeye bırakılır. Bu yapraklar kökleri besler. Sonbaharda sararınca dipten kesilir.",
      },
      {
        title: "Hasat",
        duration: "3. yıldan itibaren",
        description: "İlkbaharda kalem kalınlığındaki sürgünler 15–20 cm olunca dipten kesilir. İlk hasat yılında 2–3 hafta, sonraki yıllarda 6–8 hafta hasat yapılır.",
      },
      {
        title: "Dinlenme",
        duration: "Yaz–sonbahar",
        description: "Hasat bitince kalan sürgünler büyümeye bırakılır; bitki gelecek yılın enerjisini toplar.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: kökleri derine ve geniş yayılır, yıllarca aynı yerde kalır.",
      tips: [
        "Denemek isterseniz en az 50–60 litrelik derin bir saksı kullanın.",
        "Saksıda verim düşük olur ve birkaç yılda yorulur.",
        "Kurulma yıllarında hasat yapmayın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kalıcı bir köşeye kurulduğunda yıllarca ürün verir.",
      tips: [
        "Sıra arası 1–1,5 m, sıra üzeri 30–40 cm bırakın.",
        "Yabani ot kontrolü çok önemlidir; kalıcı malç kullanın.",
        "İlk iki yıl hasattan kaçının.",
        "Sonbaharda sararan yaprakları kesip kuşkonmaz böceğinin kışlamasını önleyin.",
      ],
    },
    calendar: {
      sicak: {
        plant: [11, 12, 1, 2],
        harvest: [2, 3, 4],
      },
      guneydogu: {
        plant: [12, 1, 2, 3],
        harvest: [3, 4],
      },
      iliman: {
        plant: [2, 3, 4],
        harvest: [4, 5],
      },
      karasal: {
        plant: [3, 4],
        harvest: [4, 5, 6],
        note: "Soğuğa dayanıklıdır; kışın kökler toprak altında güvendedir.",
      },
      sert: {
        plant: [4, 5],
        harvest: [5, 6],
      },
    },
    problems: [
      {
        name: "Sürgünleri ve yaprakları yiyen böcekler (kuşkonmaz böceği)",
        solution: "Böcekleri ve larvaları elle toplayın; sonbaharda kuru yaprakları temizleyin.",
      },
      {
        name: "Yapraklarda turuncu-kahverengi kabarcıklar (pas)",
        solution: "Hastalıklı yaprakları kesip uzaklaştırın, dayanıklı çeşitler seçin.",
      },
      {
        name: "Yabani otların bastırması",
        solution: "Kuşkonmaz rekabete zayıftır; kalıcı malç ve düzenli temizlik gerekir.",
      },
      {
        name: "İnce ve zayıf sürgünler",
        solution: "Aşırı hasat ya da yorgun köklerden kaynaklanır; hasat süresini kısaltın, kompost verin.",
      },
    ],
  },

  parsley: {
    difficulty: "Kolay",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohum",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 70–90 gün; aylarca hasat",
    sun: "Tam güneş ya da yarı gölge",
    water: "Düzenli; toprak kurumamalı",
    soil: "Verimli, nemli, süzek",
    intro: "Maydanoz, bir kez kurulduğunda aylarca kesilip yeniden süren, balkonun en kullanışlı yeşilliğidir. Tek zorluğu, tohumlarının çok geç (2–4 hafta) çimlenmesidir; sabırla beklemek gerekir.",
    stages: [
      {
        title: "Tohum hazırlığı",
        duration: "Ekimden önce",
        description: "Tohumları bir gece ılık suda bekletmek çimlenmeyi hızlandırır.",
      },
      {
        title: "Ekim ve çimlenme",
        duration: "2–4 hafta",
        description: "Tohumlar 0,5–1 cm derinliğe ekilir; çimlenene kadar toprak yüzeyi sürekli nemli tutulur.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 5–6 hafta",
        description: "Bitkiler arası 10–15 cm kalacak şekilde seyreltilir.",
      },
      {
        title: "Hasat",
        duration: "Aylarca",
        description: "Dış sapları dipten keserek hasat edin, ortadaki genç yaprakları bırakın. Bitki ikinci yılında çiçek sapı çıkarır ve yaprakları sertleşir; yenilenmesi gerekir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkonun en kullanışlı yeşilliklerindendir.",
      tips: [
        "20 cm derin kutu ya da saksı yeterlidir.",
        "Yarı gölgede de iyi büyür.",
        "Dış sapları keserek sürekli hasat edin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede uzun süre hasat edilen bir yeşilliktir.",
      tips: [
        "Sıra arası 25–30 cm, sıra üzeri 10–15 cm bırakın.",
        "Ilık bölgelerde kışı tarlada geçirir.",
        "Havuç, kereviz ve dereotuyla aynı ailedendir; ekim nöbeti uygulayın.",
        "Birkaç bitkiyi çiçeğe bırakmak faydalı böcekleri bahçeye çeker.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 2],
        harvest: [11, 12, 1, 2, 3, 4, 5],
      },
      guneydogu: {
        sow: [9, 10, 2],
        harvest: [11, 12, 1, 2, 3, 4, 5],
      },
      iliman: {
        sow: [3, 4, 8, 9],
        harvest: [5, 6, 7, 8, 9, 10, 11, 12],
      },
      karasal: {
        sow: [4, 5, 8],
        harvest: [6, 7, 8, 9, 10, 11],
      },
      sert: {
        sow: [5, 6],
        harvest: [7, 8, 9, 10],
      },
    },
    problems: [
      {
        name: "Yaprak biti",
        solution: "Tazyikli suyla yıkayın.",
      },
      {
        name: "Yapraklarda kahverengi lekeler (yaprak lekesi)",
        solution: "Hastalıklı yaprakları kesin, yaprakları ıslatmadan sulayın.",
      },
      {
        name: "Yaprakları yiyen yeşil-siyah çizgili tırtıllar",
        solution: "Kırlangıçkuyruk kelebeğinin tırtıllarıdır; elle toplayabilir ya da birkaç bitkiyi onlara bırakabilirsiniz.",
      },
      {
        name: "Kökte kurtlar (havuç sineği)",
        solution: "Tül örtü kullanın, ekim nöbeti uygulayın.",
      },
    ],
  },

  dill: {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum (doğrudan toprağa)",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 6–8 hafta",
    sun: "Tam güneş",
    water: "Düzenli",
    soil: "Süzek, orta verimli",
    intro: "Dereotu hızlı büyüyen ama sıcak ve uzun günlerde çabucak çiçeğe kalkan bir yeşilliktir. Kök yapısı nedeniyle şaşırtılmayı sevmez; doğrudan yerine ekmek ve 2–3 haftada bir yeni ekim yapmak sürekli taze dereotunun sırrıdır.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar 0,5 cm derinliğe sıralar halinde ya da serpme ekilir; 1–2 haftada çimlenir.",
      },
      {
        title: "Seyreltme",
        duration: "Ekimden 3–4 hafta",
        description: "Bitkiler arası 10–15 cm kalacak şekilde seyreltilir.",
      },
      {
        title: "Hasat",
        duration: "Ekimden 6–8 hafta",
        description: "Yaprak dalları dıştan kesilerek ya da bitki bütün olarak hasat edilir.",
      },
      {
        title: "Çiçek ve tohum",
        duration: "Sıcaklar başlayınca",
        description: "Sarı şemsiye çiçekler açar; tohumlar turşu ve baharat olarak kullanılır. Bitki kendi tohumunu dökerek bir sonraki sezon yeniden çıkabilir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkon kutusunda kolayca yetişir.",
      tips: [
        "20 cm derin kutu yeterlidir.",
        "2–3 haftada bir yeni ekim yapın.",
        "Rüzgârlı balkonlarda bitkiler devrilebilir; korunaklı köşe seçin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede hızlı ve kolay bir yeşilliktir.",
      tips: [
        "Sıra arası 25–30 cm bırakın.",
        "Kademeli ekimle hasadı uzatın.",
        "Çiçekleri faydalı böcekleri çeker.",
        "Havuç ve maydanozla aynı ailedendir; yan yana ekmeyin.",
      ],
    },
    calendar: {
      sicak: {
        sow: [9, 10, 11, 12, 1, 2],
        harvest: [10, 11, 12, 1, 2, 3, 4],
      },
      guneydogu: {
        sow: [9, 10, 11, 2],
        harvest: [11, 12, 1, 2, 3, 4],
      },
      iliman: {
        sow: [3, 4, 5, 8, 9],
        harvest: [4, 5, 6, 9, 10, 11],
      },
      karasal: {
        sow: [4, 5, 6, 8],
        harvest: [5, 6, 7, 9, 10],
      },
      sert: {
        sow: [5, 6, 7],
        harvest: [6, 7, 8, 9],
      },
    },
    problems: [
      {
        name: "Yaprak biti",
        solution: "Genç sürgünlerde yoğunlaşır; suyla yıkayın.",
      },
      {
        name: "Erken çiçeklenme",
        solution: "Sıcak ve uzun günler sebep olur; serin mevsimde ekin, kademeli ekim yapın.",
      },
      {
        name: "Yaprak sararması",
        solution: "Aşırı sulama ya da su tutan toprak sebep olur.",
      },
      {
        name: "Bitkilerin devrilmesi",
        solution: "Rüzgârdan korunan yere ekin, sık ekim birbirini destekler.",
      },
    ],
  },

  mint: {
    difficulty: "Kolay",
    lifespan: "Çok yıllık",
    propagation: "Kök sürgünü ya da çelik",
    plantLabel: "Kök/çelik dikimi",
    timeToHarvest: "Dikimden 4–6 hafta",
    sun: "Yarı gölge ya da güneş",
    water: "Bol; nemli toprağı sever",
    soil: "Nemli, verimli; seçici değil",
    intro: "Nane, yetiştirmesi en kolay ama kontrol etmesi en zor bitkilerdendir: toprak altı sürgünleriyle hızla yayılır ve bahçeyi sarabilir. Bu yüzden bahçede bile toprağa gömülü bir saksıda yetiştirmek en iyisidir.",
    stages: [
      {
        title: "Çoğaltma",
        duration: "İlkbahar ya da sonbahar",
        description: "Tohumdan çıkan naneler kokuca ana bitkiye benzemeyebilir. Köklü bir parça ya da suda köklendirilmiş bir sap en kolay başlangıçtır.",
      },
      {
        title: "Dikim",
        duration: "1–2 hafta kök tutma",
        description: "Köklü parçalar 5 cm derinliğe dikilir ve bol sulanır.",
      },
      {
        title: "Yayılma",
        duration: "Yaz",
        description: "Bitki toprak altı sürgünleriyle hızla genişler. Uçları düzenli koparmak gür ve dallı büyümesini sağlar.",
      },
      {
        title: "Hasat",
        duration: "İlkbahardan sonbahara",
        description: "Saplar uçtan kesilir; bitki hemen yeniden sürer. Kurutmak için çiçeklenmeden hemen önce, aroması en yoğunken kesin.",
      },
      {
        title: "Kışlama",
        duration: "Kış",
        description: "Toprak üstü kısmı soğukta kurur ama kökler yaşar ve ilkbaharda yeniden sürer.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Balkonda saksıda en kolay yetişen bitkilerdendir.",
      tips: [
        "Geniş ve sığ bir saksı yeterlidir.",
        "Toprağı nemli tutun.",
        "Diğer bitkilerle aynı kutuya dikmeyin; onları bastırır.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede kendiliğinden yayılır; sınırlanması gerekir.",
      tips: [
        "Dipsiz bir kova ya da saksıyı toprağa gömüp naneyi onun içine dikin.",
        "Nemli ve yarı gölgeli köşeleri sever.",
        "Birkaç yılda bir sökülüp bölünerek yenilenmesi gerekir.",
        "Farklı nane türlerini yan yana dikmeyin; birbirine karışırlar.",
      ],
    },
    calendar: {
      sicak: {
        plant: [10, 11, 2, 3],
        harvest: [3, 4, 5, 6, 7, 8, 9, 10, 11],
        note: "Yazın öğleden sonra gölge ve bol su ister.",
      },
      guneydogu: {
        plant: [10, 11, 2, 3],
        harvest: [4, 5, 6, 7, 8, 9, 10],
        note: "Kuru sıcakta yarı gölge ve düzenli sulama şarttır.",
      },
      iliman: {
        plant: [3, 4, 9, 10],
        harvest: [4, 5, 6, 7, 8, 9, 10],
      },
      karasal: {
        plant: [4, 5, 9],
        harvest: [5, 6, 7, 8, 9, 10],
      },
      sert: {
        plant: [5, 6],
        harvest: [6, 7, 8, 9],
        note: "Kökler kışı toprak altında geçirir.",
      },
    },
    problems: [
      {
        name: "Yaprak altında turuncu kabarcıklar (nane pası)",
        solution: "Hastalıklı sapları dipten kesip uzaklaştırın; bitkiyi havadar tutun.",
      },
      {
        name: "Yaprak biti",
        solution: "Suyla yıkayın.",
      },
      {
        name: "Yapraklarda sararma ve ince ağ (kırmızı örümcek)",
        solution: "Sıcak ve kuru ortamda artar; toprağı nemli tutun, yaprakları yıkayın.",
      },
      {
        name: "Aşırı yayılma",
        solution: "Toprağa gömülü saksıda yetiştirin, kaçan sürgünleri düzenli sökün.",
      },
    ],
  },

  "garden-cress": {
    difficulty: "Kolay",
    lifespan: "Tek yıllık",
    propagation: "Tohum",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Ekimden 10–20 gün",
    sun: "Aydınlık; doğrudan güneş şart değil",
    water: "Sürekli nemli",
    soil: "Seçici değil; ıslak pamukta bile yetişir",
    intro: "Tere, mutfak penceresinde ıslak bir pamuk üzerinde bile iki haftada yetişen, çocukların en sevdiği sebze denemesidir. Serin havayı sever; sıcakta hızla çiçeğe kalkar ve acılaşır.",
    stages: [
      {
        title: "Ekim",
        duration: "Serin mevsim",
        description: "Tohumlar toprak, kâğıt havlu ya da pamuk üzerine sıkça serpilir ve hafifçe bastırılır.",
      },
      {
        title: "Çimlenme",
        duration: "1–3 gün",
        description: "Tohumlar çok hızlı çimlenir; yüzey sürekli nemli tutulur.",
      },
      {
        title: "Büyüme",
        duration: "1–2 hafta",
        description: "Fideler 5–8 cm olana kadar aydınlık bir yerde büyütülür.",
      },
      {
        title: "Hasat",
        duration: "Ekimden 10–20 gün",
        description: "Makasla dipten kesilir. Bir kez hasat edilir; sürekli tere için birkaç günde bir yeni ekim yapılır.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Pencere önünde ve balkonda en kolay yeşilliktir.",
      tips: [
        "Sığ bir kap ya da tabak yeterlidir.",
        "Birkaç günde bir yeni ekim yaparak sürekli taze tere elde edin.",
        "Sıcak yaz aylarında serin ve yarı gölgeli bir köşe seçin.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede sıraların arasında hızlı bir ara üründür.",
      tips: [
        "Serpme ya da 10–15 cm aralıklı sıralar halinde ekin.",
        "Pire böceğine karşı tül örtü kullanın.",
        "Yaz ortasında ekmeyin; hızla çiçeğe kalkar.",
        "Su kenarı ve nemli köşeler tereye uygundur.",
      ],
    },
    calendar: {
      sicak: {
        sow: [10, 11, 12, 1, 2, 3],
        harvest: [10, 11, 12, 1, 2, 3, 4],
      },
      guneydogu: {
        sow: [10, 11, 12, 2, 3],
        harvest: [11, 12, 1, 2, 3, 4],
      },
      iliman: {
        sow: [3, 4, 9, 10],
        harvest: [3, 4, 5, 9, 10, 11],
      },
      karasal: {
        sow: [4, 5, 9],
        harvest: [4, 5, 6, 9, 10],
      },
      sert: {
        sow: [5, 6, 7, 8],
        harvest: [5, 6, 7, 8, 9],
      },
    },
    problems: [
      {
        name: "Yapraklarda küçük delikler (pire böceği)",
        solution: "Tül örtü kullanın; içeride yetiştirmek sorunu ortadan kaldırır.",
      },
      {
        name: "Fidelerin dipten çürüyüp devrilmesi (çökertme)",
        solution: "Çok sık ekim ve aşırı nem sebep olur; havalandırın, biraz daha seyrek ekin.",
      },
      {
        name: "Erken çiçeklenme ve acılaşma",
        solution: "Sıcaktan kaynaklanır; serin mevsimde ekin.",
      },
      {
        name: "Salyangoz",
        solution: "Bahçede akşamları toplayın.",
      },
    ],
  },

  "brussels-sprouts": {
    difficulty: "Zor",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 90–150 gün",
    sun: "Tam güneş",
    water: "Düzenli",
    soil: "Verimli, sıkı (gevşek olmayan), nötr–hafif kireçli",
    intro: "Brüksel lahanası, sebze bahçesinin en uzun sezonlu bitkilerindendir: yaz başında dikilir, sonbahar ve kış boyunca alttan yukarı doğru hasat edilir. Serin hava ve hafif donlar tomurcukları tatlandırır; sıcak bölgelerde ise sıkı tomurcuk bağlamakta zorlanır.",
    stages: [
      {
        title: "Tohum ve fide",
        duration: "4–6 hafta",
        description: "Tohumlar viyollere ekilir, 4–6 yapraklı fideler dikilir.",
      },
      {
        title: "Dikim",
        duration: "Yaz başı",
        description: "Fideler sıkı basılmış toprağa, 60 cm arayla, biraz derin dikilir. Gevşek toprakta tomurcuklar da gevşek olur.",
      },
      {
        title: "Sap gelişimi",
        duration: "2–3 ay",
        description: "Bitki 60–90 cm boylanır; rüzgârlı yerlerde bir kazığa bağlanır.",
      },
      {
        title: "Tomurcuk oluşumu",
        duration: "Sonbahar",
        description: "Yaprak koltuklarında, alttan başlayarak küçük lahanalar oluşur. Sonbaharda tepe ucunu koparmak tomurcukların eşit büyümesini sağlar.",
      },
      {
        title: "Hasat",
        duration: "Sonbahar–kış",
        description: "Tomurcuklar ceviz büyüklüğüne ve sıkılığa ulaşınca alttan yukarı doğru koparılır. Bir bitki haftalarca hasat verir.",
      },
    ],
    balcony: {
      suitable: false,
      summary: "Önerilmez: uzun süre yer kaplar ve saksıda küçük kalır.",
      tips: [
        "Denemek için en az 30 litrelik saksıda tek bitki yetiştirin.",
        "Kazık desteği gerekir.",
        "Tırtıllara karşı tül örtü kullanın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Serin bölgelerde kış boyunca hasat verir.",
      tips: [
        "Sıra arası 70–80 cm, sıra üzeri 60 cm bırakın.",
        "Toprağı dikimden önce bastırarak sıkılaştırın.",
        "Lahanagillerle ekim nöbeti uygulayın.",
        "Rüzgârlı bahçelerde bitkileri kazığa bağlayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [6, 7],
        plant: [8],
        harvest: [12, 1, 2],
        note: "Ilık kışta tomurcuklar gevşek kalabilir; serin yüksek kesimler daha uygundur.",
      },
      guneydogu: {
        sow: [6, 7],
        plant: [8],
        harvest: [12, 1, 2],
      },
      iliman: {
        sow: [4, 5],
        plant: [6, 7],
        harvest: [10, 11, 12, 1],
        note: "Kışın tarlada bekleyerek parça parça hasat edilebilir.",
      },
      karasal: {
        sow: [4],
        plant: [5, 6],
        harvest: [9, 10, 11],
        note: "Sert donlar başlamadan hasadı tamamlayın ya da bitkileri saplarıyla serin bir yere asın.",
      },
      sert: {
        sow: [4],
        plant: [5, 6],
        harvest: [9, 10],
      },
    },
    problems: [
      {
        name: "Yaprakları yiyen yeşil tırtıllar (lahana kelebeği)",
        solution: "Bitkileri ince tül örtüyle koruyun, yaprak altındaki yumurta ve tırtılları elle toplayın.",
      },
      {
        name: "Yaprak altında gri-mavi unlu bit kümeleri (lahana unlu biti)",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Gevşek, açık tomurcuklar",
        solution: "Sıcak hava, gevşek toprak ya da fazla azot sebep olur; toprağı sıkı tutun, gübreyi abartmayın.",
      },
      {
        name: "Bitkilerin devrilmesi",
        solution: "Uzun saplar rüzgârda yatar; kazığa bağlayın ve dibine toprak çekin.",
      },
    ],
  },

  collard: {
    difficulty: "Kolay",
    lifespan: "İki yıllık; tek yıllık olarak yetiştirilir",
    propagation: "Tohumdan fide",
    plantLabel: "Fide dikimi",
    timeToHarvest: "Fide dikiminden 60–80 gün; aylarca hasat",
    sun: "Tam güneş ya da yarı gölge",
    water: "Düzenli",
    soil: "Verimli, nemli; asidik toprakta da yetişir",
    intro: "Karalahana, lahanagillerin en dayanıklı ve en kolay olanlarındandır: baş bağlamadığı için başarısız olma ihtimali azdır, soğuğa çok dayanıklıdır ve alt yaprakları koparıldıkça aylarca yeni yaprak verir. Donlardan sonra yaprakları tatlanır.",
    stages: [
      {
        title: "Tohum ve fide",
        duration: "4–6 hafta",
        description: "Tohumlar fideliğe ya da viyollere ekilir; Karadeniz'de çoğu zaman fide pazardan alınır.",
      },
      {
        title: "Dikim",
        duration: "Yaz ortası",
        description: "Fideler 50–60 cm arayla dikilir.",
      },
      {
        title: "Yaprak gelişimi",
        duration: "2 ay",
        description: "Bitki yukarı doğru uzayan bir sap üzerinde yaprak verir.",
      },
      {
        title: "Hasat",
        duration: "Sonbahar–ilkbahar",
        description: "Alttaki olgun yapraklar sapın dibinden koparılır, tepedeki genç yapraklar büyümeye bırakılır. Bitki bütün kış boyunca hasat verir.",
      },
      {
        title: "Çiçeklenme",
        duration: "İkinci ilkbahar",
        description: "Bitki ilkbaharda çiçek sapı çıkarır; çiçeklenmeden önceki genç sürgünler de pişirilerek yenir.",
      },
    ],
    balcony: {
      suitable: true,
      summary: "Büyük saksıda aylarca yaprak verir.",
      tips: [
        "Bitki başına 20–30 litrelik saksı kullanın.",
        "Alt yaprakları düzenli koparın.",
        "Tırtıllara karşı tül örtü kullanın.",
      ],
    },
    garden: {
      suitable: true,
      summary: "Bahçede bütün kış hasat verir.",
      tips: [
        "Sıra arası 60–70 cm, sıra üzeri 50 cm bırakın.",
        "Lahanagillerle ekim nöbeti uygulayın.",
        "Kompost ve düzenli sulamayla yapraklar yumuşak kalır.",
        "Sap uzadıkça bitkiyi bir kazığa bağlayın.",
      ],
    },
    calendar: {
      sicak: {
        sow: [8, 9],
        plant: [9, 10],
        harvest: [11, 12, 1, 2, 3],
      },
      guneydogu: {
        sow: [8, 9],
        plant: [9, 10],
        harvest: [11, 12, 1, 2, 3],
      },
      iliman: {
        sow: [6, 7],
        plant: [7, 8],
        harvest: [10, 11, 12, 1, 2, 3],
        note: "Karadeniz karalahananın anavatanıdır; kış boyu bahçede durur.",
      },
      karasal: {
        sow: [4, 6],
        plant: [5, 7],
        harvest: [8, 9, 10, 11],
      },
      sert: {
        sow: [4, 5],
        plant: [5, 6],
        harvest: [8, 9, 10],
      },
    },
    problems: [
      {
        name: "Yaprakları yiyen yeşil tırtıllar (lahana kelebeği)",
        solution: "Bitkileri ince tül örtüyle koruyun, yaprak altındaki yumurta ve tırtılları elle toplayın.",
      },
      {
        name: "Yaprak altında gri-mavi unlu bit kümeleri (lahana unlu biti)",
        solution: "Tazyikli su ya da arapsabunlu suyla temizleyin.",
      },
      {
        name: "Köklerde urlar (kök uru)",
        solution: "Uzun ekim nöbeti uygulayın, asidik toprakta kireç kullanın.",
      },
      {
        name: "Salyangoz",
        solution: "Akşamları elle toplayın.",
      },
    ],
  },

};
