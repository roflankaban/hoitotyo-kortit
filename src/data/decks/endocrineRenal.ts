import { StudyCard } from '../../types/cards';

export const ENDOCRINE_RENAL_CARDS: StudyCard[] = [
  {
    id: 'endo-dm2',
    number: 41,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'TYYPIN 2 DIABETES', uk: 'ДІАБЕТ 2 ТИПУ' },
    subtitle: {
      fi: 'Aineenvaihduntasairaus, jossa verensokeri on koholla.',
      uk: 'Метаболічне захворювання з підвищеним рівнем глюкози.',
    },
    mainIcon: 'pancreas',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Insuliinin teho heikkenee (insuliiniresistenssi).', uk: 'Ефективність інсуліну знижується (інсулінорезистентність).' },
        { fi: 'Verensokeri nousee ja aineenvaihdunta häiriintyy.', uk: 'Підвищується цукор крові та порушується обмін речовин.' },
        { fi: 'Lisäsairauksien (sydän, munuaiset) riski kasvaa.', uk: 'Зростає ризик ураження серця, судин і нирок.' },
      ],
    },
    symptoms: [
      { icon: 'thirst', label: { fi: 'Lisääntynyt jano', uk: 'Сильна спрага' } },
      { icon: 'urination', label: { fi: 'Runsas virtsaaminen', uk: 'Часте сечовипускання' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Втома' } },
      { icon: 'wound', label: { fi: 'Hidas haavan paran.', uk: 'Повільне загоєння' } },
    ],
    nursingActions: [
      { fi: 'Seuraa verensokeria ja HbA1c-arvoja säännöllisesti.', uk: 'Регулярно контролюй глюкозу крові та HbA1c.' },
      { fi: 'Tue terveellistä ruokavaliota ja painonhallintaa.', uk: 'Підтримуй здорове харчування та контроль ваги.' },
      { fi: 'Ohjaa säännölliseen liikuntaan ja jalkojen hoitoon.', uk: 'Заохочуй фізичну активність і щоденний огляд стоп.' },
    ],
    alert: {
      fi: 'Hypoglykemia, vaikea hyperglykemia tai voinnin selvä muutos — mittaa verensokeri heti!',
      uk: 'Гіпоглікемія, тяжка гіперглікемія або різка зміна стану — негайно виміряй глюкозу!',
    },
  },
  {
    id: 'endo-dm1',
    number: 42,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'TYYPIN 1 DIABETES', uk: 'ДІАБЕТ 1 ТИПУ' },
    subtitle: {
      fi: 'Autoimmuunisairaus: insuliinin puutos.',
      uk: 'Автоімунна хвороба з абсолютним дефіцитом інсуліну.',
    },
    mainIcon: 'pancreas',
    actionIcon: 'syringe',
    whatHappens: {
      bullets: [
        { fi: 'Haiman beetasolut tuhoutuvat eivätkä tuota insuliinia.', uk: 'Бета-клітини підшлункової руйнуються, інсулін не виробляється.' },
        { fi: 'Potilas tarvitsee elinikäistä insuliinihoitoa.', uk: 'Пацієнт потребує пожиттєвої інсулінотерапії.' },
      ],
    },
    symptoms: [
      { icon: 'thirst', label: { fi: 'Kova jano', uk: 'Сильна спрага' } },
      { icon: 'urination', label: { fi: 'Polyuria', uk: 'Поліурія' } },
      { icon: 'weight', label: { fi: 'Nopea laihtuminen', uk: 'Швидке схуднення' } },
      { icon: 'fatigue', label: { fi: 'Väsymys / pahoinv.', uk: 'Втома / нудота' } },
    ],
    nursingActions: [
      { fi: 'Tue joustavaa perus- ja ateriainsuliinihoitoa.', uk: 'Підтримуй базальну та болюсну інсулінотерапію.' },
      { fi: 'Ohjaa glukoosisensorin/omamittarin ja HH-laskennan käyttöön.', uk: 'Навчай самоконтролю глюкози та підрахунку вуглеводів.' },
      { fi: 'Tarkista pistospaikat (lipohypertrofian ehkäisy).', uk: 'Чергуй місця ін’єкцій для профілактики ліпогіпертрофії.' },
    ],
    alert: {
      fi: 'Insuliinia ei saa koskaan keskeyttää kokonaan — korkea diabeettisen ketoasidoosin riski!',
      uk: 'Ніколи повністю не припиняй інсулін — високий ризик діабетичного кетоацидозу!',
    },
  },
  {
    id: 'endo-hypoglykemia',
    number: 43,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'HYPOGLYKEMIA', uk: 'ГІПОГЛІКЕМІЯ' },
    subtitle: {
      fi: 'Liian matala verensokeri (< 4,0 mmol/l).',
      uk: 'Небезпечно низький рівень цукру в крові (< 4,0 ммоль/л).',
    },
    mainIcon: 'blood',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Aivot eivät saa riittävästi glukoosia energianlähteeksi.', uk: 'Мозок не отримує достатньо глюкози для роботи.' },
        { fi: 'Syynä esim. liiallinen insuliini, niukka ruoka tai rasitus.', uk: 'Причини: зайвий інсулін, пропуск їжі, навантаження.' },
      ],
    },
    symptoms: [
      { icon: 'restless', label: { fi: 'Hikoilu / vapina', uk: 'Піт / тремор' } },
      { icon: 'pulse', label: { fi: 'Sydämentykytys', uk: 'Серцебиття' } },
      { icon: 'confusion', label: { fi: 'Sekavuus / ärtymys', uk: 'Сплутаність / дратівл.' } },
      { icon: 'dizziness', label: { fi: 'Tajunnan lasku', uk: 'Втрата свідомості' } },
    ],
    nursingActions: [
      { fi: 'Tajuissaan olevalle: 15–20 g nopeaa hiilihydraattia (mehu, glukoosi).', uk: 'При свідомості: 15–20 г швидких вуглеводів (сік, глюкоза).' },
      { fi: 'Mittaa verensokeri uudelleen 10–15 min kuluttua.', uk: 'Повторно виміряй глюкозу через 10–15 хв.' },
      { fi: 'Anna jatkohiilihydraattia (leipä), kun arvo on noussut.', uk: 'Після стабілізації дай повільні вуглеводи (хліб).' },
    ],
    alert: {
      fi: 'Tajuton potilas: ÄLÄ anna mitään suun kautta! Anna glukagonia i.m. tai glukoosia i.v. ja soita apua.',
      uk: 'Непритомному НІЧОГО в рот! Вводь глюкагон в/м або глюкозу в/в і викликай допомогу.',
    },
  },
  {
    id: 'endo-dka',
    number: 44,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'KETOASIDOOSI (DKA)', uk: 'КЕТОАЦИДОЗ (DKA)' },
    subtitle: {
      fi: 'Vakava hyperglykemia ja happomyrkytys.',
      uk: 'Тяжка гіперглікемія з накопиченням кетонів і ацидозом.',
    },
    mainIcon: 'pancreas',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Insuliinin puute pakottaa kehon polttamaan rasvaa → ketoaineet.', uk: 'Через брак інсуліну розщеплюються жири → кетони.' },
        { fi: 'Veri happamoituu ja potilas kuivuu nopeasti.', uk: 'Кров закислюється, виникає тяжке зневоднення.' },
      ],
    },
    symptoms: [
      { icon: 'thirst', label: { fi: 'Kova jano & kuivuma', uk: 'Спрага / сухість' } },
      { icon: 'dyspnea', label: { fi: 'Kussmaulin hengitys', uk: 'Дихання Куссмауля' } },
      { icon: 'nausea', label: { fi: 'Pahoinv. / vatsakipu', uk: 'Нудота / біль у животі' } },
      { icon: 'confusion', label: { fi: 'Asetonin haju / unelias', uk: 'Запах ацетону' } },
    ],
    nursingActions: [
      { fi: 'Mittaa glukoosi, ketoaineet (≥ 3 mmol/l vaarallinen) ja K+.', uk: 'Перевір глюкозу, кетони (≥ 3 небезпечно) і калій.' },
      { fi: 'Aloita runsas i.v.-nesteytys ja insuliinihoito määräyksellä.', uk: 'Проводь інтенсивну в/в регідратацію та інсулін за схемою.' },
      { fi: 'Seuraa kaliumtasoa, diureesia ja tajuntaa tiheästi.', uk: 'Часто контролюй калій, діурез та свідомість.' },
    ],
    alert: {
      fi: 'VS > 15–20 mmol/l, ketoaineet koholla, asetonin haju ja uneliaisuus — välitön päivystyshoito!',
      uk: 'Цукор > 15–20, кетони, запах ацетону і сонливість — негайна госпіталізація!',
    },
  },
  {
    id: 'endo-lisasairaudet',
    number: 45,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'DIABETEKSEN KOMPLIKAATIOT', uk: 'УСКЛАДНЕННЯ ДІАБЕТУ' },
    subtitle: {
      fi: 'Pitkäaikaisen hyperglykemian aiheuttamat elinvauriot.',
      uk: 'Ураження органів внаслідок хронічно високої глюкози.',
    },
    mainIcon: 'wound',
    actionIcon: 'eye',
    whatHappens: {
      bullets: [
        { fi: 'Vaurioittaa pieniä ja suuria verisuonia sekä hermoja.', uk: 'Пошкоджує дрібні та великі судини й периферичні нерви.' },
        { fi: 'Diabeettinen jalka, retinopatia, nefropatia, neuropatia.', uk: 'Діабетична стопа, ретино-, нефро- та нейропатія.' },
      ],
    },
    symptoms: [
      { icon: 'wound', label: { fi: 'Jalkahaavat', uk: 'Виразки стоп' } },
      { icon: 'eye', label: { fi: 'Näön heikkeneminen', uk: 'Погіршення зору' } },
      { icon: 'kidney', label: { fi: 'Munuaisvaurio', uk: 'Ураження нирок' } },
      { icon: 'dizziness', label: { fi: 'Tuntohäiriöt', uk: 'Оніміння стоп' } },
    ],
    nursingActions: [
      { fi: 'Tarkista jalat päivittäin (iho, välit, kynnet, tunto, pulssit).', uk: 'Щодня оглядай стопи, проміжки між пальцями і чутливість.' },
      { fi: 'Ohjaa säännöllisiin silmänpohja-, suu- ja virtsatutkimuksiin.', uk: 'Нагадуй про регулярні огляди очей, зубів і нирок.' },
      { fi: 'Pidä RR, kolesteroli ja HbA1c tavoitetasolla.', uk: 'Підтримуй цільові рівні АТ, ліпідів та HbA1c.' },
    ],
    alert: {
      fi: 'Punoittava, kuuma, turvonnut diabeetikon jalka tai haavainfektio — nopea arvio (amputaatioriski)!',
      uk: 'Почервоніла, гаряча, набрякла стопа або інфікована виразка — негайний огляд!',
    },
  },
  {
    id: 'endo-hypertyreoosi',
    number: 46,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'HYPERTYREOOSI', uk: 'ГІПЕРТИРЕОЗ' },
    subtitle: {
      fi: 'Kilpirauhasen liikatoiminta (liikaa tyroksiinia).',
      uk: 'Надмірна активність щитоподібної залози.',
    },
    mainIcon: 'thyroid',
    actionIcon: 'pulse',
    whatHappens: {
      bullets: [
        { fi: 'Aineenvaihdunta kiihtyy liikaa (TSH matala, T4-v korkea).', uk: 'Обмін речовин різко прискорюється (TSH низький, T4↑).' },
        { fi: 'Sydän kuormittuu ja rytmihäiriöriski (FA) kasvaa.', uk: 'Серце перевантажується, росте ризик фібриляції.' },
      ],
    },
    symptoms: [
      { icon: 'pulse', label: { fi: 'Tykytys / takykardia', uk: 'Тахікардія' } },
      { icon: 'weight', label: { fi: 'Laihtuminen', uk: 'Схуднення' } },
      { icon: 'restless', label: { fi: 'Vapina / hikoilu', uk: 'Тремор / пітливість' } },
      { icon: 'eye', label: { fi: 'Silmäoireet', uk: 'Очні симптоми' } },
    ],
    nursingActions: [
      { fi: 'Seuraa sykettä, rytmiä, RR:ää, painoa ja lämpöä.', uk: 'Контролюй пульс, ритм, АТ, вагу та температуру.' },
      { fi: 'Tue lääkehoitoa (tyreostaatit, beetasalpaaja).', uk: 'Підтримуй прийом тиреостатиків та бета-блокаторів.' },
      { fi: 'Luo viileä, rauhallinen ympäristö ja huolehdi ravinnosta.', uk: 'Забезпеч прохолодне середовище і достатнє харчування.' },
    ],
    alert: {
      fi: 'Tyreotoksinen kriisi: korkea kuume, äärimmäinen takykardia ja sekavuus — hengenvaarallinen tila!',
      uk: 'Тиреотоксичний криз: висока гарячка, тахікардія і сплутаність — загроза життю!',
    },
  },
  {
    id: 'endo-hypotyreoosi',
    number: 47,
    categoryId: 'umpieritys',
    cardType: 'disease',
    title: { fi: 'HYPOTYREOOSI', uk: 'ГІПОТИРЕОЗ' },
    subtitle: {
      fi: 'Kilpirauhasen vajaatoiminta (liian vähän tyroksiinia).',
      uk: 'Знижена функція щитоподібної залози.',
    },
    mainIcon: 'thyroid',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Aineenvaihdunta hidastuu (TSH korkea, T4-v matala).', uk: 'Обмін речовин сповільнюється (TSH високий, T4↓).' },
        { fi: 'Hoidetaan elinikäisellä levotyroksiinikorvaushoidolla.', uk: 'Лікується пожиттєвою замісною терапією левотироксином.' },
      ],
    },
    symptoms: [
      { icon: 'fatigue', label: { fi: 'Voimakas väsymys', uk: 'Сильна втома' } },
      { icon: 'thermometer', label: { fi: 'Paleleminen', uk: 'Мерзлякуватість' } },
      { icon: 'weight', label: { fi: 'Painonnousu', uk: 'Набір ваги' } },
      { icon: 'constipation', label: { fi: 'Ummetus / turvotus', uk: 'Закреп / набряки' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa ottamaan levotyroksiini aamulla tyhjään mahaan (vesi).', uk: 'Приймати левотироксин вранці натще, запивати водою.' },
      { fi: 'Erota rauta- ja kalsiumlääkkeet vähintään 4 h päähän.', uk: 'Відділяй залізо та кальцій щонайменше на 4 год.' },
      { fi: 'Seuraa vireystilaa, ihon kuivuutta, sykettä ja TSH-arvoja.', uk: 'Стеж за енергією, шкірою, пульсом і TSH.' },
    ],
    alert: {
      fi: 'Myksedeemakooma (harvinainen): vaikea hypotermia, hidas syke, uneliaisuus ja tajunnan lasku!',
      uk: 'Мікседематозна кома: тяжка гіпотермія, брадикардія, сонливість — екстрена допомога!',
    },
  },
  {
    id: 'renal-aki',
    number: 48,
    categoryId: 'munuaiset',
    cardType: 'disease',
    title: { fi: 'AKUUTTI MUNUAISVAURIO', uk: 'ГОСТРЕ УРАЖЕННЯ НИРОК (AKI)' },
    subtitle: {
      fi: 'Munuaisten toiminnan nopea heikkeneminen tunneissa–päivissä.',
      uk: 'Швидке погіршення функції нирок за години або дні.',
    },
    mainIcon: 'kidney',
    actionIcon: 'water',
    whatHappens: {
      bullets: [
        { fi: 'Syyt: kuivuminen/sokki (prerenaalinen), lääke/tulehdus, tukos.', uk: 'Причини: гіповолемія, нефротоксичні ліки, обструкція.' },
        { fi: 'Kreatiniini nousee ja virtsan määrä pienenee.', uk: 'Зростає креатинін і знижується виділення сечі.' },
      ],
    },
    symptoms: [
      { icon: 'urination', label: { fi: 'Virtsa ↓ (oliguria)', uk: 'Зменшення сечі' } },
      { icon: 'edema', label: { fi: 'Turvotukset', uk: 'Набряки' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'confusion', label: { fi: 'Väsymys / sekavuus', uk: 'Слабкість / сплут.' } },
    ],
    nursingActions: [
      { fi: 'Seuraa tarkkaa tuntidiureesia (tavoite ≥ 0,5 ml/kg/h).', uk: 'Точно рахуй погодинний діурез (ціль ≥ 0,5 мл/кг/год).' },
      { fi: 'Tarkista munuaishaitalliset lääkkeet (NSAID, ACE, varjoaine).', uk: 'Перевір нефротоксичні ліки (НПЗП, іАПФ) з лікарем.' },
      { fi: 'Seuraa kreatiniinia, kaliumia, happo-emästasapainoa ja painoa.', uk: 'Контролюй креатинін, калій, КЛР та вагу.' },
    ],
    alert: {
      fi: 'Hyperkalemia (rytmihäiriöriski), anuria tai keuhkopöhö — välitön lääkärin ja dialyysin arvio!',
      uk: 'Гіперкаліємія (ризик аритмії), анурія або набряк легень — негайний огляд лікаря!',
    },
  },
  {
    id: 'renal-ckd',
    number: 49,
    categoryId: 'munuaiset',
    cardType: 'disease',
    title: { fi: 'KROONINEN MUNUAISTAUTI', uk: 'ХРОНІЧНА ХВОРОБА НИРОК' },
    subtitle: {
      fi: 'Etenevä ja pysyvä munuaistoiminnan heikkeneminen (CKD).',
      uk: 'Поступове незворотне зниження функції нирок.',
    },
    mainIcon: 'kidney',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Yleisimmät syyt: diabetes ja korkea verenpaine.', uk: 'Найчастіші причини: діабет і гіпертензія.' },
        { fi: 'Kuona-aineet ja neste kertyvät, kehittyy anemiaa ja kutinaa.', uk: 'Накопичуються токсини і рідина, розвивається анемія.' },
      ],
    },
    symptoms: [
      { icon: 'fatigue', label: { fi: 'Väsymys (anemia)', uk: 'Втома (анемія)' } },
      { icon: 'edema', label: { fi: 'Turvotus', uk: 'Набряки' } },
      { icon: 'rash', label: { fi: 'Ihon kutina', uk: 'Свербіж шкіри' } },
      { icon: 'nausea', label: { fi: 'Ruokahaluttomuus', uk: 'Втрата апетиту' } },
    ],
    nursingActions: [
      { fi: 'Tue verenpaineen ja verensokerin tarkkaa hallintaa.', uk: 'Підтримуй суворий контроль АТ та глюкози.' },
      { fi: 'Ohjaa ravitsemuksessa (suola, fosfori, kalium, proteiini).', uk: 'Консультуй щодо дієти (сіль, калій, фосфор, білок).' },
      { fi: 'Varmista lääkkeiden annosten säätö eGFR:n mukaan.', uk: 'Контролюй корекцію доз ліків за рівнем eGFR.' },
    ],
    alert: {
      fi: 'Uremian oireet (sekavuus, kova pahoinvointi, hengenahdistus) tai korkea K+ — kiireellinen arvio!',
      uk: 'Ознаки уремії (сплутаність, блювання, задишка) або високий калій — терміново до лікаря!',
    },
  },
  {
    id: 'renal-dialyysi',
    number: 50,
    categoryId: 'munuaiset',
    cardType: 'disease',
    title: { fi: 'DIALYYSIPOTILAS', uk: 'ДІАЛІЗНИЙ ПАЦІЄНТ' },
    subtitle: {
      fi: 'Munuaiskorvaushoito: hemodialyysi (HD) tai PD.',
      uk: 'Замісна ниркова терапія: гемодіаліз або перитонеальний.',
    },
    mainIcon: 'iv-drip',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Poistaa kuona-aineet ja ylimääräisen nesteen koneellisesti.', uk: 'Очищує кров від токсинів та виводить зайву рідину.' },
        { fi: 'HD käyttää AV-fisteliä/katetria; PD vatsakalvoa.', uk: 'Гемодіаліз потребує AV-фістули/катетера; ПД — очеревини.' },
      ],
    },
    symptoms: [
      { icon: 'dizziness', label: { fi: 'RR-lasku / huimaus', uk: 'Падіння АТ' } },
      { icon: 'pain', label: { fi: 'Lihaskrampit', uk: 'Судоми м’язів' } },
      { icon: 'fatigue', label: { fi: 'Hoidon jälkeinen väsy', uk: 'Втома після процедури' } },
      { icon: 'fever', label: { fi: 'Infektioriski ↑', uk: 'Ризик інфекції ↑' } },
    ],
    nursingActions: [
      { fi: 'ÄLÄ mittaa RR:ää tai ota verikokeita AV-fistelikädestä!', uk: 'НЕ міряй АТ і НЕ бери кров із руки з AV-фістулою!' },
      { fi: 'Tunnustele fistelin värinä (thrill) ja suojaa infektioilta.', uk: 'Щодня перевіряй вібрацію (thrill) фістули та асептику.' },
      { fi: 'Seuraa kuivapainoa, nesterajoitusta ja elektrolyyttejä.', uk: 'Контролюй суху вагу, обмеження рідини і електроліти.' },
    ],
    alert: {
      fi: 'Fistelin värinän katoaminen (tukos), runsas vuoto tai PD-nesteen sameus (peritoniitti) — ilmoita HETI!',
      uk: 'Зникнення вібрації фістули (тромбоз), кровотеча або мутний розчин ПД — негайно до лікаря!',
    },
  },
];
