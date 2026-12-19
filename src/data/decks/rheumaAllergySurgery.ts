import { StudyCard } from '../../types/cards';

export const RHEUMA_ALLERGY_SURGERY_CARDS: StudyCard[] = [
  {
    id: 'ra-nivelreuma',
    number: 51,
    categoryId: 'reuma_allergia',
    cardType: 'disease',
    title: { fi: 'NIVELREUMA', uk: 'РЕВМАТОЇДНИЙ АРТРИТ' },
    subtitle: {
      fi: 'Krooninen autoimmuuni niveltulehdus.',
      uk: 'Хронічне автоімунне запалення суглобів.',
    },
    mainIcon: 'joint',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Oma immuunijärjestelmä tulehduttaa nivelkalvot.', uk: 'Імунна система атакує синовіальну оболонку суглобів.' },
        { fi: 'Pitkittyessään tuhoaa rustoa ja luuta symmetrisesti.', uk: 'Поступово руйнує хрящ і кістку (зазвичай симетрично).' },
      ],
    },
    symptoms: [
      { icon: 'joint', label: { fi: 'Aamujäykkyys > 1 h', uk: 'Ранкова скутість > 1 год' } },
      { icon: 'edema', label: { fi: 'Nivelturvotus', uk: 'Набряк суглобів' } },
      { icon: 'pain', label: { fi: 'Symmetrinen kipu', uk: 'Симетричний біль' } },
      { icon: 'fatigue', label: { fi: 'Väsymys / lämpöily', uk: 'Втома / субфебрилітет' } },
    ],
    nursingActions: [
      { fi: 'Tue reumalääkkeiden (esim. metotreksaatti 1×/vko!) turvallisuutta.', uk: 'УВАГА: метотрексат приймається 1× на ТИЖДЕНЬ, не щодня!' },
      { fi: 'Ohjaa niveleitä säästävään liikuntaan ja kylmä-/lämpöhoitoon.', uk: 'Рекомендуй щадні вправи та холод/тепло.' },
      { fi: 'Seuraa infektio-oireita immunosuppressiolääkityksen aikana.', uk: 'Стеж за інфекціями під час імуносупресії.' },
    ],
    alert: {
      fi: 'Kuume, kurkkukipu tai verenvuoto metotreksaatilla / biologisella lääkkeellä — infektio- ja leukopeniariski!',
      uk: 'Гарячка, біль у горлі або синці на метотрексаті — ризик тяжкої інфекції!',
    },
  },
  {
    id: 'ra-fibromyalgia',
    number: 52,
    categoryId: 'reuma_allergia',
    cardType: 'disease',
    title: { fi: 'FIBROMYALGIA', uk: 'ФІБРОМІАЛГІЯ' },
    subtitle: {
      fi: 'Laaja-alainen krooninen kipu- ja uupumusoireyhtymä.',
      uk: 'Хронічний синдром поширеного болю та втоми.',
    },
    mainIcon: 'pain',
    actionIcon: 'sleep',
    whatHappens: {
      bullets: [
        { fi: 'Keskushermoston kivunsäätely on herkistynyt.', uk: 'Центральна нервова система надмірно чутлива до болю.' },
        { fi: 'Ei aiheuta nivel- tai kudosvaurioita eikä näy labroissa.', uk: 'Не руйнує суглоби і не дає змін у звичайних аналізах.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Laaja kipu', uk: 'Поширений біль' } },
      { icon: 'fatigue', label: { fi: 'Vaikea väsymys', uk: 'Сильна втома' } },
      { icon: 'sleep', label: { fi: 'Virkistämätön uni', uk: 'Поганий сон' } },
      { icon: 'confusion', label: { fi: 'Keskittymisvaikeus', uk: '«Туман» у голові' } },
    ],
    nursingActions: [
      { fi: 'Kuuntele ja validoi potilaan todellinen kipukokemus.', uk: 'Поважай і підтверджуй реальність болю пацієнта.' },
      { fi: 'Tue asteittaista liikuntaa, unihygieniaa ja stressinhallintaa.', uk: 'Підтримуй регулярний м’який рух, сон і релаксацію.' },
      { fi: 'Lääkkeettömät keinot ovat hoidon kulmakivi.', uk: 'Немедикаментозна підтримка — основа лікування.' },
    ],
    alert: {
      fi: 'Uudet tulehdusoireet, painon lasku tai puutosoireet eivät kuulu fibromyalgiaan — ohjaa lisätutkimuksiin!',
      uk: 'Нова гарячка, схуднення чи слабкість кінцівки — це не фіброміалгія, потрібне обстеження!',
    },
  },
  {
    id: 'ra-kihti',
    number: 53,
    categoryId: 'reuma_allergia',
    cardType: 'disease',
    title: { fi: 'KIHTI', uk: 'ПОДАГРА' },
    subtitle: {
      fi: 'Virtsahappokiteiden aiheuttama äkillinen niveltulehdus.',
      uk: 'Гостре запалення суглоба через кристали сечової кислоти.',
    },
    mainIcon: 'joint',
    actionIcon: 'water',
    whatHappens: {
      bullets: [
        { fi: 'Korkea uraattipitoisuus kiteytyy niveleen (usein isovarvas).', uk: 'Сечова кислота кристалізується (часто великий палець стопи).' },
        { fi: 'Altistavia: alkoholi, puriinit (liha, äyriäiset), diureetit.', uk: 'Тригери: алкоголь, пурини (м’ясо), діуретики.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Äkillinen kova kipu', uk: 'Різкий нестерпний біль' } },
      { icon: 'edema', label: { fi: 'Punainen, turvonnut', uk: 'Червоний, набряклий' } },
      { icon: 'thermometer', label: { fi: 'Kuumottava nivel', uk: 'Гарячий суглоб' } },
      { icon: 'fever', label: { fi: 'Mahd. lämpöily', uk: 'Можлива гарячка' } },
    ],
    nursingActions: [
      { fi: 'Anna lepoa, kohoasentoa ja kylmähoitoa kivuliaalle nivelelle.', uk: 'Забезпеч спокій, підняте положення і холод на суглоб.' },
      { fi: 'Ohjaa runsaaseen vedenjuontiin ja vähäpuriiniseen ruokavalioon.', uk: 'Радь пити багато води та обмежувати пурини/алкоголь.' },
      { fi: 'Toteuta tulehduskipu- tai estolääkitys ohjeen mukaan.', uk: 'Виконуй протизапальну або профілактичну терапію.' },
    ],
    alert: {
      fi: 'Korkea kuume + punainen nivel — sulje aina pois bakteeriperäinen septinen artriitti!',
      uk: 'Висока гарячка + гарячий суглоб — обов’язково виключи септичний артрит!',
    },
  },
  {
    id: 'ra-allergia',
    number: 54,
    categoryId: 'reuma_allergia',
    cardType: 'disease',
    title: { fi: 'ALLERGIAT', uk: 'АЛЕРГІЇ' },
    subtitle: {
      fi: 'Elimistön yliherkkyysreaktio vaarattomille aineille.',
      uk: 'Гіперчутливість імунної системи до алергенів.',
    },
    mainIcon: 'rash',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'IgE-vasta-aineet vapauttavat histamiinia syöttösoluista.', uk: 'IgE-антитіла вивільняють гістамін з опасистих клітин.' },
        { fi: 'Voi ilmetä nuhana, ihottumana, astmana tai yleisreaktiona.', uk: 'Проявляється ринітом, висипом, астмою або анафілаксією.' },
      ],
    },
    symptoms: [
      { icon: 'rash', label: { fi: 'Kutina / nokkosihott.', uk: 'Свербіж / кропив’янка' } },
      { icon: 'edema', label: { fi: 'Turvotus', uk: 'Набряк' } },
      { icon: 'eye', label: { fi: 'Vuotavat silmät', uk: 'Сльозотеча' } },
      { icon: 'cough', label: { fi: 'Aivastelu / nuha', uk: 'Чхання / нежить' } },
    ],
    nursingActions: [
      { fi: 'Selvitä ja kirjaa aina potilaan lääke- ja ruoka-allergiat.', uk: 'Завжди уточнюй і фіксуй алергії в карті пацієнта.' },
      { fi: 'Tunnista laukaiseva allergeeni ja ohjaa sen välttämiseen.', uk: 'Допоможи виявити алерген і уникати контакту.' },
      { fi: 'Toteuta antihistamiini- tai kortisonihoito oireen mukaan.', uk: 'Застосовуй антигістамінні або стероїди за призначенням.' },
    ],
    alert: {
      fi: 'Jos oireet leviävät (huulten/kielen turvotus, äänen käheys, hengenahdistus) — hoida anafylaksiana!',
      uk: 'Якщо набрякають губи/язик, сипне голос або є задишка — лікуй як анафілаксію!',
    },
  },
  {
    id: 'ra-anafylaksia',
    number: 55,
    categoryId: 'reuma_allergia',
    cardType: 'disease',
    title: { fi: 'ANAFYLAKSIA', uk: 'АНАФІЛАКСІЯ' },
    subtitle: {
      fi: 'Äkillinen, hengenvaarallinen yleistynyt allergiareaktio.',
      uk: 'Гостра життєзагрозлива генералізована алергічна реакція.',
    },
    mainIcon: 'alert',
    actionIcon: 'syringe',
    whatHappens: {
      bullets: [
        { fi: 'Limakalvot ja hengitystiet turpoavat nopeasti.', uk: 'Швидко набрякають слизові та дихальні шляхи.' },
        { fi: 'Verisuonet laajenevat → sokki ja verenpaineen romahdus.', uk: 'Судини розширюються → падає тиск (анафілактичний шок).' },
      ],
    },
    symptoms: [
      { icon: 'rash', label: { fi: 'Urtikaria / punoitus', uk: 'Кропив’янка' } },
      { icon: 'dyspnea', label: { fi: 'Vinkuna / turpoaminen', uk: 'Свист / набряк горла' } },
      { icon: 'dizziness', label: { fi: 'RR-lasku / huimaus', uk: 'Шок / запаморочення' } },
      { icon: 'nausea', label: { fi: 'Vatsakipu / oksennus', uk: 'Нудота / біль' } },
    ],
    nursingActions: [
      { fi: 'ANNA HETI ADRENALIINIA 0,3–0,5 mg i.m. reiden ulkosyrjään (1 mg/ml).', uk: 'НЕГАЙНО АДРЕНАЛІН 0,3–0,5 мг в/м у зовнішню поверхню стегна!' },
      { fi: 'Soita 112/hätätiimi ja poista mahdollinen allergeeni (infuusio!).', uk: 'Виклич 112/допомогу, негайно зупини контакт із алергеном!' },
      { fi: 'Aseta sopivaan asentoon (jalat koholle tai istuva jos ahdistaa).', uk: 'Шок — підняті ноги; задишка — напівсидяче положення.' },
      { fi: 'Uusi adrenaliini tarvittaessa 5–15 min kuluttua ja anna O₂.', uk: 'Повтори адреналін через 5–15 хв за потреби, дай кисень.' },
    ],
    alert: {
      fi: 'Adrenaliini ensin! Antihistamiini ja kortisoni EIVÄT korvaa adrenaliinia eivätkä auta sokkiin.',
      uk: 'Спочатку ТІЛЬКИ адреналін! Антигістамінні та стероїди не рятують від шоку.',
    },
  },
  {
    id: 'ra-psoriaasi',
    number: 56,
    categoryId: 'reuma_allergia',
    cardType: 'disease',
    title: { fi: 'PSORIAASI', uk: 'ПСОРІАЗ' },
    subtitle: {
      fi: 'Krooninen tulehduksellinen iho- (ja nivel-) sairaus.',
      uk: 'Хронічне запальне захворювання шкіри (і суглобів).',
    },
    mainIcon: 'skin',
    actionIcon: 'water',
    whatHappens: {
      bullets: [
        { fi: 'Ihonsolujen uusiutuminen kiihtyy moninkertaiseksi.', uk: 'Клітини шкіри діляться занадто швидко.' },
        { fi: 'Muodostuu tarkkarajaisia, hilseileviä punoittavia läiskiä.', uk: 'Утворюються чіткі червоні бляшки зі сріблястими лусочками.' },
      ],
    },
    symptoms: [
      { icon: 'skin', label: { fi: 'Hilseilevät läiskät', uk: 'Лускаті бляшки' } },
      { icon: 'rash', label: { fi: 'Punoitus / kutina', uk: 'Почервоніння / свербіж' } },
      { icon: 'joint', label: { fi: 'Niveloireet (osalla)', uk: 'Біль у суглобах' } },
      { icon: 'fatigue', label: { fi: 'Psyykkinen kuorma', uk: 'Психологічний дискомфорт' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa säännölliseen perusrasvaukseen ja lääkevoiteiden käyttöön.', uk: 'Навчай регулярному зволоженню шкіри та місцевій терапії.' },
      { fi: 'Vältä ihon raapimista (uusi vaurio voi laukaista läiskän).', uk: 'Радь не розчухувати шкіру (феномен Кебнера).' },
      { fi: 'Tue kokonaisvaltaista jaksamista ja sydänriskitekijöiden hoitoa.', uk: 'Підтримуй психологічно та контролюй фактори ризику серця.' },
    ],
    alert: {
      fi: 'Laaja punoittava kuumeinen iho (erytrodermia) tai märkärakkulat — kiireellinen ihotautilääkärin arvio!',
      uk: 'Поширене почервоніння з гарячкою або гнійничками — терміново до дерматолога!',
    },
  },
  {
    id: 'kir-postop-abcde',
    number: 57,
    categoryId: 'kirurgia',
    cardType: 'core',
    title: { fi: 'POSTOP. ABCDE', uk: 'ПІСЛЯОПЕРАЦІЙНИЙ ABCDE' },
    subtitle: {
      fi: 'Leikkauspotilaan seuranta vuodeosastolla.',
      uk: 'Спостереження за пацієнтом після операції.',
    },
    mainIcon: 'clipboard',
    actionIcon: 'stethoscope',
    whatHappens: {
      heading: { fi: 'SEURANTAKOHTEET', uk: 'ЩО КОНТРОЛЮВАТИ' },
      bullets: [
        { fi: 'Anestesia ja leikkaus lisäävät hengitys-, vuoto- ja kipuhaittaa.', uk: 'Анестезія і операція підвищують ризик кровотечі та гіпоксії.' },
        { fi: 'Seuraa säännöllisesti myös NEWS-pisteitä ja dreeniä.', uk: 'Регулярно перевіряй NEWS, дренажі та пов’язки.' },
      ],
    },
    coreMetrics: [
      { icon: 'lungs', label: { fi: 'A & B – Hengitystiet / B', uk: 'A & B – Дихання' }, value: { fi: 'SpO₂, HT, hengitysäänet', uk: 'SpO₂, ЧД, хрипи' } },
      { icon: 'heart', label: { fi: 'C – Verenkierto', uk: 'C – Кровообіг' }, value: { fi: 'RR, syke, diureesi, vuoto', uk: 'АТ, пульс, діурез' } },
      { icon: 'brain', label: { fi: 'D – Tajunta & lihasvoima', uk: 'D – Свідомість' }, value: { fi: 'GCS, raajojen liike/tunto', uk: 'ШКГ, чутливість ніг' } },
      { icon: 'bandage', label: { fi: 'E – Haava, kipu, lämpö', uk: 'E – Рана, біль, Т' }, value: { fi: 'NRS, PONV, suoliäänet', uk: 'Біль, нудота, перистальт.' } },
    ],
    nursingActions: [
      { fi: 'Tarkista leikkaushaava, sidokset ja dreenierite joka vuorossa.', uk: 'Оглядай пов’язку, рану та дренажі кожну зміну.' },
      { fi: 'Varmista riittävä kivunhoito ja pahoinvoinnin esto.', uk: 'Забезпеч адекватне знеболення та контроль нудоти.' },
      { fi: 'Auta potilas varhain liikkeelle komplikaatioiden estämiseksi.', uk: 'Забезпечуй ранню мобілізацію для профілактики ускладнень.' },
    ],
    alert: {
      fi: 'Verenvuoto sidoksen läpi, laskeva RR + nopea syke, alhainen SpO₂ tai kova kipu — ilmoita kirurgille HETI!',
      uk: 'Просочування крові, падіння АТ + тахікардія, низька SpO₂ — негайно клич хірурга!',
    },
  },
  {
    id: 'kir-haavainfektio',
    number: 58,
    categoryId: 'kirurgia',
    cardType: 'disease',
    title: { fi: 'LEIKKAUSHAAVAN INFEKTIO', uk: 'ІНФЕКЦІЯ РАНИ' },
    subtitle: {
      fi: 'Kirurgiseen hoitoon liittyvä haavatulehdus.',
      uk: 'Післяопераційне інфікування хірургічної рани.',
    },
    mainIcon: 'wound',
    actionIcon: 'bandage',
    whatHappens: {
      bullets: [
        { fi: 'Bakteerit pääsevät haavaan leikkauksessa tai sidoksia vaihtaessa.', uk: 'Бактерії потрапляють у рану під час операції чи перев’язки.' },
        { fi: 'Esiintyy usein 4–10 vrk leikkauksen jälkeen.', uk: 'Часто виникає на 4–10 день після втручання.' },
      ],
    },
    symptoms: [
      { icon: 'rash', label: { fi: 'Leviäva punoitus', uk: 'Почервоніння' } },
      { icon: 'thermometer', label: { fi: 'Kuumotus / kuume', uk: 'Жар / гарячка' } },
      { icon: 'edema', label: { fi: 'Turvotus & erite', uk: 'Набряк і гній' } },
      { icon: 'pain', label: { fi: 'Paheneva kipu', uk: 'Наростаючий біль' } },
    ],
    nursingActions: [
      { fi: 'Tee haavanhoito aseptisesti ja vaihda kostunut sidos.', uk: 'Виконуй перев’язку асептично, міняй вологі пов’язки.' },
      { fi: 'Merkitse punoituksen reunat kynällä seurannan helpottamiseksi.', uk: 'Окресли межі почервоніння для контролю динаміки.' },
      { fi: 'Ota bakteeriviljely ja anna määrätty antibiootti.', uk: 'Візьми мазок на посів і давай призначений антибіотик.' },
    ],
    alert: {
      fi: 'Nopeasti leviävä punoitus, haavan avautuminen, kova kipu tai korkea kuume — sepsisriski!',
      uk: 'Швидке поширення почервоніння, розходження країв або гарячка — ризик сепсису!',
    },
  },
  {
    id: 'kir-avanne',
    number: 59,
    categoryId: 'kirurgia',
    cardType: 'disease',
    title: { fi: 'AVANNEPOTILAS', uk: 'ДОГЛЯД ЗА СТОМОЮ' },
    subtitle: {
      fi: 'Paksusuoli- (kolostomia) tai ohutsuoliavanne (ileostomia).',
      uk: 'Колостома або ілеостома: оцінка та догляд.',
    },
    mainIcon: 'intestine',
    actionIcon: 'bandage',
    whatHappens: {
      bullets: [
        { fi: 'Suolen pää tuodaan vatsanpeitteiden läpi ulosteen poistamiseksi.', uk: 'Кінцівку кишки виводять на черевну стінку.' },
        { fi: 'Terve avanne on punainen, kostea ja kivuton.', uk: 'Здорова стома — рожево-червона, волога та безболісна.' },
      ],
    },
    symptoms: [
      { icon: 'water', label: { fi: 'Nestehukka (ileost.)', uk: 'Зневоднення (ілеостома)' } },
      { icon: 'skin', label: { fi: 'Ihoärsytys ympärillä', uk: 'Подразнення шкіри' } },
      { icon: 'constipation', label: { fi: 'Erityksen katkos', uk: 'Відсутність виділень' } },
      { icon: 'pain', label: { fi: 'Vatsakipu / turvotus', uk: 'Біль / здуття' } },
    ],
    nursingActions: [
      { fi: 'Seuraa avanteen väriä, kosteutta, turvotusta ja ympärysihoa.', uk: 'Оцінюй колір, вологість стоми та стан шкіри навколо.' },
      { fi: 'Tyhjennä/vaihda pussi ajoissa ja mittaa erite (nestetasapaino!).', uk: 'Вчасно спорожняй мішок і рахуй об’єм виділень.' },
      { fi: 'Tue potilasta omatoimiseen hoitoon ja kehonkuvan hyväksyntään.', uk: 'Навчай самостійному догляду і підтримуй психологічно.' },
    ],
    alert: {
      fi: 'Sinertävä, harmaa tai musta avanne (nekroosi), runsas vuoto tai äkillinen pysähtyminen — ilmoita HETI!',
      uk: 'Синюшна, сіра або чорна стома (некроз), кровотеча чи зупинка роботи — негайно до лікаря!',
    },
  },
  {
    id: 'kir-tromboosiprof',
    number: 60,
    categoryId: 'kirurgia',
    cardType: 'core',
    title: { fi: 'TROMBOOSIPROFYLAKSIA', uk: 'ПРОФІЛАКТИКА ТРОМБОЗУ' },
    subtitle: {
      fi: 'Laskimotukoksen ja keuhkoembolian esto leikkauspotilaalla.',
      uk: 'Запобігання ТГВ і ТЕЛА у хірургічних пацієнтів.',
    },
    mainIcon: 'syringe',
    actionIcon: 'shield',
    whatHappens: {
      heading: { fi: 'VIRCHOWIN TRIADI', uk: 'ТРІАДА ВІРХОВА' },
      bullets: [
        { fi: '1) Veren hidastuminen, 2) suonivaurio, 3) hyytymistaipumus.', uk: '1) Стаз крові, 2) травма судини, 3) гіперкоагуляція.' },
        { fi: 'Leikkaus ja vuodelepo lisäävät riskiä merkittävästi.', uk: 'Операція та іммобілізація різко підвищують ризик.' },
      ],
    },
    coreMetrics: [
      { icon: 'hands', label: { fi: 'Varhainen mobilisaatio', uk: 'Рання мобілізація' }, value: { fi: 'Nilkkapumppu, kävely', uk: 'Рухи стопами, ходьба' } },
      { icon: 'syringe', label: { fi: 'Lääkehoito (LMWH)', uk: 'Антикоагулянти (LMWH)' }, value: { fi: 'Esim. enoksapariini s.c.', uk: 'Напр. еноксапарин п/ш' } },
      { icon: 'edema', label: { fi: 'Mekaaninen esto', uk: 'Компресія' }, value: { fi: 'Lääkinnälliset tukisukat', uk: 'Компресійні панчохи' } },
      { icon: 'water', label: { fi: 'Nesteytys', uk: 'Гідратація' }, value: { fi: 'Ehkäisee veren sakkaum.', uk: 'Запобігає згущенню' } },
    ],
    nursingActions: [
      { fi: 'Pistä LMWH vatsan ihonalaiskudokseen äläkä hiero pistospaikkaa.', uk: 'Вводь LMWH у живіт п/ш, НЕ розтирай місце ін’єкції.' },
      { fi: 'Ohjaa nilkan koukistus-ojennusliikkeet joka tunti vuoteessa.', uk: 'Навчай робити вправи стопами щогодини у ліжку.' },
      { fi: 'Tarkista tukisukkien sopivuus ja irrota/huolla säännöllisesti.', uk: 'Контролюй правильність і шкіру під компресійними панчохами.' },
    ],
    alert: {
      fi: 'Toispuoleinen pohjekipu/turvotus tai äkillinen hengenahdistus — epäile tukosta tai keuhkoemboliaa!',
      uk: 'Однобічний біль/набряк гомілки або раптова задишка — підозра на ТГВ чи ТЕЛА!',
    },
  },
  {
    id: 'kir-ponv',
    number: 61,
    categoryId: 'kirurgia',
    cardType: 'disease',
    title: { fi: 'POSTOP. KIPU & PONV', uk: 'ПІСЛЯОП. БІЛЬ І НУДОТА' },
    subtitle: {
      fi: 'Leikkauksen jälkeinen kipu, pahoinvointi ja oksentelu.',
      uk: 'Контроль болю та PONV після хірургічних втручань.',
    },
    mainIcon: 'nausea',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Anesteetit, opioidit ja vatsakirurgia laukaisevat PONV:n.', uk: 'Анестезія, опіоїди та операції провокують нудоту.' },
        { fi: 'Hoitamaton kipu estää yskimistä ja lisää komplikaatioita.', uk: 'Нелікований біль заважає диханню і відновленню.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Haava- / liikekipu', uk: 'Біль у рані / при русі' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'pulse', label: { fi: 'Syke & RR ↑', uk: 'Тахікардія / АТ ↑' } },
      { icon: 'restless', label: { fi: 'Levottomuus', uk: 'Неспокій' } },
    ],
    nursingActions: [
      { fi: 'Arvioi kipu (NRS) levossa ja liikkeessä säännöllisesti.', uk: 'Оцінюй біль за NRS у спокої та під час руху.' },
      { fi: 'Anna pahoinvointilääke (esim. ondansetroni) ja kipulääke ajallaan.', uk: 'Вчасно вводь протиблювотні (ондансетрон) і анальгетики.' },
      { fi: 'Käännä pää sivulle oksentaessa ja suojaa leikkaushaavaa.', uk: 'При блюванні повертай голову вбік, підтримуй шов.' },
    ],
    alert: {
      fi: 'Voimakas oksentelu + veren oksentaminen, aspiraatioepäily tai sietämätön kipu lääkkeistä huolimatta!',
      uk: 'Нестримне блювання з кров’ю, підозра на аспірацію або нестерпний біль!',
    },
  },
  {
    id: 'kir-iah',
    number: 62,
    categoryId: 'kirurgia',
    cardType: 'disease',
    title: { fi: 'VATSAONTELOPAINE (IAH)', uk: 'ВНУТРІШНЬОЧЕРЕВНИЙ ТИСК' },
    subtitle: {
      fi: 'Kohonneen vatsaontelopaineen mittaus ja seuranta.',
      uk: 'Підвищення тиску в черевній порожнині (IAH / ACS).',
    },
    mainIcon: 'stomach',
    actionIcon: 'bp-cuff',
    whatHappens: {
      bullets: [
        { fi: 'Normaali IAP on 5–7 mmHg; ≥ 12 mmHg on kohonnut (IAH).', uk: 'Норма 5–7 мм рт. ст.; ≥ 12 — підвищений тиск.' },
        { fi: 'Puristaa munuaisia, keuhkoja ja estää veren paluuta sydämeen.', uk: 'Здавлює нирки, діафрагму та знижує серцевий викид.' },
      ],
    },
    symptoms: [
      { icon: 'stomach', label: { fi: 'Kireä, turpea vatsa', uk: 'Напружений живіт' } },
      { icon: 'urination', label: { fi: 'Diureesi ↓', uk: 'Зниження діурезу' } },
      { icon: 'dyspnea', label: { fi: 'Hengitysvaikeus', uk: 'Утруднене дихання' } },
      { icon: 'pulse', label: { fi: 'Matala RR / syke ↑', uk: 'Гіпотензія / тахікардія' } },
    ],
    nursingActions: [
      { fi: 'Mittaa paine virtsarakon kautta selinmakuulla uloshengityksessä.', uk: 'Вимірюй тиск через сечовий катетер лежачи на спині.' },
      { fi: 'Seuraa vatsan ympärystä, pehmeyttä ja tuntidiureesia.', uk: 'Контролюй окружність живота та погодинний діурез.' },
      { fi: 'Huolehdi nenämahaletkusta ja asianmukaisesta kipulääkityksestä.', uk: 'Забезпечуй декомпресію зондом та знеболення.' },
    ],
    alert: {
      fi: 'IAP > 20 mmHg + uusi elinhäiriö (oliguria, hengitysvajaus) = vatsan aitiopaineoireyhtymä (ACS)!',
      uk: 'Тиск > 20 мм рт. ст. + органна недостатність = абдомінальний компартмент-синдром!',
    },
  },
];
