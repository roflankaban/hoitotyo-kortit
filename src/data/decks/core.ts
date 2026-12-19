import { StudyCard } from '../../types/cards';

export const CORE_CARDS: StudyCard[] = [
  {
    id: 'core-elintoiminnot',
    number: 1,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'ELINTOIMINNOT', uk: 'ЖИТТЄВІ ПОКАЗНИКИ' },
    subtitle: {
      fi: 'Keskeiset vitaalitoiminnot ja niiden raja-arvot.',
      uk: 'Основні вітальні функції та їхні нормальні межі.',
    },
    mainIcon: 'stethoscope',
    actionIcon: 'clipboard',
    whatHappens: {
      heading: { fi: 'MIKSI SEURATAAN?', uk: 'ЧОМУ КОНТРОЛЮЮТЬ?' },
      bullets: [
        { fi: 'Paljastaa potilaan tilan muutokset ajoissa.', uk: 'Вчасно виявляють погіршення стану пацієнта.' },
        { fi: 'Ohjaa hoidon kiireellisyyttä ja NEWS-pisteytystä.', uk: 'Визначають терміновість допомоги та бали NEWS.' },
      ],
    },
    coreMetrics: [
      { icon: 'pulse', label: { fi: 'Syke', uk: 'Пульс' }, value: { fi: '60–100 /min', uk: '60–100 /хв' } },
      { icon: 'lungs', label: { fi: 'Hengitystaajuus', uk: 'Частота дихання' }, value: { fi: '12–20 /min', uk: '12–20 /хв' } },
      { icon: 'oximeter', label: { fi: 'Happisaturaatio', uk: 'Сатурація SpO₂' }, value: { fi: '95–100 %', uk: '95–100 %' } },
      { icon: 'bp-cuff', label: { fi: 'Verenpaine', uk: 'Артеріальний тиск' }, value: { fi: '120/80 mmHg', uk: '120/80 мм рт. ст.' } },
      { icon: 'thermometer', label: { fi: 'Lämpötila', uk: 'Температура' }, value: { fi: '36,5–37,5 °C', uk: '36,5–37,5 °C' } },
    ],
    nursingActions: [
      { fi: 'Mittaa arvot rauhallisessa tilassa oikein.', uk: 'Вимірюй показники у спокої та за методикою.' },
      { fi: 'Vertaa potilaan omiin perustasoihin.', uk: 'Порівнюй із базовими значеннями пацієнта.' },
      { fi: 'Kirjaa tulokset selkeästi potilaskertomukseen.', uk: 'Чітко фіксуй результати у документації.' },
    ],
    alert: {
      fi: 'Poikkeavat arvot, äkillinen muutos tai alentunut yleistila — arvioi kokonaisuus heti!',
      uk: 'Відхилення від норми, раптова зміна або погіршення стану — оціни пацієнта негайно!',
    },
  },
  {
    id: 'core-cabcde',
    number: 2,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'cABCDE-ARVIOINTI', uk: 'ОЦІНКА cABCDE' },
    subtitle: {
      fi: 'Järjestelmällinen toimintamalli peruselintoimintojen arviointiin.',
      uk: 'Систематичний алгоритм оцінки життєвих функцій.',
    },
    mainIcon: 'clipboard',
    actionIcon: 'shield',
    whatHappens: {
      heading: { fi: 'TOIMINTAPERIAATE', uk: 'ПРИНЦИП ДІЇ' },
      bullets: [
        { fi: 'Hoida hengenvaarallinen löydös ennen seuraavaan vaiheeseen siirtymistä.', uk: 'Усувай загрозу життю перед переходом до наступного кроку.' },
        { fi: 'Sopii akuuttiin ja päivittäiseen potilaan arviointiin.', uk: 'Застосовується у невідкладних ситуаціях та щоденному догляді.' },
      ],
    },
    coreMetrics: [
      { icon: 'bleeding', label: { fi: 'c – Massiivinen verenvuoto', uk: 'c – Масивна кровотеча' }, value: { fi: 'Paine / kiristysside', uk: 'Тиск / турнікет' } },
      { icon: 'oxygen', label: { fi: 'A – Hengitystiet', uk: 'A – Дихальні шляхи' }, value: { fi: 'Avoimuus, imu', uk: 'Прохідність, аспірація' } },
      { icon: 'lungs', label: { fi: 'B – Hengitys', uk: 'B – Дихання' }, value: { fi: 'HT, SpO₂, äänet', uk: 'ЧД, SpO₂, аускультація' } },
      { icon: 'heart', label: { fi: 'C – Verenkierto', uk: 'C – Кровообіг' }, value: { fi: 'RR, syke, CRT < 2 s', uk: 'АТ, пульс, CRT < 2 с' } },
      { icon: 'brain', label: { fi: 'D & E – Tajunta / Muu', uk: 'D та E – Свідомість / Інше' }, value: { fi: 'GCS, VS, lämpö, iho', uk: 'ШКГ, глюкоза, Т, шкіра' } },
    ],
    nursingActions: [
      { fi: 'Etene aina järjestyksessä c → A → B → C → D → E.', uk: 'Завжди рухайся за схемою c → A → B → C → D → E.' },
      { fi: 'Arvioi potilas uudelleen jokaisen hoitotoimen jälkeen.', uk: 'Повторно оцінюй стан після кожного втручання.' },
      { fi: 'Hälytä apua viipymättä poikkeavan löydöksen vuoksi.', uk: 'Негайно викликай допомогу при критичних змінах.' },
    ],
    alert: {
      fi: 'Tukkeutunut hengitystie, sokki, tajuttomuus tai hallitsematon verenvuoto — välitön hätätilanne!',
      uk: 'Обструкція дихальних шляхів, шок, кома або масивна кровотеча — негайна допомога!',
    },
  },
  {
    id: 'core-news2',
    number: 3,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'NEWS-PISTEYTYS', uk: 'ШКАЛА NEWS' },
    subtitle: {
      fi: 'Aikaisen varoituksen pisteytysjärjestelmä (0–20 p.).',
      uk: 'Система раннього попередження погіршення стану (0–20 балів).',
    },
    mainIcon: 'heart-ecg',
    actionIcon: 'clock',
    whatHappens: {
      heading: { fi: 'MITÄ PISTEYTETÄÄN?', uk: 'ЩО ОЦІНЮЄТЬСЯ?' },
      bullets: [
        { fi: 'Hengitystaajuus, SpO₂, lisähappi, RR, syke, tajunta ja lämpö.', uk: 'ЧД, SpO₂, кисень, АТ, пульс, свідомість і температура.' },
        { fi: 'Jokainen muuttuja pisteytetään välillä 0–3 pistettä.', uk: 'Кожен параметр отримує від 0 до 3 балів.' },
      ],
    },
    coreMetrics: [
      { icon: 'shield', label: { fi: '0–4 pistettä (matala)', uk: '0–4 бали (низький)' }, value: { fi: 'Seuranta 4–12 h välein', uk: 'Контроль кожні 4–12 год' } },
      { icon: 'alert', label: { fi: '3 p. yhdessä mittarissa', uk: '3 бали в 1 показнику' }, value: { fi: 'Lääkärin arvio, 1 h välein', uk: 'Огляд лікаря, щогодини' } },
      { icon: 'fever', label: { fi: '5–6 pistettä (keski)', uk: '5–6 балів (середній)' }, value: { fi: 'Kiireellinen arvio, 1 h välein', uk: 'Терміновий огляд, щогодини' } },
      { icon: 'pulse', label: { fi: '≥ 7 pistettä (korkea)', uk: '≥ 7 балів (високий)' }, value: { fi: 'Välitön MET / tehoarvio', uk: 'Негайна реанімаційна бригада' } },
    ],
    nursingActions: [
      { fi: 'Laske pisteet aina, kun mittaat peruselintoiminnot.', uk: 'Рахуй бали NEWS при кожному вимірюванні вітальних функцій.' },
      { fi: 'Huomioi yksittäinen 3 pisteen arvo vaikka summa olisi pieni.', uk: 'Реагуй на окремі 3 бали, навіть якщо загальна сума мала.' },
      { fi: 'Raportoi poikkeama lääkärille ISBAR-rakenteella.', uk: 'Доповідай лікарю про відхилення за схемою ISBAR.' },
    ],
    alert: {
      fi: 'NEWS ≥ 7 tai äkillinen tajunnan tason lasku — kutsu välitön hätätiimi (MET) paikalle!',
      uk: 'NEWS ≥ 7 або раптове зниження свідомості — негайно викликай команду швидкого реагування!',
    },
  },
  {
    id: 'core-isbar',
    number: 4,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'ISBAR-RAPORTOINTI', uk: 'ДОПОВІДЬ ISBAR' },
    subtitle: {
      fi: 'Standardi turvalliseen suulliseen tiedonsiirtoon.',
      uk: 'Стандарт безпечної передачі інформації про пацієнта.',
    },
    mainIcon: 'clipboard',
    actionIcon: 'stethoscope',
    whatHappens: {
      heading: { fi: 'MIKSI KÄYTETÄÄN?', uk: 'НАВІЩО ПОТРІБНО?' },
      bullets: [
        { fi: 'Vähentää tietokatkoksia vuoronvaihdoissa ja hätätiloissa.', uk: 'Зменшує ризик втрати важливих даних при передачі зміни.' },
        { fi: 'Varmistaa, että olennainen tieto kerrotaan selkeästi.', uk: 'Забезпечує структуровану і чітку комунікацію.' },
      ],
    },
    coreMetrics: [
      { icon: 'clipboard', label: { fi: 'I – Tunnista (Identify)', uk: 'I – Ідентифікація' }, value: { fi: 'Oma & potilaan nimi, ikä', uk: 'Своє ім’я, пацієнт, вік' } },
      { icon: 'alert', label: { fi: 'S – Tilanne (Situation)', uk: 'S – Ситуація' }, value: { fi: 'Miksi soitat nyt?', uk: 'Причина виклику зараз?' } },
      { icon: 'clock', label: { fi: 'B – Tausta (Background)', uk: 'B – Анамнез / Фон' }, value: { fi: 'Sairaudet, lääkkeet, allergiat', uk: 'Хвороби, ліки, алергії' } },
      { icon: 'pulse', label: { fi: 'A – Nykytila (Assessment)', uk: 'A – Оцінка стану' }, value: { fi: 'Vitaalit, NEWS, oma arvio', uk: 'Вітальні, NEWS, висновок' } },
      { icon: 'shield', label: { fi: 'R – Toimintaehdotus', uk: 'R – Рекомендація' }, value: { fi: 'Mitä pyydät / seuraava askel', uk: 'Що потрібно зробити далі' } },
    ],
    nursingActions: [
      { fi: 'Valmistele vitaaliarvot ja lääkelista ennen soittoa.', uk: 'Підготуй показники та список ліків перед дзвінком.' },
      { fi: 'Kertaa saatu määräys ääneen (read-back).', uk: 'Повтори отримане призначення вголос для підтвердження.' },
      { fi: 'Kirjaa annetut määräykset heti potilastietoihin.', uk: 'Одразу задокументуй отримані призначення.' },
    ],
    alert: {
      fi: 'Epäselvä tai vahvistamaton lääkemääräys — pyydä aina selkeä vahvistus ennen toteutusta!',
      uk: 'Нечітке або непідтверджене призначення — завжди уточнюй перед виконанням!',
    },
  },
  {
    id: 'core-aseptiikka',
    number: 5,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'ASEPTIIKKA & KÄSIHYGIENIA', uk: 'АСЕПТИКА І ГІГІЄНА РУК' },
    subtitle: {
      fi: 'Infektioiden torjunnan tärkein perusta hoitotyössä.',
      uk: 'Головна основа профілактики внутрішньолікарняних інфекцій.',
    },
    mainIcon: 'hands',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Mikrobit leviävät useimmiten käsien välityksellä.', uk: 'Мікроби найчастіше передаються через руки.' },
        { fi: 'Oikea hygienia ja suojaimet katkaisevat tartuntaketjun.', uk: 'Правильна гігієна та ЗІЗ розривають ланцюг інфекції.' },
        { fi: 'Aseptinen työjärjestys: puhtaasta likaiseen.', uk: 'Асептичний порядок роботи: від чистого до брудного.' },
      ],
    },
    symptoms: [
      { icon: 'hands', label: { fi: 'Käsihuuhde 30 s', uk: 'Антисептик 30 с' } },
      { icon: 'shield', label: { fi: 'Suojakäsineet', uk: 'Рукавички' } },
      { icon: 'water', label: { fi: 'Saippuapesu', uk: 'Миття з милом' } },
      { icon: 'bandage', label: { fi: 'Puhdas välineistö', uk: 'Стерильність' } },
    ],
    nursingActions: [
      { fi: 'Desinfioi kädet ennen ja jälkeen potilaskontaktin.', uk: 'Дезінфікуй руки до і після контакту з пацієнтом.' },
      { fi: 'Pidä kynnet lyhyinä, älä käytä koruja tai kelloja.', uk: 'Короткі нігті, без прикрас і годинників на зап’ясті.' },
      { fi: 'Pese vedellä ja saippualla näkyvän lian ja ripulin yhteydessä.', uk: 'Мий руки з милом при видимому бруді та Clostridioides.' },
      { fi: 'Käytä tarvittavia suojaimia eristystason mukaan.', uk: 'Використовуй ЗІЗ відповідно до типу ізоляції.' },
    ],
    alert: {
      fi: 'Clostridioides difficile tai norovirus — pelkkä käsihuuhde ei riitä, pese aina myös saippualla!',
      uk: 'Clostridioides difficile або норовірус — одного антисептика мало, обов’язково мий руки з милом!',
    },
  },
  {
    id: 'core-kipu',
    number: 6,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'KIVUN ARVIOINTI', uk: 'ОЦІНКА БОЛЮ' },
    subtitle: {
      fi: 'Kipu on aina potilaan subjektiivinen kokemus.',
      uk: 'Біль завжди є суб’єктивним досвідом пацієнта.',
    },
    mainIcon: 'pain',
    actionIcon: 'clipboard',
    whatHappens: {
      bullets: [
        { fi: 'Kipu aktivoi stressivasteen: syke, RR ja hengitys nousevat.', uk: 'Біль активує стресову відповідь: ростуть пульс, АТ і ЧД.' },
        { fi: 'Mittareita: NRS (0–10), VAS, sanallinen asteikko ja PAINAD.', uk: 'Шкали: NRS (0–10), VAS, вербальна та PAINAD.' },
      ],
    },
    coreMetrics: [
      { icon: 'shield', label: { fi: '0–3 / 10', uk: '0–3 / 10' }, value: { fi: 'Lievä kipu', uk: 'Слабкий біль' } },
      { icon: 'alert', label: { fi: '4–6 / 10', uk: '4–6 / 10' }, value: { fi: 'Kohtalainen kipu', uk: 'Помірний біль' } },
      { icon: 'pain', label: { fi: '7–10 / 10', uk: '7–10 / 10' }, value: { fi: 'Voimakas / sietämätön', uk: 'Сильний / нестерпний' } },
      { icon: 'confusion', label: { fi: 'PAINAD (0–10)', uk: 'PAINAD (0–10)' }, value: { fi: 'Muistisairas / ei puhu', uk: 'Для пацієнтів з деменцією' } },
    ],
    nursingActions: [
      { fi: 'Kysy kivun sijaintia, luonnetta, kestoa ja voimakkuutta.', uk: 'З’ясуй локалізацію, характер, тривалість і силу болю.' },
      { fi: 'Yhdistä lääkkeetön hoito (asento, kylmä/lämpö) ja lääkehoito.', uk: 'Поєднуй немедикаментозні методи (положення, холод) і ліки.' },
      { fi: 'Arvioi kipulääkkeen vaste uudelleen 30–60 min kuluttua.', uk: 'Повторно оціни біль через 30–60 хв після знеболення.' },
    ],
    alert: {
      fi: 'Äkillinen, repivä tai sietämätön uusi kipu (rinta, vatsa, pää) — arvioi hengenvaarallinen syy heti!',
      uk: 'Раптовий, розривний або нестерпний новий біль (груди, живіт, голова) — терміново виключи загрозу!',
    },
  },
  {
    id: 'core-palliatiivinen',
    number: 7,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'PALLIATIIVINEN HOITOTYÖ', uk: 'ПАЛІАТИВНИЙ ДОГЛЯД' },
    subtitle: {
      fi: 'Kärsimyksen lievitys ja elämänlaadun vaaliminen.',
      uk: 'Полегшення страждань і підтримка якості життя.',
    },
    mainIcon: 'heart',
    actionIcon: 'hands',
    whatHappens: {
      bullets: [
        { fi: 'Kokonaisvaltainen hoito parantumattomasti sairaalle.', uk: 'Комплексний догляд при невиліковній хворобі.' },
        { fi: 'Saattohoito on palliatiivisen hoidon viimeinen vaihe.', uk: 'Хоспісний (термінальний) догляд — завершальний етап.' },
        { fi: 'Huomioi fyysinen, psyykkinen, sosiaalinen ja eksistentiaalinen tuki.', uk: 'Охоплює фізичну, психологічну та соціальну підтримку.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Kipu', uk: 'Біль' } },
      { icon: 'dyspnea', label: { fi: 'Hengenahdistus', uk: 'Задишка' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'restless', label: { fi: 'Ahdistus', uk: 'Тривога' } },
    ],
    nursingActions: [
      { fi: 'Hoida oireet ennakoivasti hoitosuunnitelman mukaisesti.', uk: 'Купіруй симптоми на випередження згідно з планом.' },
      { fi: 'Huolehdi suun hoidosta, asentohoidosta ja ihon suojauksesta.', uk: 'Дбай про гігієну рота, зміну положення тіла і шкіру.' },
      { fi: 'Tue potilasta ja läheisiä rauhallisesti ja myötätuntoisesti.', uk: 'Спокійно і чуйно підтримуй пацієнта та його близьких.' },
    ],
    alert: {
      fi: 'Hallitsematon kipu, tukehtumisen tunne tai vaikea levottomuus — reagoi ja lääkitse heti ohjeen mukaan!',
      uk: 'Неконтрольований біль, задуха або тяжке збудження — негайно полегши симптоми за призначенням!',
    },
  },
  {
    id: 'core-nestetasapaino',
    number: 8,
    categoryId: 'peruskortti',
    cardType: 'core',
    title: { fi: 'NESTETASAPAINO', uk: 'РІДИННИЙ БАЛАНС' },
    subtitle: {
      fi: 'Nesteen saannin ja poistumisen tasapainon seuranta.',
      uk: 'Контроль співвідношення надходження та виведення рідини.',
    },
    mainIcon: 'water',
    actionIcon: 'clipboard',
    whatHappens: {
      bullets: [
        { fi: 'Saanti: juoma, ruoka, i.v.-nesteet ja letkuravitsemus.', uk: 'Надходження: пиття, їжа, в/в інфузії та зондове харчування.' },
        { fi: 'Menetys: virtsa, uloste, oksentelu, hikoilu, haavaeritteet.', uk: 'Виведення: сеча, кал, блювання, піт, виділення з ран.' },
      ],
    },
    coreMetrics: [
      { icon: 'urination', label: { fi: 'Normaali diureesi', uk: 'Нормальний діурез' }, value: { fi: '≥ 0,5 ml/kg/h', uk: '≥ 0,5 мл/кг/год' } },
      { icon: 'water', label: { fi: 'Perusnesteytys (aikuinen)', uk: 'Базова потреба дорослого' }, value: { fi: '25–35 ml/kg/vrk', uk: '25–35 мл/кг/добу' } },
      { icon: 'weight', label: { fi: 'Päivittäinen punnitus', uk: 'Щоденне зважування' }, value: { fi: '1 L ≈ 1 kg', uk: '1 л ≈ 1 кг' } },
      { icon: 'edema', label: { fi: 'Nestekertymä', uk: 'Затримка рідини' }, value: { fi: 'Turvotus, painonnousu', uk: 'Набряки, набір ваги' } },
    ],
    nursingActions: [
      { fi: 'Laske nestelista tarkasti (sisään / ulos) ja vertaa vuorokausittain.', uk: 'Точно веди лист балансу рідини (введено / виведено).' },
      { fi: 'Punnitse potilas aamuisin samaan aikaan samalla vaa’alla.', uk: 'Зважуй пацієнта щоранку в один час на одних вагах.' },
      { fi: 'Arvioi limakalvot, ihon kimmoisuus ja alaraajaturvotukset.', uk: 'Оцінюй слизові, тургор шкіри та набряки гомілок.' },
    ],
    alert: {
      fi: 'Diureesi < 0,5 ml/kg/h, kuivuminen tai nopea painonnousu + hengenahdistus — ilmoita lääkärille!',
      uk: 'Діурез < 0,5 мл/кг/год, зневоднення або швидкий набір ваги із задишкою — повідом лікаря!',
    },
  },
];
