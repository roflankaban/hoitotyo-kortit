import { StudyCard } from '../../types/cards';

export const CARDIOVASCULAR_CARDS: StudyCard[] = [
  {
    id: 'cv-vajaatoiminta',
    number: 16,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'SYDÄMEN VAJAATOIMINTA', uk: 'СЕРЦЕВА НЕДОСТАТНІСТЬ' },
    subtitle: {
      fi: 'Sydämen kyky pumpata verta heikentyy.',
      uk: 'Здатність серця перекачувати кров знижується.',
    },
    mainIcon: 'heart',
    actionIcon: 'clipboard',
    whatHappens: {
      bullets: [
        { fi: 'Verenkierto on heikentynyt.', uk: 'Кровообіг погіршений.' },
        { fi: 'Elimistöön ja keuhkoihin kertyy nestettä.', uk: 'В організмі та легенях накопичується рідина.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'edema', label: { fi: 'Turvotus', uk: 'Набряки' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Втома' } },
      { icon: 'weight', label: { fi: 'Painon nousu', uk: 'Набір ваги' } },
    ],
    nursingActions: [
      { fi: 'Arvioi hengitystä ja yleisvointia (ritinät).', uk: 'Оцінюй дихання та загальний стан (хрипи).' },
      { fi: 'Seuraa nestetasapainoa ja päivittäistä painoa.', uk: 'Контролюй рідинний баланс і щоденну вагу.' },
      { fi: 'Ohjaa suolarajoituksessa ja nesterajoituksessa.', uk: 'Консультуй щодо обмеження солі та рідини.' },
      { fi: 'Tue lääkehoidon toteutumista (diureetit, ACE, beeta).', uk: 'Підтримуй регулярний прийом ліків.' },
    ],
    alert: {
      fi: 'Äkillinen hengenahdistus (keuhkopöhö), rintakipu tai voinnin selvä huononeminen!',
      uk: 'Раптова задишка (набряк легень), біль у грудях або різке погіршення стану!',
    },
  },
  {
    id: 'cv-hypertensio',
    number: 17,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'KOHONNUT VERENPAINE', uk: 'АРТЕРІАЛЬНА ГІПЕРТЕНЗІЯ' },
    subtitle: {
      fi: 'Pitkäaikaisesti koholla oleva valtimopaine (≥ 140/90 mmHg).',
      uk: 'Стійке підвищення артеріального тиску (≥ 140/90 мм рт. ст.).',
    },
    mainIcon: 'bp-cuff',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Kuormittaa jatkuvasti sydäntä, aivoja ja munuaisia.', uk: 'Постійно перевантажує серце, мозок та нирки.' },
        { fi: 'Usein oireeton, mutta lisää AVH- ja infarktiriskiä.', uk: 'Часто безсимптомна, але підвищує ризик інсульту й інфаркту.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Päänsärky', uk: 'Головний біль' } },
      { icon: 'dizziness', label: { fi: 'Huimaus', uk: 'Запаморочення' } },
      { icon: 'eye', label: { fi: 'Näköhäiriöt', uk: 'Порушення зору' } },
      { icon: 'pulse', label: { fi: 'Tykyttely', uk: 'Серцебиття' } },
    ],
    nursingActions: [
      { fi: 'Mittaa RR 5 min levon jälkeen oikean kokoisella mansetilla.', uk: 'Вимірюй АТ після 5 хв спокою правильною манжетою.' },
      { fi: 'Ohjaa suolan vähentämiseen, liikuntaan ja painonhallintaan.', uk: 'Навчай зменшувати сіль, рухатись і контролювати вагу.' },
      { fi: 'Tue säännöllistä kotiseurantaa ja lääkehoitoa.', uk: 'Підтримуй щоденний контроль АТ вдома та прийом ліків.' },
    ],
    alert: {
      fi: 'Hypertensiivinen kriisi: RR > 180/120 mmHg + rintakipu, hengenahdistus tai neurologiset oireet!',
      uk: 'Гіпертензивний криз: АТ > 180/120 + біль у грудях, задишка або неврологічні симптоми!',
    },
  },
  {
    id: 'cv-dyslipidemia',
    number: 18,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'DYSLIPIDEMIA', uk: 'ДИСЛІПІДЕМІЯ' },
    subtitle: {
      fi: 'Veren rasva-aineenvaihdunnan häiriö (korkea LDL).',
      uk: 'Порушення ліпідного обміну в крові (високий LDL).',
    },
    mainIcon: 'blood',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'LDL-kolesteroli kertyy valtimoiden seinämiin (plakki).', uk: 'Холестерин LDL відкладається у стінках артерій.' },
        { fi: 'Edistää ateroskleroosia ja ahtauttaa suonia.', uk: 'Спричиняє атеросклероз і звуження судин.' },
      ],
    },
    symptoms: [
      { icon: 'shield', label: { fi: 'Usein oireeton', uk: 'Часто без симптомів' } },
      { icon: 'heart', label: { fi: 'Sydänriski ↑', uk: 'Ризик для серця ↑' } },
      { icon: 'brain', label: { fi: 'AVH-riski ↑', uk: 'Ризик інсульту ↑' } },
      { icon: 'weight', label: { fi: 'Vyötärölihavuus', uk: 'Зайва вага' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa pehmeiden rasvojen, kuidun ja kasvisten lisäämiseen.', uk: 'Рекомендуй корисні жири, клітковину та овочі.' },
      { fi: 'Tue säännöllistä liikuntaa ja tupakoinnin lopettamista.', uk: 'Заохочуй фізичну активність та відмову від куріння.' },
      { fi: 'Varmista statiinilääkityksen ja labrojen seuranta.', uk: 'Контролюй прийом статинів та аналізи ліпідів.' },
    ],
    alert: {
      fi: 'Dyslipidemiaan liittyvä uusi rintakipu tai halvausoire — arvioi akuutti valtimotapahtuma heti!',
      uk: 'Новий біль у грудях або ознаки інсульту — негайно виключи гостру судинну подію!',
    },
  },
  {
    id: 'cv-sepelvaltimotauti',
    number: 19,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'SEPELVALTIMOTAUTI', uk: 'ІХС (ІШЕМІЧНА ХВОРОБА)' },
    subtitle: {
      fi: 'Sydänlihaksen verisuonten ahtautuminen.',
      uk: 'Звуження коронарних артерій серця.',
    },
    mainIcon: 'heart',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Plakit kaventavat sepelvaltimoita ja vähentävät hapensaantia.', uk: 'Бляшки звужують артерії, зменшуючи приплив кисню.' },
        { fi: 'Rasituksessa syntyy rintakipua (angina pectoris).', uk: 'При навантаженні виникає стенокардія.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Puristava rintakipu', uk: 'Стискаючий біль' } },
      { icon: 'dyspnea', label: { fi: 'Rasitusahdistus', uk: 'Задишка при ходьбі' } },
      { icon: 'fatigue', label: { fi: 'Uupuminen', uk: 'Швидка втома' } },
      { icon: 'nausea', label: { fi: 'Kylmä hiki / etova', uk: 'Холодний піт' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa nitrosuihkeen oikea käyttö (istuen, 1–2 suihketta).', uk: 'Навчи користуватися нітроспреєм (сидячи).' },
      { fi: 'Ota EKG rintakivun aikana ja sen jälkeen.', uk: 'Зніми ЕКГ під час болю та після нього.' },
      { fi: 'Kartoita riskitekijät ja tue omahoitoa (ASA, statiini).', uk: 'Підтримуй прийом ASA, статинів і зміну способу життя.' },
    ],
    alert: {
      fi: 'Rintakipu levossa tai yli 15 min nitron jälkeen — soita 112 ja epäile sydäninfarktia!',
      uk: 'Біль у спокої або триває > 15 хв після нітрогліцерину — підозра на інфаркт!',
    },
  },
  {
    id: 'cv-infarkti',
    number: 20,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'SYDÄNINFARKTI (ACS)', uk: 'ІНФАРКТ МІОКАРДА' },
    subtitle: {
      fi: 'Sepelvaltimon äkillinen tukos ja sydänlihasvaurio.',
      uk: 'Гостра оклюзія коронарної артерії та некроз міокарда.',
    },
    mainIcon: 'heart-ecg',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Verihyytymä tukkii sepelvaltimon.', uk: 'Тромб повністю або частково перекриває артерію.' },
        { fi: 'Sydänlihas jää ilman happea ja alkaa vaurioitua.', uk: 'Серцевий м’яз страждає від ішемії та відмирає.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Kova rintakipu', uk: 'Сильний біль' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi / hiki', uk: 'Нудота / пітливість' } },
      { icon: 'dizziness', label: { fi: 'Säteily käteen/leukaan', uk: 'Іррадіація в руку' } },
    ],
    nursingActions: [
      { fi: 'Aseta puoli-istuvaan asentoon, rauhoita ja ota EKG heti.', uk: 'Надай напівсидячого положення і негайно зніми ЕКГ.' },
      { fi: 'Anna pureskeltava ASA 250–500 mg (ellei allergiaa).', uk: 'Дай розжувати ASA 250–500 мг (якщо немає алергії).' },
      { fi: 'Avaa i.v.-yhteys, anna nitro/kipulääke ja O₂ jos SpO₂ < 90–94 %.', uk: 'Встанови в/в доступ, знеболення, O₂ при низькій SpO₂.' },
      { fi: 'Kytke defibrillaattorimonitori kammiorytmihäiriön varalta.', uk: 'Підключи монітор/дефібрилятор для контролю ритму.' },
    ],
    alert: {
      fi: 'Aika on sydänlihasta! ST-nousuinfarkti vaatii välittömän pallolaajennuksen (PCI) — varaudu elvytykseen.',
      uk: 'Час — це міокард! При STEMI потрібне негайне стентування (PCI). Будь готовий до СЛР.',
    },
  },
  {
    id: 'cv-elvytys',
    number: 21,
    categoryId: 'verenkierto',
    cardType: 'core',
    title: { fi: 'ELVYTYS (30:2)', uk: 'СЛР / РЕАНІМАЦІЯ (30:2)' },
    subtitle: {
      fi: 'Elottoman potilaan peruselvytys (PPE).',
      uk: 'Базова серцево-легенева реанімація при зупинці серця.',
    },
    mainIcon: 'heart-ecg',
    actionIcon: 'clock',
    whatHappens: {
      heading: { fi: 'MERKIT', uk: 'ОЗНАКИ' },
      bullets: [
        { fi: 'Potilas ei reagoi eikä hengitä normaalisti (max 10 s arvio).', uk: 'Не реагує і не дихає нормально (перевірка до 10 с).' },
        { fi: 'Painelu ylläpitää verenkiertoa aivoihin ja sydämeen.', uk: 'Компресії підтримують кровотік до мозку та серця.' },
      ],
    },
    coreMetrics: [
      { icon: 'heart', label: { fi: 'Suhde', uk: 'Співвідношення' }, value: { fi: '30 painelua : 2 puhallusta', uk: '30 натискань : 2 вдихи' } },
      { icon: 'pulse', label: { fi: 'Taajuus', uk: 'Частота' }, value: { fi: '100–120 /min', uk: '100–120 /хв' } },
      { icon: 'weight', label: { fi: 'Syvyys', uk: 'Глибина' }, value: { fi: '5–6 cm (aikuinen)', uk: '5–6 см (дорослий)' } },
      { icon: 'alert', label: { fi: 'Defibrillaattori (AED)', uk: 'Дефібрилятор (AED)' }, value: { fi: 'Heti kun saatavilla', uk: 'Якомога швидше' } },
    ],
    nursingActions: [
      { fi: 'Tee hätäilmoitus (112 / MET) ja aloita painelut heti.', uk: 'Виклич 112 / реанімаційну бригаду і почни компресії.' },
      { fi: 'Paina keskeltä rintalastaa ja anna rintakehän palautua.', uk: 'Тисни по центру грудини, давай грудній клітці розправитись.' },
      { fi: 'Vaihda painelija 2 min välein ja noudata AED:n ohjeita.', uk: 'Змінюй виконавця кожні 2 хв, слухай підказки AED.' },
    ],
    alert: {
      fi: 'Älä koske potilaaseen rytmin analysoinnin ja iskun aikana! Minimoi painelutauot.',
      uk: 'Не торкайся пацієнта під час аналізу ритму та розряду! Мінімізуй паузи між компресіями.',
    },
  },
  {
    id: 'cv-eteisvarina',
    number: 22,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'ETEISVÄRINÄ (FA)', uk: 'ФІБРИЛЯЦІЯ ПЕРЕДСЕРДЬ' },
    subtitle: {
      fi: 'Yleisin nopea ja epäsäännöllinen rytmihäiriö.',
      uk: 'Найчастіша нерегулярна аритмія серця.',
    },
    mainIcon: 'heart-ecg',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Eteiset värisevät hallitsemattomasti ilman P-aaltoa EKG:ssä.', uk: 'Передсердя хаотично скорочуються, зубець P відсутній.' },
        { fi: 'Verihyytymän ja aivoinfarktin riski kasvaa merkittävästi.', uk: 'Значно зростає ризик тромбозу та інсульту.' },
      ],
    },
    symptoms: [
      { icon: 'pulse', label: { fi: 'Epätasainen syke', uk: 'Нерівний пульс' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'dizziness', label: { fi: 'Huimaus', uk: 'Запаморочення' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Слабкість' } },
    ],
    nursingActions: [
      { fi: 'Tunnustele syke ja ota 12-kytkentäinen EKG.', uk: 'Пропальпуй пульс та запиши 12-канальну ЕКГ.' },
      { fi: 'Varmista antikoagulaatiohoidon toteutus (varfariini/NOAC).', uk: 'Контролюй прийом антикоагулянтів для профілактики інсульту.' },
      { fi: 'Seuraa RR:ää, sykettä ja mahdollista rytminsiirron valmistelua.', uk: 'Стеж за АТ, ЧСС та підготовкою до кардіоверсії.' },
    ],
    alert: {
      fi: 'Nopea FA + rintakipu, matala RR, tajunnan lasku tai halvausoire — välitön lääkärin arvio!',
      uk: 'Швидка ФП + біль у грудях, низький АТ або ознаки інсульту — терміново до лікаря!',
    },
  },
  {
    id: 'cv-hitaat-rytmi',
    number: 23,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'HITAAT RYTMIHÄIRIÖT', uk: 'БРАДИАРИТМІЇ' },
    subtitle: {
      fi: 'Bradykardia (< 50–60/min) ja AV-katkokset.',
      uk: 'Сповільнений серцевий ритм та AV-блокади.',
    },
    mainIcon: 'pulse',
    actionIcon: 'heart-ecg',
    whatHappens: {
      bullets: [
        { fi: 'Sähköimpulssin synty tai johtuminen sydämessä hidastuu.', uk: 'Уповільнюється генерація або проведення імпульсу.' },
        { fi: 'Aivojen verenkierto voi vähentyä äkillisesti.', uk: 'Кровопостачання мозку може раптово знизитися.' },
      ],
    },
    symptoms: [
      { icon: 'dizziness', label: { fi: 'Huimaus / pyörtyily', uk: 'Непритомність' } },
      { icon: 'fatigue', label: { fi: 'Voimakas väsymys', uk: 'Сильна слабкість' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'confusion', label: { fi: 'Sekavuus', uk: 'Сплутаність' } },
    ],
    nursingActions: [
      { fi: 'Tarkista lääkelista (beetasalpaajat, digoksiini, Ca-salpaajat).', uk: 'Перевір ліки, що знижують пульс (бета-блокатори).' },
      { fi: 'Ota EKG, seuraa RR ja aseta potilas lepoon.', uk: 'Запиши ЕКГ, контролюй АТ та забезпеч спокій.' },
      { fi: 'Ohjaa pysyvän tahdistimen seurantaan ja suojaukseen.', uk: 'Навчай догляду та контролю при наявності кардіостимулятора.' },
    ],
    alert: {
      fi: 'Syke < 40/min, RR laskee, pyörtyminen tai III asteen AV-katkos — varaudu atropiiniin/tahdistukseen!',
      uk: 'Пульс < 40/хв, гіпотензія, непритомність або повна AV-блокада — негайна допомога!',
    },
  },
  {
    id: 'cv-kammiorytmi',
    number: 24,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'VT / VF -RYTMIHÄIRIÖT', uk: 'ШЛУНОЧКОВІ АРИТМІЇ' },
    subtitle: {
      fi: 'Kammiotakykardia (VT) ja kammiovärinä (VF).',
      uk: 'Шлуночкова тахікардія (VT) та фібриляція (VF).',
    },
    mainIcon: 'heart-ecg',
    actionIcon: 'alert',
    whatHappens: {
      bullets: [
        { fi: 'Kammiot supistuvat hallitsemattomasti tai värisevät.', uk: 'Шлуночки скорочуються хаотично або тремтять.' },
        { fi: 'VF johtaa sydänpysähdykseen sekunneissa.', uk: 'VF призводить до зупинки кровообігу за секунди.' },
      ],
    },
    symptoms: [
      { icon: 'pulse', label: { fi: 'Syke > 150 / ei tunnu', uk: 'Пульс відсутній / >150' } },
      { icon: 'dizziness', label: { fi: 'Tajunnan menetys', uk: 'Втрата свідомості' } },
      { icon: 'pain', label: { fi: 'Rintakipu', uk: 'Біль у грудях' } },
      { icon: 'dyspnea', label: { fi: 'Ei normaalia hengitystä', uk: 'Агональне дихання' } },
    ],
    nursingActions: [
      { fi: 'Tarkista heti tajunta ja normaali hengitys.', uk: 'Негайно перевір свідомість та наявність дихання.' },
      { fi: 'Elottomalla aloita paineluelvytys ja defibrilloi heti.', uk: 'При зупинці почни СЛР та виконай дефібриляцію.' },
      { fi: 'Seuraa kalium- ja magnesiumarvoja sydänpotilaalla.', uk: 'Контролюй рівень калію та магнію в крові.' },
    ],
    alert: {
      fi: 'Iskettävä rytmi (VF ja sykkeetön VT): välitön defibrillaatio on ainoa henkeä pelastava hoito!',
      uk: 'Дефібриляційний ритм (VF / VT без пульсу): негайний розряд AED рятує життя!',
    },
  },
  {
    id: 'cv-lappaviat',
    number: 25,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'SYDÄMEN LÄPPÄVIAT', uk: 'ВАДИ КЛАПАНІВ СЕРЦЯ' },
    subtitle: {
      fi: 'Läpän ahtauma (stenoosi) tai vuoto (insuffisienssi).',
      uk: 'Стеноз або недостатність серцевих клапанів.',
    },
    mainIcon: 'heart',
    actionIcon: 'stethoscope',
    whatHappens: {
      bullets: [
        { fi: 'Verenvirtaus sydämessä häiriintyy ja työmäärä kasvaa.', uk: 'Порушується кровотік, зростає навантаження на серце.' },
        { fi: 'Voi johtaa vähitellen sydämen vajaatoimintaan.', uk: 'Поступово призводить до серцевої недостатності.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'fatigue', label: { fi: 'Rasitusväsymys', uk: 'Втома при навантаженні' } },
      { icon: 'dizziness', label: { fi: 'Huimaus', uk: 'Запаморочення' } },
      { icon: 'edema', label: { fi: 'Turvotukset', uk: 'Набряки' } },
    ],
    nursingActions: [
      { fi: 'Seuraa sivuääniä, hengitystä, sykettä ja turvotuksia.', uk: 'Стеж за шумами, диханням, пульсом і набряками.' },
      { fi: 'Tekoläppäpotilaalla varmista INR/antikoagulaatio.', uk: 'При механічному клапані контролюй INR і антикоагулянти.' },
      { fi: 'Muistuta hyvästä suuhygieniasta (endokardiittisuoja).', uk: 'Нагадуй про гігієну рота для профілактики ендокардиту.' },
    ],
    alert: {
      fi: 'Äkillinen pyörtyminen, rintakipu tai uusi kuume läppäpotilaalla — sulje pois endokardiitti!',
      uk: 'Раптова непритомність, біль у грудях або нова гарячка — виключи ендокардит!',
    },
  },
  {
    id: 'cv-kardiomyopatia',
    number: 26,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'KARDIO-MYOPATIAT', uk: 'КАРДІОМІОПАТІЇ' },
    subtitle: {
      fi: 'Sydänlihassairaudet (dilatoiva, hypertrofinen, restriktiivinen).',
      uk: 'Ураження міокарда (дилатаційна, гіпертрофічна, рестриктивна).',
    },
    mainIcon: 'heart',
    actionIcon: 'heart-ecg',
    whatHappens: {
      bullets: [
        { fi: 'Sydänlihas laajenee, paksunee tai jäykistyy.', uk: 'Серцевий м’яз розширюється, потовщується або стає жорстким.' },
        { fi: 'Pumppausteho heikkenee ja rytmihäiriöriski kasvaa.', uk: 'Знижується насосна функція і росте ризик аритмій.' },
      ],
    },
    symptoms: [
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'pulse', label: { fi: 'Rytmihäiriöt', uk: 'Аритмії' } },
      { icon: 'edema', label: { fi: 'Turvotus', uk: 'Набряки' } },
      { icon: 'dizziness', label: { fi: 'Pyörtyminen', uk: 'Непритомність' } },
    ],
    nursingActions: [
      { fi: 'Seuraa nestetasapainoa, painoa ja EKG-muutoksia.', uk: 'Контролюй баланс рідини, вагу та ЕКГ.' },
      { fi: 'Tue potilasta lääkehoidossa ja raskaan rasituksen välttämisessä.', uk: 'Підтримуй лікування та уникання надмірних навантажень.' },
      { fi: 'Ohjaa alkoholin välttämiseen ja perheen neuvontaan.', uk: 'Радь уникати алкоголю; пам’ятай про спадковість.' },
    ],
    alert: {
      fi: 'Selittämätön pyörtyminen tai rintakipu — korkea äkillisen kammiorytmihäiriön riski!',
      uk: 'Незрозуміла непритомність або біль у грудях — високий ризик раптової аритмії!',
    },
  },
  {
    id: 'cv-myoperikardiitti',
    number: 27,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'MYO- & PERIKARDIITTI', uk: 'МІО- ТА ПЕРИКАРДИТ' },
    subtitle: {
      fi: 'Sydänlihaksen tai sydänpussin tulehdus.',
      uk: 'Запалення серцевого м’яза або навколосерцевої сумки.',
    },
    mainIcon: 'heart',
    actionIcon: 'thermometer',
    whatHappens: {
      bullets: [
        { fi: 'Usein virusinfektion jälkitauti (esim. flunssan jälkeen).', uk: 'Часто ускладнення після вірусної інфекції.' },
        { fi: 'Sydänpussiin voi kertyä nestettä (tamponaatio).', uk: 'У перикарді може накопичуватись рідина (тампонада).' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Pistävä rintakipu', uk: 'Колючий біль у грудях' } },
      { icon: 'fever', label: { fi: 'Kuume / infektio', uk: 'Гарячка' } },
      { icon: 'pulse', label: { fi: 'Nopea syke', uk: 'Тахікардія' } },
      { icon: 'fatigue', label: { fi: 'Väsymys', uk: 'Слабкість' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa ehdottomaan liikuntakieltoon tulehduksen ajaksi.', uk: 'Суворо забороняй фізичні навантаження під час хвороби.' },
      { fi: 'Seuraa EKG:tä, troponiinia, CRP:tä ja RR:ää.', uk: 'Контролюй ЕКГ, тропонін, CRP та АТ.' },
      { fi: 'Eteentyöntöasento helpottaa usein perikardiittikipua.', uk: 'Нахил тулуба вперед часто полегшує біль при перикардиті.' },
    ],
    alert: {
      fi: 'Matala RR, vaimeat sydänäänet ja täydet kaulalaskimot — epäile sydämen tamponaatiota!',
      uk: 'Низький АТ, глухі тони серця, набухлі шийні вени — підозра на тампонаду серця!',
    },
  },
  {
    id: 'cv-endokardiitti',
    number: 28,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'ENDOKARDIITTI', uk: 'ІНФЕКЦІЙНИЙ ЕНДОКАРДИТ' },
    subtitle: {
      fi: 'Sydämen sisäkalvon ja läppien bakteeri-infektio.',
      uk: 'Бактеріальне запалення ендокарда і клапанів серця.',
    },
    mainIcon: 'heart',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Bakteeri kiinnittyy läppään ja muodostaa kasvillisuutta.', uk: 'Бактерія осідає на клапані та руйнує його.' },
        { fi: 'Osia voi irrota verenkiertoon (emboliariski).', uk: 'Фрагменти можуть відриватися і викликати емболію.' },
      ],
    },
    symptoms: [
      { icon: 'fever', label: { fi: 'Sitkeä kuume', uk: 'Тривала гарячка' } },
      { icon: 'fatigue', label: { fi: 'Horkka / väsymys', uk: 'Озноб / слабкість' } },
      { icon: 'rash', label: { fi: 'Petekiat iholla', uk: 'Петехії на шкірі' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
    ],
    nursingActions: [
      { fi: 'Ota veriviljelyt ennen pitkäaikaista i.v.-antibioottihoitoa.', uk: 'Візьми посіви крові до старту в/в антибіотиків.' },
      { fi: 'Seuraa kuumetta, CRP:tä ja uusia neurologisia oireita.', uk: 'Стеж за температурою, CRP і неврологічними змінами.' },
      { fi: 'Muistuta hyvästä suuhygieniasta ja hammastarkastuksista.', uk: 'Наголошуй на гігієні зубів та профілактиці інфекцій.' },
    ],
    alert: {
      fi: 'Uusi halvausoire, näön menetys tai äkillinen hengenahdistus — embolian tai läppärepeämän riski!',
      uk: 'Нова слабкість кінцівки, втрата зору або задишка — ризик емболії чи розриву клапана!',
    },
  },
  {
    id: 'cv-ke-slt',
    number: 29,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'KEUHKOEMBOLIA & SLT', uk: 'ТЕЛА ТА ТРОМБОЗ ГЛИБОКИХ ВЕН' },
    subtitle: {
      fi: 'Syvä laskimotukos (SLT) ja sen kulkeutuminen keuhkoihin (KE).',
      uk: 'Тромбоз глибоких вен (ТГВ) і емболія легеневої артерії.',
    },
    mainIcon: 'lungs',
    actionIcon: 'syringe',
    whatHappens: {
      bullets: [
        { fi: 'Hyytymä syntyy usein alaraajan syvään laskimoon.', uk: 'Тромб найчастіше формується в глибоких венах ніг.' },
        { fi: 'Keuhkoembolia tukkii keuhkovaltimon ja estää hapetusta.', uk: 'ТЕЛА перекриває легеневу артерію і порушує газообмін.' },
      ],
    },
    symptoms: [
      { icon: 'edema', label: { fi: 'Toispuoleinen turvotus', uk: 'Набряк однієї ноги' } },
      { icon: 'pain', label: { fi: 'Pohje-/rintakipu', uk: 'Біль у гомілці/грудях' } },
      { icon: 'dyspnea', label: { fi: 'Äkillinen hengenahd.', uk: 'Раптова задишка' } },
      { icon: 'pulse', label: { fi: 'Nopea syke', uk: 'Тахікардія' } },
    ],
    nursingActions: [
      { fi: 'Mittaa molempien pohkeiden ympärys ja tarkista punoitus/lämpö.', uk: 'Виміряй окружність обох гомілок, оціни колір і тепло.' },
      { fi: 'Anna antikoagulaatio (hepariini/NOAC) täsmällisesti.', uk: 'Точно вводь антикоагулянти за призначенням.' },
      { fi: 'Ehkäise immobilisaatiota: varhainen liikkeellelähtö & tukisukat.', uk: 'Запобігай застою: рання мобілізація та компресія.' },
    ],
    alert: {
      fi: 'Äkillinen hengenahdistus, rintakipu, veriyskä tai sokki — hengenvaarallinen keuhkoembolia!',
      uk: 'Раптова задишка, біль у грудях, кровохаркання або шок — життєзагрозлива ТЕЛА!',
    },
  },
  {
    id: 'cv-aso',
    number: 30,
    categoryId: 'verenkierto',
    cardType: 'disease',
    title: { fi: 'ASO-TAUTI', uk: 'ОБЛІТЕРУЮЧИЙ АТЕРОСКЛЕРОЗ' },
    subtitle: {
      fi: 'Alaraajojen tukkiva valtimotauti (katkokävely).',
      uk: 'Атеросклеротичне звуження артерій нижніх кінцівок.',
    },
    mainIcon: 'edema',
    actionIcon: 'bandage',
    whatHappens: {
      bullets: [
        { fi: 'Valtimot ahtautuvat ja jalan verenkierto heikkenee.', uk: 'Артерії звужуються, погіршується кровопостачання стоп.' },
        { fi: 'Vaikeassa iskemiassa tulee leposärkyä ja haavaumia.', uk: 'При критичній ішемії виникає біль у спокої та виразки.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Katkokävelykipu', uk: 'Біль при ходьбі' } },
      { icon: 'thermometer', label: { fi: 'Kylmä / kalpea jalka', uk: 'Холодна бліда стопа' } },
      { icon: 'pulse', label: { fi: 'Heikot pulssit', uk: 'Слабкий пульс на стопі' } },
      { icon: 'wound', label: { fi: 'Paranematon haava', uk: 'Незагойна виразка' } },
    ],
    nursingActions: [
      { fi: 'Palpoi jalkaterän pulssit (ADP, ATP) ja mittaa ABI.', uk: 'Пальпуй пульс на стопі та контролюй індекс ABI.' },
      { fi: 'Älä purista iskemiajalkaa tiukalla tukisidoksella!', uk: 'Не накладай тугий компресійний бинт при ішемії!' },
      { fi: 'Ohjaa tupakoinnin lopetukseen, kävelyyn ja jalkojen hoitoon.', uk: 'Рекомендуй відмову від куріння, ходьбу та догляд за стопами.' },
    ],
    alert: {
      fi: 'Äkillinen 6P-iskemia (kalpea, kylmä, kivulias, tunnoton, pulssiton jalka) — välitön kirurgian arvio!',
      uk: 'Гостра ішемія (бліда, холодна, болюча, без пульсу) — негайно до судинного хірурга!',
    },
  },
];
