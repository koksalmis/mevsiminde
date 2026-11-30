export type DishType = "Kahvaltı" | "Çorba" | "Ana yemek" | "Zeytinyağlı" | "Salata" | "Tatlı";

export interface Dish {
  id: string;
  name: string;
  type: DishType;
  description: string;
  /** Sitedeki ürün id'leri (src/data/foods/base.ts). Yalnızca yemeğin asıl mevsim malzemeleri. */
  foods: string[];
}

export const dishesTr: Dish[] = [
  { id: "menemen", name: "Menemen", type: "Kahvaltı", description: "Tereyağında biber, üstüne domates ve yumurta. Yaz kahvaltısının yıldızı.", foods: ["tomato", "pepper"] },
  { id: "coban-salatasi", name: "Çoban salatası", type: "Salata", description: "Küp domates, biber, soğan ve maydanoz; zeytinyağı ve limonla.", foods: ["tomato", "pepper"] },
  { id: "gavurdagi", name: "Gavurdağı salatası", type: "Salata", description: "İnce kıyılmış domates, biber ve ceviz; üstüne nar ekşisi ve nar taneleri.", foods: ["tomato", "pepper", "pomegranate"] },
  { id: "biber-dolmasi", name: "Zeytinyağlı biber dolması", type: "Zeytinyağlı", description: "Baharatlı pirinçle doldurulan biberler, domates kapakla pişer.", foods: ["pepper", "tomato"] },
  { id: "turlu", name: "Türlü", type: "Ana yemek", description: "Kabak, biber ve domatesin bir arada piştiği yaz tenceresi.", foods: ["zucchini", "pepper", "tomato"] },
  { id: "mucver", name: "Kabak mücver", type: "Ana yemek", description: "Rendelenmiş kabak, yumurta, dereotu ve beyaz peynirle tavada kızarır.", foods: ["zucchini"] },
  { id: "domates-corbasi", name: "Domates çorbası", type: "Çorba", description: "Olgun yaz domatesiyle, üstüne rendelenmiş kaşar.", foods: ["tomato"] },
  { id: "karpuz-peynir", name: "Karpuz ve beyaz peynir", type: "Salata", description: "Soğuk karpuz, tuzlu beyaz peynir ve taze nane. Yaz akşamlarının klasiği.", foods: ["watermelon"] },
  { id: "kiraz-kompostosu", name: "Kiraz kompostosu", type: "Tatlı", description: "Az şekerle kaynatılıp soğutulan, serinletici bir yaz tatlısı.", foods: ["cherry"] },
  { id: "cilek-receli", name: "Çilek reçeli", type: "Kahvaltı", description: "Mevsimin en tatlı çilekleriyle, kış kahvaltılarına saklamak için.", foods: ["strawberry"] },
  { id: "cilekli-muhallebi", name: "Çilekli muhallebi", type: "Tatlı", description: "Sütlü muhallebinin üstünde taze çilek dilimleri.", foods: ["strawberry"] },
  { id: "zeytinyagli-enginar", name: "Zeytinyağlı enginar", type: "Zeytinyağlı", description: "Bezelye, havuç ve dereotuyla limonlu zeytinyağında pişer.", foods: ["artichoke"] },
  { id: "narli-ispanak-salatasi", name: "Narlı ıspanak salatası", type: "Salata", description: "Taze ıspanak yaprakları, nar taneleri ve nar ekşili sos.", foods: ["spinach", "pomegranate"] },
  { id: "ispanak-yemegi", name: "Ispanak yemeği", type: "Ana yemek", description: "Soğan ve pirinçle pişen ıspanak, yanında sarımsaklı yoğurt.", foods: ["spinach"] },
  { id: "ispanakli-borek", name: "Ispanaklı börek", type: "Kahvaltı", description: "Yufka arasında ıspanak ve beyaz peynir; fırında kızarır.", foods: ["spinach"] },
  { id: "zeytinyagli-pirasa", name: "Zeytinyağlı pırasa", type: "Zeytinyağlı", description: "Havuç ve pirinçle pişen, limonla soğuk servis edilen kış yemeği.", foods: ["leek"] },
  { id: "pirasa-corbasi", name: "Pırasa çorbası", type: "Çorba", description: "Patatesle pişip ezilen, kadifemsi bir kış çorbası.", foods: ["leek"] },
  { id: "brokoli-corbasi", name: "Brokoli çorbası", type: "Çorba", description: "Brokoli, patates ve biraz sütle; blenderdan geçirilip sıcak servis edilir.", foods: ["broccoli"] },
  { id: "firinda-brokoli", name: "Fırında peynirli brokoli", type: "Ana yemek", description: "Haşlanmış brokoli, beşamel ve kaşarla fırında gratine.", foods: ["broccoli"] },
  { id: "firinda-elma", name: "Fırında tarçınlı elma", type: "Tatlı", description: "Çekirdeği oyulan elma ceviz, tarçın ve biraz balla fırınlanır.", foods: ["apple"] },
  { id: "elmali-kurabiye", name: "Elmalı kurabiye", type: "Tatlı", description: "Rendelenmiş elma, tarçın ve cevizli iç harçla, çayın yanına.", foods: ["apple"] },
  { id: "armut-tatlisi", name: "Armut tatlısı", type: "Tatlı", description: "Şerbette pişen armut, ceviz ve kaymakla servis edilir.", foods: ["pear"] },
  { id: "kis-hosafi", name: "Elma-armut hoşafı", type: "Tatlı", description: "Tarçın ve karanfille kaynatılan, kış sofralarının hoşafı.", foods: ["apple", "pear"] },
  { id: "portakalli-kek", name: "Portakallı kek", type: "Tatlı", description: "Taze sıkılmış portakal suyu ve rendelenmiş kabukla, mis kokulu.", foods: ["orange"] },
  { id: "mandalina-receli", name: "Mandalina reçeli", type: "Kahvaltı", description: "Kabuğuyla birlikte pişen, hafif buruk ve ferah bir kış reçeli.", foods: ["tangerine"] },
  { id: "kis-meyve-salatasi", name: "Kış meyve salatası", type: "Tatlı", description: "Dilimlenmiş portakal ve mandalina, nar taneleri ve taze nane.", foods: ["orange", "tangerine", "pomegranate"] },
  { id: "karniyarik", name: "Karnıyarık", type: "Ana yemek", description: "Kızartılmış patlıcanların içi kıymalı harçla doldurulup domates ve biberle fırında pişer.", foods: ["eggplant", "tomato", "pepper"] },
  { id: "imam-bayildi", name: "İmam bayıldı", type: "Zeytinyağlı", description: "Bol soğan ve domatesle doldurulan patlıcanlar zeytinyağında ağır ateşte pişer.", foods: ["eggplant", "onion", "tomato"] },
  { id: "patlican-salatasi", name: "Közlenmiş patlıcan salatası", type: "Salata", description: "Közde pişen patlıcan, sarımsak, zeytinyağı ve limonla ezilir.", foods: ["eggplant", "garlic"] },
  { id: "zeytinyagli-fasulye", name: "Zeytinyağlı taze fasulye", type: "Zeytinyağlı", description: "Taze fasulye, soğan ve domatesle zeytinyağında kendi suyunda pişer.", foods: ["green-bean", "onion", "tomato"] },
  { id: "zeytinyagli-bezelye", name: "Zeytinyağlı bezelye", type: "Zeytinyağlı", description: "Taze bezelye, havuç, patates ve dereotuyla hafif bir bahar yemeği.", foods: ["pea", "carrot", "potato", "dill"] },
  { id: "zeytinyagli-bakla", name: "Zeytinyağlı bakla", type: "Zeytinyağlı", description: "Kabuğuyla doğranan taze bakla, taze soğan ve bol dereotuyla pişer; yoğurtla servis edilir.", foods: ["broad-bean", "spring-onion", "dill"] },
  { id: "bamya-yemegi", name: "Etli bamya", type: "Ana yemek", description: "Küçük bamyalar domates ve limonla, dağılmadan pişirilir.", foods: ["okra", "tomato"] },
  { id: "zeytinyagli-borulce", name: "Börülce salatası", type: "Salata", description: "Haşlanmış taze börülce, sarımsak, zeytinyağı ve limonla.", foods: ["black-eyed-pea", "garlic"] },
  { id: "cacik", name: "Cacık", type: "Salata", description: "Rendelenmiş salatalık, sarımsaklı yoğurt, nane ve zeytinyağı.", foods: ["cucumber", "garlic", "mint"] },
  { id: "semizotu-salatasi", name: "Yoğurtlu semizotu salatası", type: "Salata", description: "Doğranmış semizotu, sarımsaklı yoğurt ve zeytinyağı.", foods: ["purslane", "garlic"] },
  { id: "kabak-tatlisi", name: "Kabak tatlısı", type: "Tatlı", description: "Şekerle kendi suyunda pişen bal kabağı, üzerine tahin ve ceviz.", foods: ["pumpkin"] },
  { id: "balkabagi-corbasi", name: "Bal kabağı çorbası", type: "Çorba", description: "Bal kabağı, havuç ve soğanla pişirilip blenderdan geçirilen kadifemsi çorba.", foods: ["pumpkin", "carrot", "onion"] },
  { id: "zeytinyagli-kereviz", name: "Zeytinyağlı kereviz", type: "Zeytinyağlı", description: "Kereviz, havuç ve patates portakal suyu ve zeytinyağıyla pişer.", foods: ["celeriac", "carrot", "potato", "orange"] },
  { id: "lahana-sarmasi", name: "Lahana sarması", type: "Ana yemek", description: "Haşlanmış lahana yapraklarına kıymalı ya da pirinçli iç sarılır.", foods: ["cabbage", "onion"] },
  { id: "karalahana-corbasi", name: "Karalahana çorbası", type: "Çorba", description: "Karadeniz usulü; karalahana, mısır unu ve fasulyeyle koyu bir kış çorbası.", foods: ["collard", "onion"] },
  { id: "karnabahar-kizartmasi", name: "Karnabahar kızartması", type: "Ana yemek", description: "Haşlanıp yumurtaya bulanan karnabahar kızartılır; yanında sarımsaklı yoğurt.", foods: ["cauliflower", "garlic"] },
  { id: "pazi-sarmasi", name: "Pazı sarması", type: "Zeytinyağlı", description: "Pazı yapraklarına pirinçli iç sarılıp zeytinyağında pişirilir.", foods: ["chard", "onion", "parsley"] },
  { id: "pancar-salatasi", name: "Pancar salatası", type: "Salata", description: "Haşlanmış pancar, sarımsaklı yoğurt ya da sirkeli zeytinyağıyla.", foods: ["beet", "garlic"] },
  { id: "havuc-tarator", name: "Havuç tarator", type: "Salata", description: "Rendelenip sotelenen havuç, sarımsaklı yoğurt ve cevizle.", foods: ["carrot", "garlic"] },
  { id: "roka-salatasi", name: "Narlı roka salatası", type: "Salata", description: "Roka, nar taneleri ve nar ekşili sos; üzerine beyaz peynir.", foods: ["arugula", "pomegranate"] },
  { id: "marul-salatasi", name: "Mevsim salatası", type: "Salata", description: "Marul, taze soğan, dereotu ve roka; limon ve zeytinyağıyla.", foods: ["lettuce", "spring-onion", "dill", "arugula"] },
  { id: "kayisi-receli", name: "Kayısı reçeli", type: "Kahvaltı", description: "Olgun kayısılarla, yaz güneşini kış kahvaltısına taşıyan reçel.", foods: ["apricot"] },
  { id: "visne-serbeti", name: "Vişne şerbeti", type: "Tatlı", description: "Vişnenin şekerle kaynatılıp süzülmesiyle yapılan serinletici şerbet.", foods: ["sour-cherry"] },
  { id: "ayva-tatlisi", name: "Ayva tatlısı", type: "Tatlı", description: "Fırında şerbetle pişen ayva yarımları, üzerine kaymak.", foods: ["quince"] },
  { id: "incir-receli", name: "İncir reçeli", type: "Kahvaltı", description: "Taze incirlerin bütün olarak şerbette pişirildiği klasik reçel.", foods: ["fig"] },
  { id: "kavun-peynir", name: "Kavun ve beyaz peynir", type: "Salata", description: "Soğuk kavun dilimleri ve tuzlu beyaz peynir; yaz akşamlarının klasiği.", foods: ["melon"] },
  { id: "seftali-kompostosu", name: "Şeftali kompostosu", type: "Tatlı", description: "Az şekerle kaynatılıp soğutulan şeftali dilimleri.", foods: ["peach"] },
  { id: "patates-salatasi", name: "Patates salatası", type: "Salata", description: "Haşlanmış patates, taze soğan, maydanoz, limon ve zeytinyağı.", foods: ["potato", "spring-onion", "parsley"] },
  { id: "kestane-kebap", name: "Közde kestane", type: "Tatlı", description: "Kabuğu çizilen kestaneler közde ya da fırında pişirilir.", foods: ["chestnut"] },
];
