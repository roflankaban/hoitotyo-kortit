import { StudyCard } from '../../types/cards';

export const NEUROLOGY_CARDS: StudyCard[] = [
  {
    id: 'neuro-delirium',
    number: 31,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'DELIRIUM', uk: 'ДЕЛІРІЙ' },
    subtitle: {
      fi: 'Äkillinen ja vaihteleva sekavuustila.',
      uk: 'Гостра та мінлива сплутаність свідомості.',
    },
    mainIcon: 'brain',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Aivojen toiminta häiriintyy elimellisestä syystä.', uk: 'Функція мозку гостро порушується через фізичну причину.' },
        { fi: 'Vointi ja tarkkaavuus vaihtelevat nopeasti.', uk: 'Стан та увага швидко коливаються протягом доби.' },
      ],
    },
    symptoms: [
      { icon: 'confusion', label: { fi: 'Sekavuus', uk: 'Сплутаність' } },
      { icon: 'restless', label: { fi: 'Levottomuus', uk: 'Неспокій' } },
      { icon: 'sleep', label: { fi: 'Unirytmin häiriö', uk: 'Порушення сну' } },
      { icon: 'hallucination', label: { fi: 'Harhat', uk: 'Галюцинації' } },
    ],
    nursingActions: [
      { fi: 'Havaitse oireet ajoissa (myös hiljainen delirium).', uk: 'Вчасно розпізнавай симптоми (також «тихий» делірій).' },
      { fi: 'Etsi ja hoida laukaisevat tekijät (infektio, kipu, lääke, kuivuminen).', uk: 'Шукай і усувай причину (інфекція, біль, ліки, зневоднення).' },
      { fi: 'Rauhoita, orientoi ja luo turvallinen ympäristö.', uk: 'Заспокоюй, орієнтуй у часі та створюй безпечне середовище.' },
      { fi: 'Tue lääkärille ilmoittamista viipymättä.', uk: 'Своєчасно повідом лікаря про зміну стану.' },
    ],
    alert: {
      fi: 'Äkillinen, vaikea sekavuus, voinnin heikkeneminen tai välitön kaatumisriski!',
      uk: 'Раптова тяжка сплутаність, погіршення стану або високий ризик падіння!',
    },
  },
  {
    id: 'neuro-avh',
    number: 32,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'AIVOVERENKIERTO-HÄIRIÖ (AVH)', uk: 'ІНСУЛЬТ (AVH)' },
    subtitle: {
      fi: 'Aivoinfarkti (tukos) tai aivoverenvuoto.',
      uk: 'Ішемічний інфаркт мозку або крововилив.',
    },
    mainIcon: 'brain',
    actionIcon: 'clock',
    whatHappens: {
      bullets: [
        { fi: 'Aivokudoksen hapensaanti katkeaa tukoksen tai vuodon vuoksi.', uk: 'Припиняється кровопостачання ділянки мозку.' },
        { fi: 'Hermosolut vaurioituvat jo minuuteissa (time is brain).', uk: 'Нейрони гинуть за лічені хвилини.' },
      ],
    },
    symptoms: [
      { icon: 'paralysis', label: { fi: 'Suupieli roikkuu', uk: 'Асиметрія обличчя' } },
      { icon: 'dizziness', label: { fi: 'Raajaheikkous', uk: 'Слабкість руки/ноги' } },
      { icon: 'confusion', label: { fi: 'Puhevaikeus', uk: 'Порушення мови' } },
      { icon: 'eye', label: { fi: 'Näköhäiriö', uk: 'Порушення зору' } },
    ],
    nursingActions: [
      { fi: 'Selvitä tarkka oireiden alkamisaika (milloin nähty terveenä).', uk: 'З’ясуй точний час початку симптомів!' },
      { fi: 'Mittaa verensokeri, RR, SpO₂ ja arvioi FAST / NIHSS.', uk: 'Виміряй глюкозу, АТ, SpO₂ та оціни FAST.' },
      { fi: 'Pidä potilas ravinnotta (nielemisriski) ennen arviota.', uk: 'Не давай їсти й пити до перевірки ковтання.' },
    ],
    alert: {
      fi: 'FAST-oireet = soita heti 112! Nopea pääsy pään TT-kuvaan ja liuotushoitoon pelastaa aivokudosta.',
      uk: 'Ознаки FAST = негайно 112! Швидке КТ і тромболізис рятують мозок.',
    },
  },
  {
    id: 'neuro-tia',
    number: 33,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'TIA-KOHTAUS', uk: 'ТРАНЗИТОРНА ІШЕМІЯ (TIA)' },
    subtitle: {
      fi: 'Ohimenevä aivoverenkiertohäiriö (< 24 h).',
      uk: 'Тимчасове порушення мозкового кровообігу.',
    },
    mainIcon: 'brain',
    actionIcon: 'clock',
    whatHappens: {
      bullets: [
        { fi: 'Oireet kestävät yleensä alle tunnin ja korjautuvat.', uk: 'Симптоми зазвичай минають протягом години.' },
        { fi: 'Vakava varoitusmerkki tulevasta aivoinfarktista!', uk: 'Серйозний попереджувальний сигнал перед інсультом!' },
      ],
    },
    symptoms: [
      { icon: 'paralysis', label: { fi: 'Ohimenevä heikkous', uk: 'Минуща слабкість' } },
      { icon: 'confusion', label: { fi: 'Puheen puuroutuminen', uk: 'Невиразна мова' } },
      { icon: 'eye', label: { fi: 'Hetkellinen sokeus', uk: 'Тимчасова сліпота' } },
      { icon: 'dizziness', label: { fi: 'Huimaus', uk: 'Запаморочення' } },
    ],
    nursingActions: [
      { fi: 'Kirjaa oireiden alku, kesto ja täydellinen luonne.', uk: 'Зафіксуй початок, тривалість та опис симптомів.' },
      { fi: 'Ohjaa aina kiireelliseen lääkärin arvioon, vaikka oireet loppuivat.', uk: 'Завжди направляй на терміновий огляд лікаря.' },
      { fi: 'Tue ennaltaehkäisyä (verenohennus, RR, kolesteroli).', uk: 'Підтримуй профілактику (антикоагулянти, АТ, статини).' },
    ],
    alert: {
      fi: 'Oireiden uusiminen tai pitkittyminen — käsittele välittömänä aivoinfarktina (112)!',
      uk: 'Повторення або подовження симптомів — дій як при гострому інсульті!',
    },
  },
  {
    id: 'neuro-epilepsia',
    number: 34,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'EPILEPSIA', uk: 'ЕПІЛЕПСІЯ' },
    subtitle: {
      fi: 'Toistuvat aivojen sähköpurkauksen aiheuttamat kohtaukset.',
      uk: 'Повторювані напади через аномальні розряди в мозку.',
    },
    mainIcon: 'seizure',
    actionIcon: 'clock',
    whatHappens: {
      bullets: [
        { fi: 'Hermosolujen äkillinen sähköpurkaus häiritsee aivotoimintaa.', uk: 'Раптовий електричний розряд порушує роботу мозку.' },
        { fi: 'Kohtaus voi olla paikallinen tai tajuttomuus-kouristuskohtaus.', uk: 'Напад може бути фокальним або генералізованим.' },
      ],
    },
    symptoms: [
      { icon: 'seizure', label: { fi: 'Kouristelu', uk: 'Судоми' } },
      { icon: 'dizziness', label: { fi: 'Tajunnan menetys', uk: 'Втрата свідомості' } },
      { icon: 'confusion', label: { fi: 'Poissaolo / sekava', uk: 'Завмирання / сплутаність' } },
      { icon: 'fatigue', label: { fi: 'Jälkiväsymys', uk: 'Втома після нападу' } },
    ],
    nursingActions: [
      { fi: 'Suojaa pää, katso kelloa, älä estä liikkeitä tai laita mitään suuhun.', uk: 'Захисти голову, засічи час, нічого не клади в рот!' },
      { fi: 'Käännä kylkiasentoon kouristuksen rauhoituttua.', uk: 'Після судом поверни пацієнта у стабільне бокове положення.' },
      { fi: 'Tarkkaile hengitystä, SpO₂ ja jälkitilaa rauhallisesti.', uk: 'Спостерігай за диханням, SpO₂ та відновленням свідомості.' },
    ],
    alert: {
      fi: 'Status epilepticus: kohtaus kestää > 5 min tai toistuu ilman tajunnan paluuta — soita 112!',
      uk: 'Епілептичний статус: напад триває > 5 хв або повторюється — викликай 112!',
    },
  },
  {
    id: 'neuro-ms',
    number: 35,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'MS-TAUTI', uk: 'РОЗСІЯНИЙ СКЛЕРОЗ (MS)' },
    subtitle: {
      fi: 'Keskushermoston tulehduksellinen demyelinoiva sairaus.',
      uk: 'Автоімунне запальне ураження мієліну ЦНС.',
    },
    mainIcon: 'brain',
    actionIcon: 'hands',
    whatHappens: {
      bullets: [
        { fi: 'Oma puolustusjärjestelmä vaurioittaa hermojen myeliinituppea.', uk: 'Імунна система пошкоджує мієлінову оболонку нервів.' },
        { fi: 'Hermoimpulssit hidastuvat ja aiheuttavat pahenemisvaiheita.', uk: 'Уповільнюється проведення нервових імпульсів.' },
      ],
    },
    symptoms: [
      { icon: 'fatigue', label: { fi: 'Uupumus (fatiikki)', uk: 'Сильна втома' } },
      { icon: 'eye', label: { fi: 'Näköhäiriöt', uk: 'Проблеми із зором' } },
      { icon: 'dizziness', label: { fi: 'Tunto- / tasapaino-oire', uk: 'Оніміння / хиткість' } },
      { icon: 'urination', label: { fi: 'Rakko-oireet', uk: 'Порушення сечопуску' } },
    ],
    nursingActions: [
      { fi: 'Tue säännöllistä kuntoutusta, lepoa ja energiansäästöä.', uk: 'Підтримуй реабілітацію, відпочинок і баланс сил.' },
      { fi: 'Vältä ylikuumenemista (kuume ja kuumuus pahentavat oireita).', uk: 'Уникай перегрівання (спека посилює симптоми).' },
      { fi: 'Tue lääkehoidon sitoutumista ja henkistä jaksamista.', uk: 'Підтримуй прихильність до терапії та психологічний стан.' },
    ],
    alert: {
      fi: 'Nopea näön menetys, vaikea heikkous tai kuumeinen infektio (pahenemisvaiheen laukaiseva) — yhteys neurologiin!',
      uk: 'Швидка втрата зору, різка слабкість або інфекція з гарячкою — до невролога!',
    },
  },
  {
    id: 'neuro-parkinson',
    number: 36,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'PARKINSONIN TAUTI', uk: 'ХВОРОБА ПАРКІНСОНА' },
    subtitle: {
      fi: 'Etenevä liikehäiriösairaus dopamiinin puutteesta.',
      uk: 'Прогресуючий розлад рухів через дефіцит дофаміну.',
    },
    mainIcon: 'brain',
    actionIcon: 'clock',
    whatHappens: {
      bullets: [
        { fi: 'Aivojen dopamiinia tuottavat solut vähenevät.', uk: 'Зменшується кількість дофамінових нейронів.' },
        { fi: 'Liikkeet hidastuvat ja lihasjäykkyys lisääntyy.', uk: 'Сповільнюються рухи та зростає м’язова ригідність.' },
      ],
    },
    symptoms: [
      { icon: 'restless', label: { fi: 'Lepovapina', uk: 'Тремор спокою' } },
      { icon: 'joint', label: { fi: 'Lihasjäykkyys', uk: 'Скутість м’язів' } },
      { icon: 'dizziness', label: { fi: 'Hidas liike / kaatuminen', uk: 'Брадикінезія' } },
      { icon: 'constipation', label: { fi: 'Ummetus', uk: 'Закреп' } },
    ],
    nursingActions: [
      { fi: 'Anna dopamiinilääkkeet (levodopa) minuutilleen ajallaan!', uk: 'Давай леводопу суворо за графіком (хвилина в хвилину)!' },
      { fi: 'Ehkäise kaatumisia ja tue turvallista liikkumista.', uk: 'Запобігай падінням і забезпечуй безпечну ходьбу.' },
      { fi: 'Tarkkaile nielemistä, ummetusta ja verenpainetta.', uk: 'Контролюй ковтання, випорожнення і тиск.' },
    ],
    alert: {
      fi: 'Lääkkeiden äkillinen katkos tai nielemisvaikeus — vaikea jäykkyys, aspiraatio- ja deliriumriski!',
      uk: 'Пропуск ліків або порушення ковтання — ризик аспірації та тяжкої скутості!',
    },
  },
  {
    id: 'neuro-meningiitti',
    number: 37,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'AIVOKALVOTULEHDUS', uk: 'МЕНІНГІТ' },
    subtitle: {
      fi: 'Meningiitti — hengenvaarallinen keskushermoston infektio.',
      uk: 'Небезпечне інфекційне запалення мозкових оболонок.',
    },
    mainIcon: 'brain',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Bakteeri tai virus tulehduttaa aivo- ja selkäydinkalvot.', uk: 'Бактерія або вірус запалює оболонки мозку.' },
        { fi: 'Bakteerimeningiitti vaatii välitöntä i.v.-antibioottia.', uk: 'Бактеріальний менінгіт потребує негайних в/в антибіотиків.' },
      ],
    },
    symptoms: [
      { icon: 'fever', label: { fi: 'Korkea kuume', uk: 'Висока гарячка' } },
      { icon: 'pain', label: { fi: 'Niskajäykkyys', uk: 'Ригідність шиї' } },
      { icon: 'eye', label: { fi: 'Valonarkuus', uk: 'Світлобоязнь' } },
      { icon: 'rash', label: { fi: 'Petekiaihottuma', uk: 'Петехіальний висип' } },
    ],
    nursingActions: [
      { fi: 'Noudata pisaraeristystä bakteerimeningiittiepäilyssä.', uk: 'Застосовуй краплинну ізоляцію при підозрі на бактеріальний.' },
      { fi: 'Avusta veriviljelyn ja lannepiston valmistelussa.', uk: 'Допомагай у підготовці посівів крові та люмбальної пункції.' },
      { fi: 'Seuraa tajunnan tasoa (GCS), pupilleja ja NEWS-pisteitä.', uk: 'Контролюй свідомість (ШКГ), зіниці та NEWS.' },
    ],
    alert: {
      fi: 'Kuume + niskajäykkyys + lasitestissä häviämätön petekiaihottuma = hätätilanne (meningokokki)!',
      uk: 'Гарячка + ригідність шиї + висип, що не блідне при натисканні = негайна допомога!',
    },
  },
  {
    id: 'neuro-enkefaliitti',
    number: 38,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'AIVOTULEHDUS', uk: 'ЕНЦЕФАЛІТ' },
    subtitle: {
      fi: 'Enkefaliitti — aivokudoksen äkillinen infektio.',
      uk: 'Гостре запалення самої тканини головного мозку.',
    },
    mainIcon: 'brain',
    actionIcon: 'thermometer',
    whatHappens: {
      bullets: [
        { fi: 'Useimmiten virusperäinen (esim. herpes, puutiaisaivokuume).', uk: 'Найчастіше вірусний (герпес, кліщовий енцефаліт).' },
        { fi: 'Aiheuttaa aivoturvotusta ja neurologisia puutosoireita.', uk: 'Спричиняє набряк мозку та неврологічний дефіцит.' },
      ],
    },
    symptoms: [
      { icon: 'fever', label: { fi: 'Kuume', uk: 'Гарячка' } },
      { icon: 'confusion', label: { fi: 'Sekavuus / käytös', uk: 'Зміна поведінки' } },
      { icon: 'seizure', label: { fi: 'Kouristukset', uk: 'Судоми' } },
      { icon: 'pain', label: { fi: 'Kova päänsärky', uk: 'Сильний головний біль' } },
    ],
    nursingActions: [
      { fi: 'Seuraa tajunnantasoa (GCS), kouristuksia ja lämpöä.', uk: 'Контролюй ШКГ, судоми та температуру тіла.' },
      { fi: 'Toteuta viruslääkitys (esim. asikloviiri) viiveettä.', uk: 'Вчасно проводь противірусну терапію (ацикловір).' },
      { fi: 'Luo rauhallinen, vähä-ärsykkeinen ympäristö.', uk: 'Забезпеч тиху, спокійну атмосферу без зайвих подразників.' },
    ],
    alert: {
      fi: 'Nopeasti laskeva tajunta, kouristus tai hengityksen heikkeneminen — tehohoitoarvio välittömästi!',
      uk: 'Швидке зниження свідомості, судоми або пригнічення дихання — негайна реанімація!',
    },
  },
  {
    id: 'neuro-gcs',
    number: 39,
    categoryId: 'neurologia',
    cardType: 'core',
    title: { fi: 'TAJUNNAN TASO (GCS)', uk: 'РІВЕНЬ СВІДОМОСТІ (ШКГ)' },
    subtitle: {
      fi: 'Glasgow’n kooma-asteikko (3–15 pistettä).',
      uk: 'Шкала коми Глазго для оцінки свідомості (3–15 балів).',
    },
    mainIcon: 'brain',
    actionIcon: 'eye',
    whatHappens: {
      heading: { fi: 'ARVIOINTI', uk: 'ОЦІНЮВАННЯ' },
      bullets: [
        { fi: 'Kirjaa aina osapisteet (E + V + M), ei pelkkää summaa.', uk: 'Завжди записуй окремі компоненти (E + V + M), не лише суму.' },
        { fi: 'Mittaa myös pupillien koko, symmetria ja valoreaktio.', uk: 'Оцінюй розмір, симетрію і реакцію зіниць на світло.' },
      ],
    },
    coreMetrics: [
      { icon: 'eye', label: { fi: 'E – Silmien avaaminen', uk: 'E – Розплющування очей' }, value: { fi: '1–4 pistettä', uk: '1–4 бали' } },
      { icon: 'confusion', label: { fi: 'V – Puhevaste', uk: 'V – Мовна відповідь' }, value: { fi: '1–5 pistettä', uk: '1–5 балів' } },
      { icon: 'hands', label: { fi: 'M – Liikevaste', uk: 'M – Рухова відповідь' }, value: { fi: '1–6 pistettä', uk: '1–6 балів' } },
      { icon: 'alert', label: { fi: 'GCS ≤ 8 pistettä', uk: 'ШКГ ≤ 8 балів' }, value: { fi: 'Harkitse intubaatiota!', uk: 'Ризик аспірації / інтубація!' } },
    ],
    nursingActions: [
      { fi: 'Mittaa aina myös verensokeri tajunnanhäiriöiseltä.', uk: 'Завжди вимірюй глюкозу крові при порушенні свідомості.' },
      { fi: 'Aseta tajuton mutta hengittävä kylkiasentoon.', uk: 'Непритомного з диханням поверни у бокове положення.' },
      { fi: 'Seuraa trendiä säännöllisesti (lasku ≥ 2 p. on hälyttävä).', uk: 'Стеж за динамікою (падіння ≥ 2 балів — тривога).' },
    ],
    alert: {
      fi: 'GCS ≤ 8 tai lasku ≥ 2 pistettä — ilmatien suojaamisen ja välittömän lääkäriarvion tarve!',
      uk: 'ШКГ ≤ 8 або падіння на ≥ 2 бали — негайний захист дихальних шляхів та огляд лікаря!',
    },
  },
  {
    id: 'neuro-icp',
    number: 40,
    categoryId: 'neurologia',
    cardType: 'disease',
    title: { fi: 'KOHONNUT ICP', uk: 'ПІДВИЩЕНИЙ ВЧТ (ICP)' },
    subtitle: {
      fi: 'Kallonsisäisen paineen vaarallinen nousu.',
      uk: 'Небезпечне підвищення внутрішньочерепного тиску.',
    },
    mainIcon: 'brain',
    actionIcon: 'alert',
    whatHappens: {
      bullets: [
        { fi: 'Turvotus, vuoto tai kasvain lisää painetta suljetussa kallossa.', uk: 'Набряк, крововилив або пухлина тисне всередині черепа.' },
        { fi: 'Aivojen verenkierto heikkenee ja kudokset puristuvat.', uk: 'Знижується кровопостачання мозку, ризик вклинення.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Paheneva päänsärky', uk: 'Наростаючий біль' } },
      { icon: 'nausea', label: { fi: 'Suihkumainen oksennus', uk: 'Блювання фонтаном' } },
      { icon: 'eye', label: { fi: 'Pupillien puoliero', uk: 'Анізокорія зіниць' } },
      { icon: 'confusion', label: { fi: 'Tajunnan lasku', uk: 'Пригнічення свідомості' } },
    ],
    nursingActions: [
      { fi: 'Pidä sängynpääty 30° kohoasennossa ja pää suorassa.', uk: 'Тримай узголів’я піднятим на 30°, шию рівно.' },
      { fi: 'Vältä kaulan puristusta, yskimistä ja kuumetta.', uk: 'Уникай здавлення шиї, кашлю та гіпертермії.' },
      { fi: 'Seuraa pupilleja, GCS:ää, RR:ää ja sykettä tiheästi.', uk: 'Часто перевіряй зіниці, ШКГ, АТ та пульс.' },
    ],
    alert: {
      fi: 'Cushingin triadi: korkea RR + hidas syke + epäsäännöllinen hengitys — välitön aivoherniaatioriski!',
      uk: 'Тріада Кушинга: високий АТ + брадикардія + порушене дихання — негайна загроза життю!',
    },
  },
];
