// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum ve Dolaşım 2. Döngü 23-24)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "Femur boyun kırığı nedeniyle opere olan hasta, ameliyattan 9-10 saat sonra başlayan ve giderek artan nefes darlığı nedeniyle değerlendirildi. Muayenede şuuru konfü olarak değerlendirilen 52 yaşındaki olguda belirgin dispne, bilateral raller ve subkonjuktival hemoraji odakları izlendi. Bu olguda en olası tanı hangisidir?",
    "options": [
      "Yağ embolisi",
      "Pulmoner tromboemboli",
      "Septik emboli",
      "Tümör embolisi",
      "Yabancı cisim embolisi"
    ],
    "correctAnswer": "Yağ embolisi"
  },
  {
    "qNumber": "2",
    "question": "Pulmoner tromboembolide akciğer radyografisinde görülmesi muhtemel patolojik bulgulardan olmayan özellik hangisidir?",
    "options": [
      "Kerley C çizgileri",
      "Hampton işareti",
      "Lineer atelektazi",
      "Westernmark işareti",
      "Diyarfam elevasyonu"
    ],
    "correctAnswer": "Kerley C çizgileri"
  },
  {
    "qNumber": "3",
    "question": "Ellisekiz yaşında, erkek hasta sağ göz kapağında düşüklük ile göz hekimine başvurdu. Muayenede ayrıca ilgili gözde miyozis de saptanınca, hasta göğüs hastalıkları bölümüne yönlendirildi. Bu olguda en muhtemel solunumsal hastalık hangisi olabilir?",
    "options": [
      "Pankoast tümörü",
      "Silikozis",
      "Ağır KOAH",
      "Sarkoidoz",
      "Nekrotizan pnömoni"
    ],
    "correctAnswer": "Pankoast tümörü"
  },
  {
    "qNumber": "4",
    "question": "Akciğer squamöz hücreli kanseri tanısı alan hastanın tümörü T4 olarak evrelendi. Aşağıda verilenlerden hangisi bu olgudaki T4 tümörü tanımlamaz?",
    "options": [
      "Malign plevral sıvı vardır",
      "Tümör miyokarda invazedir",
      "Tümör boyutu 8 cm 'dir",
      "Rekürren laringeal sinir invazedir",
      "Ana karina tutulmuştur"
    ],
    "correctAnswer": "Malign plevral sıvı vardır"
  },
  {
    "qNumber": "5",
    "question": "Son bir haftadır giderek artan nefes darlığı ile başvuran 67 yaşındaki erkek hastanın muayenesinde sol hemitoraksda solunum sesieri azalmış alındı ve perküsyonda matite saptandı. Akciğer grafisinde ilgili hemitoraksı büyük oranda dolduran masif plevral sıvı İzlendi. Aşağıda verilenlerden hangisi bu hastanın radyografi bulguları arasında yer alması beklenmez?",
    "options": [
      "Diyafram sınırlarını silmeyen heterojen opasite",
      "Damoze hattı",
      "Sağa doğru mediastinal şift",
      "Sol kalp sınırını silen opasite",
      "Kostofrenik sinüs kapalılığı"
    ],
    "correctAnswer": "Diyafram sınırlarını silmeyen heterojen opasite"
  },
  {
    "qNumber": "6",
    "question": "Romatoid arthrit nedeniyle fizik tedavi bölümünce takipli olan 72 yaşındaki kadın hasta, ilgili bölümde alınan akciğer radyografisinde patoloji saptanması Üzerine göğüs hastalıkları bölümüne sevk edildi. Bariz solunumsal semptomu olmayan hastanın akciğer grafisinde sağ akciğerde loküle plevral sıvı saptandı. Alınan plevral sıvı örneğinin analizinde LDH: 230 U/L, Trigliserid: 40 mg/dL Kolesterol: 310 mg/dL ve hematokrit: %1 bulundu. Bu olguda en muhtemel olan hangisidir?",
    "options": [
      "Psödoşilotoraks",
      "Piyotoraks",
      "Hemotoraks",
      "Hemorajik sıVI",
      "Ampiyem"
    ],
    "correctAnswer": "Psödoşilotoraks"
  },
  {
    "qNumber": "7",
    "question": "Kronik öksürük ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Öksürük hipersensitivite sendromunda inhale kortikosteroid tedavisi en etkindir",
      "ACE inhibitörüne bağlı öksürükte İyileşme, ACE İnhibitörü kesildikten sonra 4 hafta sürebilir",
      "Kronik öksürüğe bağlı üriner inkontinans gelişebilir",
      "Nonastmatik eozinofilik bronşitte değişken hava yolu obstruksiyonu yoktur",
      "Nedeni tanımlanamayan kronik öksürük hastasına ilk basamakta antihistamin veya dekonjestan tedavisi verilir"
    ],
    "correctAnswer": "Öksürük hipersensitivite sendromunda inhale kortikosteroid tedavisi en etkindir"
  },
  {
    "qNumber": "8",
    "question": "45 yaş erkek hastanın 10 haftadır öksürüğü olup aşağıdaki nedenlerden hangisi öncelikle düsünülmez?",
    "options": [
      "Pnömoni",
      "Gastroözofageal reflü",
      "ACE inhibitörü ilacı kullanımı",
      "Astım",
      "Üst hava yolu öksürük sendromu"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "9",
    "question": "Astım atak ile başvuran bir hastada aşağıdakilerden hangisi atağa yol açmış olamaz?",
    "options": [
      "Serum total IgE'sinin 1000 KU/L olması",
      "Inhale kortikosteroid dozunun düşük olması",
      "Nonsteroid antiinflamatuvar ilaç kullanması",
      "Viral üst solunum yolu enfeksiyonu geçirmesi",
      "Alerjisi olan kedi ile aynı ortamda bulunması"
    ],
    "correctAnswer": "Serum total IgE'sinin 1000 KU/L olması"
  },
  {
    "qNumber": "10",
    "question": "Astımda aşağıdaki fizik muayene bulgularından hangisi beklenmez?",
    "options": [
      "Inspiratuvar ral",
      "Normal solunum sesleri",
      "Ekspiratuvar ronküs",
      "Perküsyonda hipersonorite",
      "Sessiz akciğer"
    ],
    "correctAnswer": "Inspiratuvar ral"
  },
  {
    "qNumber": "11",
    "question": "Anafilaksi ile başvuran hangi hastaya adrenalin uygulanması kontrendikedir?",
    "options": [
      "Hiçbiri",
      "Aort anevrizması varsa",
      "Yakın zamanda intrakranial cerrahi müdahale geçirmişse",
      "Kontrol altında olmayan hipertiroidi",
      "Trisiklik antidepresan kullanıyorsa"
    ],
    "correctAnswer": "Hiçbiri"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdaki bulgulardan hangisi ağır astım atağı bulgusu değildir?",
    "options": [
      "Oksijen saturasyonu %90-95'tir",
      "Hasta kelime kelime konuşur",
      "Kalp atım hızı > 120 atim/dk",
      "PEF (beklenen/kişisel en iyi değir) <%50",
      "Solunum sayısı >30/dk"
    ],
    "correctAnswer": "Oksijen saturasyonu %90-95'tir"
  },
  {
    "qNumber": "13",
    "question": "1 haftadır Astım atak ndeniyle Göğüs Hastalıkları servisinde yatan hastada aşağıdaki durumlardan hangisi olursa taburculuğu uygun değildir?",
    "options": [
      "Gece nefes darlığı nedeni ile uyanıyor ise",
      "Oda havasında saturasyonu>%90 ise",
      "Solunum fonksiyon testinde FEV1>%70 ise",
      "Kısa etkili beta agonistlere (SABA) 3-4 saatten daha kısa aralıklarla gereksinim olmaması",
      "Rahatça yürüyüp günlük işlerini yapabiliyor ise"
    ],
    "correctAnswer": "Gece nefes darlığı nedeni ile uyanıyor ise"
  },
  {
    "qNumber": "14",
    "question": "Ampiyem tanı kriterlerinden hangisi doğrudur?",
    "options": [
      "Plevral sıvı pH<7,2",
      "Plevral sıvı LDH 150IU",
      "Plevral sıvı Htc>%68",
      "Plevral kolesterol>20mg/dl",
      "Plevral glukoz>150mg/dl"
    ],
    "correctAnswer": "Plevral sıvı pH<7,2"
  },
  {
    "qNumber": "15",
    "question": "Kırk dört yaşında öğretmen kadın hasta rutin kardiyoloji kontrolü sonrası eşinin ısrarı sonucu alle hekimi olduğunuz için hastayı size getirmiş. Hastanın 12 paket yılı sigara içtiği, daha önce hiç bırakmaya çalışmadığı ve gebeliklerinde bile sigara içtiğini öğrendiniz. Tansiyonu için Kalsiyum kanal blokörü kullanıyor. Soy geçmişinde; babası Kolon Ca nedeniyle 70 yaşında eks olmuş, annesi sağ ancak onunda DM tip II'si varmış. Bu hastanın bırakma evresi ve müdahale yöntemi nedir?",
    "options": [
      "1-5R",
      "2-5R",
      "5-5A",
      "4-5A",
      "3-5R"
    ],
    "correctAnswer": "1-5R"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi nikotinin pozitif güçlendirici etkilerinden değildir?",
    "options": [
      "Anksiyete azalma",
      "Konsantrasyonda artma",
      "Hafızada iyileşme",
      "Zevk alma",
      "İş performansında artma"
    ],
    "correctAnswer": "Anksiyete azalma"
  },
  {
    "qNumber": "17",
    "question": "Aşağıdakilerden hangisi rüptüre Kist Hidatik görüntü bulgusudur?",
    "options": [
      "Çift kubbe",
      "Hampton",
      "Satellit",
      "Galaxy",
      "Yumurta kabuğu"
    ],
    "correctAnswer": "Çift kubbe"
  },
  {
    "qNumber": "18",
    "question": "Bağ Doku Hastalıkların'da en sık bronşektazi birlikteliği olan hangisidir?",
    "options": [
      "Sjögren",
      "RA",
      "SLE",
      "Dermatorniyozit",
      "Polikondritit"
    ],
    "correctAnswer": "Sjögren"
  },
  {
    "qNumber": "19",
    "question": "Aşağıdalilerden hangisi akciğer absesi komplikasyonudur?",
    "options": [
      "Ampiyem",
      "Öksürük",
      "Balgam",
      "Böbrek yetmezliği",
      "Karaciğer yetmezliği"
    ],
    "correctAnswer": "Ampiyem"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdakilerden hangisi 5R'nin müdahalesi değildir?",
    "options": [
      "Önderlik etme",
      "Engeller",
      "Yararlar",
      "Riskler",
      "İlişkilendirme"
    ],
    "correctAnswer": "Önderlik etme"
  },
  {
    "qNumber": "21",
    "question": "Astımda aşağıdaki fizik muayene bulgularından hangisi beklenmez?",
    "options": [
      "Inspiratuvar ral",
      "Normal solunum sesleri",
      "Ekspiratuvar ronküs",
      "Perküsyonda hipersonorite",
      "Sessiz akciğer"
    ],
    "correctAnswer": "Inspiratuvar ral"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdaki durumlardan hangisinde vibratio torasik artmaz?",
    "options": [
      "Pnömotoraks",
      "Atelektazi",
      "Konsolidasyon varlığı",
      "Büyük kitle varlığı",
      "Plevral efüzyon üst sınırı"
    ],
    "correctAnswer": "Pnömotoraks"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi çomak parmak sebebi değildir?",
    "options": [
      "Viral pnömoni",
      "Akciğer apsesi",
      "Bronşiektazi",
      "Siyanotik konjenital kalp hastalıkları",
      "Hepatik siroz"
    ],
    "correctAnswer": "Viral pnömoni"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdaki durumlardan hangisi KOAH'da inhaler steroid kullanım endikasyonlarından biri değildir?",
    "options": [
      "Hastanın sık pnömoni geçirmesi",
      "Alevlenme nedeni ile hastaneye yatış öyküsü olması",
      "Kan eozinofil sayısı >300/mL",
      "Eşlik eden astım varlığı",
      "Yılda 2 kezden fazla alevlenme öyküsü"
    ],
    "correctAnswer": "Hastanın sık pnömoni geçirmesi"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerden hangisi Alfa 1 Antitripsin eksikliği düşündüren durumlardan biri değildir?",
    "options": [
      "Hastanın sık atak geçirmesi",
      "Erken yaşta gelişen KOAH",
      "Amfizemin alt loblarda yerleşmiş olması",
      "Sigara içme öyküsünün olmaması",
      "Ailede alfa 1 antitripsin öyküsünün olması"
    ],
    "correctAnswer": "Hastanın sık atak geçirmesi"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi spirometri kontrendikasyonlarından biri değildir?",
    "options": [
      "Trakeal darlık",
      "Son 1 ay içerisinde geçirilmiş miyokard enfarktüsü",
      "Yakın tarihli geçirilmiş göz operasyonu",
      "Pnömotoraks",
      "Serebral anevrizma varlığı"
    ],
    "correctAnswer": "Trakeal darlık"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi tip-1 solunum yetmezliği nedenlerinden değildir?",
    "options": [
      "KOAH",
      "Pulmoner Ödem",
      "Pnömoni",
      "Travma",
      "İnterstisyel akciğer hastalığı"
    ],
    "correctAnswer": "KOAH"
  },
  {
    "qNumber": "28",
    "question": "Aşağıdakilerden hangisi solunum yetmezliğinin tanımıdır?",
    "options": [
      "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <60mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2'nin <60mmHg ve/veya PaCO2 nin >50 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması"
    ],
    "correctAnswer": "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması"
  },
  {
    "qNumber": "29",
    "question": "Aşağıdakilerden hangilerinde esas solunumsal problem Tip-ll solunum yetmezliği değildir?",
    "options": [
      "Sok",
      "Santral sinir sistemi disfonksiyonu",
      "KOAH",
      "Nöromuskuler Hastalık",
      "Obezite Hipoventilasyon Sendromu"
    ],
    "correctAnswer": "Sok"
  },
  {
    "qNumber": "30",
    "question": "Aşağıdaki işlemlerden hangisi Solunum Fonksiyon Testleri başlığı altında sayılamaz?",
    "options": [
      "Bronkoskopi",
      "Egzersiz testleri",
      "Akciğer volümlerinin hesaplanması",
      "Arter kan gazları",
      "Reversibilite testleri"
    ],
    "correctAnswer": "Bronkoskopi"
  },
  {
    "qNumber": "31",
    "question": "Hemoptizi ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Bulantı-kusma sonrası olması tipiktir",
      "Kan pH'sı baziktir",
      "Mikroskobik incelemesinde makrofaj ve nötrofiller görülebilir",
      "Kan rengi parlak kırmızıdır",
      "Bronşiektazi sık görülen hemoptizi nedenlerinden biridir"
    ],
    "correctAnswer": "Bulantı-kusma sonrası olması tipiktir"
  },
  {
    "qNumber": "32",
    "question": "Aşağıda verilen DLCO'nun azaldığı durumlardan hangisi yanlıştır?",
    "options": [
      "Polisitemi",
      "Amfizem",
      "Interstisyel akciğer hastalıkları",
      "Obstrüktif akciğer hastalıkları",
      "Pulmoner Emboli"
    ],
    "correctAnswer": "Polisitemi"
  },
  {
    "qNumber": "33",
    "question": "Aşağıdaki PA AC grafisi bulgularından hangisi KOAH'a özgü değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "Interkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdakilerden hangisi KOAH'da pulmoner vasküler sistemde gelişebilecek değişikliklerden biri değildir?",
    "options": [
      "Endotelde CD4+ T lenfosit infiltrasyonu",
      "Pulmoner arterlerde hipoksemiye sekonder vazokonstrüksiyon",
      "Damar yatağında anatomik kayıp",
      "Damar duvarı düz kaslarında hipertrofi",
      "Pulmoner hipertansiyon"
    ],
    "correctAnswer": "Endotelde CD4+ T lenfosit infiltrasyonu"
  },
  {
    "qNumber": "35",
    "question": "Hangisi pnömonide rezolüsyonun gecikmesinden sorumlu olamaz?",
    "options": [
      "CRP'nin çok yüksek olması",
      "Alkolizm öyküsü",
      "Multilober tutulum olması",
      "Komorbidite varlığı (KOAH, Kalp Yetmezliği, KBY, Malignite, Diabet, vb)",
      "Sigara bağımlılığı"
    ],
    "correctAnswer": "CRP'nin çok yüksek olması"
  },
  {
    "qNumber": "36",
    "question": "Hangisi hastanede gelişen pnömonidir?",
    "options": [
      "Hastaneye yattıktan 48 saat sonra pnömoni gelişen olgular",
      "Hastaneye yatışı takiben 48 içinde pnömoni gelişen olgular",
      "Hastaneye son 48 saat içinde pnömoni tanısıyla yatırılan olgular",
      "Hastaneden taburcu olduktan 48 saat sonrasında pnomoni olan olgular",
      "Hastaneye 48 saatten önce pnömoni tanısıyla yatırılan olgular"
    ],
    "correctAnswer": "Hastaneye yattıktan 48 saat sonra pnömoni gelişen olgular"
  },
  {
    "qNumber": "37",
    "question": "Pnömokonyoz gelişimiyle hangisi ilişlili değildir?",
    "options": [
      "İşyerinin büyüklüğü",
      "Çalışanın işyerinde bulunma süresi",
      "İşyeri ortam havasındaki fibrozan partikül yoğunluğu",
      "İşyeri ortam havasındaki fibrozan partikül çapı",
      "Çalışanın sigara kullanıyor olması"
    ],
    "correctAnswer": "İşyerinin büyüklüğü"
  },
  {
    "qNumber": "38",
    "question": "Yeni olgu tüberküloz hastasına aşağıdakilerden hangisi tedavide kullanılmaz?",
    "options": [
      "Ethionamid",
      "Isoniazid",
      "Rifampisin",
      "Etambutol",
      "Pirazinamid"
    ],
    "correctAnswer": "Ethionamid"
  },
  {
    "qNumber": "39",
    "question": "Hangisi meslek astımıyla her zaman uyumlu değildir?",
    "options": [
      "Semptomların iş saatleri sonrası zamanlarda görülmemesi",
      "Semptomların tatil günlerinde, yıllık izin zamanında azalması",
      "Semptomların işe girdikten sonra başlaması",
      "Benzer semptomların aynı işyerindeki diğer kişilerde de olması",
      "Spesifik brons provokasyon testinin pozitif olması"
    ],
    "correctAnswer": "Semptomların iş saatleri sonrası zamanlarda görülmemesi"
  },
  {
    "qNumber": "40",
    "question": "Pnömonilerde antibiyotik tedavisi dışında kalan destek tedavi yaklaşımları arasında olmayanı işaretleyiniz?",
    "options": [
      "Vitaminler",
      "Sistemik hidrokortizon",
      "Antipiretik, analjezikler",
      "Oksijen",
      "Vazopressor aminler"
    ],
    "correctAnswer": "Vitaminler"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdakilerden hangisi latent tüberküloz enfeksiyonunun aktif hastalığa dönüşme riskini artıran tanımlanmış risk faktörleri arasında yer almaz?",
    "options": [
      "Enfeksiyonu takiben 2 yıldan fazla geçmiş olması",
      "Enfekte kişinin 5 yaş altında çocuk olması",
      "Enfekte kişide HIV pozitifliğinin gelişmesi",
      "Enfekte kişide silikozis tanısı konması",
      "Enfekte kişinin anti TNF tedavi almak zorunda kalması"
    ],
    "correctAnswer": "Enfeksiyonu takiben 2 yıldan fazla geçmiş olması"
  },
  {
    "qNumber": "42",
    "question": "Orta lop sendromuyla ilgili olarak hangisi yanlıştır?",
    "options": [
      "Genellikle post primer tüberküloza bağlı olarak gelişir",
      "Sadece sağ akciğerde görülür",
      "Orta lop atelektazisidir",
      "Hiler LAP'nin bronşa yaptığı baskı sonucu gelişebilir",
      "Genellikle çocukluk yaş grubunda gelişir"
    ],
    "correctAnswer": "Genellikle post primer tüberküloza bağlı olarak gelişir"
  },
  {
    "qNumber": "43",
    "question": "Viral solunum yolu enfeksiyonu hastası olan evde diğer kişilere bulaşmayı hangisi önlemez?",
    "options": [
      "Oda sıcaklığının 23 dereceden yukarıya çıkarılmaması",
      "Evin sürekli havalandırılması",
      "Hasta odasının, banyo ve tuvaletinin ayrılması",
      "Hastanın maske kullanması",
      "Diğer kişilerin hastayla 1,5-2 metre mesafeyi korumaları"
    ],
    "correctAnswer": "Oda sıcaklığının 23 dereceden yukarıya çıkarılmaması"
  },
  {
    "qNumber": "44",
    "question": "Hangisi tüberküloz plörezisiyle uyumlu değildir?",
    "options": [
      "Sıvıda adenozin deaminaz düzeyinde düşüklük",
      "Eksudatif plevral sıvı",
      "Sıvıda lenfosit hakimiyeti",
      "Proteinden zengin sıvı",
      "Glükozu düşük sıvı"
    ],
    "correctAnswer": "Sıvıda adenozin deaminaz düzeyinde düşüklük"
  },
  {
    "qNumber": "45",
    "question": "CRP ile ilgili olarak hangisi doğrudur?",
    "options": [
      "Tedaviden 72 saat sonra CRP'de %50 düşme iyi prognozu gösterir.",
      "Toplumda değil; hastanede gelişmiş pnömonilerde yükselir",
      "CRP, diğer enfeksiyonlarda değil; sadece pnömonilerde yükselir",
      "Bakteriyel veya viral tüm pnömonilerde aynı şekilde yükselir",
      "Aspirasyon pnömonilerinde CRP yükselmez."
    ],
    "correctAnswer": "Tedaviden 72 saat sonra CRP'de %50 düşme iyi prognozu gösterir."
  },
  {
    "qNumber": "46",
    "question": "Rezolüsyonu geciken pnömoni ne anlama gelir?",
    "options": [
      "Klinik olarak iyileşmiş ama röntgen bulguları henüz yeterince düzelmemiş olgu",
      "Röntgen bulguları iyileşmiş ama kliniği henüz yeterince düzelmemiş olgu",
      "Kliniği iyileşmiş ama laboratuvar testleri henüz yeterince düzelmemiş olgu",
      "Röntgen bulguları düzelmiş ama laboratuvar testleri henüz yeterince iyileşmemiş olgu",
      "Röntgen bulguları düzelmiş ama laboratuvar testleri ve klinik bulguları henüz yeterince iyileşmemiş olgu"
    ],
    "correctAnswer": "Klinik olarak iyileşmiş ama röntgen bulguları henüz yeterince düzelmemiş olgu"
  },
  {
    "qNumber": "47",
    "question": "Acil servise, kusma ve ateş şikayetleriyle başvuran 60 yaşındaki bir erkek hastanın özgeçmişinde, geçmişte inme sonrası yutma güçlüğü yaşadığı ve beslenmeye yardımcı olmak için enteral beslenme cihazı kullanıldığı belirtilmiştir. Hastanın akciğer muayenesinde raller duyulmaktadır ve akciğer grafisinde infiltrasyonlar görünmektedir. Bu klinik bulgulara göre, aşağıdaki seçeneklerden hangisi en olası tanıyı göstermektedir?",
    "options": [
      "Aspirasyon pnömonisi",
      "Pnömotoraks",
      "Akut pankreatit",
      "Konjestif kalp yetmezliği",
      "Pulmoner emboli"
    ],
    "correctAnswer": "Aspirasyon pnömonisi"
  },
  {
    "qNumber": "48",
    "question": "Aşağıdakı maddelerden hangisi veya hangileri solunum destek sistemlerinin kullanım endikasyonları İçindedir?\n1- Dirençli hipoksemi\nII- Dirençli hiperkarbi\nIII- Böbrek yetmezliğine sekonder metabolik asidoz\nIV- Bilinç kaybına bağlı hava yolu kontrolünün sağlanamaması",
    "options": [
      "I-II-IV",
      "I ve II",
      "I ve III",
      "I-II-III",
      "Hepsi"
    ],
    "correctAnswer": "I-II-IV"
  },
  {
    "qNumber": "49",
    "question": "Non-Invaziv mekanik ventilasyon (NIMV) ile İnvaziv mekanik ventilasyonu (IMV) karşılaştıran açıklamalardan hangisi veya hangileri doğrudur?\nI- NIMV yoğun bakımlarda kullanılmaz IMV kullanılır.\nII- NIMV de, IMV de maske ile uygulanır.\nIII-NIMV solunum yetmezliğinde kullanılmaz iken IMV solunum yetmezliğinde kullanılır.",
    "options": [
      "Hiç biri",
      "Hepsi",
      "II-III",
      "1-III",
      "Yalnız III"
    ],
    "correctAnswer": "Hiç biri"
  },
  {
    "qNumber": "50",
    "question": "Kısa kan gazı analizinde hastada olası patolojiler nelerdir? (pH: 7.019, pCO2: 188.7, HCO3: 47.5, BE: 10.5)",
    "options": [
      "I-III (Hiperkarbi-Asidoz)",
      "II-III",
      "I-II-III",
      "Yalnızca I",
      "II-III"
    ],
    "correctAnswer": "I-III (Hiperkarbi-Asidoz)"
  },
  {
    "qNumber": "51",
    "question": "Oksihemoglobin Disosiasyon Eğrisi'ni sağa kaydıran (affiniteyi azaltan) etkiler hangi şıkta doğru verilmiştir?\nI- Düşük pH\nII- Yüksek pH\nIII-Yüksek ısı\nIV- Yüksek CO2 seviyesi",
    "options": [
      "I-III-IV",
      "I-IV",
      "II-III",
      "I-III",
      "II-III-IV"
    ],
    "correctAnswer": "I-III-IV"
  },
  {
    "qNumber": "52",
    "question": "20 y, Erkek Banyoya girdikten yarım saat sonra bilinçsiz bir şekilde bulunuyor. Kendi imkanları ile acil servisimize getiriliyor (1.5 s'lik mesafe), yolda suurunda hafif bir iyileşme görülüyor. Acil servisimize getirildiğinde; Genel Durum: kötü, GKS: 11, Tansiyon: 90/60 mmHg, Diğer lab. ve sistem muayenelerinde özellik yok Vakadaki en olası ön tanınız nedir?",
    "options": [
      "Karbonmonoksit Intoksikasyonu",
      "Pulmoner Emboli",
      "Astım atağı",
      "Pnömoni",
      "Pnömotoraks"
    ],
    "correctAnswer": "Karbonmonoksit Intoksikasyonu"
  },
  {
    "qNumber": "53",
    "question": "Ani kardiyak ölüm ile ilgili aşağıdaki İfadelerden hangisi yanlıştır?",
    "options": [
      "Brugada sendromunda V1 ve V2 derivasyonlarında sol dal bloğu paterninde ST elevasyonu görüntüsü tipiktir.",
      "Uzun QT sendromu konjenital olabileceği gibi, iskemi ve ilaç gibi nedenlere bağlı olarak da gelişebilir.",
      "Hipertrofik kardiyomiyopatiye bağlı aritmik ölümler sıklıkla efor esnasında meydana gelir",
      "WPW sendromu ani kardiyak ölüm riski taşır.",
      "Ventiküler fibrilasyonda defibralatör senkron modunda kalırsa cihaz şok vermeyebilir."
    ],
    "correctAnswer": "Brugada sendromunda V1 ve V2 derivasyonlarında sol dal bloğu paterninde ST elevasyonu görüntüsü tipiktir."
  },
  {
    "qNumber": "54",
    "question": "Kalp yetersizliğinde önerilen tedavilerden hangisi 1. seçenek tedaviler arasında yer almaz?",
    "options": [
      "Digoksin",
      "SGLT-2 İnhibitörleri",
      "Sacubitril-valsartan",
      "Diüretik",
      "Betabloker"
    ],
    "correctAnswer": "Digoksin"
  },
  {
    "qNumber": "55",
    "question": "Yaklaşık 1 aydır özellikle merdiven çıkarken ve efor esnasında oluşan, dinlenince geçen çarpıntı şikayeti olan bir hastanın fizik muayenesinde belirgin patoloji tespit edilmiyor. En olası tanı hangisidir?",
    "options": [
      "Sinüs Taşikardisi",
      "Supraventriküler taşikardi",
      "Atriyal Fibrilasyon",
      "Av blok",
      "Ventriküler taşikardi"
    ],
    "correctAnswer": "Sinüs Taşikardisi"
  },
  {
    "qNumber": "56",
    "question": "Aşağıdakilerden hangisi aort darlığı için yanlıştır?",
    "options": [
      "Nabız basıncı genişler.",
      "Sistolik ejeksiyon üfürümüne neden olur.",
      "İkinci kalp sesinin şiddeti azalır.",
      "İkinci kalp sesinde paradoks çiftleşme olur.",
      "Sol ventrikülde konsantrik hipertrofiye neden olur."
    ],
    "correctAnswer": "Nabız basıncı genişler."
  },
  {
    "qNumber": "57",
    "question": "Mitral darlığı olan bir hastanın kapak alanı 1.8 cm2 mitral kapaktaki ortalama basınç farkı da 6 mmHg olarak ölçülmüştür. Elektrokardiyografide hızlı ventrikül yanıtlı atrial fibrilasyon vardır. Muayenede pretibial ödem tespit edilmiştir. Bu hastadaki en uygun tedavi seçeneği aşağıdakilerden hangisidir?",
    "options": [
      "Oral antikoagülan, beta bloker ve diüretik",
      "Mitral balon valvuloplasti",
      "Mitral kapak replasmanı",
      "Oral antikoagülan ve beta bloker",
      "Beta bloker ve diüretik"
    ],
    "correctAnswer": "Oral antikoagülan, beta bloker ve diüretik"
  },
  {
    "qNumber": "58",
    "question": "ACİL SERVİSE BAYILMA ŞİKAYETİ İLE BAŞVURAN HASTANIN RİTİM KAYDI AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR? (Görselde P dalgaları ve QRS kompleksleri arasında ilişki kopukluğu, bradikardi görünümü var)",
    "options": [
      "AV TAM BLOK",
      "MOBİTZ TİP 2, 2. DERECEDEN AV BLOK",
      "MOBİTZ TİP 1, 2. DERECEDEN AV BLOK",
      "1. DERECEDEN AV BLOK",
      "AKSELERE JUNCTIONAL RİTİM"
    ],
    "correctAnswer": "AV TAM BLOK"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisi asemptomatik ileri mitral yetmezliğinde cerrahi endikasyon değildir?",
    "options": [
      "Sağ atriyumun genişlemesi",
      "Sol ventrikül ejeksiyon fraksiyonunun düşmesi.",
      "Sol ventrikül çaplarının artması",
      "Pulmoner hipertansiyon gelişimi",
      "Atrial fibrilasyon gelişimi"
    ],
    "correctAnswer": "Sağ atriyumun genişlemesi"
  },
  {
    "qNumber": "60",
    "question": "EKG üzerinde işaretlenmiş yerlere denk gelen kalp sesleri hangi şıkta doğru olarak verilmiştir?",
    "options": [
      "2 numara S2",
      "1 numara S1",
      "2 numara S3",
      "4 numara S2",
      "3 numara S4"
    ],
    "correctAnswer": "2 numara S2"
  },
  {
    "qNumber": "61",
    "question": "KARDİYOLOJİ POLİKLİNİĞİNE ZAMAN ZAMAN ÇARPINTILARI OLDUĞU İÇİN BAŞVURAN 24 YAŞINDAKİ ERKEK HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "WOLF PARKINSON WHITE SENDROMU",
      "YAYGIN ANTERIOR MI",
      "SAĞ DAL BLOĞU",
      "SOL DAL BLOĞU",
      "INFERIOR MI"
    ],
    "correctAnswer": "WOLF PARKINSON WHITE SENDROMU"
  },
  {
    "qNumber": "62",
    "question": "ACİL SERVİSE 45 DAKİKADIR DEVAM EDEN ANGİNAL VASIFLI GÖĞÜS AĞRISI İLE BAŞVURAN HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "INFEROPOSTEROLATERAL MI",
      "YAYGIN ANTERIOR Mİ",
      "AKUT PERİKARDİT",
      "SAĞ VENTRİKÜL Mİ",
      "HİPERTROFİK OBSTRÜKTİF KMP"
    ],
    "correctAnswer": "INFEROPOSTEROLATERAL MI"
  },
  {
    "qNumber": "63",
    "question": "KARDİYOLOJİ POLİKLİNİĞİNE ÇARPINTI ŞİKAYETİ İLE BAŞVURAN HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "ATRIAL FLUTTER",
      "AVNRT",
      "VT",
      "WPWS",
      "ATRIAL FİBRİLASYON"
    ],
    "correctAnswer": "ATRIAL FLUTTER"
  },
  {
    "qNumber": "64",
    "question": "Reversibilitesi en yüksek olan kardiyomyopati hangisidir?",
    "options": [
      "Peripartum kardiyomiyopati",
      "Antrasiklin türevi ajanlara bağlı kardiyomiyopati",
      "Sebebi bilinmeyen dilate kardiyomiyopati",
      "Alkolik kardiyomiyopati",
      "Fabry hastalığına sekonder hipertrofik kardiyomyopati"
    ],
    "correctAnswer": "Peripartum kardiyomiyopati"
  },
  {
    "qNumber": "65",
    "question": "Perikardit ve miyokardit ayırımında aşağıdakillerden hangisinin yeri yoktur?",
    "options": [
      "Koroner anjiografi",
      "Troponin",
      "Elektrokardiyografi",
      "Ekokardiyografi",
      "Kardiyak MR"
    ],
    "correctAnswer": "Koroner anjiografi"
  },
  {
    "qNumber": "66",
    "question": "45 yaşında bayan hasta 3 haftadır olan halsizlik şikayeti ile başvuruyor. İştahsızlığı ve 38 derece ateşi olan hastanın tansiyonu 90/60 mm hg, nabız 100/dk, apekste sistolik üfürümü mevcut. Akciğerler dinlemekle normal, hemoglobin 10 gr/dl, lökosit 15000, kreatinin 0.9 mg/dl alınan kan kültürleri negatif, idrar tetkikinde patolojik bulgu yok. Hastanın ateşleri devam etmekte ve yatışının 3. gününde hastada disfazi (konuşma bozukluğu) gelişti. Bu hasta ile ilgili hangisi doğrudur?",
    "options": [
      "Mutlaka transözofageal ekokardiyografi yapılmalıdır",
      "Transtorasik ekokardiyografide vejetasyon yoksa infektif endokardit olamaz",
      "Kan kültürü negatif olduğu için infektif ekokardit dışlanmış olur",
      "Kültürde üreme olmadan antibiyoterapi başlanmamalıdır",
      "Vejetasyon büyüklüğünden bağımsız acil cerrahi endikasyonu vardır"
    ],
    "correctAnswer": "Mutlaka transözofageal ekokardiyografi yapılmalıdır"
  },
  {
    "qNumber": "67",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki İlaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri",
      "Dihidropridin grubu kalsiyum kanal blokerleri",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri"
    ],
    "correctAnswer": "Alfa blokerleri"
  },
  {
    "qNumber": "68",
    "question": "Hipertansiyon için hangisi yanlıştır?",
    "options": [
      "Klinikte 140/90 mm Hg üzeri tek ölçüm sonrası hipertansiyonu tanısı koyar ve tedavi başlarız",
      "Sekonder hipertansiyon grubunda hipertansiyonun saptanabilir bir nedeni vardır",
      "Hastaların %5-10 luk kısmı sekonder hipertansiyondur",
      "Primer hipertansiyon genetik faktörlere bir çok çevresel faktörün eklenmesiyle ortaya çıkar",
      "Fizyopatolojisinde tuz kullanımının önemli rolü vardır"
    ],
    "correctAnswer": "Klinikte 140/90 mm Hg üzeri tek ölçüm sonrası hipertansiyonu tanısı koyar ve tedavi başlarız"
  },
  {
    "qNumber": "69",
    "question": "Seksen sekiz yaşındaki erkek hasta akut anteriyor miyokard infarktüsü nedeniyle yatırılıyor. Reperfüzyon tedavisi kriterlerine uygun olmadığından tıbbi tedaviyle takip edilirken 4. gün hastanın genel durumu aniden bozuluyor. Kalp yetmezliği ve şok tablosu gelişiyor. Muayenesinde mezokardiyak odakta daha önce duyulmayan pansistolik üfürüm duyuluyor ve palpasyonla tril alınıyor. Bu hastada miyokard infarktüsü sonrası gelişen en olası komplikasyon aşağıdakilerden hangisidir?",
    "options": [
      "Ventriküler septum rüptürü",
      "Akut pulmoner emboli",
      "Ventriküler anevrizma",
      "Akut perikardit",
      "Serbest duvar rüptürü"
    ],
    "correctAnswer": "Ventriküler septum rüptürü"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdaki hastalardan hangisine kardiyovasküler risk tahmini yapmaya gerek vardır?",
    "options": [
      "Evre 1 hipertansiyonu olan hastalar",
      "Ailesel hiperkolesterolemi tanısı olan hastalar",
      ">20 yıl süren Tip 1 DM olan hastalar",
      "Koroner stent öyküsü olan hastalar",
      "GFR <30 mL/dak/1.73 m² olan kronik böbrek yetmezliği hastaları"
    ],
    "correctAnswer": "Evre 1 hipertansiyonu olan hastalar"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdaki ilaçlardan hangisi antianjinal etkili değildir?",
    "options": [
      "Propafenon",
      "Metoprolol",
      "Diltiazem",
      "Trimetazidin",
      "İvabradin"
    ],
    "correctAnswer": "Propafenon"
  },
  {
    "qNumber": "72",
    "question": "Akut ST elevasyonlu miyokard infarktüsü geçiren bir hastanın, taburcu olduktan sonra 4. haftada çekilen EKG'sinde V 1-3' te 3 mm'lik ST elevasyonu izleniyor. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Anteroseptal anevrizma",
      "Serebral emboli",
      "Dressler sendromu",
      "Papiller kas rüptürü",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Anteroseptal anevrizma"
  },
  {
    "qNumber": "73",
    "question": "Koroner stent öyküsü ve hipertansiyon tanısı olan bir kadın hastada tedavide hedeflenen LDL-kolesterol değeri kaç olmalıdır?",
    "options": [
      "LDL-K<55 mg/dL",
      "LDL-K<70 mg/dL",
      "LDL-K<100 mg/dL",
      "LDL-K<116 mg/dL",
      "LDL-K<130 mg/dL"
    ],
    "correctAnswer": "LDL-K<55 mg/dL"
  },
  {
    "qNumber": "74",
    "question": "Aşağıdakilerden hangisi kurtarıcı perkütan koroner girişim endikasyonlarından değildir?",
    "options": [
      "Mİ'ye bağlı akut perikardit",
      "Kardiyojenik şok",
      "Akciğer ödemi",
      "Hemodinamiyi bozan ventriküler taşikardi",
      "Refrakter anjina"
    ],
    "correctAnswer": "Mİ'ye bağlı akut perikardit"
  },
  {
    "qNumber": "75",
    "question": "68 yaşında erkek hasta acil servise ani başlayan çarpıntı ve huzursuzluk şikayeti ile başvurmuştur. Hastanın öyküsünde 3 ay önce nonsustained VT sebebiyle sotalol tedavisi başlanıldığı öğrenilmiştir. Hasta ayrıca bir hafta önce acile kısa süreli bilinç kaybı sebebiyle gelmiş; EKG sinde QTc süresinin uzun olduğu görülmesi üzerine ekg holter kontrolü İstenmiştir. Hastanın tansiyonu düşük, nabız filiformik ve genel durumu kötüdür. Anlık monitör görüntüsüne göre hastanın tanısı nedir? Tedavisi nasıl yapılmalıdır?",
    "options": [
      "Torsades de pointes/ Kardiyoversiyon",
      "Torsades de pointes/ IV magnezyum",
      "Atriyal fbrilasyon/Kardiyoversiyon",
      "Ventriküler fibrilasyon/defibrilasyon",
      "Monomorfik VT/ kardiyoversiyon"
    ],
    "correctAnswer": "Torsades de pointes/ Kardiyoversiyon"
  },
  {
    "qNumber": "76",
    "question": "68 yaşında bayan hasta acil servise ani başlayan çarpıntı şikayeti ile başvuruyor. Hastanın öyküsünde uzun yıllarından beri ataklar şeklinde gelen ve ıkınmakla geçen kısa süreli atakları olduğunu ifade etmektedir. Hastaya üç yıl önce dilate kardiyomiyopati tanısı konmuş olup hasta ACE inhibitörü ve diüretik kullanmaktadır. İki kat merdiveni çıkamamaktadır. Hastaya daha önce birçok hekim tarafından ablasyon önerilmiş ama hasta kabul etmemiştir.. Hasta hemodinamik olarak rahattır. Hastanın acil servis ve sonraki tedavisinde ne önerirsiniz?",
    "options": [
      "IV adenozin / oral beta bloker",
      "IV kalsiyum kanal bokeri /oral kalsiyum kanal blokeri",
      "Oral beta bloker/oral kalsiyum kanal blokeri",
      "IV digoksin/oral beta blokeri",
      "IV adenozin/oral kalsiyum kanal blokeri"
    ],
    "correctAnswer": "IV adenozin / oral beta bloker"
  },
  {
    "qNumber": "77",
    "question": "Bayılma şikayeti ile kardiyoloji polikliniğe başvuran 24 yaşındaki erkek hastanın öyküsünde kısa süreli ve prodromal dönemi olmayan kısa süreli senkop atakları olduğu öğrenilmiştir. Fizik muayenesinde S2 'de çiftleşme dışında bir bulgu saptanmamış, ekokardiyografisi normal bulgular olarak raporlanmıştır. Çekilen EKG 'sinde görülen anomali nedir? Hastaya nasıl bir tedavi yaklaşımı önerirsiniz?",
    "options": [
      "WPW sendromu, elektrofizyolojik çalışma ve aksesuar yol ablasyonu..",
      "Kisa PR sendromu, amiodarone verilmeli yetersiz kalırsa digoksin verilmelidir...",
      "Uzun QT sendromu, kalıcı pacemeker tedavisi ve anti aritmik ilaç...",
      "Kısa PR sendromu, betabloker veya Ca kanal blokeri verilmeli gerekirse elektrofizyolojik çalışma yapılmalıdır...",
      "WPW sendromu, önce sınıf la veya Ic antiaritmiklerle ilaç tedavisi yapılmalı yetersiz kalırsa kalıcı pacemeker takılmalıdır"
    ],
    "correctAnswer": "WPW sendromu, elektrofizyolojik çalışma ve aksesuar yol ablasyonu.."
  },
  {
    "qNumber": "78",
    "question": "Acil servise göğüs ağrısıyla gelen 55 yaşındaki bir hastayı dinlerken sık gelen ve S2'yi çiftleştiren erken vurular duyulduktan bir süre sonra monitörde ekg trasesinde gördüğünüz taşikardik, düzensiz bir ritm ortaya çıkmış ve hastanın genel durumu bozulmuştur. TA:70/50 mm/Hg olarak ölçülmüş nabız zayıf olarak alınmıştır. Tedavide nasıl bir yol izlersiniz?",
    "options": [
      "Hastaya DC kardiyoversiyon yapılır EKG si tekrar değerlendirilir Altta yatan etyolojiye bakılır Sonraki tedavisi planlanır",
      "İ.V. digoksin 1 amp yapılır, yetersiz kalırsa iv amiodarone yapılır, defibrile edilir. Etyoloji değerlendirilir..",
      "I.V. lidokain 2 amp puşe yapılır ve infüzyona geçilir",
      "I.V. beta bloker ve arkasından antitaşikardik pace uygulaması yapılır Ritm sağlanamazsa defibrile edilir..",
      "DC kardiyoversiyon yapılıp sonrasında hastaya uygun antiaritmik tedavisi başlanır"
    ],
    "correctAnswer": "Hastaya DC kardiyoversiyon yapılır EKG si tekrar değerlendirilir Altta yatan etyolojiye bakılır Sonraki tedavisi planlanır"
  },
  {
    "qNumber": "79",
    "question": "Acil servise AV tam blokla gelen yaşlı bir hastada yatak başında hangi muayene bulgularına rastlarsınız?",
    "options": [
      "Hepsi",
      "Nabızda bradikardi",
      "Boyunda venöz muayenede cannon a tipinde dev dalgalar",
      "S1'in şiddetinde vurudan vuruya değişiklik",
      "Tansiyonda genellikle hipertansif yönde değişiklik"
    ],
    "correctAnswer": "Hepsi"
  },
  {
    "qNumber": "80",
    "question": "Aşağıdaki seçeneklerden hangisi akut arter tıkanıklığı yapabilen sebeplerden biri değildir?",
    "options": [
      "Tromboanjiitis obliterans",
      "Damar yaralanması",
      "Aterom plağı yırtılması",
      "Sol atrial miksoma",
      "Endokardit"
    ],
    "correctAnswer": "Tromboanjiitis obliterans"
  },
  {
    "qNumber": "81",
    "question": "Sağ kalçasında başlayan ağrı nedeniyle yol yürüyememe yakınması olan 67 yaşındaki diyabetik erkek hastanın muayenesinde sağ femoral arter nabzı zayıf ve distal nabızlar elle alınamıyor. Bu hastaya sağ Iliyak arter stenozu tanısıyla stent takılıyor. İşlem sonrası rutin kontrollerde aşağıdakilerden hangisini takip etmeniz gerekmez?",
    "options": [
      "Homosistein düzeyleri",
      "Kolesterol ve LDL düzeyleri",
      "Arteriyel kan basıncı",
      "HbA1c",
      "Ankle/Brakiyal index"
    ],
    "correctAnswer": "Homosistein düzeyleri"
  },
  {
    "qNumber": "82",
    "question": "Sağ üst ekstremitesinde doğduğundan beri mavi damar oluşumları olan 18 yaşındaki erkek hastada çekilen direkt grafide lezyon bölgesinde 3-4mm lik kalsifikasyonlar olduğu görülüyor. Bu hastada tanıyı kesinleştirmek için öncelikle istenmesi gereken tetkik hangisidir?",
    "options": [
      "Kontrastlı MR",
      "BT anjiyografi",
      "Sintigrafi",
      "Pozitron emisyon tomografisi",
      "Konvansiyonel anjiyografi"
    ],
    "correctAnswer": "Kontrastlı MR"
  },
  {
    "qNumber": "83",
    "question": "Sağ alt ekstremitesinde 3 günden beri ağrı ve kızarıklık olan hastanın uyluk iç yüzünde palpasyonda ağrısı oluyor. Sedimantasyon: 45mm/h, BK: 18.000/mm2, CRP: 35mg/L, Doppler incelemede vena safena magnada dizden kasığa kadar uzanan trombüs olduğu görülüyor. Bu hasta için aşağıdakilerden hangisi doğru bir ön tanıdır?",
    "options": [
      "Tromboflebit",
      "Derin ven trombozu",
      "Flebitis migrans",
      "Corona flebetika",
      "Lenfanjit"
    ],
    "correctAnswer": "Tromboflebit"
  },
  {
    "qNumber": "84",
    "question": "On beş gün önce sağ femoral arter yoluyla anjiyografi yapılan 65 yaşında erkek hasta sağ kasığında gittikçe büyüyen ağrılı şişlik nedeniyle geliyor. Fizik muayenesinde sağ kasık bölgesinde 5x7 cm pulsatil kitle ve uylukta ekimoz tespit ediliyor. Doppler USG'de sağ femoral arterde yalancı anevrizma tespit ediliyor. Bu hastada anevrizma duvarı aşağıdakilerden hangisi tarafından oluşturulmuştur?",
    "options": [
      "Reaksiyonel bağ doku",
      "Tunika adventisia",
      "Tunika media",
      "Tunika intima",
      "Tunika media ve tunika adventisia"
    ],
    "correctAnswer": "Reaksiyonel bağ doku"
  },
  {
    "qNumber": "85",
    "question": "Aşağıdaki seçeneklerden hangisi kronik damar tıkanıklığı ile ilgili bir hastalık veya semptom değildir?",
    "options": [
      "Inme",
      "Serebroskleroz",
      "Buerger Hastalığı",
      "Abdominal anjina",
      "Kladikasyo intermittant"
    ],
    "correctAnswer": "Inme"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır.",
      "Grade 1-2 varislere cerrahi müdahaleye gerek yoktur.",
      "Lenfödem erken evrelerinde hastada semptom görülmeyebilir.",
      "Perikardiyal tamponatta şok benzeri tablo gelişebilir.",
      "Venőz yetmezlik grade 5 de cerrahi işlem yapmak gerekir"
    ],
    "correctAnswer": "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır."
  },
  {
    "qNumber": "87",
    "question": "Aortanın herhangi bir bölgesinin anevrizmatik kabul edilebilmesi için çapının en az ne kadar artmış olması gerekir?",
    "options": [
      "%50",
      "%15",
      "%10",
      "%5",
      "%1,5"
    ],
    "correctAnswer": "%50"
  },
  {
    "qNumber": "88",
    "question": "Fonksiyonel (primer) mitral yetmezliğinde öncelikli olarak seçilmesi gereken cerrahi yöntem hangisidir?",
    "options": [
      "Mitral kapak tamiri",
      "Perkütan koroner girişim",
      "Balon mitral kommisürotomi",
      "Mitral kapak replasmanı",
      "Koroner Bypass"
    ],
    "correctAnswer": "Mitral kapak tamiri"
  },
  {
    "qNumber": "89",
    "question": "Koroner Bypass ameliyatlarında Kalp akciğer makinesinden gelen oksijenlenmiş basınçlı kanın vücut dolaşımına veriliken en sık kullanılan yol hangisidir?",
    "options": [
      "Asendan Aort",
      "Sağ atriyum",
      "Sol atriyum",
      "Pulmoner arter",
      "Vena kavalar"
    ],
    "correctAnswer": "Asendan Aort"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerin hangisi pektus karinatum için doğru değildir?",
    "options": [
      "Pektus karinatumun cerrahi tedavisinde metal bir barın toraks içinde sternumun arkası ile perikart arasından geçirilerek yerleştirilmesi esasına dayanan Nuss prosedürü ile yüz güldürücü sonuçlar alınmaktadır.",
      "Pektus karinatum tüm toraks deformitelerinin %6-16'sını oluşturur ve pektus ekskavatumdan sonra 2. sıklıkta görülen deformitedir.",
      "Pektus karinatum olgularının %25 inde aile hikayesi vardır.",
      "Pektus karinatuma başlıca skolyoz ve vertebra anomalileri olmak üzere iskelet sistemine ait anomaliler eşlik edebilir.",
      "Pektus karinatum toraks on duvarının çıkıntısı şeklindedir ve görüntü açısından kondro-gladiolar tip, kondro-manubrial tip ve mikst tip deformite (pektus karinatum+pektus ekskavatum) şeklinde başlıca 3 gruba ayrılır."
    ],
    "correctAnswer": "Pektus karinatumun cerrahi tedavisinde metal bir barın toraks içinde sternumun arkası ile perikart arasından geçirilerek yerleştirilmesi esasına dayanan Nuss prosedürü ile yüz güldürücü sonuçlar alınmaktadır."
  },
  {
    "qNumber": "91",
    "question": "Akciğer kanserinde genel olarak hangisinde cerrahi kontrendikedir?",
    "options": [
      "Toraks dışı metastaz",
      "Lokal kosta invazyonu",
      "Plevral sıvı olması",
      "70 yaş üzeri",
      "Tip II diyabet"
    ],
    "correctAnswer": "Toraks dışı metastaz"
  },
  {
    "qNumber": "92",
    "question": "Aşağıdakilerden hangisi pektus ekskavatum için doğru değildir?",
    "options": [
      "Cerrahi tedavide Ravitch tekniği kapalı operasyonlara nazaran özellikle kozmetik açıdan daha başarılı sonuçlara sahiptir.",
      "Göğüs duvarının en sık görülen konjenital deformitesidir ve stemum ile kostal kartilajların değişik derecelerde depresyonu ile karakterizedir.",
      "Orta ve ileri pektus ekskavatum olgularında eforla oluşan göğüs ağrısı, çarpıntı, nefes darlığı ve hareket kısıtlılığı sık görülen semptomlardır.",
      "Pektus ekskavatum deformitesinin patogenezi tam olarak bilinmemekle birlikte, deformitenin kostakondral bölgelerin gelişim dengesizliğine bağlı geliştiği düşünülmektedir.",
      "Pektus ekskavatuma mitral kapak prolapsusu ve atrial aritmiler eşlik edebilir."
    ],
    "correctAnswer": "Cerrahi tedavide Ravitch tekniği kapalı operasyonlara nazaran özellikle kozmetik açıdan daha başarılı sonuçlara sahiptir."
  },
  {
    "qNumber": "93",
    "question": "Hangisine öncelikli olarak tüp torakostomi uygulamak gerekir?",
    "options": [
      "Ampiyem",
      "Pnömoni",
      "Bronş karsinomu",
      "Bronşektazi",
      "Hiperhidrozis"
    ],
    "correctAnswer": "Ampiyem"
  },
  {
    "qNumber": "94",
    "question": "Aşağıdakı lezyonlardan hangisi toraks USG ile değerlendirilemez?",
    "options": [
      "Santral akciğer kitlesi",
      "Periferik akciğer kitlesi",
      "Plevral kitle",
      "Timik hiperplazi",
      "Periferik Konsolidasyon"
    ],
    "correctAnswer": "Santral akciğer kitlesi"
  },
  {
    "qNumber": "95",
    "question": "BT'de sağ üst lob apikoposteriorda ince düzensiz duvarlı İçerisinde sıvı olmayan kavite ve çevresinde asiner ve sentrilobüler nodüler lezyonlar İzlenmektedir. Radyolojik tanı nedir?",
    "options": [
      "Tüberküloz",
      "Yassı hücreli ca",
      "Mantar",
      "Abse",
      "Kist hidatik"
    ],
    "correctAnswer": "Tüberküloz"
  },
  {
    "qNumber": "96",
    "question": "Adenokarsinomun radyolojik görünümü ile ilgili hangisi yanlıştır?",
    "options": [
      "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür.",
      "En erken dönem atipik adenomoid hiperplazidir",
      "Adenoma karsinoma insutu solid komponenti olmayan 3 Cm'den küçük buzlu cam nodülüdür",
      "Minimal invaziv adenokarsinomda buzlu cam nodülü 3 cm'den küçüktür",
      "İnvaziv müsinöz adenokarsinom multifokal olabilir"
    ],
    "correctAnswer": "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür."
  },
  {
    "qNumber": "97",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinözlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11. kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "98",
    "question": "Aşağıdakilerden hangisi acil servise akut kalp yetersizliği ile başvuran bir hastada tanıda en az yardımcıdır?",
    "options": [
      "Ekokardiyografi",
      "Fizik Muayene",
      "Akciğer grafisi",
      "Tedaviye hızlı yanıt",
      "Anamnez"
    ],
    "correctAnswer": "Ekokardiyografi"
  },
  {
    "qNumber": "99",
    "question": "Preload ve afterload kavramları ile ilgili olarak hangisi yanlıştır?",
    "options": [
      "Arteriyel vazodilatasyon preloadu, venöz vazodilatasyon afterloadu azaltır.",
      "İleri aort darlığında afterload artar.",
      "İleri derecede aort kapak yetersizlik preload artışına neden olur.",
      "Afterloadun çok yüksek olması kalp yetersizliğini kötüleştirir.",
      "Arteryel hipertansiyon afterload artışının en önemli nedenidir."
    ],
    "correctAnswer": "Arteriyel vazodilatasyon preloadu, venöz vazodilatasyon afterloadu azaltır."
  },
  {
    "qNumber": "100",
    "question": "Plöretik ağrı için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Analjezik cevabı vardır",
      "Göğüs ön bölgede hissedilir",
      "Visseral plevra ağrılıdır",
      "Ağrı dermatomal düzen göstermez",
      "Yan ağrı tipik değildir"
    ],
    "correctAnswer": "Analjezik cevabı vardır"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
