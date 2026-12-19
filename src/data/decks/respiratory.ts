import { StudyCard } from '../../types/cards';

export const RESPIRATORY_CARDS: StudyCard[] = [
  {
    id: 'resp-astma',
    number: 9,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'ASTMA', uk: 'БРОНХІАЛЬНА АСТМА' },
    subtitle: {
      fi: 'Krooninen keuhkoputkien tulehdus ja supistumisherkkyys.',
      uk: 'Хронічне запалення та гіперреактивність бронхів.',
    },
    mainIcon: 'lungs',
    actionIcon: 'oxygen',
    whatHappens: {
      bullets: [
        { fi: 'Keuhkoputkien limakalvo tulehtuu ja turpoaa.', uk: 'Слизова оболонка бронхів запалюється і набрякає.' },
        { fi: 'Sileä lihas supistuu ja limaa erittyy liikaa.', uk: 'Гладка мускулатура спазмується, виділяється слиз.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'lungs', label: { fi: 'Ulosheng. vinkuna', uk: 'Свист на видиху' } },
      { icon: 'cough', label: { fi: 'Pitkittynyt yskä', uk: 'Тривалий кашель' } },
      { icon: 'mucus', label: { fi: 'Limaisuus', uk: 'Мокротиння' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa inhalaattorin ja tilanjatkeen oikea käyttö.', uk: 'Навчи правильно користуватися інгалятором та спейсером.' },
      { fi: 'Seuraa PEF-arvoja ja hengitystaajuutta.', uk: 'Контролюй показники PEF і частоту дихання.' },
      { fi: 'Muistuta suun huuhtelusta kortisonin jälkeen.', uk: 'Нагадуй полоскати рот після інгаляційних стероїдів.' },
      { fi: 'Auta potilasta tunnistamaan ja välttämään laukaisevat tekijät.', uk: 'Допоможи виявляти й уникати тригерів нападу.' },
    ],
    alert: {
      fi: 'Puhuminen katkonaisesti, syanoosi, SpO₂ lasku tai avaava lääke ei auta — akuutti astmakohtaus!',
      uk: 'Уривчаста мова, ціаноз, падіння SpO₂ або недієвість інгалятора — гострий напад астми!',
    },
  },
  {
    id: 'resp-copd',
    number: 10,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'COPD', uk: 'ХОЗЛ (COPD)' },
    subtitle: {
      fi: 'Krooninen keuhkosairaus, joka heikentää hengitystä.',
      uk: 'Хронічне обструктивне захворювання легень.',
    },
    mainIcon: 'lungs',
    actionIcon: 'water',
    whatHappens: {
      bullets: [
        { fi: 'Keuhkoputket ahtautuvat pysyvästi.', uk: 'Бронхи незворотно звужуються.' },
        { fi: 'Hengitys vaikeutuu, erityisesti uloshengitys.', uk: 'Дихання утруднюється, особливо видих.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'cough', label: { fi: 'Yskä', uk: 'Кашель' } },
      { icon: 'mucus', label: { fi: 'Lima', uk: 'Мокротиння' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Втома' } },
    ],
    nursingActions: [
      { fi: 'Arvioi hengitystä ja tarkkaile happisaturaatiota.', uk: 'Оцінюй дихання та контролюй сатурацію (ціль часто 88–92 %).' },
      { fi: 'Avusta liman poistossa (pullopuhallus, asento).', uk: 'Допомагай відкашлювати мокротиння (вправи, положення).' },
      { fi: 'Ohjaa hengitysharjoituksiin ja tupakoinnin lopetukseen.', uk: 'Навчай дихальним вправам і підтримуй відмову від куріння.' },
      { fi: 'Varmista lääkehoidon toteutus (inhalaatiot).', uk: 'Контролюй правильність прийому інгаляційних ліків.' },
    ],
    alert: {
      fi: 'Voimakas hengenahdistus, syanoosi tai äkillinen voinnin huononeminen — tarkista myös uneliaisuus (CO₂)!',
      uk: 'Сильна задишка, ціаноз, сонливість (ризик гіперкапнії CO₂) або різке погіршення стану!',
    },
  },
  {
    id: 'resp-keuhkokuume',
    number: 11,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'KEUHKO-KUUME', uk: 'ПНЕВМОНІЯ' },
    subtitle: {
      fi: 'Keuhkokudoksen äkillinen infektio (pneumonia).',
      uk: 'Гостре інфекційне запалення легеневої тканини.',
    },
    mainIcon: 'lungs',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Bakteeri tai virus tulehduttaa keuhkorakkulat.', uk: 'Бактерія або вірус запалює альвеоли легень.' },
        { fi: 'Erite täyttää rakkuloita ja hapetus heikkenee.', uk: 'Ексудат заповнює альвеоли, погіршується оксигенація.' },
      ],
    },
    symptoms: [
      { icon: 'fever', label: { fi: 'Korkea kuume', uk: 'Висока гарячка' } },
      { icon: 'cough', label: { fi: 'Limainen yskä', uk: 'Вологий кашель' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'pain', label: { fi: 'Rintapistos', uk: 'Біль у грудях' } },
    ],
    nursingActions: [
      { fi: 'Seuraa SpO₂, HT, kuumetta, CRP ja yleistilaa.', uk: 'Контролюй SpO₂, ЧД, температуру, CRP та загальний стан.' },
      { fi: 'Huolehdi riittävästä nesteytyksestä ja levosta.', uk: 'Забезпеч достатнє пиття та відпочинок.' },
      { fi: 'Toteuta antibioottihoito ajallaan ja anna lisähappea tarvittaessa.', uk: 'Вчасно давай антибіотики та кисень за потреби.' },
      { fi: 'Tue puoli-istuvaa asentoa ja liman irtoamista.', uk: 'Підтримуй напівсидяче положення та відходження мокротиння.' },
    ],
    alert: {
      fi: 'Sekavuus, HT ≥ 22/min, matala RR tai SpO₂ < 90 % — epäile sepsistä ja vaikeaa hengitysvajausta!',
      uk: 'Сплутаність свідомості, ЧД ≥ 22/хв, низький АТ або SpO₂ < 90 % — підозра на сепсис!',
    },
  },
  {
    id: 'resp-sepsis',
    number: 12,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'SEPSIS', uk: 'СЕПСИС' },
    subtitle: {
      fi: 'Hengenvaarallinen elinhäiriö infektion seurauksena.',
      uk: 'Життєзагрозлива дисфункція органів у відповідь на інфекцію.',
    },
    mainIcon: 'blood',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Elimistön reaktio infektioon vaurioittaa omia elimiä.', uk: 'Імунна відповідь на інфекцію пошкоджує власні органи.' },
        { fi: 'Verisuonet laajenevat ja kudosten verenkierto romahtaa.', uk: 'Судини розширюються, падає перфузія тканин і тиск.' },
      ],
    },
    symptoms: [
      { icon: 'fever', label: { fi: 'Kuume / hypotermia', uk: 'Гарячка / гіпотермія' } },
      { icon: 'confusion', label: { fi: 'Uusi sekavuus', uk: 'Нова сплутаність' } },
      { icon: 'pulse', label: { fi: 'Nopea syke', uk: 'Тахікардія' } },
      { icon: 'dyspnea', label: { fi: 'HT ≥ 22 /min', uk: 'ЧД ≥ 22 /хв' } },
    ],
    nursingActions: [
      { fi: 'Tunnista qSOFA: HT ≥ 22, sRR ≤ 100, GCS < 13.', uk: 'Оціни qSOFA: ЧД ≥ 22, сАТ ≤ 100, ШКГ < 13.' },
      { fi: 'Ota veriviljelyt (2×) mahdollisuuksien mukaan ennen antibioottia.', uk: 'Візьми посіви крові (2×) бажано до початку антибіотика.' },
      { fi: 'Aloita i.v.-antibiootti ja nesteytys viipymättä määräyksellä.', uk: 'Негайно розпочни в/в антибіотик і інфузійну терапію.' },
      { fi: 'Seuraa laktaattia, diureesia ja NEWS-pisteitä tiheästi.', uk: 'Часто контролюй лактат, діурез і бали NEWS.' },
    ],
    alert: {
      fi: 'Jokainen viivytetty tunti lisää kuolleisuutta! Septinen sokki vaatii välitöntä tehohoitoarviota.',
      uk: 'Кожна година затримки підвищує летальність! При септичному шоці негайно викликай лікаря.',
    },
  },
  {
    id: 'resp-tuberkuloosi',
    number: 13,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'KEUHKO-TUBERKULOOSI', uk: 'ТУБЕРКУЛЬОЗ ЛЕГЕНЬ' },
    subtitle: {
      fi: 'Mycobacterium tuberculosis -bakteerin aiheuttama infektio.',
      uk: 'Хронічна бактеріальна інфекція легень.',
    },
    mainIcon: 'lungs',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Tarttuu ilmateitse yskiessä tai puhuessa.', uk: 'Передається повітряно-крапельним шляхом при кашлі.' },
        { fi: 'Keuhkoihin muodostuu tulehduspesäkkeitä ja vauriota.', uk: 'У легенях утворюються вогнища запалення та руйнування.' },
      ],
    },
    symptoms: [
      { icon: 'cough', label: { fi: 'Yskä > 3 viikkoa', uk: 'Кашель > 3 тижнів' } },
      { icon: 'bleeding', label: { fi: 'Veriyskökset', uk: 'Кровохаркання' } },
      { icon: 'fever', label: { fi: 'Yöhikoilu / lämpö', uk: 'Нічна пітливість' } },
      { icon: 'weight', label: { fi: 'Laihtuminen', uk: 'Схуднення' } },
    ],
    nursingActions: [
      { fi: 'Noudata ilmaeristystä (alipainehuone, FFP2/FFP3-suojain).', uk: 'Дотримуйся повітряної ізоляції (респіратор FFP2/FFP3).' },
      { fi: 'Varmista pitkäkestoisen yhdistelmälääkehoidon toteutus.', uk: 'Контролюй тривалий прийом комбінації ліків (6+ міс).' },
      { fi: 'Ota yskösnäytteet (värjäys ja viljely) ohjeen mukaan.', uk: 'Збирай зразки мокротиння згідно з інструкцією.' },
    ],
    alert: {
      fi: 'Runsas veriyskä, hengenahdistus tai lääkkeiden keskeytyminen — ilmoita heti lääkärille!',
      uk: 'Рясне кровохаркання, задишка або переривання терапії — негайно повідом лікаря!',
    },
  },
  {
    id: 'resp-ilmarinta',
    number: 14,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'ILMARINTA', uk: 'ПНЕВМОТОРАКС' },
    subtitle: {
      fi: 'Ilmaa keuhkopussin ontelossa (pneumothorax).',
      uk: 'Потрапляння повітря у плевральну порожнину.',
    },
    mainIcon: 'lungs',
    actionIcon: 'oxygen',
    whatHappens: {
      bullets: [
        { fi: 'Alipaine häviää ja keuhko painuu osittain tai kokonaan kasaan.', uk: 'Втрачається від’ємний тиск, легеня спадається.' },
        { fi: 'Jänniteilmarinnassa paine siirtää välikarsinaa.', uk: 'При напруженому пневмотораксі зміщується середостіння.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Äkillinen rintakipu', uk: 'Різкий біль у грудях' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'pulse', label: { fi: 'Nopea syke', uk: 'Тахікардія' } },
      { icon: 'oximeter', label: { fi: 'SpO₂ lasku', uk: 'Зниження SpO₂' } },
    ],
    nursingActions: [
      { fi: 'Aseta potilas puoli-istuvaan asentoon ja anna lisähappea.', uk: 'Посади пацієнта напівсидячи та дай кисень.' },
      { fi: 'Tarkkaile pleuradreenin toimintaa, imua ja ilmavuotoa.', uk: 'Контролюй плевральний дренаж і герметичність системи.' },
      { fi: 'Seuraa hengityksen symmetriaa, SpO₂ ja kipua.', uk: 'Оцінюй симетричність дихання, SpO₂ та біль.' },
    ],
    alert: {
      fi: 'Jänniteilmarinta: kaulalaskimot täyttyvät, RR romahtaa, syanoosi — välitön neuladekompressio!',
      uk: 'Напружений пневмоторакс: набухання вен шиї, шок, ціаноз — негайна декомпресія!',
    },
  },
  {
    id: 'resp-hengitysvajaus',
    number: 15,
    categoryId: 'hengitys',
    cardType: 'disease',
    title: { fi: 'HENGITYSVAJAUS & O₂', uk: 'ДИХАЛЬНА НЕДОСТАТНІСТЬ' },
    subtitle: {
      fi: 'Hapettumisen (O₂) tai tuuletuksen (CO₂) häiriö.',
      uk: 'Порушення оксигенації (O₂) або вентиляції (CO₂).',
    },
    mainIcon: 'oxygen',
    actionIcon: 'oximeter',
    whatHappens: {
      bullets: [
        { fi: 'SpO₂ 90–95 %: lievä, 80–89 %: kohtalainen, < 80 %: vaikea hypoksemia.', uk: 'SpO₂ 90–95 %: легка, 80–89 %: помірна, < 80 %: тяжка.' },
        { fi: 'Hiilidioksidiretentiossa potilas muuttuu uneliaaksi.', uk: 'При затримці CO₂ виникає сонливість і ацидоз.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Hengitystyö ↑', uk: 'Важке дихання' } },
      { icon: 'oximeter', label: { fi: 'SpO₂ matala', uk: 'Низька SpO₂' } },
      { icon: 'confusion', label: { fi: 'Uneliaisuus / sekava', uk: 'Сонливість' } },
      { icon: 'pulse', label: { fi: 'Syanoosi / syke ↑', uk: 'Ціаноз / пульс ↑' } },
    ],
    nursingActions: [
      { fi: 'Valitse oikea happiväline (viikset, maski, venturimaski).', uk: 'Підбери правильний спосіб подачі O₂ (канюлі, маска).' },
      { fi: 'Tavoite-SpO₂ yleensä 94–98 % (COPD: 88–92 %).', uk: 'Цільова SpO₂ зазвичай 94–98 % (при ХОЗЛ: 88–92 %).' },
      { fi: 'Aseta puoli-istuvaan asentoon ja seuraa verikaasuja.', uk: 'Надай напівсидячого положення, контролюй гази крові.' },
    ],
    alert: {
      fi: 'Hengitystaajuus < 8 tai > 30/min, uupuminen tai tajunnan lasku — varaudu ventilaatiotukeen (NIV/intubaatio)!',
      uk: 'ЧД < 8 або > 30/хв, виснаження або втрата свідомості — готуй респіраторну підтримку!',
    },
  },
];
