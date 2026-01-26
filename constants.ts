import { Scale } from './types';

// Scale 1: WHO (Beş) İyilik Durumu İndeksi (Single Group)
// Scale 2: Son 1 Haftadaki Durumunuz (3 groups: Anksiyete, Stres, Depresyon)
// Scale 3: Duygu Düzenleme Güçlüğü Ölçeği
// Scale 4: PedsQL - Diyabet Modülü (Aile)
// Scale 5: Algılanan Stres Ölçeği (ASÖ)
// Scale 6: Ebeveyn Stres Ölçeği

const WHO5_OPTIONS = [
  { label: 'Hiçbir zaman', value: 0 },
  { label: 'Bazen', value: 1 },
  { label: 'Geçen zamanın yarısından daha azında', value: 2 },
  { label: 'Geçen zamanın yarısından fazlasında', value: 3 },
  { label: 'Çoğu zaman', value: 4 },
  { label: 'Her zaman', value: 5 },
];

const DASS_OPTIONS = [
  { label: 'Hiçbir zaman', value: 0 },
  { label: 'Bazen', value: 1 },
  { label: 'Çoğu zaman', value: 2 },
  { label: 'Her zaman', value: 3 },
];

const DUYGU_DUZEN_OPTIONS = [
  { label: 'Hiçbir zaman', value: 0 },
  { label: 'Nadiren', value: 1 },
  { label: 'Bazen', value: 2 },
  { label: 'Çoğu zaman', value: 3 },
  { label: 'Her zaman', value: 4 },
];

const PEDSQL_OPTIONS = [
  { label: 'Hiçbir zaman', value: 0 },
  { label: 'Nadiren', value: 1 },
  { label: 'Bazen', value: 2 },
  { label: 'Sıklıkla', value: 3 },
  { label: 'Her zaman', value: 4 },
];

const PEDSQL_OPTIONS_REVERSED = [
  { label: 'Hiçbir zaman', value: 4 },
  { label: 'Nadiren', value: 3 },
  { label: 'Bazen', value: 2 },
  { label: 'Sıklıkla', value: 1 },
  { label: 'Her zaman', value: 0 },
];

const STRESS_SCALE_OPTIONS = [
  { label: 'Hiçbir zaman', value: 0 },
  { label: 'Nadiren', value: 1 },
  { label: 'Bazen', value: 2 },
  { label: 'Oldukça sık', value: 3 },
  { label: 'Çok sık', value: 4 },
];

const PARENT_STRESS_OPTIONS = [
  { label: 'Hiç uygun değil', value: 1 },
  { label: 'Uygun değil', value: 2 },
  { label: 'Kısmen uygun', value: 3 },
  { label: 'Uygun', value: 4 },
  { label: 'Kesinlikle uygun', value: 5 },
];

const PARENT_STRESS_OPTIONS_REVERSED = [
  { label: 'Hiç uygun değil', value: 5 },
  { label: 'Uygun değil', value: 4 },
  { label: 'Kısmen uygun', value: 3 },
  { label: 'Uygun', value: 2 },
  { label: 'Kesinlikle uygun', value: 1 },
];

export const SCALES_DATA: Scale[] = [
  {
    id: 'scale_who5',
    title: 'WHO (Beş) İyilik Durumu İndeksi',
    description: 'Aşağıdaki beş tanımlamadan her biri için, son iki hafta süresince kendinizi nasıl hissettiğinize en yakın olan yanıtı veriniz. Daha büyük sayıların daha iyi bir iyilik hali anlamına geldiğine dikkat ediniz.',
    groups: [
      { id: 'g_who5_main', title: 'Genel İyilik Hali', description: 'Son iki haftadaki genel his durumu.' }
    ],
    questions: [
      {
        id: 'who5_q1',
        text: 'Kendimi neşeli ve keyifli hissettim',
        groupId: 'g_who5_main',
        options: WHO5_OPTIONS
      },
      {
        id: 'who5_q2',
        text: 'Kendimi sakin ve keyifli hissettim',
        groupId: 'g_who5_main',
        options: WHO5_OPTIONS
      },
      {
        id: 'who5_q3',
        text: 'Kendimi aktif ve dinç hissettim',
        groupId: 'g_who5_main',
        options: WHO5_OPTIONS
      },
      {
        id: 'who5_q4',
        text: 'Sabahları kendimi taze ve dinlenmiş hissederek uyandım',
        groupId: 'g_who5_main',
        options: WHO5_OPTIONS
      },
      {
        id: 'who5_q5',
        text: 'Günlük yaşantım beni ilgilendiren şeylerle dolu',
        groupId: 'g_who5_main',
        options: WHO5_OPTIONS
      }
    ]
  },
  {
    id: 'scale_dass21',
    title: 'Son 1 Haftadaki Durumunuz',
    description: 'Aşağıdaki maddeler, son bir hafta içindeki durumunuzu yansıtmaktadır. Lütfen her maddeyi okuyun ve o durumun son bir hafta içinde sizin için ne kadar geçerli olduğunu belirtin.',
    groups: [
      { id: 'g_anxiety', title: 'Anksiyete', description: 'Kaygı ve fiziksel belirtiler.' },
      { id: 'g_stress', title: 'Stres', description: 'Sinirsel gerginlik ve hassasiyet.' },
      { id: 'g_depression', title: 'Depresyon', description: 'Mutsuzluk ve umutsuzluk hisleri.' }
    ],
    questions: [
      // ANKSİYETE
      {
        id: 'dass_a1',
        text: 'Vücudumda (örneğin ellerimde) titremeler oldu.',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_a2',
        text: 'Ağzımda kuruluk olduğunu fark ettim.',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_a3',
        text: 'Panikleyip kendimi aptal durumuna düşüreceğim durumlar nedeniyle endişelendim.',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_a4',
        text: 'Soluk almada zorluk çektim (örneğin fiziksel egzersiz yapmadığım halde aşırı hızlı nefes alma, nefessiz kalma gibi).',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_a5',
        text: 'Panik haline yakın olduğumu hissettim.',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_a6',
        text: 'Fizik egzersiz söz konusu olmadığı halde kalbimin hareketlerini hissettim (kalp atışlarımın hızlandığını veya düzensizleştiğini hissettim).',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_a7',
        text: 'Geçerli bir neden olmadığı halde korktuğumu hissettim.',
        groupId: 'g_anxiety',
        options: DASS_OPTIONS
      },
      
      // STRES
      {
        id: 'dass_s1',
        text: 'Sinirsel enerjimi çok fazla kullandığımı hissettim.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_s2',
        text: 'Olaylara aşırı tepki vermeye meyilliyim.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_s3',
        text: 'Kışkırtılmakta olduğunu hissettim.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_s4',
        text: 'Kendimi gevşetip salıvermek zor geldi.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_s5',
        text: 'Gevşeyip rahatlamakta zorluk çektim.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_s6',
        text: 'Beni yaptığım işten alıkoyan şeylere dayanamıyordum.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_s7',
        text: 'Alıngan olduğumu hissettim.',
        groupId: 'g_stress',
        options: DASS_OPTIONS
      },

      // DEPRESYON
      {
        id: 'dass_d1',
        text: 'Hayatın anlamsız olduğu hissine kapıldım.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_d2',
        text: 'Hiçbir şey bende heyecan uyandırmıyordu.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_d3',
        text: 'Birey olarak değersiz olduğumu hissettim.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_d4',
        text: 'Kendimi perişan ve hüzünlü hissettim.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_d5',
        text: 'Hiçbir beklentimin olmadığı hissine kapıldım.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_d6',
        text: 'Bir iş yapmak için gerekli olan ilk adımı atmada zorlandım.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      },
      {
        id: 'dass_d7',
        text: 'Hiç olumlu duygu yaşayamadığımı fark ettim.',
        groupId: 'g_depression',
        options: DASS_OPTIONS
      }
    ]
  },
  {
    id: 'scale_duygu_duzen',
    title: 'Duygu Düzenleme Güçlüğü Ölçeği',
    description: 'Lütfen aşağıdaki ifadeleri okuyun ve her bir ifadenin sizin için ne kadar geçerli olduğunu belirtin.',
    groups: [
      { id: 'g_duygu_duzen_main', title: 'Duygu Düzenleme', description: 'Duygularınızı anlama ve düzenleme becerileriniz' }
    ],
    questions: [
      {
        id: 'dd_q1',
        text: 'Duygularıma bir anlam vermekte zorlanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q2',
        text: 'Ne hissettiğim konusunda karmaşa yaşarım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q3',
        text: 'Kendimi kötü hissettiğimde işlerimi bitirmekte zorlanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q4',
        text: 'Kendimi kötü hissettiğimde kontrolden çıkarım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q5',
        text: 'Kendimi kötü hissettiğimde uzun süre böyle kalacağına inanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q6',
        text: 'Kendimi kötü hissetmenin yoğun depresif duyguyla sonuçlanacağına inanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q7',
        text: 'Kendimi kötü hissederken başka şeylere odaklanmakta zorlanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q8',
        text: 'Kendimi kötü hissederken kontrolden çıktığım korkusu yaşarım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q9',
        text: 'Kendimi kötü hissettiğimde bu duygumdan dolayı kendimden utanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q10',
        text: 'Kendimi kötü hissettiğimde zayıf biri olduğum duygusuna kapılırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q11',
        text: 'Kendimi kötü hissettiğimde davranışlarımı kontrol etmekte zorlanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q12',
        text: 'Kendimi kötü hissettiğimde daha iyi hissetmem için yapabileceğim hiçbir şey olmadığına inanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q13',
        text: 'Kendimi kötü hissettiğimde böyle hissettiğim için kendimden rahatsız olurum.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q14',
        text: 'Kendimi kötü hissettiğimde kendimle ilgili olarak çok fazla endişelenmeye başlarım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q15',
        text: 'Kendimi kötü hissettiğimde başka bir şey düşünmekte zorlanırım.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      },
      {
        id: 'dd_q16',
        text: 'Kendimi kötü hissettiğimde duygularım dayanılmaz olur.',
        groupId: 'g_duygu_duzen_main',
        options: DUYGU_DUZEN_OPTIONS
      }
    ]
  },
  {
    id: 'scale_pedsql',
    title: 'PedsQL - Diyabet Modülü (Aile)',
    description: 'Çocuğunuzun diyabet ile ilgili yaşadığı deneyimler hakkında lütfen aşağıdaki soruları cevaplayınız.',
    groups: [
      { id: 'g_pedsql_symptoms', title: 'Semptomlar ve Fiziksel İşlev', description: 'Diyabetle ilgili fiziksel semptomlar' },
      { id: 'g_pedsql_treatment', title: 'Tedavi', description: 'Diyabet tedavisi ile ilgili zorluklar' },
      { id: 'g_pedsql_worry', title: 'Endişe', description: 'Diyabet ile ilgili endişeler' },
      { id: 'g_pedsql_communication', title: 'İletişim', description: 'Sağlık profesyonelleri ile iletişim' }
    ],
    questions: [
      // SEMPTOMLAR VE FİZİKSEL İŞLEV
      {
        id: 'pedsql_s1',
        text: 'Açlık hissediyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s2',
        text: 'Susuzluk hissediyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s3',
        text: 'Çok sık tuvalet ihtiyacı oluyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s4',
        text: 'Karnı ağrıyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s5',
        text: 'Başı ağrıyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s6',
        text: 'Mutsuz hissediyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s7',
        text: 'Yorgun veya sıkılmış hissediyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s8',
        text: 'Titriyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s9',
        text: 'Terliyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s10',
        text: 'Uyuma güçlüğü çekiyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_s11',
        text: 'Sinirleniyor',
        groupId: 'g_pedsql_symptoms',
        options: PEDSQL_OPTIONS
      },

      // TEDAVİ
      {
        id: 'pedsql_t1',
        text: 'Delici aletler (iğne/kan testi gibi) ona acı veriyor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t2',
        text: 'Diyabetli olmaktan utanıyor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t3',
        text: 'Benimle veya eşimle diyabet bakımı ile ilgili konuşuyor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t4',
        text: 'Diyabet bakım planına uygun davranıyor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS_REVERSED
      },
      {
        id: 'pedsql_t5',
        text: 'Çocuğum için kan şekeri testi yapmak zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t6',
        text: 'Çocuğum için insülin iğnesi yapmak zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t7',
        text: 'Çocuğum için egzersiz yapmak zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t8',
        text: 'Çocuğum için karbonhidratları veya değişimleri takip etmek zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t9',
        text: 'Çocuğum için diyabet kimlik kartı taşımak zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t10',
        text: 'Çocuğum için hızlı etki eden karbonhidratları (şeker-meyve suyu gibi) yanında taşımak zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_t11',
        text: 'Çocuğum için ara öğün yemek zor',
        groupId: 'g_pedsql_treatment',
        options: PEDSQL_OPTIONS
      },

      // ENDİŞE
      {
        id: 'pedsql_w1',
        text: 'Mutsuz olmaktan endişe duyuyor',
        groupId: 'g_pedsql_worry',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_w2',
        text: 'Tıbbi tedavilerin işe yarayıp yaramayacağından endişe duyuyor',
        groupId: 'g_pedsql_worry',
        options: PEDSQL_OPTIONS
      },
      {
        id: 'pedsql_w3',
        text: 'Diyabetin uzun dönem komplikasyonlarından endişe duyuyor',
        groupId: 'g_pedsql_worry',
        options: PEDSQL_OPTIONS
      },

      // İLETİŞİM
      {
        id: 'pedsql_c1',
        text: 'Doktorlara ve hemşirelere nasıl hissettiğini anlatıyor',
        groupId: 'g_pedsql_communication',
        options: PEDSQL_OPTIONS_REVERSED
      },
      {
        id: 'pedsql_c2',
        text: 'Doktorlara ve hemşirelere sorular soruyor',
        groupId: 'g_pedsql_communication',
        options: PEDSQL_OPTIONS_REVERSED
      },
      {
        id: 'pedsql_c3',
        text: 'Diğer insanlara hastalığını açıklıyor',
        groupId: 'g_pedsql_communication',
        options: PEDSQL_OPTIONS_REVERSED
      }
    ]
  },
  {
    id: 'scale_algilanan_stres',
    title: 'Algılanan Stres Ölçeği (ASÖ)',
    description: 'Geçen ay içinde yaşadığınız duygular ve düşünceler hakkında lütfen sorulara cevaplayınız.',
    groups: [
      { id: 'g_stress_perception', title: 'Stres Rahatsızlığı Algısı', description: 'Beklenmedik olaylar ve stres hissi' },
      { id: 'g_self_efficacy', title: 'Yetersiz Özyeterlilik', description: 'Sorunların üstesinden gelmede algılanan yetersizlik' }
    ],
    questions: [
      // STRES RAHATSIZLIĞI ALGISI
      {
        id: 'aso_p1',
        text: 'Geçen ay, beklenmedik bir şeylerin olması nedeniyle ne sıklıkta rahatsızlık duydunuz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_p2',
        text: 'Geçen ay, hayatınızdaki önemli şeyleri kontrol edemediğinizi ne sıklıkta hissettiniz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_p3',
        text: 'Geçen ay, kendinizi ne sıklıkta sinirli ve stresli hissettiniz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_p4',
        text: 'Geçen ay, her şeyin yolunda gitmediğini ne sıklıkta hissettiniz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_p5',
        text: 'Geçen ay, ne sıklıkta problemlerin üstesinden gelemeyeceğiniz kadar biriktiğini hissettiniz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_p6',
        text: 'Geçen ay, kendinizi ne sıklıkta başarmak zorunda olduğunuz şeyleri düşünürken buldunuz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_p7',
        text: 'Geçen ay, ne sıklıkta kontrolünüz dışında gelişen olaylar yüzünden öfkelendiniz?',
        groupId: 'g_stress_perception',
        options: STRESS_SCALE_OPTIONS
      },

      // YETERSİZ ÖZYETERLÎLIK
      {
        id: 'aso_se1',
        text: 'Geçen ay, ne sıklıkta hiçbir şeyin üstesinden gelemediğinizi hissettiniz?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_se2',
        text: 'Geçen ay, hayatınızdaki zorlukları ne sıklıkta kontrol edemediniz?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_se3',
        text: 'Geçen ay, ne sıklıkta zamanınızı nasıl kullanacağınızı kontrol edemediniz?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_se4',
        text: 'Geçen ay, ne sıklıkta gündelik zorluklarda başarısız oldunuz?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_se5',
        text: 'Geçen ay, hayatınızda ortaya çıkan önemli değişikliklerle etkili bir şekilde başaçıkamadığınızı ne sıklıkla hissettiniz?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_se6',
        text: 'Geçen ay, kişisel sorunlarınızı ele alma yeteneğinize ne sıklıkta güven duymadınız?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      },
      {
        id: 'aso_se7',
        text: 'Geçen ay, ne sıklıkta yapmanız gereken şeylerle başa çıkamadığınızı fark ettiniz?',
        groupId: 'g_self_efficacy',
        options: STRESS_SCALE_OPTIONS
      }
    ]
  },
  {
    id: 'scale_ebeveyn_stres',
    title: 'Ebeveyn Stres Ölçeği',
    description: 'Lütfen aşağıdaki ifadeleri okuyun ve her bir ifadenin sizin için ne kadar uygun olduğunu belirtin.',
    groups: [
      { id: 'g_parent_stress_main', title: 'Ebeveynlik ve Mutluluk', description: 'Ebeveynlikle ilgili memnuniyet ve zorluklar' }
    ],
    questions: [
      {
        id: 'ps_q1',
        text: 'Bir ebeveyn olarak ebeveynlik rolünden mutluyum.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      },
      {
        id: 'ps_q2',
        text: 'Çocuğuma bakmak bazen gerektiğinden çok daha fazla zaman ve enerjimi alıyor.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q3',
        text: 'Çocuğuma oldukça yakın hissediyorum.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      },
      {
        id: 'ps_q4',
        text: 'Çocuğumla vakit geçirmekten hoşlanıyorum.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      },
      {
        id: 'ps_q5',
        text: 'Çocuğum benim için önemli bir mutluluk kaynağıdır.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      },
      {
        id: 'ps_q6',
        text: 'Çocuğumun olması bana gelecek hakkında daha net ve daha iyimser bir bakış açısı sağlıyor.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      },
      {
        id: 'ps_q7',
        text: 'Hayatımdaki en büyük stres kaynağım çocuğumdur.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q8',
        text: 'Çocuk sahibi olmak hayatımda çok az zaman ve hareket alanı bırakır.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q9',
        text: 'Çocuk sahibi olmak maddi açıdan büyük bir yüktür.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q10',
        text: 'Çocuğumla hayattaki diğer sorumluluklarım arasında denge kurmak zordur.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q11',
        text: 'Çocuğumun davranışları benim için çoğu zaman utandırıcı ve stres verici oluyor.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q12',
        text: 'Geriye dönebilseydim çocuk sahibi olmamaya karar verebilirdim.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q13',
        text: 'Ebeveyn olma sorumluluğum bana boğulmuş hissettiriyor.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q14',
        text: 'Çocuk sahibi olmak hayatım hakkında daha az seçenek ve daha az kontrol anlamına geliyor.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS
      },
      {
        id: 'ps_q15',
        text: 'Ebeveynliğimden memnunum.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      },
      {
        id: 'ps_q16',
        text: 'Çocuğumu eğlenceli buluyorum.',
        groupId: 'g_parent_stress_main',
        options: PARENT_STRESS_OPTIONS_REVERSED
      }
    ]
  }
];
