import { StudyCard } from '../../types/cards';

export const CALCULATION_CARDS: StudyCard[] = [
  {
    id: 'calc-tabletit',
    number: 109,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'PERUSANNOSLASKU (TBL)', uk: 'ДОЗУВАННЯ ТАБЛЕТОК' },
    subtitle: {
      fi: 'Montako tablettia annetaan määrättyä annosta varten?',
      uk: 'Скільки таблеток потрібно для призначеної дози?',
    },
    mainIcon: 'calculator',
    actionIcon: 'pill',
    whatHappens: {
      heading: { fi: 'PERIAATE', uk: 'ПРАВИЛО' },
      bullets: [
        { fi: 'Varmista aina, että yksiköt ovat samat (mg ja mg).', uk: 'Завжди переводь в однакові одиниці (мг і мг).' },
        { fi: 'Jaa tarvittava annos yhden tabletin vahvuudella.', uk: 'Поділи призначену дозу на дозу однієї таблетки.' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Potilaalle määrätään parasetamolia 1 g p.o. Saatavilla on 500 mg tabletteja. Montako tablettia annat?',
        uk: 'Пацієнту призначено 1 г парацетамолу. Є таблетки по 500 мг. Скільки таблеток дати?',
      },
      formula: 'n = D (tarvittava) / V (vahvuus)',
      steps: [
        { fi: 'Muunna yksiköt: 1 g = 1000 mg', uk: 'Переводимо: 1 г = 1000 мг' },
        { fi: 'Laske: 1000 mg / 500 mg = 2 tbl', uk: 'Обчислюємо: 1000 мг / 500 мг = 2 табл.' },
      ],
      answerDisplay: '2 tbl',
      numericAnswer: 2,
      unit: 'tbl',
      tolerance: 0.01,
    },
    nursingActions: [
      { fi: 'Tarkista jakouurre, jos vastaus on puolikas tabletti.', uk: 'Перевір риску на таблетці, якщо потрібна половинка.' },
      { fi: 'Tee järkevyysarvio: onko määrä kliinisesti looginen?', uk: 'Оціни здоровим глуздом, чи реалістична доза.' },
    ],
    alert: {
      fi: 'Yli 4 tablettia kerralla — pysähdy aina ja tarkista yksiköt sekä lääkemääräys uudelleen!',
      uk: 'Якщо вийшло > 4 таблеток за раз — зупинись і перевір одиниці (г проти мг)!',
    },
  },
  {
    id: 'calc-tilavuus',
    number: 110,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'LIUOKSEN TILAVUUS (ML)', uk: 'ОБ’ЄМ РОЗЧИНУ (МЛ)' },
    subtitle: {
      fi: 'Nestemäisen lääkkeen tai injektion tilavuuden laskeminen.',
      uk: 'Обчислення об’єму рідких ліків або ін’єкції.',
    },
    mainIcon: 'syringe',
    actionIcon: 'calculator',
    whatHappens: {
      heading: { fi: 'PERIAATE', uk: 'ПРАВИЛО' },
      bullets: [
        { fi: 'Tarkista vahvuus: kuinka monta mg on 1 millilitrassa (mg/ml).', uk: 'Дивись концентрацію: скільки мг міститься в 1 мл.' },
        { fi: 'V = Tarvittava annos (mg) / Vahvuus (mg/ml).', uk: 'V = Потрібна доза (мг) / Концентрація (мг/мл).' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Määräys: furosemidi 30 mg i.v. Ampullin vahvuus on 10 mg/ml. Montako ml vedät ruiskuun?',
        uk: 'Призначено фуросемід 30 мг в/в. Концентрація в ампулі 10 мг/мл. Скільки мл набрати?',
      },
      formula: 'V (ml) = Annos (mg) / Vahvuus (mg/ml)',
      steps: [
        { fi: 'Annos = 30 mg, vahvuus = 10 mg/ml', uk: 'Доза = 30 мг, концентрація = 10 мг/мл' },
        { fi: 'V = 30 / 10 = 3 ml', uk: 'V = 30 / 10 = 3 мл' },
      ],
      answerDisplay: '3 ml',
      numericAnswer: 3,
      unit: 'ml',
      tolerance: 0.01,
    },
    nursingActions: [
      { fi: 'Käytä oikean kokoista ruiskua tarkkaa mittausta varten.', uk: 'Використовуй шприц відповідного об’єму для точності.' },
      { fi: 'Pyöristä vain turvallisen tarkkuuden rajoissa ohjeen mukaan.', uk: 'Не округляй грубо сильнодіючі препарати.' },
    ],
    alert: {
      fi: 'Tarkista aina onko ampullissa ilmoitettu vahvuus mg/ml vai kokonaismäärä koko ampullissa!',
      uk: 'Перевіряй, чи вказано на ампулі мг/мл чи загальна доза на весь об’єм ампули!',
    },
  },
  {
    id: 'calc-paino',
    number: 111,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'PAINONMUKAINEN ANNOS', uk: 'ДОЗА ЗА ВАГОЮ (МГ/КГ)' },
    subtitle: {
      fi: 'Lääkeannoksen laskeminen potilaan painon perusteella.',
      uk: 'Розрахунок дози на кілограм маси тіла.',
    },
    mainIcon: 'weight',
    actionIcon: 'calculator',
    whatHappens: {
      heading: { fi: 'PERIAATE', uk: 'ПРАВИЛО' },
      bullets: [
        { fi: 'Kerro yksittäinen annos (mg/kg) potilaan painolla (kg).', uk: 'Помнож дозу (мг/кг) на вагу пацієнта (кг).' },
        { fi: 'Huomioi onko määräys kerta-annos vai vuorokausiannos!', uk: 'Перевір: це разова доза чи добова (треба ділити?)!' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Lapsi painaa 20 kg. Parasetamolin kerta-annos on 15 mg/kg. Montako mg annat kerralla?',
        uk: 'Дитина важить 20 кг. Разова доза парацетамолу — 15 мг/кг. Скільки мг дати за раз?',
      },
      formula: 'D = Paino (kg) × Annos (mg/kg)',
      steps: [
        { fi: '20 kg × 15 mg/kg = 300 mg', uk: '20 кг × 15 мг/кг = 300 мг' },
        { fi: 'Tarkista enimmäisannos (ei ylitetä).', uk: 'Звір із максимально допустимою дозою.' },
      ],
      answerDisplay: '300 mg',
      numericAnswer: 300,
      unit: 'mg',
      tolerance: 0.5,
    },
    nursingActions: [
      { fi: 'Käytä ajantasaista mitattua painoa, ei arvausta.', uk: 'Використовуй актуальну виміряну вагу пацієнта.' },
      { fi: 'Tarkista aina lastenlääkkeiden maksimiannos aikuisen rajaan asti.', uk: 'Ніколи не перевищуй максимальну дорослу дозу.' },
    ],
    alert: {
      fi: 'Kerta-annos vs. vuorokausiannos — klassinen virhe! Lue määräys aina sanasta sanaan.',
      uk: 'Плутанина між разовою і добовою дозою — найчастіша помилка!',
    },
  },
  {
    id: 'calc-infuusio',
    number: 112,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'INFUUSIONOPEUS (ML/H)', uk: 'ШВИДКІСТЬ ІНФУЗІЇ (МЛ/ГОД)' },
    subtitle: {
      fi: 'Infuusiopumpun nopeuden säätäminen.',
      uk: 'Налаштування швидкості інфузійного насоса.',
    },
    mainIcon: 'iv-drip',
    actionIcon: 'clock',
    whatHappens: {
      heading: { fi: 'PERIAATE', uk: 'ПРАВИЛО' },
      bullets: [
        { fi: 'Jaa kokonaistilavuus (ml) infuusioajalla tunteina (h).', uk: 'Поділи загальний об’єм (мл) на час у годинах.' },
        { fi: 'Jos aika on minuutteina, jaa se ensin luvulla 60.', uk: 'Якщо час у хвилинах — спершу поділи на 60.' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Potilaalle tiputetaan 1000 ml Ringer-liuosta 8 tunnin aikana. Mikä on pumpun nopeus (ml/h)?',
        uk: 'Потрібно ввести 1000 мл розчину Рінгера за 8 годин. Яку швидкість (мл/год) встановити?',
      },
      formula: 'Nopeus (ml/h) = Tilavuus (ml) / Aika (h)',
      steps: [
        { fi: 'Tilavuus = 1000 ml, Aika = 8 h', uk: 'Об’єм = 1000 мл, Час = 8 год' },
        { fi: '1000 / 8 = 125 ml/h', uk: '1000 / 8 = 125 мл/год' },
      ],
      answerDisplay: '125 ml/h',
      numericAnswer: 125,
      unit: 'ml/h',
      tolerance: 0.5,
    },
    nursingActions: [
      { fi: 'Tarkista potilaan sydän- ja munuaisstatus nesteytystä antaessa.', uk: 'Враховуй серцеву та ниркову недостатність.' },
      { fi: 'Tarkista kanyyli ja infuusiopumpun hälytysrajat.', uk: 'Перевір катетер та налаштування насоса.' },
    ],
    alert: {
      fi: 'Ylinesteytys voi aiheuttaa keuhkopöhön — seuraa hengitystä ja SpO₂:ta infuusion aikana!',
      uk: 'Перевантаження рідиною веде до набряку легень — контролюй дихання і SpO₂!',
    },
  },
  {
    id: 'calc-tippa',
    number: 113,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'TIPPANOPEUS (GTT/MIN)', uk: 'ШВИДКІСТЬ КРАПЕЛЬ (КРАП/ХВ)' },
    subtitle: {
      fi: 'Manuaalisen infuusion tippanopeuden laskeminen.',
      uk: 'Розрахунок швидкості крапельниці без насоса.',
    },
    mainIcon: 'iv-drip',
    actionIcon: 'water',
    whatHappens: {
      heading: { fi: 'PERIAATE', uk: 'ПРАВИЛО' },
      bullets: [
        { fi: 'Tavallinen kirkas neste (normaalisetti): 20 tippaa = 1 ml.', uk: 'Стандартна система: 20 крапель = 1 мл.' },
        { fi: 'Pyöristä lopullinen tippanopeus kokonaisluvuksi.', uk: 'Округли результат до цілого числа крапель.' },
      ],
    },
    calculation: {
      problem: {
        fi: '500 ml NaCl 0,9 % tiputetaan 4 tunnissa (20 tippaa/ml). Montako tippaa minuutissa?',
        uk: '500 мл фізрозчину вводять за 4 години (20 крап/мл). Скільки крапель за хвилину?',
      },
      formula: 'gtt/min = (V ml × tippakerroin) / Aika (min)',
      steps: [
        { fi: 'Aika: 4 h × 60 = 240 min', uk: 'Час: 4 год × 60 = 240 хв' },
        { fi: 'Tipat yht.: 500 × 20 = 10 000 tippaa', uk: 'Всього крапель: 500 × 20 = 10 000' },
        { fi: '10 000 / 240 = 41,67 → 42 tippaa/min', uk: '10 000 / 240 = 41,67 → 42 крап/хв' },
      ],
      answerDisplay: '42 gtt/min',
      numericAnswer: 42,
      unit: 'gtt/min',
      tolerance: 1,
    },
    nursingActions: [
      { fi: 'Laske tipat kellon kanssa 15 s (×4) tai koko 60 s ajan.', uk: 'Рахуй краплі за секундоміром протягом 15 с (×4) або 60 с.' },
      { fi: 'Muista: verensiirtosetillä kerroin voi olla erilainen (usein 15–20)!', uk: 'Перевіряй краплинний коефіцієнт на упаковці системи!' },
    ],
    alert: {
      fi: 'Tarkista pussin korkeus ja kanyylin asento — asennonmuutos muuttaa manuaalista tippanopeutta!',
      uk: 'Зміна положення руки змінює швидкість крапельниці — контролюй регулярно!',
    },
  },
  {
    id: 'calc-prosentti',
    number: 114,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'PROSENTTILIUOKSET (%)', uk: 'ВІДСОТКОВІ РОЗЧИНИ (%)' },
    subtitle: {
      fi: 'Prosenttiluvun muuttaminen vahvuudeksi mg/ml.',
      uk: 'Переведення відсотків (%) у мг/мл.',
    },
    mainIcon: 'calculator',
    actionIcon: 'iv-drip',
    whatHappens: {
      heading: { fi: 'MUISTISÄÄNTÖ', uk: 'ПРАВИЛО ПАМ’ЯТІ' },
      bullets: [
        { fi: '1 % liuos = 1 g / 100 ml = 10 mg / ml.', uk: '1 % розчин = 1 г / 100 мл = 10 мг / мл.' },
        { fi: 'Kerro prosenttiluku kymmenellä → saat mg/ml!', uk: 'Помнож % на 10 → отримаєш мг/мл!' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Montako mg vaikuttavaa ainetta on 1 millilitrassa 2 % lidokaiiniliuosta?',
        uk: 'Скільки мг діючої речовини в 1 мл 2 % розчину лідокаїну?',
      },
      formula: '1 % = 10 mg/ml  →  % × 10 = mg/ml',
      steps: [
        { fi: '2 % = 2 g / 100 ml = 2000 mg / 100 ml', uk: '2 % = 2 г / 100 мл = 2000 мг / 100 мл' },
        { fi: '2 × 10 = 20 mg/ml', uk: '2 × 10 = 20 мг/мл' },
      ],
      answerDisplay: '20 mg/ml',
      numericAnswer: 20,
      unit: 'mg/ml',
      tolerance: 0.1,
    },
    nursingActions: [
      { fi: 'Harjoittele pikalasku: 0,9 % NaCl = 9 mg/ml, 5 % glukoosi = 50 mg/ml.', uk: 'Запам’ятай: 0,9 % NaCl = 9 мг/мл, 5 % глюкоза = 50 мг/мл.' },
      { fi: 'Tarkista aina ampullin etiketti ennen laskua.', uk: 'Завжди перевіряй етикетку перед розрахунком.' },
    ],
    alert: {
      fi: 'Pilkun siirtyminen 10× virheeksi on hengenvaarallista (esim. 1 % vs 10 % lidokaiini)!',
      uk: 'Помилка в 10 разів смертельно небезпечна — завжди перевіряй кому!',
    },
  },
  {
    id: 'calc-yksikot',
    number: 115,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'YKSIKKÖMUUNNOKSET', uk: 'ПЕРЕВЕДЕННЯ ОДИНИЦЬ' },
    subtitle: {
      fi: 'Grammat (g), milligrammat (mg) ja mikrogrammat (µg / mikrog).',
      uk: 'Переведення г → мг → мкг без помилок.',
    },
    mainIcon: 'calculator',
    actionIcon: 'pill',
    whatHappens: {
      heading: { fi: 'MUUNNOSKERROIN 1000', uk: 'МНОЖНИК 1000' },
      bullets: [
        { fi: '1 g = 1000 mg   |   1 mg = 1000 µg', uk: '1 г = 1000 мг   |   1 мг = 1000 мкг' },
        { fi: 'Suuremmasta pienempään: × 1000; pienemmästä suurempaan: ÷ 1000.', uk: 'Більші → менші: ×1000; менші → більші: ÷1000.' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Potilaalle määrätään levotyroksiinia 0,15 mg. Montako mikrogrammaa (µg) se on?',
        uk: 'Призначено левотироксин 0,15 мг. Скільки це мікрограмів (мкг)?',
      },
      formula: 'µg = mg × 1000',
      steps: [
        { fi: '0,15 × 1000 = 150 µg', uk: '0,15 × 1000 = 150 мкг' },
        { fi: 'Pilkkua siirretään 3 paikkaa oikealle.', uk: 'Кома зсувається на 3 знаки праворуч.' },
      ],
      answerDisplay: '150 µg',
      numericAnswer: 150,
      unit: 'µg',
      tolerance: 0.5,
    },
    nursingActions: [
      { fi: 'Kirjoita "mikrog" tai "µg" selkeästi — älä sekoita mg:aan!', uk: 'Чітко розрізняй «мкг» та «мг»!' },
      { fi: 'Tarkista 1000× mittaluokan järkevyys joka kerta.', uk: 'Завжди перевіряй порядок величини результату.' },
    ],
    alert: {
      fi: 'mg vs. µg -sekaannus johtaa 1000-kertaiseen yliannostukseen — kaksoistarkasta aina!',
      uk: 'Плутанина мг і мкг дає передозування у 1000 разів — завжди перевіряй двічі!',
    },
  },
  {
    id: 'calc-insuliini-hh',
    number: 116,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'INSULIINI & HIILIHYDRAATIT', uk: 'ІНСУЛІН І ВУГЛЕВОДИ' },
    subtitle: {
      fi: 'Ateriainsuliinin annoksen laskeminen hiilihydraattisuhteella.',
      uk: 'Розрахунок болюсного інсуліну на вуглеводи.',
    },
    mainIcon: 'syringe',
    actionIcon: 'apple',
    whatHappens: {
      heading: { fi: 'PERIAATE', uk: 'ПРАВИЛО' },
      bullets: [
        { fi: 'Insuliini–hiilihydraattisuhde (esim. 1 ky / 10 g HH) on yksilöllinen.', uk: 'Коефіцієнт (напр. 1 ОД / 10 г вуглеводів) індивідуальний.' },
        { fi: 'Lisää tarvittaessa korjausinsuliini, jos VS on korkea.', uk: 'За потреби додається корекційна доза при високому цукрі.' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Suhde on 1 ky / 10 g HH. Potilas syö 60 g hiilihydraattia (verensokeri tavoitteessa). Montako ky pikainsuliinia?',
        uk: 'Співвідношення: 1 ОД на 10 г вуглеводів. Їжа містить 60 г вуглеводів (цукор у нормі). Скільки ОД інсуліну?',
      },
      formula: 'Ateriainsuliini = HH (g) / Suhde (g/ky)',
      steps: [
        { fi: '60 g / 10 g/ky = 6 ky', uk: '60 г / 10 г = 6 ОД' },
        { fi: 'Tarkista että kyseessä on pikainsuliini!', uk: 'Перевір, що це ультракороткий інсулін!' },
      ],
      answerDisplay: '6 ky',
      numericAnswer: 6,
      unit: 'ky',
      tolerance: 0.1,
    },
    nursingActions: [
      { fi: 'Varmista, että potilas todella aikoo syödä lasketun aterian.', uk: 'Переконайся, що пацієнт дійсно з’їсть цю порцію.' },
      { fi: 'Kirjaa annetut yksiköt ("ky", ei lyhennettä "U" sekaannuksen vuoksi).', uk: 'Чітко документуй дозу в одиницях (ОД / ky).' },
    ],
    alert: {
      fi: 'Korkean riskin lääke! Kaksoistarkista laskelma ja kynän asteikko ennen pistosta.',
      uk: 'Подвійна перевірка розрахунку та шкали шприц-ручки перед ін’єкцією!',
    },
  },
  {
    id: 'calc-diureesi',
    number: 117,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'DIUREESI (ML/KG/H)', uk: 'ДІУРЕЗ (МЛ/КГ/ГОД)' },
    subtitle: {
      fi: 'Riittävän virtsanerityksen arviointi painon perusteella.',
      uk: 'Оцінка достатності виділення сечі за вагою.',
    },
    mainIcon: 'urination',
    actionIcon: 'kidney',
    whatHappens: {
      heading: { fi: 'TAVOITEARVO', uk: 'ЦІЛЬОВЕ ЗНАЧЕННЯ' },
      bullets: [
        { fi: 'Aikuisen normaali minimidiureesi: ≥ 0,5 ml/kg/h.', uk: 'Мінімальна норма дорослого: ≥ 0,5 мл/кг/год.' },
        { fi: 'Lapsilla tavoite on korkeampi (≥ 1 ml/kg/h).', uk: 'У дітей ціль вища (≥ 1 мл/кг/год).' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Potilas painaa 80 kg. Mikä on hänen vähimmäistuntidiureesinsa (ml/h) tavoitteella 0,5 ml/kg/h?',
        uk: 'Пацієнт важить 80 кг. Який мінімальний погодинний діурез (мл/год) при нормі 0,5 мл/кг/год?',
      },
      formula: 'Diureesi (ml/h) = Paino (kg) × 0,5 ml/kg/h',
      steps: [
        { fi: '80 × 0,5 = 40 ml/h', uk: '80 × 0,5 = 40 мл/год' },
        { fi: 'Alle 40 ml/h useana tuntina → ilmoita lääkärille.', uk: 'Менше 40 мл/год кілька годин → повідом лікаря.' },
      ],
      answerDisplay: '40 ml/h',
      numericAnswer: 40,
      unit: 'ml/h',
      tolerance: 0.5,
    },
    nursingActions: [
      { fi: 'Mittaa virtsamäärä tarkasti katetrin tuntikerääjästä.', uk: 'Точно вимірюй діурез у градуйованому сечоприймачі.' },
      { fi: 'Jos virtsaa ei tule, tarkista ensin ettei katetri ole tukossa/mutkalla!', uk: 'Якщо немає сечі — спершу перевір прохідність катетера!' },
    ],
    alert: {
      fi: 'Oliguria (< 0,5 ml/kg/h) on varhainen merkki sokista, kuivumisesta tai akuutista munuaisvauriosta!',
      uk: 'Олігурія (< 0,5 мл/кг/год) — рання ознака шоку, гіповолемії або AKI!',
    },
  },
  {
    id: 'calc-laimennos',
    number: 118,
    categoryId: 'laskuesimerkki',
    cardType: 'calculation',
    title: { fi: 'LAIMENNOSLASKU (C₁V₁=C₂V₂)', uk: 'РОЗВЕДЕННЯ (C₁V₁ = C₂V₂)' },
    subtitle: {
      fi: 'Kantaliuoksen laimentaminen haluttuun pitoisuuteen.',
      uk: 'Приготування потрібної концентрації з маточного розчину.',
    },
    mainIcon: 'calculator',
    actionIcon: 'syringe',
    whatHappens: {
      heading: { fi: 'KAAVA', uk: 'ФОРМУЛА' },
      bullets: [
        { fi: 'C₁V₁ = C₂V₂  →  V₁ = (C₂ × V₂) / C₁.', uk: 'C₁V₁ = C₂V₂  →  V₁ = (C₂ × V₂) / C₁.' },
        { fi: 'Lisättävän laimennusnesteen määrä = V₂ − V₁.', uk: 'Кількість розчинника = V₂ − V₁.' },
      ],
    },
    calculation: {
      problem: {
        fi: 'Tarvitset 10 ml 1 mg/ml liuosta. Saatavilla on 10 mg/ml kantaliuosta. Montako ml kantaliuosta (V₁) otat?',
        uk: 'Потрібно 10 мл розчину 1 мг/мл. Є концентрат 10 мг/мл. Скільки мл концентрату (V₁) взяти?',
      },
      formula: 'V₁ = (C₂ × V₂) / C₁',
      steps: [
        { fi: 'V₁ = (1 × 10) / 10 = 1 ml kantaliuosta', uk: 'V₁ = (1 × 10) / 10 = 1 мл концентрату' },
        { fi: 'Lisää 9 ml NaCl 0,9 % → yht. 10 ml (1 mg/ml).', uk: 'Додай 9 мл NaCl 0,9 % → разом 10 мл (1 мг/мл).' },
      ],
      answerDisplay: '1 ml',
      numericAnswer: 1,
      unit: 'ml',
      tolerance: 0.05,
    },
    nursingActions: [
      { fi: 'Merkitse ruiskuun heti lääkkeen nimi, lopullinen vahvuus ja aika!', uk: 'Одразу підпиши шприц: назва, кінцева доза/мл, час!' },
      { fi: 'Käytä vain suositeltua laimennusnestettä (NaCl 0,9 % tai Gluk 5 %).', uk: 'Використовуй лише сумісний розчинник за інструкцією.' },
    ],
    alert: {
      fi: 'Merkitsemätön ruisku = vakava potilasturvallisuusriski! Älä koskaan anna tuntematonta liuosta.',
      uk: 'Непідписаний шприц = критична помилка безпеки! Ніколи не вводь невідомий розчин.',
    },
  },
];
