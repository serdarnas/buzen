const products = [
  // Ekran görüntüsündeki 6 yeni ürün (Screenshot ürünleri)
  {
    id: "izobitum-2k",
    code: "İZOBİTÜM 2K",
    name: "Polimer Modifiyeli Bitüm Kauçuk Esaslı Çift Bileşenli Su Yalıtım Malzemesi",
    category: "yalitim",
    categoryDisplayName: "Yalıtım & Enjeksiyon",
    image: "images/izolasyon-grubu.jpg",
    description: "Polimer modifiyeli, bitüm kauçuk esaslı, çift komponentli, yüksek esneklikte su yalıtım malzemesi. Temel ve bodrum duvarlarının dıştan yalıtımında kullanılır.",
    features: ["Yüksek esneklik ve çatlak köprüleme", "Çift komponentli hızlı kürlenme", "Ek yersiz kesintisiz su geçirmezlik bariyeri", "Kuru ve hafif nemli zeminlere uygulanabilme"],
    usageAreas: ["Temel ve istinat duvarları", "Bodrum kat zemin ve yan yüzeyleri", "Balkon, teras ve ıslak hacim alt katmanları"],
    technicalSpecs: {
      mixingRatio: "Sıvı Bileşen: 22 kg, Toz Bileşen: 8 kg (Ağırlıkça)",
      consumption: "3.5 - 5.0 kg/m² (Uygulama kalınlığına göre)",
      potLife: "2 saat (23°C)",
      curingTime: "Tam Kuruma: 24-48 saat"
    }
  },
  {
    id: "bunzen-varnish-lk",
    code: "BUNZEN VARNISH LK",
    name: "Tek Komponentli Sonkat Koruyucu Katman",
    category: "ahsap",
    categoryDisplayName: "Cila & Vernik Grubu",
    image: "images/plastik.jpeg",
    description: "Tek komponentli, solventsiz, poliüretan esaslı, sıvı olarak uygulanan, UV dayanımlı parlak koruyucu son kat vernik.",
    features: ["UV ışınlarına karşı tam koruma ve sararma yapmama", "Çizilme ve darbelere yüksek mukavemet", "Yüzeyde parlak ve pürüzsüz şık film tabakası", "Su geçirmezlik özelliği"],
    usageAreas: ["Epoksi ve PU zemin kaplamaları üzeri koruyucu cila", "Ahşap, parke ve taş zeminlerin cilalanması", "Dış mekan dekoratif zeminlerin korunması"],
    technicalSpecs: {
      mixingRatio: "Tek komponentli (Kullanıma hazır)",
      consumption: "0.10 - 0.15 kg/m² (Kat başına)",
      potLife: "Geçerli değil",
      curingTime: "Katlar arası: 6 saat, Tam kuruma: 24 saat"
    }
  },
  {
    id: "bz-pur-k25",
    code: "BZ PUR K25",
    name: "İki Komponentli Poliüretan Esaslı Kauçuk Yapıştırıcı",
    category: "yapistirici",
    categoryDisplayName: "Yapıştırıcı & Mastikler",
    image: "images/2MTALL.jpg",
    description: "Poliüretan esaslı, iki bileşenli, solventsiz, yüksek yapışma gücüne ve esnekliğe sahip kauçuk zemin karo ve parke yapıştırıcısı.",
    features: ["Aşırı yüksek yapışma mukavemeti", "Su ve neme karşı tam direnç", "Esnek yapısıyla genleşmeleri sönümler", "İç ve dış mekan kullanımlarına uygundur"],
    usageAreas: ["Kauçuk rulo ve karo kaplamaların yapıştırılması", "Endüstriyel zemin tuğlaları ve seramiklerin yapıştırılması", "Prefabrik beton elemanların montajı"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 21 kg, B Bileşeni: 4 kg (Ağırlıkça)",
      consumption: "0.80 - 1.20 kg/m²",
      potLife: "30 - 45 dakika (23°C)",
      curingTime: "Tam yapışma: 24 saat, Mekanik direnç: 3 gün"
    }
  },
  {
    id: "bunzen-0600",
    code: "BUNZEN 0600",
    name: "2K Parlak Parke Verniği",
    category: "ahsap",
    categoryDisplayName: "Cila & Vernik Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, poliüretan esaslı, parlaklığını uzun süre yitirmeyen, çizilmelere karşı maksimum dirençli parke verniği.",
    features: ["Çift komponentli ultra sert ve dayanıklı yüzey", "Mükemmel parlaklık ve derinlik etkisi", "Aşınma ve kimyasal temizleyicilere karşı direnç", "Kolay yayılma ve fırça izi bırakmama"],
    usageAreas: ["Masif ve lamine parke zeminler", "Yoğun trafiğe maruz kalan ahşap zeminler", "Merdivenler, kapılar ve ahşap mobilyalar"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 1 birim, B Bileşeni: 1 birim (Hacimce)",
      consumption: "0.12 - 0.18 kg/m² (Kat başına)",
      potLife: "3 - 4 saat (23°C)",
      curingTime: "Üzerinde yürüme: 24 saat, Tam sertleşme: 7 gün"
    }
  },
  {
    id: "bunzen-0009",
    code: "BUNZEN 0009",
    name: "Tek Komponentli UV Dayanımlı Taş Verniği",
    category: "ahsap",
    categoryDisplayName: "Cila & Vernik Grubu",
    image: "images/plastik.jpeg",
    description: "Akrilik veya poliüretan esaslı, tek komponentli, doğal ve yapay taş yüzeyler için koruyucu, ıslak görünümlü taş verniği.",
    features: ["Taş yüzeylere derinlemesine nüfuz etme", "Islak görünüm ve renk canlandırma", "UV ışınlarına tam dayanım, sararmaz", "Tozumayı engelleme ve su iticilik"],
    usageAreas: ["Doğal taşlar, travertenler, mermerler", "Dekoratif tuğla ve beton duvarlar", "Tarihi eser taş restorasyon koruması"],
    technicalSpecs: {
      mixingRatio: "Tek komponentli (Hazır ürün)",
      consumption: "0.15 - 0.25 kg/m² (Yüzey emiciliğine göre)",
      potLife: "Geçerli değil",
      curingTime: "Dokunma kuruması: 1 saat, Tam kuruma: 12 saat"
    }
  },
  {
    id: "bu-600-rm",
    code: "BU 600 RM Serisi",
    name: "Rapid Boya Mat Eko",
    category: "boya",
    categoryDisplayName: "Sanayi Boyaları",
    image: "images/sanayi-boyalari.jpg",
    description: "Alkid reçine esaslı, hızlı kuruyan, endüstriyel metal yüzeyler için geliştirilmiş ekonomik mat son kat sanayi boyası.",
    features: ["Çok hızlı kuruma (hava kurumalı)", "Metal yüzeylere mükemmel yapışma", "Ekonomik ve yüksek örtücülük", "Atölye ortamında hızlı istif imkanı"],
    usageAreas: ["Çelik yapılar ve çelik konstrüksiyonlar", "Makine yedek parçaları boyaması", "Tarım aletleri ve el aletleri metal aksamları"],
    technicalSpecs: {
      mixingRatio: "Rapid Tiner ile %15-20 oranında inceltilir",
      consumption: "0.20 - 0.30 kg/m² (Tek kat kuru film kalınlığına bağlı)",
      potLife: "Geçerli değil",
      curingTime: "Dokunma kuruması: 15 dakika, Tam kuruma: 4 saat"
    }
  },

  // Astarlar
  {
    id: "bz-pox-001",
    code: "BZ POX 001",
    name: "Akrilik Esaslı Şeffaf Beton Astarı",
    category: "astarlar",
    categoryDisplayName: "Astar Grubu",
    image: "images/BZ-001-Solventli-Tek-Komponentli-Emprenye-Astar.jpg",
    description: "Hızlı kuruyan, tek komponentli, akrilik esaslı şeffaf beton astarı. Tozumayı önler ve yüzey aderansını maksimuma çıkarır.",
    features: ["Hızlı kuruma (30-45 dk)", "Mükemmel aderans ve yüzey doyurma", "Kolay ve hızlı uygulama", "Tozumayı önleme"],
    usageAreas: ["Beton ve çimento esaslı şaplar", "Hafif tozuyan yüzeylerin sabitlenmesi", "Akrilik ve emülsiyon esaslı kaplamaların öncesi"],
    technicalSpecs: {
      mixingRatio: "Tek komponentli (Hazır ürün)",
      consumption: "0.15 - 0.25 kg/m² (Yüzey emiciliğine bağlı)",
      potLife: "Geçerli değil",
      curingTime: "Tam Kuruma: 2 saat"
    }
  },
  {
    id: "bz-pox-002",
    code: "BZ POX 002",
    name: "Solventsiz Şeffaf Epoksi Astar",
    category: "astarlar",
    categoryDisplayName: "Astar Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, solvent içermeyen, düşük viskoziteli, dolgusuz genel amaçlı şeffaf epoksi astar reçinesi. Beton gözeneklerine derinlemesine nüfuz eder.",
    features: ["Solventsiz ve kokusuzdur, kapalı alanlarda güvenle kullanılır", "Düşük viskozitesi sayesinde yüksek penetrasyon", "Mükemmel mekanik mukavemet", "Nem ve kimyasal bariyer oluşturma"],
    usageAreas: ["Epoksi ve poliüretan zemin kaplamaları öncesi astar kat", "Beton ve çimento esaslı şapların emprenye edilmesi", "Epoksi harçlar ve dolgulu sistemler için bağlayıcı"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 4 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.30 - 0.50 kg/m²",
      potLife: "30 - 40 dakika (23°C)",
      curingTime: "Üzerine kaplama yapma: 12-24 saat, Tam Kürlenme: 7 gün"
    }
  },
  {
    id: "bz-pox-003",
    code: "BZ POX 003",
    name: "Nem Toleranslı Epoksi Astar",
    category: "astarlar",
    categoryDisplayName: "Astar Grubu",
    image: "images/2MTALL.jpg",
    description: "İki bileşenli, solventsiz, ıslak ve nemli beton yüzeyler için özel olarak geliştirilmiş, nem toleranslı epoksi astar ve emprenye malzemesi.",
    features: ["Yüksek nemli beton yüzeylere mükemmel yapışma", "Betondaki kapiler nemin yükselmesini engeller", "Solvent içermez", "Kimyasallara karşı dirençlidir"],
    usageAreas: ["Nem oranı %4-6 olan taze veya nemli beton zeminler", "Su yalıtımı öncesi bariyer oluşturulması", "Bodrum katlar ve nem sorunu olan endüstriyel zeminler"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 3 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.35 - 0.55 kg/m²",
      potLife: "25 - 35 dakika (23°C)",
      curingTime: "Üzerine kaplama yapma: 18-24 saat, Tam Kürlenme: 7 gün"
    }
  },
  {
    id: "bz-pox-005",
    code: "BZ POX 005",
    name: "Dolgulu Epoksi Astar",
    category: "astarlar",
    categoryDisplayName: "Astar Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, solventsiz, mineral dolgular ile zenginleştirilmiş, pürüzlü zeminler için dolgulu epoksi astar.",
    features: ["Yüzey pürüzlülüklerini ve küçük delikleri doldurur", "Üzerine gelecek katmanlar için mükemmel mekanik tutunma yüzeyi sağlar", "Zamandan ve malzemeden tasarruf sağlar"],
    usageAreas: ["Pürüzlü, aşınmış veya gözenekli beton zeminler", "Self-levelling (kendiliğinden yayılan) sistemlerin altı", "Yüksek dolgulu epoksi şap alt katmanı"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 5 birim, B Bileşeni: 1.2 birim (Ağırlıkça)",
      consumption: "0.40 - 0.60 kg/m²",
      potLife: "30 dakika (23°C)",
      curingTime: "Sonraki katman: 12-24 saat, Tam kürlenme: 7 gün"
    }
  },
  {
    id: "bz-pox-006",
    code: "BZ POX 006",
    name: "Yüksek Aderanslı Solventli Epoksi Astar",
    category: "astarlar",
    categoryDisplayName: "Astar Grubu",
    image: "images/BZ-001-Solventli-Tek-Komponentli-Emprenye-Astar.jpg",
    description: "İki komponentli, solventli, metal ve yoğun beton yüzeyler için geliştirilmiş, aşırı yüksek yapışma gücüne sahip epoksi astar.",
    features: ["Metal, çelik ve emici olmayan çok yoğun yüzeylere yapışma", "Korozyon önleyici bariyer oluşturma", "Çok düşük viskozite ile maksimum yüzey emilimi"],
    usageAreas: ["Çelik konstrüksiyonlar and metal yüzeyler", "Helikopter perdahlı parlak beton zeminler", "Endüstriyel tesislerin metal aksamlarının astarlanması"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 3 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.15 - 0.25 kg/m²",
      potLife: "2 saat (23°C)",
      curingTime: "Sonraki katman: 8-16 saat, Tam kürlenme: 7 gün"
    }
  },

  // Zemin Kaplamaları
  {
    id: "bz-pox-030",
    code: "BZ POX 030",
    name: "Yüksek Mukavemetli Epoksi Ara Kat",
    category: "kaplamalar",
    categoryDisplayName: "Zemin Kaplama Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, epoksi esaslı, yüksek kalınlık ve mukavemet sağlayan, solventsiz ara kat kaplama malzemesi. Zeminlerde darbe sönümleme görevi görür.",
    features: ["Mükemmel mekanik ve darbe dayanımı", "Kuvars kumu eklenerek kalın şap yapılabilme imkanı", "Hijyenik, bakteri barındırmayan formül", "Kimyasal dökülmelere karşı tam bariyer"],
    usageAreas: ["Ağır sanayi tesisleri ve depolar", "Hastaneler, gıda fabrikaları ve ilaç depoları", "Forklift ve ağır araç trafiği olan alanlar"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 4 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.80 - 1.50 kg/m² (Kuvars dolgusuna göre değişir)",
      potLife: "35 dakika (23°C)",
      curingTime: "Sonraki katman: 12-24 saat, Tam Kürlenme: 7 gün"
    }
  },
  {
    id: "bz-pox-040",
    code: "BZ POX 040",
    name: "Epoksi Son Kat Zemin ve Duvar Boyası",
    category: "kaplamalar",
    categoryDisplayName: "Zemin Kaplama Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, poliamid sertleştiricili, epoksi son kat yarı-parlak/parlak zemin ve duvar boyası. Rulo ile uygulanır, temizliği son derece kolaydır.",
    features: ["Yüksek aşınma ve sürtünme dayanımı", "Yarı parlak, estetik görünüm", "Zengin renk seçeneği (RAL renk kartelası)", "Kolay temizlenme ve hijyenik yapı"],
    usageAreas: ["Otoparklar, oto servisleri ve hafif yük depoları", "Kimya tesisleri duvar kaplamaları ve zeminleri", "Fabrika koridorları ve üretim alanları"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 4 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.25 - 0.40 kg/m² (Çift kat rulo uygulaması için)",
      potLife: "45 dakika (23°C)",
      curingTime: "Hafif yaya trafiği: 24 saat, Tam Kürlenme: 7 gün"
    }
  },
  {
    id: "bz-pox-050",
    code: "BZ POX 050",
    name: "Portakal Kabuğu Desenli Epoksi Kaplama",
    category: "kaplamalar",
    categoryDisplayName: "Zemin Kaplama Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, solventsiz, tiksotropik yapıda, portakal kabuğu desenli (pürüzlü) kaymaz epoksi zemin kaplama malzemesi.",
    features: ["Islak alanlarda mükemmel kaymazlık performansı", "Tiksotropik formül sayesinde desenini korur", "Çok yüksek aşınma direnci", "Estetik ve dokulu görünüm"],
    usageAreas: ["Islak hacimli gıda fabrikaları (et, süt, konserve işleme)", "Rampalar, otopark iniş-çıkışları", "Güvenlik zeminleri ve kayma riski yüksek üretim tesisleri"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 4.5 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.50 - 0.80 kg/m²",
      potLife: "30 dakika (23°C)",
      curingTime: "Üzerinde yürüme: 24 saat, Tam mukavemet: 7 gün"
    }
  },
  {
    id: "bz-pox-070",
    code: "BZ POX 070",
    name: "Antistatik Epoksi Zemin Kaplaması",
    category: "kaplamalar",
    categoryDisplayName: "Zemin Kaplama Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, solventsiz, elektrostatik yükleri toprağa ileten antistatik epoksi zemin kaplama sistemi (taşıyıcı son kat). Statik elektrik kıvılcımlarını önler.",
    features: ["Mükemmel elektriksel iletkenlik (10⁴ - 10⁶ Ohm)", "Patlama ve yangın risklerini minimize eder", "Düzgün, pürüzsüz ve parlak yüzey bitişi", "Tozumaz ve kolay temizlenir"],
    usageAreas: ["Ameliyathaneler, laboratuvarlar ve temiz odalar", "Elektronik parça üretim tesisleri (ESD alanları)", "Patlayıcı ve parlayıcı kimyasal üretim depoları"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 4.2 birim, B Bileşeni: 0.8 birim (Ağırlıkça)",
      consumption: "1.20 - 1.50 kg/m² (1-1.5 mm kalınlık için self-levelling)",
      potLife: "25 dakika (23°C)",
      curingTime: "Hafif trafik: 24 saat, Elektriksel ölçüm testi için: 7 gün"
    }
  },
  {
    id: "bz-pur-560",
    code: "BZ PUR 560",
    name: "Poliüretan Self-Levelling Zemin Kaplaması",
    category: "kaplamalar",
    categoryDisplayName: "Zemin Kaplama Grubu",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, solventsiz, poliüretan esaslı, kendiliğinden yayılan (self-levelling), elastik zemin kaplama malzemesi. Zemin titreşimlerini ve sesleri sönümler.",
    features: ["Yüksek esneklik ve çatlak köprüleme kabiliyeti", "Gürültü ve ses iletimini azaltır", "UV direnci yüksektir", "Eklemsiz ve derzsiz yekpare yüzey oluşturur"],
    usageAreas: ["Alışveriş merkezleri, showroomlar ve ofisler", "Hafif ve orta yükteki endüstriyel zeminler", "Kreşler, okullar ve hastane koridorları"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 5 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "1.30 - 1.60 kg/m² (1 mm kalınlık için)",
      potLife: "30 dakika (23°C)",
      curingTime: "Üzerinde yürüme: 24 saat, Tam kürlenme: 7 gün"
    }
  },

  // İzolasyon & Yalıtım
  {
    id: "bz-pox-088",
    code: "BZ POX 088",
    name: "Epoksi Çatlak Enjeksiyon Reçinesi",
    category: "yalitim",
    categoryDisplayName: "Yalıtım & Enjeksiyon",
    image: "images/plastik.jpeg",
    description: "İki komponentli, solvent içermeyen, ultra düşük viskoziteli epoksi çatlak enjeksiyon sistemi. Betonarme yapılardaki statik kılcal çatlakların doldurulması ve yapısal güçlendirme için idealdir.",
    features: ["Çok düşük viskozite ile en ince kılcal çatlaklara (0.1 mm) dahi nüfuz etme", "Betona mükemmel aderans, betondan daha yüksek çekme/basınç mukavemeti", "Büzülme (çekme) yapmaz"],
    usageAreas: ["Köprüler, kolonlar, kirişler ve perdelerdeki çatlakların tamiri", "Tüneller ve barajlardaki yapısal çatlak güçlendirmeleri", "Çatlak enjeksiyon pakerleri ile basınçlı uygulama"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 3 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "Uygulanacak çatlak hacmine bağlıdır",
      potLife: "40 dakika (23°C)",
      curingTime: "Tam sertleşme: 24 saat, Yapısal yükleme: 7 gün"
    }
  },
  {
    id: "bz-pox-090",
    code: "BZ POX 090",
    name: "Akrilik Beton Kür ve Koruyucu Yalıtım",
    category: "yalitim",
    categoryDisplayName: "Yalıtım & Enjeksiyon",
    image: "images/plastik.jpeg",
    description: "Akrilik esaslı, taze dökülmüş betonun suyunu hızlı kaybetmesini önleyen ve yüzey tozumazlığı sağlayan beton kür ve koruma malzemesi.",
    features: ["Betonda rötre (büzülme) çatlaklarını büyük oranda engeller", "Beton yüzeyinin sertleşmesini ve aşınma direncini artırır", "Uygulaması pratik ve ekonomiktir"],
    usageAreas: ["Taze dökülmüş endüstriyel zemin betonları", "Havaalanı pistleri ve beton yollar", "Otopark, depo ve şantiye sahaları"],
    technicalSpecs: {
      mixingRatio: "Tek komponentli (Hazır ürün)",
      consumption: "0.15 - 0.25 kg/m²",
      potLife: "Geçerli değil",
      curingTime: "Film oluşumu: 2-3 saat"
    }
  },
  {
    id: "bz-ast-pu",
    code: "BZ AST PU",
    name: "Tek Bileşenli Poliüretan Likit Astar",
    category: "astarlar",
    categoryDisplayName: "Astar Grubu",
    image: "images/plastik.jpeg",
    description: "Tek bileşenli, poliüretan esaslı, havanın nemi ile kürlenen, emici yüzeyler için yüksek penetrasyon özelliğine sahip likit astar.",
    features: ["Esnek yapısı sayesinde zemin hareketlerini sönümler", "Nem kürlenmeli, hızlı priz alan yapı", "Poliüretan yalıtım membranları öncesi mükemmel bağ oluşturma"],
    usageAreas: ["Poliüretan zemin kaplamaları ve su yalıtımları öncesi astar", "Beton, ahşap, alçıpan ve çimento esaslı emici paneller", "Teras ve balkon su yalıtım astarlaması"],
    technicalSpecs: {
      mixingRatio: "Tek bileşenli (Neme duyarlı)",
      consumption: "0.10 - 0.20 kg/m²",
      potLife: "Açıldıktan sonra kapta nem almamalıdır",
      curingTime: "Sonraki katman: 4-8 saat (Hava durumuna göre)"
    }
  },
  {
    id: "bz-foam-in-4",
    code: "BZ FOAM IN 4",
    name: "Hızlı Reaksiyonlu PU Enjeksiyon Köpüğü",
    category: "yalitim",
    categoryDisplayName: "Yalıtım & Enjeksiyon",
    image: "images/plastik.jpeg",
    description: "Tek veya çift komponentli olarak uygulanabilen, suyla temas ettiğinde saniyeler içinde reaksiyona girerek hacminin 15-20 katı genleşen, su sızıntılarını kesen poliüretan enjeksiyon köpüğü.",
    features: ["Su akıntısını anında durdurma (basınçlı sularda dahi etkilidir)", "Yüksek genleşme katsayısı", "Reaksiyon sonrası esnek, stabil ve su geçirmez hücre yapısı"],
    usageAreas: ["Tüneller, metro hatları ve yeraltı yapılarındaki su sızıntıları", "Asansör kuyuları, istinat duvarları ve bodrum sızıntıları", "Beton çatlaklarından gelen aktif su sızıntılarının kesilmesi"],
    technicalSpecs: {
      mixingRatio: "Gerekirse %5-10 katalizör eklenir (Su ile temas reaksiyonu)",
      consumption: "Sızıntı hacmine ve su basıncına bağlıdır",
      potLife: "Katalizörlü karışım nemsiz ortamda stabildir",
      curingTime: "Suyla temas reaksiyonu: 10-30 saniye içinde genleşme başlar"
    }
  },

  // Spor Saha Kaplamaları
  {
    id: "bz-sport-acrylic",
    code: "BZ SPORT ACRYLIC",
    name: "Akrilik Esaslı Spor Zemin Kaplaması",
    category: "spor",
    categoryDisplayName: "Spor Saha Kaplamaları",
    image: "images/akrilik-esasli-spor-zemin-kaplama.jpg",
    description: "Tenis kortları, basketbol sahaları ve çok amaçlı açık hava spor sahaları için geliştirilmiş, UV dayanımlı, yüksek mukavemetli akrilik kaplama malzemesi.",
    features: ["Mükemmel UV ve dış ortam dayanımı", "Kaymaz yapısı ile sporcu sağlığını korur", "Estetik renk seçenekleri ve çizgi boyaları", "Uzun ömürlü yapı"],
    usageAreas: ["Açık tenis kortları", "Basketbol ve voleybol sahaları", "Yürüyüş ve bisiklet yolları"],
    technicalSpecs: {
      mixingRatio: "Tek komponentli, kuvars dolgulu su bazlı formül",
      consumption: "0.80 - 1.20 kg/m² (Kullanılan katman sayısına göre)",
      potLife: "Geçerli değil",
      curingTime: "Kuruma: 24 saat, Oyun için hazır olma: 48 saat"
    }
  },

  // Sanayi Boyaları
  {
    id: "bu-thin-road-1300",
    code: "BU THIN ROAD 2K 1300",
    name: "Akrilik UV Dayanımlı Yol Çizgi Boyası",
    category: "boya",
    categoryDisplayName: "Sanayi Boyaları",
    image: "images/sanayi-boyalari.jpg",
    description: "İki komponentli, akrilik esaslı, UV ışınlarına karşı aşırı dayanıklı, kararmayan, gece görünürlüğü yüksek yol çizgi boyası.",
    features: ["Aşırı yüksek aşınma direnci", "Güneş ışınlarına karşı sararma ve solma yapmaz", "Hızlı kuruma ve trafiğe açılma imkanı", "Cam küreciği uygulamasına uygundur"],
    usageAreas: ["Şehir içi ve şehirler arası karayolları", "Havalimanı pistleri", "Endüstriyel tesis otoparkları ve yönlendirme çizgileri"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 100 birim, B Bileşeni: 2 birim (Ağırlıkça sertleştirici ile)",
      consumption: "0.40 - 0.60 kg/m²",
      potLife: "15 - 20 dakika (23°C)",
      curingTime: "Trafiğe açılma: 30-40 dakika, Tam kuruma: 2 saat"
    }
  },

  // Yapıştırıcı & Mastikler
  {
    id: "bz-adh-200",
    code: "BZ ADH 200",
    name: "Poliüretan Esaslı Çift Bileşenli Parke Yapıştırıcısı",
    category: "yapistirici",
    categoryDisplayName: "Yapıştırıcı & Mastikler",
    image: "images/2MTALL.jpg",
    description: "İki komponentli, solventsiz, poliüretan esaslı, masif ve lamine parkelerin beton şap üzerine yapıştırılmasında kullanılan yüksek yapışma mukavemetli yapıştırıcı.",
    features: ["Solvent ve su içermez, ahşapta şişme yapmaz", "Mükemmel esneklik ve darbe emme gücü", "Yerden ısıtmalı sistemlere uygundur", "Uzun ömürlü ve neme dayanıklıdır"],
    usageAreas: ["Masif ve lamine parke yapıştırılması", "Kauçuk ve spor zemin karolarının yapıştırılması", "Beton, metal, sunta ve ahşap yüzeylerin birbirine yapıştırılması"],
    technicalSpecs: {
      mixingRatio: "A Bileşeni: 9 birim, B Bileşeni: 1 birim (Ağırlıkça)",
      consumption: "0.90 - 1.20 kg/m²",
      potLife: "40 - 50 dakika (23°C)",
      curingTime: "Üzerinde yürüme: 24 saat, Tam kürlenme: 3 gün"
    }
  },

  // Binder & Bağlayıcılar
  {
    id: "bz-binder-100",
    code: "BZ BINDER 100",
    name: "Tek Bileşenli Poliüretan Kauçuk Binderi",
    category: "binder",
    categoryDisplayName: "Binder & Bağlayıcılar",
    image: "images/2MTALL.jpg",
    description: "Nem kürlenmeli, tek komponentli, solventsiz poliüretan bağlayıcı (reçine). SBR ve EPDM kauçuk granüllerini yapıştırmak için özel tasarlanmıştır.",
    features: ["Çevre dostudur, solvent içermez", "Yüksek esneklik ve uzama katsayısı", "Nem ile kürlenen hızlı ve stabil formül", "Dış mekan hava koşullarına dayanıklıdır"],
    usageAreas: ["Çocuk oyun parkları zemin kaplamaları (dökme kauçuk)", "Koşu ve yürüyüş parkurları", "Karo kauçuk üretimi"],
    technicalSpecs: {
      mixingRatio: "Tek bileşenli (Granül ağırlığının %18-22'si oranında karıştırılır)",
      consumption: "Uygulama kalınlığına göre değişken",
      potLife: "Nemsiz ortamda stabildir",
      curingTime: "Yaya trafiği: 24 saat, Tam mukavemet: 48 saat"
    }
  },

  // Cila & Vernik Grubu
  {
    id: "bunzen-0500",
    code: "BUNZEN 0500",
    name: "Tek Komponentli Parlak Parke Verniği",
    category: "ahsap",
    categoryDisplayName: "Cila & Vernik Grubu",
    image: "images/ahsap-grubu-1.jpg",
    description: "Tek komponentli, nem kürlenmeli poliüretan esaslı şeffaf parlak parke ve ahşap verniği. Çizilmelere karşı maksimum direnç sağlar.",
    features: ["Aşırı parlak ve cam gibi pürüzsüz yüzey bitişi", "Çizilme, aşınma ve evsel kimyasallara yüksek direnç", "Tek bileşenli, kolay kullanım", "Ahşabın doğal rengini ortaya çıkarır"],
    usageAreas: ["Ahşap parke zeminlerin cilalanması", "Mobilyalar, kapılar ve ahşap paneller", "İç mekan tüm ahşap yapı elemanları"],
    technicalSpecs: {
      mixingRatio: "Tek komponentli (Hazır ürün)",
      consumption: "0.10 - 0.15 kg/m² (Kat başına)",
      potLife: "Geçerli değil",
      curingTime: "Katlar arası bekleme: 8-12 saat, Tam kuruma: 24 saat"
    }
  },

  // Sprey İzolasyon
  {
    id: "bz-spray-pu",
    code: "BZ SPRAY PU 40",
    name: "Sprey Poliüretan Köpük Sistemleri",
    category: "sprey",
    categoryDisplayName: "Sprey İzolasyon",
    image: "images/sprey-izolasyon-grubu.jpg",
    description: "Isı ve ses yalıtımı amacıyla özel sprey makineleri ile uygulanan, ek yersiz kesintisiz ısı yalıtımı sağlayan iki bileşenli poliüretan köpük sistemi.",
    features: ["En düşük ısı iletim katsayısına sahip yalıtım malzemesi (λ = 0.022 W/mK)", "Hızlı reaksiyon ve saniyeler içinde şişme", "Ek yersiz kesintisiz yalıtım sağlar, ısı köprülerini yok eder", "Böcek, fare barındırmayan dayanıklı yapı"],
    usageAreas: ["Çatı arası ve çatı altı yalıtımı", "Binaların dış ve iç cephe yalıtımları", "Soğuk hava depoları ve tavuk kümesleri"],
    technicalSpecs: {
      mixingRatio: "Poliyol ve İzosiyanat 1:1 hacimsel karışım sprey makinesi ile",
      consumption: "40 kg/m³ yoğunlukta kalınlığa bağlı",
      potLife: "Reaksiyon süresi: 3-5 saniye",
      curingTime: "Dokunma kuruma: 10 saniye, Tam kürlenme: 1 saat"
    }
  }
];

const systemsData = {
  gida: {
    title: "Gıda, Et, Süt Ürünleri ve İçecek Fabrikaları",
    description: "Gıda tesislerinde zeminler sürekli ıslaklığa, sıcak su temizliğine, asitlere ve ağır hijyen koşullarına maruz kalır. Bu alanlar için anti-bakteriyel ve kaymaz sistemler zorunludur.",
    systemSteps: [
      { step: "1. Katman (Astar)", product: "BZ POX 003", desc: "Nemli betona mükemmel yapışan nem bariyerli astar (0.4 kg/m²)." },
      { step: "2. Katman (Ara Kat)", product: "BZ POX 030", desc: "Kuvars dolgulu mekanik mukavemet şap katmanı (1.0 kg/m²)." },
      { step: "3. Katman (Son Kat)", product: "BZ POX 050", desc: "Portakal Kabuğu Desenli (pürüzlü) kaymaz ve hijyenik epoksi son kat (0.6 kg/m²)." }
    ],
    marketingText: "Bu sistem, HACCP ve gıda güvenliği sertifikasyon gereksinimlerini %100 karşılar. Tozuma yapmaz ve yüksek sıcaklıkta yıkamalara dayanıklıdır."
  },
  saglik: {
    title: "Hastaneler, Ameliyathaneler ve Temiz Odalar (ESD/İletken)",
    description: "Sağlık ve ilaç sanayinde toz birikimini önleyen, kimyasallara dayanıklı, yüksek hijyen standardına sahip ve cihazları korumak adına statik elektriği toprağa ileten zeminler gereklidir.",
    systemSteps: [
      { step: "1. Katman (Astar)", product: "BZ POX 002", desc: "Solventsiz şeffaf epoksi astar (0.3 kg/m²)." },
      { step: "2. Katman (İletken Hat)", product: "Bakır Baralar", desc: "Topraklama hattına bağlanacak yapışkanlı bakır şeritler." },
      { step: "3. Katman (Ara İletken)", product: "Antistatik Astar", desc: "Siyah renkli, karbon dolgulu iletken arakat astar." },
      { step: "4. Katman (Son Kat)", product: "BZ POX 070", desc: "Elektrostatik yükleri sönümleyen Antistatik Epoksi Son Kat (1.3 kg/m²)." }
    ],
    marketingText: "Tıbbi hassas ekipmanlarınızı ani voltaj atlamalarından ve statik deşarjdan korurken, tamamen pürüzsüz ve steril bir zemin elde edersiniz."
  },
  endustri: {
    title: "Ağır Sanayi, Fabrikalar ve Lojistik Depolar",
    description: "Forklift, transpalet ve ağır makine yüklerinin olduğu endüstriyel tesisler için darbe dayanımı aşırı yüksek, tozumayan ve uzun ömürlü kalın zemin kaplamaları kullanılır.",
    systemSteps: [
      { step: "1. Katman (Astar)", product: "BZ POX 005", desc: "Gözenek doldurucu dolgulu epoksi astar (0.5 kg/m²)." },
      { step: "2. Katman (Şap Katı)", product: "BZ POX 030", desc: "Kuvars kumu ile zenginleştirilmiş yüksek mekanik mukavemetli kalın ara kat şapı (1.5 kg/m²)." },
      { step: "3. Katman (Son Kat)", product: "BZ POX 040", desc: "Aşınma ve sürtünme dayanımlı çift kat epoksi son kat boyası (0.35 kg/m²)." }
    ],
    marketingText: "Ağır forklift trafiğinde aşınma yapmayan, tozumaz zeminler sayesinde tesisinizin bakım maliyetleri düşer ve iş güvenliği artar."
  },
  otopark: {
    title: "Otoparklar, Rampalar ve Oto Servisleri",
    description: "Otoparklarda zeminler araç lastiklerinin oluşturduğu sürtünme ısısına, kimyasal yağ sızıntılarına ve dış ortamdan gelen neme maruz kalır. Estetik, yönlendirici ve kaymaz zeminler tercih edilir.",
    systemSteps: [
      { step: "1. Katman (Astar)", product: "BZ POX 002", desc: "Derin nüfuzlu solventsiz epoksi astar (0.35 kg/m²)." },
      { step: "2. Katman (Yol Çizgileri & Gövde)", product: "BZ POX 040", desc: "Yüksek sürtünme dayanımlı, istenilen RAL renginde düz epoksi zemin boyası (0.4 kg/m²)." },
      { step: "3. Katman (Rampalar İçin)", product: "BZ POX 050", desc: "Araçların kaymasını önleyen dokulu portakal kabuğu epoksi kaplama." }
    ],
    marketingText: "Kolayca silinebilen, lastik izi tutmayan ve şık görünümlü otoparklar yaratarak binanıza ve tesisinize prestij kazandırır."
  },
  yalitim: {
    title: "Teraslar, Balkonlar ve Islak Hacim Su Yalıtımı",
    description: "Açık alanlarda, su depolarında veya temellerde betonun gözeneklerinden su geçişini tamamen engelleyen esnek ve çatlak köprüleme kabiliyeti olan yalıtım sistemleri.",
    systemSteps: [
      { step: "1. Katman (Astar)", product: "BZ AST PU", desc: "Tek bileşenli, esnek gözenekli poliüretan likit astar (0.15 kg/m²)." },
      { step: "2. Katman (Yalıtım Membranı)", product: "Poliüretan Membran", desc: "Üzerinde yaya trafiğine izin veren, UV dayanımlı, yüksek esneklikte sıvı su yalıtım katmanı." },
      { step: "3. Katman (Sızıntı Önleme)", product: "BZ FOAM IN 4", desc: "Zemin altı veya beton çatlaklarından aktif gelen su sızıntılarını kesmek için PU Enjeksiyon Köpüğü." }
    ],
    marketingText: "Binalarınızı suyun korozif etkisinden korur. Yüksek elastikiyeti sayesinde beton çatlaklarında dahi sızdırmazlığını korur."
  }
};
