import { StudyCard } from '../../types/cards';

export const ONCOLOGY_HEMATOLOGY_CARDS: StudyCard[] = [
  {
    id: 'onc-sytostaatit',
    number: 80,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'SOLUNSALPAAJAHOITO', uk: 'ХІМІОТЕРАПІЯ' },
    subtitle: {
      fi: 'Sytostaattien käyttö syöpäsolujen tuhoamiseen.',
      uk: 'Цитостатики для знищення пухлинних клітин.',
    },
    mainIcon: 'iv-drip',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Estää nopeasti jakautuvien solujen kasvua (myös terveiden).', uk: 'Пригнічує поділ швидких клітин (і здорових теж).' },
        { fi: 'Vaikuttaa luuytimeen, limakalvoihin ja hiustuppeihin.', uk: 'Впливає на кістковий мозок, слизові та волосся.' },
      ],
    },
    symptoms: [
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'fatigue', label: { fi: 'Uupumus / anemia', uk: 'Втома / анемія' } },
      { icon: 'fever', label: { fi: 'Neutropeniariski', uk: 'Ризик інфекції' } },
      { icon: 'wound', label: { fi: 'Suun mukosiitti', uk: 'Стоматит' } },
    ],
    nursingActions: [
      { fi: 'Noudata sytostaattiturvallisuutta (suojaimet, eritteet).', uk: 'Дотримуйся безпеки роботи з цитостатиками та виділеннями.' },
      { fi: 'Tarkkaile infuusioreittiä (ekstravasaatio!) ja anna pahoinv.lääke.', uk: 'Контролюй вену (екстравазація!) та антиеметики.' },
      { fi: 'Ohjaa suun hoitoon, hygieniaan ja infektiosuojaan.', uk: 'Навчай гігієні рота та захисту від інфекцій.' },
    ],
    alert: {
      fi: 'Febriili neutropenia: kuume ≥ 38,0 °C sytostaattipotilaalla = välitön päivystys ja i.v.-antibiootti!',
      uk: 'Фебрильна нейтропенія: температура ≥ 38,0 °C = негайна госпіталізація та антибіотик!',
    },
  },
  {
    id: 'onc-sadehoito',
    number: 81,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'SÄDEHOITO', uk: 'ПРОМЕНЕВА ТЕРАПІЯ' },
    subtitle: {
      fi: 'Ionisoivan säteilyn käyttö paikalliseen syövän hoitoon.',
      uk: 'Локальне лікування пухлин іонізуючим випромінюванням.',
    },
    mainIcon: 'cancer',
    actionIcon: 'skin',
    whatHappens: {
      bullets: [
        { fi: 'Vaurioittaa syöpäsolujen DNA:ta kohdealueella.', uk: 'Пошкоджує ДНК пухлинних клітин у зоні опромінення.' },
        { fi: 'Terveet kudokset korjautuvat paremmin kertojen välillä.', uk: 'Здорові тканини краще відновлюються між сеансами.' },
      ],
    },
    symptoms: [
      { icon: 'skin', label: { fi: 'Ihon punoitus / ärsyt.', uk: 'Почервоніння шкіри' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Втома' } },
      { icon: 'wound', label: { fi: 'Limakalvoärsytys', uk: 'Подразнення слизових' } },
      { icon: 'nausea', label: { fi: 'Pahoinv. / ripuli', uk: 'Нудота / діарея' } },
    ],
    nursingActions: [
      { fi: 'Hoida ihoa hellävaraisesti: ei hankausta, hajusteita tai kuumuutta.', uk: 'Ніжний догляд за шкірою: без тертя, парфумів, сонця.' },
      { fi: 'Tue riittävää ravitsemusta, nesteytystä ja kivunhoitoa.', uk: 'Підтримуй харчування, гідратацію і знеболення.' },
      { fi: 'Varmista, etteivät hoitoalueen merkit peseydy pois.', uk: 'Зберігай розмітку зони опромінення на шкірі.' },
    ],
    alert: {
      fi: 'Laaja rakkulainen ihoreaktio, vaikea nielemisvaikeus tai kuume — ota yhteys sädehoitoyksikköön!',
      uk: 'Пухирі на шкірі, неможливість ковтати або гарячка — терміново до онколога!',
    },
  },
  {
    id: 'onc-keuhkosyopa',
    number: 82,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'KEUHKOSYÖPÄ', uk: 'РАК ЛЕГЕНЬ' },
    subtitle: {
      fi: 'Keuhkoputkien tai keuhkokudoksen pahanlaatuinen kasvain.',
      uk: 'Злоякісне новоутворення бронхів або легеневої тканини.',
    },
    mainIcon: 'lungs',
    actionIcon: 'oxygen',
    whatHappens: {
      bullets: [
        { fi: 'Suurin riskitekijä on tupakointi (myös radon, asbesti).', uk: 'Головний фактор ризику — куріння.' },
        { fi: 'Oireet ilmaantuvat usein vasta taudin edettyä.', uk: 'Симптоми часто з’являються на пізніх стадіях.' },
      ],
    },
    symptoms: [
      { icon: 'cough', label: { fi: 'Muuttunut / sitkeä yskä', uk: 'Тривалий кашель' } },
      { icon: 'bleeding', label: { fi: 'Veriyskä', uk: 'Кровохаркання' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'weight', label: { fi: 'Laihtuminen / kipu', uk: 'Схуднення / біль' } },
    ],
    nursingActions: [
      { fi: 'Seuraa hengitystä, SpO₂:ta, kipua ja ysköksiä.', uk: 'Контролюй дихання, SpO₂, біль та мокротиння.' },
      { fi: 'Huolehdi ravitsemustilasta ja energiansäästöstä.', uk: 'Підтримуй калорійність харчування і розподіл сил.' },
      { fi: 'Tarjoa psyykkistä tukea sekä tupakoinnin vieroitusohjausta.', uk: 'Надавай емоційну підтримку та допомогу з відмовою від куріння.' },
    ],
    alert: {
      fi: 'Runsas veriyskä, äkillinen hengitysvajaus tai kasvojen/kaulan turvotus (yläonttolaskimo-oireyhtymä)!',
      uk: 'Рясне кровохаркання, раптова задишка або набряк обличчя/шиї — негайна допомога!',
    },
  },
  {
    id: 'onc-rintasyopa',
    number: 83,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'RINTASYÖPÄ', uk: 'РАК МОЛОЧНОЇ ЗАЛОЗИ' },
    subtitle: {
      fi: 'Naisten yleisin syöpä; hyvä ennuste varhain havaittuna.',
      uk: 'Найпоширеніший рак у жінок з добрим прогнозом при ранньому виявленні.',
    },
    mainIcon: 'cancer',
    actionIcon: 'hands',
    whatHappens: {
      bullets: [
        { fi: 'Alkaa usein rintatiehyestä tai -rauhasesta.', uk: 'Частіше розвивається з проток або часточок залози.' },
        { fi: 'Hoito: leikkaus, säde-, sytostaatti- ja hormonihoito.', uk: 'Лікування: операція, променева, хіміо- та гормонотерапія.' },
      ],
    },
    symptoms: [
      { icon: 'edema', label: { fi: 'Kyhmy rinnassa', uk: 'Ущільнення в грудях' } },
      { icon: 'skin', label: { fi: 'Ihon vetäytymä', uk: 'Зміна шкіри' } },
      { icon: 'bleeding', label: { fi: 'Nännierite / muutos', uk: 'Виділення із соска' } },
      { icon: 'joint', label: { fi: 'Kainalon patti', uk: 'Збільшений лімфовузол' } },
    ],
    nursingActions: [
      { fi: 'Kainaloimusuoliston leikkauksen jälkeen ehkäise lymfaturvotusta.', uk: 'Після видалення лімфовузлів бережи руку від набряків.' },
      { fi: 'ÄLÄ ota RR:ää tai verikokeita leikatun puolen kädestä!', uk: 'НЕ міряй АТ і НЕ бери кров з оперованої сторони!' },
      { fi: 'Tue kehonkuvaa, kuntoutusta ja hormonaalisen hoidon jaksamista.', uk: 'Підтримуй психологічно, реабілітацію і прийом терапії.' },
    ],
    alert: {
      fi: 'Leikatun käden punoitus, kuumotus ja äkillinen turvotus — epäile ruusua (erysipelas) tai tromboosia!',
      uk: 'Почервоніння, жар і різкий набряк руки — підозра на інфекцію або тромбоз!',
    },
  },
  {
    id: 'onc-suolistosyopa',
    number: 84,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'SUOLISTOSYÖPÄ', uk: 'КОЛОРЕКТАЛЬНИЙ РАК' },
    subtitle: {
      fi: 'Paksu- tai peräsuolen pahanlaatuinen kasvain.',
      uk: 'Злоякісна пухлина товстої або прямої кишки.',
    },
    mainIcon: 'intestine',
    actionIcon: 'clipboard',
    whatHappens: {
      bullets: [
        { fi: 'Kehittyy usein hitaasti polyypeistä.', uk: 'Часто розвивається повільно з поліпів.' },
        { fi: 'Seulonta löytää syövän varhain (piiloveri ulosteessa).', uk: 'Скринінг виявляє хворобу на ранніх стадіях.' },
      ],
    },
    symptoms: [
      { icon: 'bleeding', label: { fi: 'Veri ulosteessa', uk: 'Кров у калі' } },
      { icon: 'constipation', label: { fi: 'Muuttunut suolitoim.', uk: 'Зміна стільця' } },
      { icon: 'fatigue', label: { fi: 'Raudanpuuteanemia', uk: 'Анемія / слабкість' } },
      { icon: 'weight', label: { fi: 'Laihtuminen / kipu', uk: 'Схуднення / біль' } },
    ],
    nursingActions: [
      { fi: 'Valmistele potilas kolonoskopiaan (huolellinen tyhjennys!).', uk: 'Якісно готуй до колоноскопії (очищення кишківника).' },
      { fi: 'Leikkauksen jälkeen hoida haavaa, ravitsemusta ja mahdollista avannetta.', uk: 'Після операції: догляд за швом, харчуванням і стомою.' },
      { fi: 'Seuraa hemoglobiinia, kipua ja suolen käynnistymistä.', uk: 'Контролюй Hb, біль та відновлення перистальтики.' },
    ],
    alert: {
      fi: 'Täysi suolitukos, runsas verenvuoto tai kuume leikkauksen jälkeen (saumavuotoepäily)!',
      uk: 'Кишкова непрохідність, кровотеча або гарячка після операції (неспроможність швів)!',
    },
  },
  {
    id: 'onc-eturauhassyopa',
    number: 85,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'ETURAUHASSYÖPÄ', uk: 'РАК ПЕРЕДМІХУРОВОЇ ЗАЛОЗИ' },
    subtitle: {
      fi: 'Miesten yleisin syöpä; etenee usein hitaasti.',
      uk: 'Найчастіший рак у чоловіків, часто росте повільно.',
    },
    mainIcon: 'cancer',
    actionIcon: 'urination',
    whatHappens: {
      bullets: [
        { fi: 'Tutkitaan PSA-arvolla, tunnustelulla ja koepaloilla.', uk: 'Діагностується за PSA, оглядом і біопсією.' },
        { fi: 'Hoitona seuranta, leikkaus, säde- tai hormonihoito.', uk: 'Лікування: спостереження, операція, промені, гормони.' },
      ],
    },
    symptoms: [
      { icon: 'urination', label: { fi: 'Virtsaamisvaikeus', uk: 'Утруднений сечопуск' } },
      { icon: 'bleeding', label: { fi: 'Verivirtsaisuus', uk: 'Кров у сечі' } },
      { icon: 'pain', label: { fi: 'Luu- / selkäkipu (etäp.)', uk: 'Біль у кістках/спині' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Втома' } },
    ],
    nursingActions: [
      { fi: 'Seuraa virtsaamista, katetria ja jäännösvirtsaa.', uk: 'Контролюй діурез, катетер та залишкову сечу.' },
      { fi: 'Ohjaa lantionpohjan lihasten harjoitteluun pidätyskyvyn tueksi.', uk: 'Навчай вправам для тазового дна.' },
      { fi: 'Keskustele avoimesti seksuaalisuudesta ja hoidon haitoista.', uk: 'Делікатно підтримуй у темах якості життя і побічних дій.' },
    ],
    alert: {
      fi: 'Virtsaumpi tai uusi selkäkipu + alaraajaheikkous — epäile selkäydinkompressiota (kiireellinen)!',
      uk: 'Затримка сечі або новий біль у спині зі слабкістю ніг — підозра на компресію спинного мозку!',
    },
  },
  {
    id: 'onc-melanooma',
    number: 86,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'MELANOOMA', uk: 'МЕЛАНОМА' },
    subtitle: {
      fi: 'Ihon pigmenttisolujen vaarallinen syöpä.',
      uk: 'Агресивна злоякісна пухлина шкіри з меланоцитів.',
    },
    mainIcon: 'skin',
    actionIcon: 'eye',
    whatHappens: {
      bullets: [
        { fi: 'Tärkein riskitekijä on UV-säteily ja ihon palaminen.', uk: 'Головний фактор ризику — ультрафіолет та опіки шкіри.' },
        { fi: 'Varhainen kirurginen poisto parantaa valtaosan.', uk: 'Раннє видалення дає дуже високі шанси на одужання.' },
      ],
    },
    symptoms: [
      { icon: 'skin', label: { fi: 'ABCDE-muutos luomessa', uk: 'Зміна родимки (ABCDE)' } },
      { icon: 'rash', label: { fi: 'Monivärinen / epäsymm.', uk: 'Асиметрія / кольори' } },
      { icon: 'bleeding', label: { fi: 'Vuotava / kutiseva', uk: 'Кровоточить / свербить' } },
      { icon: 'edema', label: { fi: 'Imusolmukkeet ↑', uk: 'Збільшені лімфовузли' } },
    ],
    nursingActions: [
      { fi: 'Opeta ABCDE-sääntö: Asymmetria, Reuna, Väri, Koko > 6 mm, Muutos.', uk: 'Навчай правилу ABCDE для самоогляду родимок.' },
      { fi: 'Ohjaa tehokkaaseen aurinkosuojaukseen (SPF, vaatteet, varjo).', uk: 'Нагадуй про захист від сонця (SPF, одяг, тінь).' },
      { fi: 'Hoida leikkaushaava ja seuraa mahdollisia imusolmukemuutoksia.', uk: 'Доглядай за швом і контролюй стан лімфовузлів.' },
    ],
    alert: {
      fi: 'Nopeasti kasvava, tumma, haavautuva tai verta vuotava luomi — aina kiireellinen lääkärin arvio!',
      uk: 'Родимка, що швидко росте, темнішає або кровоточить — терміново до дерматолога!',
    },
  },
  {
    id: 'onc-aivokasvain',
    number: 87,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'AIVOKASVAIN', uk: 'ПУХЛИНА МОЗКУ' },
    subtitle: {
      fi: 'Kallonsisäinen hyvän- tai pahanlaatuinen kasvain.',
      uk: 'Первинне або метастатичне утворення головного мозку.',
    },
    mainIcon: 'brain',
    actionIcon: 'eye',
    whatHappens: {
      bullets: [
        { fi: 'Tilaa vievä massa nostaa kallonsisäistä painetta.', uk: 'Збільшується внутрішньочерепний тиск і набряк.' },
        { fi: 'Oireet riippuvat kasvaimen sijainnista aivoissa.', uk: 'Симптоми залежать від локалізації пухлини.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Aamupäänsärky', uk: 'Ранковий головний біль' } },
      { icon: 'seizure', label: { fi: 'Uusi kouristuskohtaus', uk: 'Вперше судоми' } },
      { icon: 'paralysis', label: { fi: 'Puoliero / puhehäiriö', uk: 'Слабкість / мовлення' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота / блювання' } },
    ],
    nursingActions: [
      { fi: 'Seuraa GCS:ää, pupilleja, päänsärkyä ja lihasvoimia.', uk: 'Контролюй ШКГ, зіниці, головний біль і силу кінцівок.' },
      { fi: 'Kortikosteroidi (deksametasoni) vähentää aivoturvotusta.', uk: 'Дексаметазон зменшує набряк мозку (контроль глюкози!).' },
      { fi: 'Huolehdi kouristusvalmiudesta ja rauhallisesta ympäristöstä.', uk: 'Забезпеч профілактику судом і тихий режим.' },
    ],
    alert: {
      fi: 'Äkillinen tajunnan lasku, pupilliero tai pitkittynyt kouristus — epäile aivopaineen nousua (ICP)!',
      uk: 'Раптове зниження свідомості, різні зіниці або судоми — загроза вклинення мозку!',
    },
  },
  {
    id: 'onc-haimasyopa',
    number: 88,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'HAIMASYÖPÄ', uk: 'РАК ПІДШЛУНКОВОЇ ЗАЛОЗИ' },
    subtitle: {
      fi: 'Usein myöhään todettava aggressiivinen syöpä.',
      uk: 'Агресивна пухлина, яку часто виявляють пізно.',
    },
    mainIcon: 'pancreas',
    actionIcon: 'pain',
    whatHappens: {
      bullets: [
        { fi: 'Kasvain pään alueella tukkii usein sappitiet.', uk: 'Пухлина головки залози перекриває жовчні протоки.' },
        { fi: 'Oireet ovat alkuun epämääräisiä; ennuste on vaativa.', uk: 'Ранні симптоми неспецифічні; важливий паліативний догляд.' },
      ],
    },
    symptoms: [
      { icon: 'eye', label: { fi: 'Kivuton keltaisuus', uk: 'Жовтяниця' } },
      { icon: 'weight', label: { fi: 'Voimakas laihtuminen', uk: 'Різке схуднення' } },
      { icon: 'pain', label: { fi: 'Ylävatsa- / selkäkipu', uk: 'Біль у животі / спині' } },
      { icon: 'nausea', label: { fi: 'Ruokahaluttomuus', uk: 'Втрата апетиту' } },
    ],
    nursingActions: [
      { fi: 'Toteuta tehokas ja säännöllinen kivunhoito.', uk: 'Забезпеч постійне ефективне знеболення.' },
      { fi: 'Tue ravitsemusta, entsyymikorvausta ja verensokeriseurantaa.', uk: 'Підтримуй харчування, ферменти та контроль цукру.' },
      { fi: 'Huomioi kutinan hoito ja varhainen palliatiivinen tuki.', uk: 'Зменшуй свербіж і залучай паліативну підтримку.' },
    ],
    alert: {
      fi: 'Korkea kuume keltaisuuspotilaalla (sappitietulehdus / kolangiitti) tai sietämätön kipu!',
      uk: 'Гарячка при жовтяниці (холангіт) або неконтрольований біль — терміново до лікаря!',
    },
  },
  {
    id: 'onc-maharuokatorvi',
    number: 89,
    categoryId: 'syopataudit',
    cardType: 'disease',
    title: { fi: 'MAHA- & RUOKATORVISYÖPÄ', uk: 'РАК ШЛУНКА І СТРАВОХОДУ' },
    subtitle: {
      fi: 'Yläruoansulatuskanavan pahanlaatuiset kasvaimet.',
      uk: 'Злоякісні пухлини верхніх відділів ШКТ.',
    },
    mainIcon: 'stomach',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Riskitekijöitä: tupakka, alkoholi, refluksi ja helikobakteeri.', uk: 'Фактори: куріння, алкоголь, рефлюкс, H. pylori.' },
        { fi: 'Vaikeuttaa nopeasti nielemistä ja ravinnonsaantia.', uk: 'Швидко порушує ковтання та спричиняє виснаження.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Nielemisvaikeus', uk: 'Дисфагія' } },
      { icon: 'weight', label: { fi: 'Laihtuminen', uk: 'Схуднення' } },
      { icon: 'nausea', label: { fi: 'Täyteys / oksentelu', uk: 'Нудота / швидке насич.' } },
      { icon: 'bleeding', label: { fi: 'Anemia / meleena', uk: 'Анемія / мелена' } },
    ],
    nursingActions: [
      { fi: 'Seuraa painoa, ravitsemusta ja nielemisen turvallisuutta.', uk: 'Контролюй вагу, харчування і безпечність ковтання.' },
      { fi: 'Ohjaa pieniä, energiapitoisia aterioita (pystyasento).', uk: 'Радь малі калорійні порції в положенні сидячи.' },
      { fi: 'Seuraa Hb:tä, kipua ja leikkauksen/stentin jälkeistä oloa.', uk: 'Стеж за Hb, болем і станом після операції/стента.' },
    ],
    alert: {
      fi: 'Verioksentelu, musta uloste, täydellinen nielemiseste tai aspiraatiopneumonia!',
      uk: 'Блювання кров’ю, мелена, повна непрохідність або аспірація — негайна допомога!',
    },
  },
  {
    id: 'hem-anemia',
    number: 90,
    categoryId: 'verisairaudet',
    cardType: 'disease',
    title: { fi: 'ANEMIA', uk: 'АНЕМІЯ' },
    subtitle: {
      fi: 'Alentunut veren hemoglobiiniarvo (Hb).',
      uk: 'Зниження рівня гемоглобіну та транспорту кисню.',
    },
    mainIcon: 'blood',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Naiset: Hb < 117 g/l; miehet: Hb < 134 g/l.', uk: 'Норма: жінки ≥ 117 г/л; чоловіки ≥ 134 г/л.' },
        { fi: 'Yleisimmät syyt: raudanpuute, vuoto, B12/folaatin puute, kroon. tauti.', uk: 'Причини: дефіцит заліза, крововтрата, дефіцит B12/фолатів.' },
      ],
    },
    symptoms: [
      { icon: 'fatigue', label: { fi: 'Väsymys / kalpeus', uk: 'Слабкість / блідість' } },
      { icon: 'dyspnea', label: { fi: 'Rasitusahdistus', uk: 'Задишка при русі' } },
      { icon: 'pulse', label: { fi: 'Nopea syke', uk: 'Тахікардія' } },
      { icon: 'dizziness', label: { fi: 'Huimaus', uk: 'Запаморочення' } },
    ],
    nursingActions: [
      { fi: 'Etsi aina anemian syy (esim. piilevä ruoansulatusvuoto).', uk: 'Завжди пам’ятай про пошук причини (прихована кровотеча!).' },
      { fi: 'Ohjaa rautalääkkeen ottoa (C-vitamiini edistää, maito/kahvi estää).', uk: 'Залізо запивати водою/вітаміном C, окремо від кави та молока.' },
      { fi: 'Seuraa Hb:tä, sykettä ja kaatumisriskiä (ortostatismi).', uk: 'Контролюй Hb, пульс і профілактику падінь.' },
    ],
    alert: {
      fi: 'Hb < 70–80 g/l, rintakipu, hengenahdistus levossa tai akuutti verenvuoto — harkitse verensiirtoa!',
      uk: 'Hb < 70–80 г/л, біль у грудях, задишка у спокої або кровотеча — негайний огляд лікаря!',
    },
  },
  {
    id: 'hem-leukemia',
    number: 91,
    categoryId: 'verisairaudet',
    cardType: 'disease',
    title: { fi: 'LEUKEMIA', uk: 'ЛЕЙКЕМІЯ' },
    subtitle: {
      fi: 'Veren valkosolujen pahanlaatuinen sairaus.',
      uk: 'Злоякісне захворювання крові та кісткового мозку.',
    },
    mainIcon: 'cells',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Epäkypsät valkosolut valtaavat luuytimen.', uk: 'Незрілі лейкоцити витісняють здорові клітини мозку.' },
        { fi: 'Punasolut, trombosyytit ja toimivat valkosolut vähenevät.', uk: 'Знижуються еритроцити, тромбоцити та імунітет.' },
      ],
    },
    symptoms: [
      { icon: 'fever', label: { fi: 'Toistuvat infektiot', uk: 'Часті інфекції' } },
      { icon: 'bleeding', label: { fi: 'Mustelmat / vuodot', uk: 'Синці / кровотечі' } },
      { icon: 'fatigue', label: { fi: 'Voimakas väsymys', uk: 'Сильна слабкість' } },
      { icon: 'pain', label: { fi: 'Luukivut / hikoilu', uk: 'Біль у кістках' } },
    ],
    nursingActions: [
      { fi: 'Suojaa potilas infektioilta (käsihygienia, suojaimet, suuhygienia).', uk: 'Суворо захищай від інфекцій (гігієна рук і рота).' },
      { fi: 'Tarkkaile vuotovaaraa (trombosyytit matalat): iho, ikenet, uloste.', uk: 'Оглядай на кровотечі та петехії при низьких тромбоцитах.' },
      { fi: 'Seuraa lämpöä, verenkuvaa ja nestetasapainoa tarkasti.', uk: 'Регулярно контролюй Т, аналізи крові та баланс рідини.' },
    ],
    alert: {
      fi: 'Kuume ≥ 38,0 °C, äkillinen päänsärky tai verenvuoto (trombosytopenia) — välitön lääkärin arvio!',
      uk: 'Гарячка ≥ 38,0 °C, раптовий головний біль або кровотеча — негайно до лікаря!',
    },
  },
  {
    id: 'hem-lymfooma',
    number: 92,
    categoryId: 'verisairaudet',
    cardType: 'disease',
    title: { fi: 'LYMFOOMA', uk: 'ЛІМФОМА' },
    subtitle: {
      fi: 'Imukudoskasvain (Hodgkin / non-Hodgkin).',
      uk: 'Злоякісна пухлина лімфатичної системи.',
    },
    mainIcon: 'cells',
    actionIcon: 'thermometer',
    whatHappens: {
      bullets: [
        { fi: 'Imusolut (lymfosyytit) lisääntyvät hallitsemattomasti.', uk: 'Лімфоцити безконтрольно розмножуються в лімфовузлах.' },
        { fi: 'Usein hyvä vaste yhdistelmähoitoon (sytostaatit/vasta-aine).', uk: 'Часто добре реагує на хіміо- та імунотерапію.' },
      ],
    },
    symptoms: [
      { icon: 'edema', label: { fi: 'Kivuton imusolmuke', uk: 'Збільшені лімфовузли' } },
      { icon: 'fever', label: { fi: 'B-oireet: kuume, hiki', uk: 'Гарячка / нічний піт' } },
      { icon: 'weight', label: { fi: 'Selittämätön laihtum.', uk: 'Схуднення > 10%' } },
      { icon: 'rash', label: { fi: 'Kutina / väsymys', uk: 'Свербіж / втома' } },
    ],
    nursingActions: [
      { fi: 'Seuraa B-oireita, ihon kuntoa ja infektioiden merkkejä.', uk: 'Контролюй B-симптоми, температуру та шкіру.' },
      { fi: 'Tue potilaan ravitsemusta ja psyykkistä jaksamista.', uk: 'Підтримуй харчування та емоційний стан.' },
      { fi: 'Huolehdi suun hoidosta ja sytostaattiturvallisuudesta.', uk: 'Дотримуйся гігієни рота і безпеки під час лікування.' },
    ],
    alert: {
      fi: 'Kuume neutropeniassa tai suuren kasvaimen aiheuttama hengitystie-/verisuonipuristus!',
      uk: 'Гарячка при нейтропенії або здавлення дихальних шляхів лімфовузлами!',
    },
  },
  {
    id: 'hem-myelooma',
    number: 93,
    categoryId: 'verisairaudet',
    cardType: 'disease',
    title: { fi: 'MULTIPPELI MYELOOMA', uk: 'МНОЖИННА МІЄЛОМА' },
    subtitle: {
      fi: 'Luuytimen plasmasolujen pahanlaatuinen sairaus.',
      uk: 'Злоякісна хвороба плазматичних клітин кісткового мозку.',
    },
    mainIcon: 'bone',
    actionIcon: 'water',
    whatHappens: {
      bullets: [
        { fi: 'CRAB-oireet: Kalsium↑, munuaiset (Renal), Anemia, Luuvauriot (Bone).', uk: 'Критерії CRAB: Кальцій↑, Нирки, Анемія, Кістки.' },
        { fi: 'Hauraat luut murtuvat helposti ja infektiot yleisiä.', uk: 'Кістки стають крихкими, часті інфекції.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Selkä- / luukipu', uk: 'Біль у спині/кістках' } },
      { icon: 'kidney', label: { fi: 'Munuaisongelmat', uk: 'Ураження нирок' } },
      { icon: 'fatigue', label: { fi: 'Anemia / väsymys', uk: 'Анемія / втома' } },
      { icon: 'thirst', label: { fi: 'Hyperkalsemia (jano)', uk: 'Високий кальцій' } },
    ],
    nursingActions: [
      { fi: 'Huolehdi runsaasta nesteytyksestä munuaisten suojaamiseksi.', uk: 'Забезпечуй достатнє пиття для захисту нирок.' },
      { fi: 'Käsittele potilasta varovasti (patologisen murtuman riski!).', uk: 'Обережно переміщуй пацієнта (ризик переломів!).' },
      { fi: 'Vältä NSAID-lääkkeitä ja seuraa kalsiumia, kreaa ja lämpöä.', uk: 'Уникай НПЗП, контролюй кальцій, креатинін і Т.' },
    ],
    alert: {
      fi: 'Kova selkäkipu + jalkojen heikkous, sekavuus (hyperkalsemia) tai neutropeeninen kuume!',
      uk: 'Сильний біль у спині + слабкість ніг, сплутаність (кальцій↑) або гарячка!',
    },
  },
  {
    id: 'hem-verensiirto',
    number: 94,
    categoryId: 'verisairaudet',
    cardType: 'core',
    title: { fi: 'VERENSIIRTO & KANTASOLUT', uk: 'ТРАНСФУЗІЯ КРОВІ' },
    subtitle: {
      fi: 'Verituotteen turvallinen antaminen ja reaktioiden seuranta.',
      uk: 'Безпечне переливання крові та моніторинг реакцій.',
    },
    mainIcon: 'iv-drip',
    actionIcon: 'thermometer',
    whatHappens: {
      heading: { fi: 'TURVALLISUUS', uk: 'БЕЗПЕКА' },
      bullets: [
        { fi: 'Kaksoistarkastus vuoteen vierellä: potilas, veriryhmä, pussi, voimassaolo.', uk: 'Подвійна перевірка біля ліжка: пацієнт, група, пакет, дата.' },
        { fi: 'Aloita hitaasti ja valvo potilasta ensimmäiset 15 min!', uk: 'Починай повільно і спостерігай перші 15 хв!' },
      ],
    },
    coreMetrics: [
      { icon: 'clock', label: { fi: 'Ennen siirtoa', uk: 'До трансфузії' }, value: { fi: 'RR, syke, lämpö, SpO₂', uk: 'АТ, пульс, Т, SpO₂' } },
      { icon: 'eye', label: { fi: 'Aloitus (15 min)', uk: 'Перші 15 хв' }, value: { fi: 'Hidas tiputus + valvonta', uk: 'Повільно + нагляд' } },
      { icon: 'thermometer', label: { fi: 'Uusi mittaus', uk: 'Повторний контроль' }, value: { fi: '15 min & lopuksi (+1 h)', uk: '15 хв і після заверш.' } },
      { icon: 'clock', label: { fi: 'Max siirtoaika', uk: 'Макс. час' }, value: { fi: 'Yleensä max 4 tuntia', uk: 'Зазвичай до 4 год' } },
    ],
    nursingActions: [
      { fi: 'Käytä aina verensiirtolaitetta (suodatin) ja erillistä kanyyliä.', uk: 'Використовуй систему з фільтром; не змішуй з ліками.' },
      { fi: 'Reaktioepäilyssä: PYSÄYTÄ siirto heti, pidä i.v.-yhteys auki NaCl:lla.', uk: 'При реакції: СТОП переливанню, промий фізрозчином!' },
      { fi: 'Tarkista potilastunniste ja säilytä pussi + letku tutkimuksiin.', uk: 'Збережи пакет і систему для лабораторного аналізу.' },
    ],
    alert: {
      fi: 'Kuume, horkka, nokkosihottuma, selkäkipu, hengenahdistus tai RR-lasku = KESKEYTÄ SIIRTO HETI!',
      uk: 'Гарячка, озноб, висип, біль у спині, задишка або падіння АТ = НЕГАЙНО ЗУПИНИ!',
    },
  },
];
