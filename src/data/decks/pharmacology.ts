import { StudyCard } from '../../types/cards';

export const PHARMACOLOGY_CARDS: StudyCard[] = [
  {
    id: 'pharm-opioidit',
    number: 95,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'OPIOIDIT', uk: 'ОПІОЇДИ' },
    subtitle: {
      fi: 'Voimakkaat kipulääkkeet, esim. morfiini, oksikodoni, fentanyyli.',
      uk: 'Сильні анальгетики: морфін, оксикодон, фентаніл.',
    },
    mainIcon: 'pill',
    actionIcon: 'lungs',
    whatHappens: {
      bullets: [
        { fi: 'Vaikuttavat keskushermoston opioidireseptoreihin.', uk: 'Діють на опіоїдні рецептори ЦНС.' },
        { fi: 'Lievittävät kohtalaista ja vaikeaa kipua sekä hengenahdistusta.', uk: 'Усувають сильний біль та тяжку задишку.' },
      ],
    },
    symptoms: [
      { icon: 'fatigue', label: { fi: 'Väsymys / sedaatio', uk: 'Сонливість' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'constipation', label: { fi: 'Ummetus', uk: 'Закреп' } },
      { icon: 'dyspnea', label: { fi: 'Hengityslama', uk: 'Пригніч. дихання' } },
    ],
    nursingActions: [
      { fi: 'Arvioi kivunhoidon tehoa säännöllisesti (NRS).', uk: 'Регулярно оцінюй ефективність знеболення (NRS).' },
      { fi: 'Seuraa haittavaikutuksia ja tajunnan tasoa.', uk: 'Контролюй побічні ефекти та рівень свідомості.' },
      { fi: 'Ehkäise ummetusta (laksatiivi kuuluu aina rinnalle!).', uk: 'Обов’язково призначай профілактику закрепів.' },
      { fi: 'Tarkkaile hengitystaajuutta ja SpO₂:ta (vastalääke: naloksoni).', uk: 'Контролюй ЧД і SpO₂ (антидот — налоксон).' },
    ],
    alert: {
      fi: 'Hengityslama (HT < 8–10/min), voimakas väsymys tai tiedottomuus — kutsu apua ja valmista naloksoni!',
      uk: 'Пригнічення дихання (ЧД < 8–10/хв), глибока сонливість або кома — готуй налоксон!',
    },
  },
  {
    id: 'pharm-insuliinit',
    number: 96,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'INSULIINIT', uk: 'ІНСУЛІНИ' },
    subtitle: {
      fi: 'Pika-, lyhyt-, pitkävaikutteiset ja yhdistelmäinsuliinit.',
      uk: 'Ультракороткий, короткий та базальний інсуліни.',
    },
    mainIcon: 'syringe',
    actionIcon: 'clock',
    whatHappens: {
      bullets: [
        { fi: 'Siirtää glukoosia verestä soluihin ja laskee verensokeria.', uk: 'Переносить глюкозу в клітини і знижує цукор крові.' },
        { fi: 'Korkean riskin lääke (high-alert) — tarkista yksiköt kahdesti!', uk: 'Препарат високого ризику — двічі перевіряй одиниці!' },
      ],
    },
    symptoms: [
      { icon: 'restless', label: { fi: 'Hypoglykemia', uk: 'Гіпоглікемія' } },
      { icon: 'weight', label: { fi: 'Painonnousu', uk: 'Набір ваги' } },
      { icon: 'skin', label: { fi: 'Lipohypertrofia', uk: 'Ущільнення шкіри' } },
      { icon: 'dizziness', label: { fi: 'Hypokalemia (i.v.)', uk: 'Гіпокаліємія' } },
    ],
    nursingActions: [
      { fi: 'Kaksoistarkista insuliinityyppi, yksikkömäärä ja potilas.', uk: 'Подвійна перевірка виду інсуліну, дози та пацієнта.' },
      { fi: 'Vaihda pistospaikkaa järjestelmällisesti joka kerta.', uk: 'Завжди змінюй місце ін’єкції.' },
      { fi: 'Varmista aterian ajoitus pikainsuliinin kanssa.', uk: 'Стеж за вчасним прийомом їжі після ультракороткого.' },
    ],
    alert: {
      fi: 'Älä koskaan sekoita pitkävaikutteista ja pikainsuliinia vahingossa — vakava hypoglykemia- tai DKA-riski!',
      uk: 'Ніколи не плутай базальний і болюсний інсуліни — ризик тяжкої гіпоглікемії!',
    },
  },
  {
    id: 'pharm-antikoagulantit',
    number: 97,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'ANTIKOAGULANTIT', uk: 'АНТИКОАГУЛЯНТИ' },
    subtitle: {
      fi: 'Varfariini, hepariinit (LMWH) ja suorat (NOAC/DOAC).',
      uk: 'Варфарин, гепарини (LMWH) та прямі (DOAC).',
    },
    mainIcon: 'syringe',
    actionIcon: 'blood',
    whatHappens: {
      bullets: [
        { fi: 'Hidastavat veren hyytymistä ja ehkäisevät tukoksia.', uk: 'Сповільнюють згортання крові та запобігають тромбам.' },
        { fi: 'Käytetään mm. eteisvärinässä, SLT/KE:ssä ja leikkauksissa.', uk: 'Показані при ФП, ТГВ/ТЕЛА та після операцій.' },
      ],
    },
    symptoms: [
      { icon: 'bleeding', label: { fi: 'Verenvuotoriski', uk: 'Кровотечі' } },
      { icon: 'rash', label: { fi: 'Mustelmat', uk: 'Легкі синці' } },
      { icon: 'bleeding', label: { fi: 'Ien- / nenäverenvuoto', uk: 'Кров з ясен/носа' } },
      { icon: 'stomach', label: { fi: 'GI-vuoto / meleena', uk: 'Шлункова кровотеча' } },
    ],
    nursingActions: [
      { fi: 'Tarkkaile vuodon merkkejä (iho, virtsa, uloste, päänsärky).', uk: 'Спостерігай за ознаками кровотечі (шкіра, сеча, кал).' },
      { fi: 'Varfariinilla seuraa INR-arvoa (yleensä 2,0–3,0) ja K-vitamiinia.', uk: 'Для варфарину контролюй INR (зазвичай 2,0–3,0).' },
      { fi: 'Muistuta tauotusohjeista ennen leikkauksia ja hammastoimenpiteitä.', uk: 'Узгоджуй паузу перед операціями чи стоматологією.' },
    ],
    alert: {
      fi: 'Kaatuminen pään lyöden, kova päänsärky, verioksentelu tai meleena = välitön päivystys!',
      uk: 'Травма голови, різкий головний біль, криваве блювання або мелена = негайно до лікаря!',
    },
  },
  {
    id: 'pharm-beetasalpaajat',
    number: 98,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'BEETASALPAAJAT', uk: 'БЕТА-БЛОКАТОРИ' },
    subtitle: {
      fi: 'Esim. bisoprololi, metoprololi, karvediloli (-loli).',
      uk: 'Напр. бісопролол, метопролол, карведилол.',
    },
    mainIcon: 'heart',
    actionIcon: 'pulse',
    whatHappens: {
      bullets: [
        { fi: 'Hidastavat sykettä ja laskevat verenpainetta.', uk: 'Сповільнюють пульс і знижують артеріальний тиск.' },
        { fi: 'Pienentävät sydänlihaksen hapentarvetta.', uk: 'Зменшують потребу міокарда в кисні.' },
      ],
    },
    symptoms: [
      { icon: 'pulse', label: { fi: 'Bradykardia', uk: 'Брадикардія' } },
      { icon: 'dizziness', label: { fi: 'RR-lasku / huimaus', uk: 'Гіпотензія' } },
      { icon: 'fatigue', label: { fi: 'Väsymys / kylmät kädet', uk: 'Втома / холодні руки' } },
      { icon: 'dyspnea', label: { fi: 'Bronkospasmi (epäsel.)', uk: 'Бронхоспазм' } },
    ],
    nursingActions: [
      { fi: 'Mittaa syke ja RR ennen lääkkeen antoa!', uk: 'Вимірюй пульс і АТ перед прийомом дози!' },
      { fi: 'ÄLÄ lopeta pitkäaikaista hoitoa äkillisesti (rebound-riski).', uk: 'НЕ скасовуй різко (ризик тахікардії та ішемії)!' },
      { fi: 'Huomioi: voi peittää hypoglykemian vapina-/tykytysoireet.', uk: 'Пам’ятай: може маскувати симптоми гіпоглікемії.' },
    ],
    alert: {
      fi: 'Syke < 50/min, matala RR, huimaus tai astmakohtaus — kysy lääkäriltä ennen annoksen antoa!',
      uk: 'Пульс < 50/хв, гіпотензія або бронхоспазм — проконсультуйся з лікарем перед дозою!',
    },
  },
  {
    id: 'pharm-ace-atr',
    number: 99,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'ACE- & ATR-SALPAAJAT', uk: 'іАПФ ТА БРА (САРТАНИ)' },
    subtitle: {
      fi: 'Esim. ramipriili, enalapriili (-priili), losartaani (-sartaani).',
      uk: 'Напр. раміприл, еналаприл, лозартан.',
    },
    mainIcon: 'bp-cuff',
    actionIcon: 'kidney',
    whatHappens: {
      bullets: [
        { fi: 'Laajentavat verisuonia ja keventävät sydämen kuormaa.', uk: 'Розширюють судини та розвантажують серце.' },
        { fi: 'Suojaavat munuaisia diabeteksessa ja sydämen vajaatoiminnassa.', uk: 'Захищають нирки при діабеті та серцевій недостатності.' },
      ],
    },
    symptoms: [
      { icon: 'dizziness', label: { fi: 'RR-lasku / huimaus', uk: 'Гіпотензія' } },
      { icon: 'cough', label: { fi: 'Kuiva ärsytysyskä (ACE)', uk: 'Сухий кашель (іАПФ)' } },
      { icon: 'kidney', label: { fi: 'Kalium ↑ / Krea ↑', uk: 'Калій ↑ / Креатинін ↑' } },
      { icon: 'edema', label: { fi: 'Angioödeema (harv.)', uk: 'Ангіоневр. набряк' } },
    ],
    nursingActions: [
      { fi: 'Seuraa RR:ää, kreatiniinia ja kaliumia hoidon alussa.', uk: 'Контролюй АТ, креатинін та калій на старті.' },
      { fi: 'Huomioi kuivumisessa / ripulissa munuaisvaurion riski (tauko?).', uk: 'При зневодненні/діареї уточни тимчасову паузу з лікарем.' },
      { fi: 'Tarkkaile kuivaa yskää (vaihto ATR-salpaajaan auttaa).', uk: 'При сухому кашлі повідом лікаря (заміна на сартан).' },
    ],
    alert: {
      fi: 'Huulten, kielen tai kurkun turvotus (angioödeema) = lopeta lääke ja välitön hätähoito!',
      uk: 'Набряк губ, язика або гортані (ангіонабряк) = СТОП і негайна допомога!',
    },
  },
  {
    id: 'pharm-diureetit',
    number: 100,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'DIUREETIT', uk: 'ДІУРЕТИКИ' },
    subtitle: {
      fi: 'Nesteenpoistolääkkeet, esim. furosemidi, hydroklooritiatsidi.',
      uk: 'Сечогінні препарати: фуросемід, гідрохлортіазид.',
    },
    mainIcon: 'water',
    actionIcon: 'urination',
    whatHappens: {
      bullets: [
        { fi: 'Lisäävät natriumin ja veden erittymistä munuaisten kautta.', uk: 'Посилюють виведення натрію та рідини нирками.' },
        { fi: 'Poistavat turvotusta ja helpottavat keuhkojen nestekertymää.', uk: 'Зменшують набряки та застій у легенях.' },
      ],
    },
    symptoms: [
      { icon: 'urination', label: { fi: 'Runsas virtsaaminen', uk: 'Часте сечовипускання' } },
      { icon: 'dizziness', label: { fi: 'Kuivuminen / RR↓', uk: 'Зневоднення / АТ↓' } },
      { icon: 'pain', label: { fi: 'Hypokalemia (krampit)', uk: 'Гіпокаліємія' } },
      { icon: 'kidney', label: { fi: 'Krea ↑ / kihti', uk: 'Креатинін↑ / подагра' } },
    ],
    nursingActions: [
      { fi: 'Anna yleensä aamulla/päivällä (ettei häiritse yöunta).', uk: 'Давай вранці/вдень, щоб не порушувати сон.' },
      { fi: 'Seuraa päivittäistä painoa, turvotuksia ja nestetasapainoa.', uk: 'Контролюй вагу, набряки і баланс рідини.' },
      { fi: 'Tarkista kalium, natrium, kreatiniini ja kaatumisriski (WC-käynnit).', uk: 'Перевіряй калій, натрій, креатинін та ризик падінь.' },
    ],
    alert: {
      fi: 'Vaikea lihasheikkous, rytmihäiriö (matala K+), sekavuus tai anuria — ilmoita heti lääkärille!',
      uk: 'Сильна слабкість, аритмія (низький K+), сплутаність або відсутність сечі — до лікаря!',
    },
  },
  {
    id: 'pharm-nitraatit',
    number: 101,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'NITRAATIT', uk: 'НІТРАТИ' },
    subtitle: {
      fi: 'Glyseryylitrinitraatti (nitrosuihke / -tabletti), isosorbidimononitraatti.',
      uk: 'Нітрогліцерин (спрей/таблетки), ізосорбіду мононітрат.',
    },
    mainIcon: 'heart',
    actionIcon: 'bp-cuff',
    whatHappens: {
      bullets: [
        { fi: 'Laajentavat laskimoita ja sepelvaltimoita nopeasti.', uk: 'Швидко розширюють вени та коронарні судини.' },
        { fi: 'Laskevat sydämen esikuormaa ja lievittävät rintakipua.', uk: 'Зменшують навантаження на серце і знімають біль.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Päänsärky', uk: 'Головний біль' } },
      { icon: 'dizziness', label: { fi: 'RR-lasku / pyörtyminen', uk: 'Різке падіння АТ' } },
      { icon: 'rash', label: { fi: 'Kasvojen punoitus', uk: 'Почервоніння обличчя' } },
      { icon: 'pulse', label: { fi: 'Heijastetakykardia', uk: 'Тахікардія' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa potilas aina istumaan tai makuulle ennen nitroa!', uk: 'Завжди сади або клади пацієнта перед прийомом нітро!' },
      { fi: 'Mittaa RR ennen ja jälkeen annon (kielen alle / suihke).', uk: 'Вимірюй АТ до та після введення під язик.' },
      { fi: 'Kysy aina PDE5-estäjien käytöstä (sildenafiili, tadalafiili)!', uk: 'ЗАВЖДИ питай про прийом віагри/силденафілу!' },
    ],
    alert: {
      fi: 'Kielletty yhdessä PDE5-estäjien kanssa (hengenvaarallinen verenpaineen romahdus)! Älä anna jos sRR < 90.',
      uk: 'СУВОРО ЗАБОРОНЕНО з силденафілом (смертельний колапс АТ)! Не давай при сАТ < 90!',
    },
  },
  {
    id: 'pharm-asa',
    number: 102,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'ASA & KLOPIDOGREELI', uk: 'АНТИАГРЕГАНТИ (ASA)' },
    subtitle: {
      fi: 'Verihiutaleiden estäjät valtimotukosten ehkäisyyn.',
      uk: 'Аспірин і клопідогрель для профілактики тромбів.',
    },
    mainIcon: 'pill',
    actionIcon: 'blood',
    whatHappens: {
      bullets: [
        { fi: 'Estävät verihiutaleita takertumasta toisiinsa.', uk: 'Перешкоджають склеюванню тромбоцитів.' },
        { fi: 'Keskeinen suoja infarktin, PCI:n ja aivoinfarktin jälkeen.', uk: 'Основа захисту після інфаркту, стенту та інсульту.' },
      ],
    },
    symptoms: [
      { icon: 'bleeding', label: { fi: 'Verenvuoto / mustelmat', uk: 'Кровотечі / синці' } },
      { icon: 'stomach', label: { fi: 'Mahaärsytys / haava', uk: 'Подразнення шлунка' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'rash', label: { fi: 'Yliherkkyys (astma)', uk: 'Алергія (астма)' } },
    ],
    nursingActions: [
      { fi: 'Akuutissa infarktissa anna pureskeltava ASA 250–500 mg.', uk: 'При інфаркті дай розжувати ASA 250–500 мг.' },
      { fi: 'Tarkkaile GI-vuodon merkkejä (tarvittaessa PPI mahasuojana).', uk: 'Стеж за симптомами шлункової кровотечі (ІПП захист).' },
      { fi: 'ÄLÄ koskaan tauota stenttipotilaan lääkkeitä ilman kardiologia!', uk: 'НЕ скасовуй після стентування без кардіолога!' },
    ],
    alert: {
      fi: 'Meleena, verioksentelu tai äkillinen stentin jälkeinen rintakipu — välitön yhteys lääkäriin!',
      uk: 'Мелена, криваве блювання або новий біль у грудях — негайно до лікаря!',
    },
  },
  {
    id: 'pharm-bronkodil',
    number: 103,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'BRONKODILATAATTORIT', uk: 'БРОНХОЛІТИКИ' },
    subtitle: {
      fi: 'Keuhkoputkia avaavat (esim. salbutamoli, ipratropium).',
      uk: 'Сальбутамол, іпратропіум — розширювачі бронхів.',
    },
    mainIcon: 'lungs',
    actionIcon: 'oxygen',
    whatHappens: {
      bullets: [
        { fi: 'Rentouttavat keuhkoputkien sileää lihasta nopeasti.', uk: 'Швидко розслабляють гладку мускулатуру бронхів.' },
        { fi: 'Lievittävät hengenahdistusta ja vinkunaa.', uk: 'Знімають бронхоспазм і задишку.' },
      ],
    },
    symptoms: [
      { icon: 'restless', label: { fi: 'Käsien vapina', uk: 'Тремор рук' } },
      { icon: 'pulse', label: { fi: 'Tykytys / takykardia', uk: 'Тахікардія' } },
      { icon: 'pain', label: { fi: 'Päänsärky', uk: 'Головний біль' } },
      { icon: 'thirst', label: { fi: 'Suun kuivuminen', uk: 'Сухість у роті' } },
    ],
    nursingActions: [
      { fi: 'Tarkista potilaan inhalaatiotekniikka ja käytä tilanjatketta.', uk: 'Перевіряй техніку інгаляції та використовуй спейсер.' },
      { fi: 'Mittaa PEF, HT, SpO₂ ja syke ennen ja jälkeen annon.', uk: 'Оціни PEF, ЧД, SpO₂ та пульс до і після.' },
      { fi: 'Ohjaa suun huuhteluun erityisesti yhdistelmäinhalaattorilla.', uk: 'Навчай полоскати рот при комбінованих засобах.' },
    ],
    alert: {
      fi: 'Jos avaavan lääkkeen tarve tihenee tai oire ei helpota — astman/COPD:n akuutti pahenemisvaihe!',
      uk: 'Якщо потреба в інгаляторі зростає або не допомагає — гостре загострення!',
    },
  },
  {
    id: 'pharm-kortisoni',
    number: 104,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'KORTIKOSTEROIDIT', uk: 'КОРТИКОСТЕРОЇДИ' },
    subtitle: {
      fi: 'Esim. prednisoloni, metyyliprednisoloni, deksametasoni.',
      uk: 'Преднізолон, дексаметазон, інгаляційні стероїди.',
    },
    mainIcon: 'pill',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Tehokkaasti hillitsevät tulehdusta ja immuunivastetta.', uk: 'Потужно пригнічують запалення та імунну відповідь.' },
        { fi: 'Käytetään mm. astmassa, COPD:ssä, reumassa, allergiassa.', uk: 'Застосовують при астмі, ХОЗЛ, ревматизмі, алергії.' },
      ],
    },
    symptoms: [
      { icon: 'thirst', label: { fi: 'Verensokeri ↑', uk: 'Гіперглікемія' } },
      { icon: 'fever', label: { fi: 'Infektioriski ↑', uk: 'Ризик інфекції' } },
      { icon: 'edema', label: { fi: 'Turvotus / RR ↑', uk: 'Набряки / АТ ↑' } },
      { icon: 'sleep', label: { fi: 'Unettomuus / mieliala', uk: 'Безсоння / тривога' } },
    ],
    nursingActions: [
      { fi: 'Anna tabletti aamulla (noudattaa kehon rytmiä, parempi uni).', uk: 'Давай таблетку вранці (краще переноситься).' },
      { fi: 'Seuraa verensokeria (myös ei-diabeetikolla!).', uk: 'Контролюй рівень глюкози крові!' },
      { fi: 'ÄLÄ lopeta pitkää kuuria äkillisesti (lisämunuaisen vajaatoim.).', uk: 'НЕ скасовуй тривалий курс різко (поступове зниження)!' },
    ],
    alert: {
      fi: 'Kortisoni voi peittää infektion kuumeoireen — tarkkaile yleisvointia, ja huomioi GI-vuotoriski!',
      uk: 'Стероїди маскують гарячку при інфекції та підвищують ризик виразки шлунка!',
    },
  },
  {
    id: 'pharm-antibiootit',
    number: 105,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'ANTIBIOOTIT', uk: 'АНТИБІОТИКИ' },
    subtitle: {
      fi: 'Bakteeri-infektioiden hoitoon (penisilliini, kefalosporiini ym.).',
      uk: 'Лікування бактеріальних інфекцій.',
    },
    mainIcon: 'iv-drip',
    actionIcon: 'clock',
    whatHappens: {
      bullets: [
        { fi: 'Tappavat bakteereja tai estävät niiden lisääntymisen.', uk: 'Знищують бактерії або зупиняють їхній ріст.' },
        { fi: 'Eivät tehoa viruksiin; tarpeeton käyttö lisää resistenssiä.', uk: 'Не діють на віруси; надлишок викликає резистентність.' },
      ],
    },
    symptoms: [
      { icon: 'nausea', label: { fi: 'Ripuli / pahoinvointi', uk: 'Діарея / нудота' } },
      { icon: 'rash', label: { fi: 'Ihottuma / allergia', uk: 'Висип / алергія' } },
      { icon: 'wound', label: { fi: 'Hiivatulehdus', uk: 'Кандидоз' } },
      { icon: 'alert', label: { fi: 'Anafylaksiariski', uk: 'Анафілаксія' } },
    ],
    nursingActions: [
      { fi: 'Tarkista AINA allergiat ennen ensimmäistä annosta!', uk: 'ЗАВЖДИ перевіряй алергії перед першою дозою!' },
      { fi: 'Anna annokset tasaisin väliajoin ja muistuta kuurin loppuun viemisestä.', uk: 'Вводь суворо за графіком; не переривай курс самостійно.' },
      { fi: 'Seuraa CRP:tä, lämpöä, viljelytulosta ja vatsan toimintaa.', uk: 'Стеж за CRP, Т, посівом та випорожненнями.' },
    ],
    alert: {
      fi: 'Nokkosihottuma/ahdistus (anafylaksia) tai verinen/sitkeä ripuli (Clostridioides difficile) — ilmoita heti!',
      uk: 'Кропив’янка/задишка (анафілаксія) або тяжка діарея (C. difficile) — негайно до лікаря!',
    },
  },
  {
    id: 'pharm-nsaid-para',
    number: 106,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'PARASETAMOLI & NSAID', uk: 'ПАРАЦЕТАМОЛ ТА НПЗП' },
    subtitle: {
      fi: 'Peruskipu- ja kuumelääkkeet (esim. ibuprofeeni).',
      uk: 'Базове знеболення і жарознижувальні (ібупрофен тощо).',
    },
    mainIcon: 'pill',
    actionIcon: 'liver',
    whatHappens: {
      bullets: [
        { fi: 'Parasetamoli: turvallinen maha/munuaisille, max 3–4 g/vrk.', uk: 'Парацетамол: безпечний для шлунка, макс. 3–4 г/добу.' },
        { fi: 'NSAID: tulehduskipulääke, mutta rasittaa mahaa, munuaisia ja sydäntä.', uk: 'НПЗП: знімають запалення, але ризик для шлунка і нирок.' },
      ],
    },
    symptoms: [
      { icon: 'stomach', label: { fi: 'Mahahaava (NSAID)', uk: 'Виразка (НПЗП)' } },
      { icon: 'kidney', label: { fi: 'Munuaisvaurio (NSAID)', uk: 'Ураження нирок' } },
      { icon: 'liver', label: { fi: 'Maksavaurio (yli-para)', uk: 'Печінка (передозув.)' } },
      { icon: 'edema', label: { fi: 'Neste / RR ↑ (NSAID)', uk: 'Затримка рідини' } },
    ],
    nursingActions: [
      { fi: 'Tarkista päällekkäiset itsehoitovalmisteet (piiloparasetamoli!).', uk: 'Перевіряй дублювання препаратів (прихований парацетамол!).' },
      { fi: 'Vältä NSAID:ia munuais-, sydämen vajaa-, ulkus- ja AK-potilailla.', uk: 'Уникай НПЗП при хворобах нирок, серця, виразці, АК.' },
      { fi: 'Tarkkaile kivun vastetta (NRS) ja kuumeen laskua.', uk: 'Оцінюй зниження болю та температури.' },
    ],
    alert: {
      fi: 'Parasetamolin yliannostus on hengenvaarallinen maksalle (vastalääke: asetyylikysteiini) — laske 24 h kokonaismäärä!',
      uk: 'Передозування парацетамолу нищить печінку (антидот: ацетилцистеїн)! Рахуй добову дозу.',
    },
  },
  {
    id: 'pharm-statiinit',
    number: 107,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'STATIINIT', uk: 'СТАТИНИ' },
    subtitle: {
      fi: 'Kolesterolilääkkeet (atorvastatiini, rosuvastatiini, simvastatiini).',
      uk: 'Гіполіпідемічні засоби: аторва-, розува-, симвастатин.',
    },
    mainIcon: 'pill',
    actionIcon: 'heart',
    whatHappens: {
      bullets: [
        { fi: 'Vähentävät maksan LDL-kolesterolin tuotantoa.', uk: 'Знижують синтез «поганого» LDL-холестерину в печінці.' },
        { fi: 'Vakauttavat valtimoplakkeja ja estävät infarkteja.', uk: 'Стабілізують бляшки і запобігають інфаркту й інсульту.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Lihaskivut', uk: 'Біль у м’язах' } },
      { icon: 'liver', label: { fi: 'Maksa-arvot ↑', uk: 'Печінкові ферменти ↑' } },
      { icon: 'nausea', label: { fi: 'Lievä vatsavaiva', uk: 'Легкий дискомфорт' } },
      { icon: 'fatigue', label: { fi: 'Heikkous (harv.)', uk: 'Слабкість' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa ottamaan simvastatiini illalla (muut mihin aikaan vain).', uk: 'Симвастатин ввечері; аторва-/розувастатин — у будь-який час.' },
      { fi: 'Varoita runsaasta greippimehusta (interaktio tietyillä statiineilla).', uk: 'Застережи щодо грейпфрутового соку (взаємодія!).' },
      { fi: 'Seuraa lipidiarvoja ja ALAT-maksaentsyymiä.', uk: 'Контролюй ліпідограму та печінкові проби (АЛТ).' },
    ],
    alert: {
      fi: 'Voimakas, laaja lihaskipu, heikkous ja tumma virtsa = rabdomyolyysiepäily, lopeta ja mittaa CK!',
      uk: 'Сильний м’язовий біль і темна сеча = підозра на рабдоміоліз, терміново до лікаря!',
    },
  },
  {
    id: 'pharm-adrenaliini',
    number: 108,
    categoryId: 'farmakologia',
    cardType: 'pharmacology',
    title: { fi: 'ADRENALIINI', uk: 'АДРЕНАЛІН (ЕПІНЕФРИН)' },
    subtitle: {
      fi: 'Hätätilalääke anafylaksiaan ja sydänpysähdykseen.',
      uk: 'Препарат невідкладної допомоги при анафілаксії та СЛР.',
    },
    mainIcon: 'syringe',
    actionIcon: 'alert',
    whatHappens: {
      bullets: [
        { fi: 'Supistaa verisuonia (nostaa RR), avaa keuhkoputkia, stimuloi sydäntä.', uk: 'Звужує судини (АТ↑), розширює бронхи, стимулює серце.' },
        { fi: 'HUOMAA VAHVUUS: 1 mg/ml (i.m. anafylaksia) vs 0,1 mg/ml (i.v. elvytys).', uk: 'УВАГА НА КОНЦЕНТРАЦІЮ: 1 мг/мл (в/м) проти 0,1 мг/мл (в/в)!' },
      ],
    },
    symptoms: [
      { icon: 'pulse', label: { fi: 'Takykardia / rytmih.', uk: 'Тахікардія / аритмія' } },
      { icon: 'bp-cuff', label: { fi: 'Verenpaineen nousu', uk: 'Стрибок тиску' } },
      { icon: 'restless', label: { fi: 'Vapina / ahdistus', uk: 'Тремор / тривога' } },
      { icon: 'pain', label: { fi: 'Rintakipu (iskemia)', uk: 'Біль у грудях' } },
    ],
    nursingActions: [
      { fi: 'Anafylaksia (aikuinen): 0,3–0,5 mg i.m. reiden ulkosyrjään.', uk: 'Анафілаксія (дорослі): 0,3–0,5 мг в/м у стегно.' },
      { fi: 'Tarkista AINA vahvuus ja antoreitti ennen pistoa!', uk: 'ДВІЧІ перевір дозу, концентрацію та шлях введення!' },
      { fi: 'Kytke monitoriin / seuraa syke, RR ja SpO₂ heti annon jälkeen.', uk: 'Моніторуй пульс, АТ і SpO₂ одразу після введення.' },
    ],
    alert: {
      fi: '1 mg/ml laimentamaton adrenaliini EI kuulu suoneen anafylaksiassa — voi aiheuttaa tappavan rytmihäiriön!',
      uk: 'НЕ вводь нерозведений 1 мг/мл в/в при анафілаксії — ризик фатальної аритмії!',
    },
  },
];
