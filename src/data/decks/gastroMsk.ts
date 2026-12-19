import { StudyCard } from '../../types/cards';

export const GASTRO_MSK_CARDS: StudyCard[] = [
  {
    id: 'gi-akillinen-vatsa',
    number: 63,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'ÄKILLINEN VATSAKIPU', uk: 'ГОСТРИЙ ЖИВІТ' },
    subtitle: {
      fi: 'Äkillisesti alkava voimakas vatsakipu (akuutti vatsa).',
      uk: 'Раптовий інтенсивний біль у животі, що потребує діагностики.',
    },
    mainIcon: 'stomach',
    actionIcon: 'stethoscope',
    whatHappens: {
      bullets: [
        { fi: 'Syynä voi olla tulehdus, puhkeama, tukos tai verenkiertohäiriö.', uk: 'Причини: запалення, перфорація, непрохідність, ішемія.' },
        { fi: 'Vaatii aina nopean syyn selvittämisen ja seurannan.', uk: 'Завжди вимагає швидкого обстеження та спостереження.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Kova vatsakipu', uk: 'Різкий біль у животі' } },
      { icon: 'nausea', label: { fi: 'Oksentelu', uk: 'Нудота / блювання' } },
      { icon: 'fever', label: { fi: 'Kuume', uk: 'Гарячка' } },
      { icon: 'stomach', label: { fi: 'Defanssi (kova vatsa)', uk: 'Напруження м’язів' } },
    ],
    nursingActions: [
      { fi: 'Pidä potilas ravinnotta (NPO) mahdollisen leikkauksen vuoksi.', uk: 'Нічого не давай їсти й пити (можлива операція).' },
      { fi: 'Selvitä kivun sijainti, alku, säteily ja suolen toiminta.', uk: 'З’ясуй локалізацію, початок, іррадіацію болю і стілець.' },
      { fi: 'Seuraa vitaaliarvoja, NEWS-pisteitä ja suoliääniä.', uk: 'Контролюй вітальні показники, NEWS і перистальтику.' },
    ],
    alert: {
      fi: 'Lautakova vatsa, sokin oireet (RR↓, syke↑) tai verioksentelu — välitön kirurgian päivystys!',
      uk: 'Дошкоподібний живіт, шок або блювання кров’ю — екстрено до хірурга!',
    },
  },
  {
    id: 'gi-tyra',
    number: 64,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'TYRÄ', uk: 'ГРИЖА (КИЛА)' },
    subtitle: {
      fi: 'Vatsaontelon sisällön työntyminen heikon kohdan läpi.',
      uk: 'Випинання органів крізь слабке місце черевної стінки.',
    },
    mainIcon: 'intestine',
    actionIcon: 'bandage',
    whatHappens: {
      bullets: [
        { fi: 'Yleisimpiä: nivustyrä, napatyrä ja arvenseudun tyrä.', uk: 'Найчастіші: пахова, пупкова та післяопераційна грижі.' },
        { fi: 'Kureutunut tyrä estää suolen verenkierron (hätätila).', uk: 'Защемлена грижа порушує кровообіг кишки (екстрено).' },
      ],
    },
    symptoms: [
      { icon: 'edema', label: { fi: 'Pullistuma vatsassa', uk: 'Випинання / ґуля' } },
      { icon: 'pain', label: { fi: 'Jomotus / kova kipu', uk: 'Тягнучий/різкий біль' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'constipation', label: { fi: 'Tukosoireet', uk: 'Непрохідність' } },
    ],
    nursingActions: [
      { fi: 'Tarkkaile onko tyrä pehmeä/paineltavissa takaisin vai kova.', uk: 'Оцінюй, чи вправляється грижа, чи стала твердою.' },
      { fi: 'Ohjaa välttämään raskasta nostamista ja ummetusta.', uk: 'Радь уникати підйому важкого та закрепів.' },
      { fi: 'Valmistele potilas tarvittaessa kirurgiseen korjaukseen.', uk: 'За потреби готуй пацієнта до операції.' },
    ],
    alert: {
      fi: 'Kova, punoittava, erittäin kipeä eikä takaisin menevä tyrä + oksentelu = kureutunut tyrä (leikkaus heti)!',
      uk: 'Тверда, червона, дуже болюча невправна грижа + блювання = защемлення (операція негайно)!',
    },
  },
  {
    id: 'gi-mahahaava',
    number: 65,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'MAHAHAVA (ULKUS)', uk: 'ВИРАЗКА ШЛУНКА' },
    subtitle: {
      fi: 'Mahan tai pohjukaissuolen limakalvovaurio.',
      uk: 'Дефект слизової оболонки шлунка або 12-палої кишки.',
    },
    mainIcon: 'stomach',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Yleisimmät syyt: helikobakteeri ja NSAID-kipulääkkeet.', uk: 'Причини: Helicobacter pylori та НПЗП.' },
        { fi: 'Komplikaatioita: verenvuoto ja puhkeama (perforaatio).', uk: 'Ускладнення: кровотеча та перфорація.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Ylävatsakipu / poltto', uk: 'Біль / печія зверху' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
      { icon: 'bleeding', label: { fi: 'Musta uloste (meleena)', uk: 'Чорний кал (мелена)' } },
      { icon: 'fatigue', label: { fi: 'Anemia / väsymys', uk: 'Анемія / слабкість' } },
    ],
    nursingActions: [
      { fi: 'Tarkkaile ulosteen väriä, oksennusta ja hemoglobiinia (Hb).', uk: 'Контролюй колір калу, блювотні маси та Hb.' },
      { fi: 'Ohjaa välttämään NSAID-lääkkeitä, alkoholia ja tupakkaa.', uk: 'Радь уникати НПЗП, алкоголю та куріння.' },
      { fi: 'Toteuta PPI-lääkitys (esim. omepratsoli) ja mahasuoja.', uk: 'Забезпеч прийом ІПП (омепразол) за призначенням.' },
    ],
    alert: {
      fi: 'Kahvinporomainen oksennus, meleena, sokki tai äkillinen veitsenterävä vatsakipu — hätätilanne!',
      uk: 'Блювання «кавовою гущею», мелена, шок або «кинджальний» біль — негайна допомога!',
    },
  },
  {
    id: 'gi-ileus',
    number: 66,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'SUOLITUKOS (ILEUS)', uk: 'КИШКОВА НЕПРОХІДНІСТЬ' },
    subtitle: {
      fi: 'Suolen sisällön kulun estyminen tai lamaantuminen.',
      uk: 'Механічна або динамічна зупинка пасажу по кишківнику.',
    },
    mainIcon: 'intestine',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Mekaaninen (kiinnike, kasvain, tyrä) tai paralyyttinen.', uk: 'Механічна (спайки, пухлина) або паралітична.' },
        { fi: 'Suoli täyttyy nesteellä ja kaasulla → dehydraatio.', uk: 'Кишка розтягується рідиною і газами → зневоднення.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Aaltoileva vatsakipu', uk: 'Переймоподібний біль' } },
      { icon: 'nausea', label: { fi: 'Runsas oksentelu', uk: 'Рясне блювання' } },
      { icon: 'constipation', label: { fi: 'Ei kaasua / ulostetta', uk: 'Немає газів/стільця' } },
      { icon: 'stomach', label: { fi: 'Vatsan turvotus', uk: 'Здуття живота' } },
    ],
    nursingActions: [
      { fi: 'Pidä ravinnotta (NPO) ja aloita i.v.-nesteytys.', uk: 'Тримай без їжі й пиття, проводь в/в інфузію.' },
      { fi: 'Seuraa nenämahaletkun (NML) eritettä ja nestetasapainoa.', uk: 'Контролюй виділення з назогастрального зонда.' },
      { fi: 'Kuuntele suoliääniä (kilisevät tai hiljaiset) ja seuraa kipua.', uk: 'Вислуховуй перистальтику та оцінюй динаміку болю.' },
    ],
    alert: {
      fi: 'Kuume, jatkuva kova kipu, takykardia tai verenpainelasku — suolen strangulaatio/puhkeamariski!',
      uk: 'Гарячка, постійний сильний біль, тахікардія — ризик некрозу або перфорації кишки!',
    },
  },
  {
    id: 'gi-perapukamat',
    number: 67,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'PERÄPUKAMAT', uk: 'ГЕМОРОЙ' },
    subtitle: {
      fi: 'Peräaukon laskimopunosten laajentuminen.',
      uk: 'Варикозне розширення вен прямої кишки.',
    },
    mainIcon: 'intestine',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Altistavat: ummetus, ponnistelu, raskaus ja istumatyö.', uk: 'Фактори: закрепи, натужування, вагітність, сидіння.' },
        { fi: 'Sisäiset tai ulkoiset pukamat vuotavat helposti kirkasta verta.', uk: 'Часто спричиняють яскраво-червону кров на папері.' },
      ],
    },
    symptoms: [
      { icon: 'bleeding', label: { fi: 'Kirkas verenvuoto', uk: 'Яскрава кров' } },
      { icon: 'rash', label: { fi: 'Kutina / kirvely', uk: 'Свербіж / печіння' } },
      { icon: 'pain', label: { fi: 'Kipu istuessa', uk: 'Біль при сидінні' } },
      { icon: 'edema', label: { fi: 'Kyhmy peräaukossa', uk: 'Вузол біля ануса' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa kuitupitoiseen ruokavalioon ja runsaaseen nesteeseen.', uk: 'Рекомендуй клітковину та достатнє пиття.' },
      { fi: 'Neuvo välttämään pitkää istumista ja ponnistelua WC:ssä.', uk: 'Радь не тужитись і не сидіти довго в туалеті.' },
      { fi: 'Suosittele hyvää hygieniaa (vesipesu) ja paikallishoitoja.', uk: 'Навчай гігієні (підмивання) та місцевим мазям.' },
    ],
    alert: {
      fi: 'Runsas verenvuoto, kova äkillinen kipu (trombosoitunut pukama) tai uusi verenvuoto > 40 v. — lääkärille!',
      uk: 'Рясна кровотеча, різкий біль (тромбоз) або кров у калі вперше після 40 р. — до лікаря!',
    },
  },
  {
    id: 'gi-appendisiitti',
    number: 68,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'UMPILISÄKETULEHDUS', uk: 'АПЕНДИЦИТ' },
    subtitle: {
      fi: 'Äkillinen appendisiitti — yleisin akuutti leikkausaihe.',
      uk: 'Гостре запалення червоподібного відростка.',
    },
    mainIcon: 'intestine',
    actionIcon: 'thermometer',
    whatHappens: {
      bullets: [
        { fi: 'Umpilisäke tukkeutuu ja tulehtuu nopeasti.', uk: 'Відросток закупорюється і швидко запалюється.' },
        { fi: 'Hoitamattomana voi puhjeta (peritoniitti).', uk: 'Без лікування може перфоруватися (перитоніт).' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Kipu oikea alavatsa', uk: 'Біль справа внизу' } },
      { icon: 'nausea', label: { fi: 'Pahoinv. / ruokahalut.', uk: 'Нудота / немає апетиту' } },
      { icon: 'fever', label: { fi: 'Lämpö / kuume', uk: 'Температура ↑' } },
      { icon: 'stomach', label: { fi: 'Tärinäarkuus', uk: 'Біль при струсі' } },
    ],
    nursingActions: [
      { fi: 'Pidä ravinnotta (NPO) ja valmistele mahdolliseen leikkaukseen.', uk: 'Тримай без їжі й пиття до огляду хірурга.' },
      { fi: 'Seuraa lämpöä, CRP:tä, leukosyyttejä ja kivun siirtymistä.', uk: 'Контролюй Т, CRP, лейкоцити і міграцію болю.' },
      { fi: 'Vältä voimakasta vatsan lämpöhoitoa tulehdusepäilyssä.', uk: 'Не прикладай грілку до живота при підозрі на апендицит!' },
    ],
    alert: {
      fi: 'Kivun äkillinen helpotus ja sen jälkeen koko vatsan kova kipu + kuume — epäile puhkeamaa!',
      uk: 'Раптове коротке полегшення з наступним розлитим болем і гарячкою — підозра на перфорацію!',
    },
  },
  {
    id: 'gi-divertikuliitti',
    number: 69,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'DIVERTIKULIITTI', uk: 'ДИВЕРТИКУЛІТ' },
    subtitle: {
      fi: 'Paksusuolen umpipussien tulehdus.',
      uk: 'Запалення дивертикулів товстої кишки.',
    },
    mainIcon: 'intestine',
    actionIcon: 'pill',
    whatHappens: {
      bullets: [
        { fi: 'Suolen seinämän pullistuma tulehtuu (yleensä sigmasuoli).', uk: 'Випинання стінки кишки запалюється (частіше сигма).' },
        { fi: 'Vaikeassa muodossa riski paiseeseen tai puhkeamaan.', uk: 'У тяжких випадках можливий абсцес або перфорація.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Vasen alavatsakipu', uk: 'Біль зліва внизу' } },
      { icon: 'fever', label: { fi: 'Kuume', uk: 'Гарячка' } },
      { icon: 'constipation', label: { fi: 'Ummetus / ripuli', uk: 'Закреп / діарея' } },
      { icon: 'nausea', label: { fi: 'Pahoinvointi', uk: 'Нудота' } },
    ],
    nursingActions: [
      { fi: 'Seuraa CRP:tä, lämpöä, suolen toimintaa ja vatsan pehmeyttä.', uk: 'Стеж за CRP, температурою та станом живота.' },
      { fi: 'Akuutissa vaiheessa lepo ja kevyt/nestemäinen ruoka ohjeen mukaan.', uk: 'У гострій фазі — спокій та легка/рідка дієта.' },
      { fi: 'Paranemisen jälkeen ohjaa kuitupitoiseen ruokavalioon.', uk: 'Після одужання рекомендуй дієту з клітковиною.' },
    ],
    alert: {
      fi: 'Korkea kuume, koko vatsan kovuus tai verinen uloste — komplisoitunut divertikuliitti / perforaatio!',
      uk: 'Висока гарячка, напружений живіт або кров у калі — ризик перфорації!',
    },
  },
  {
    id: 'gi-ibd',
    number: 70,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'IBD (CROHN & CU)', uk: 'ЗЗК (КРОНА ТА НВК)' },
    subtitle: {
      fi: 'Tulehdukselliset suolistosairaudet.',
      uk: 'Хронічні запальні захворювання кишківника.',
    },
    mainIcon: 'intestine',
    actionIcon: 'water',
    whatHappens: {
      bullets: [
        { fi: 'Haavainen paksusuolitulehdus (CU) ja Crohnin tauti.', uk: 'Неспецифічний виразковий коліт і хвороба Крона.' },
        { fi: 'Vaihtelevat oireettomat ja aktiiviset pahenemisvaiheet.', uk: 'Чергуються ремісії та загострення.' },
      ],
    },
    symptoms: [
      { icon: 'bleeding', label: { fi: 'Verinen ripuli', uk: 'Кривава діарея' } },
      { icon: 'pain', label: { fi: 'Vatsakrampit', uk: 'Спазми в животі' } },
      { icon: 'weight', label: { fi: 'Laihtuminen', uk: 'Схуднення' } },
      { icon: 'fatigue', label: { fi: 'Anemia / väsymys', uk: 'Анемія / втома' } },
    ],
    nursingActions: [
      { fi: 'Seuraa ulostuskertoja, veren määrää ja nestetasapainoa.', uk: 'Фіксуй частоту стільця, домішки крові та гідратацію.' },
      { fi: 'Tue ravitsemusta (vitamiinit, rauta) ja säännöllistä lääkitystä.', uk: 'Підтримуй харчування, контроль заліза і прийом ліків.' },
      { fi: 'Huomioi henkinen tuki ja WC-pääsyn helppous osastolla.', uk: 'Забезпеч психологічну підтримку та легкий доступ до WC.' },
    ],
    alert: {
      fi: 'Kuume, takykardia, > 6–10 veristä ripulia/vrk tai vatsan kova turpoaminen — toksisen megakoolonin riski!',
      uk: 'Гарячка, тахікардія, > 6–10 кривавих випорожнень або здуття — ризик токсичного мегаколону!',
    },
  },
  {
    id: 'gi-peritoniitti',
    number: 71,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'PERITONIITTI', uk: 'ПЕРИТОНІТ' },
    subtitle: {
      fi: 'Hengenvaarallinen vatsakalvotulehdus.',
      uk: 'Небезпечне запалення очеревини.',
    },
    mainIcon: 'stomach',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Esim. puhjennut umpilisäke, haava tai suoli vuotaa vatsaonteloon.', uk: 'Вміст кишки чи шлунка потрапляє в черевну порожнину.' },
        { fi: 'Aiheuttaa nopeasti sepsiksen ja sokin.', uk: 'Швидко призводить до сепсису та шоку.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Lautakova, kova vatsa', uk: 'Дошкоподібний живіт' } },
      { icon: 'fever', label: { fi: 'Korkea kuume / horkka', uk: 'Висока гарячка' } },
      { icon: 'pulse', label: { fi: 'Nopea syke / RR↓', uk: 'Тахікардія / АТ↓' } },
      { icon: 'nausea', label: { fi: 'Oksentelu / pysähtyn.', uk: 'Блювання / тиша' } },
    ],
    nursingActions: [
      { fi: 'Pidä NPO, aloita i.v.-nesteytys ja laajakirjoinen antibiootti.', uk: 'Тримай NPO, в/в інфузія та антибіотики негайно.' },
      { fi: 'Seuraa NEWS-pisteitä, diureesia ja tajuntaa jatkuvasti.', uk: 'Безперервно контролюй NEWS, діурез та свідомість.' },
      { fi: 'Valmistele potilas kiireelliseen leikkaukseen.', uk: 'Готуй пацієнта до екстреної операції.' },
    ],
    alert: {
      fi: 'Välitön hengenvaara! Älä anna syötävää tai juotavaa — kutsu kirurgi ja hätätiimi heti.',
      uk: 'Пряма загроза життю! Нічого в рот — негайно викликай хірурга та реанімацію.',
    },
  },
  {
    id: 'gi-maksakirroosi',
    number: 72,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'MAKSAKIRROOSI', uk: 'ЦИРОЗ ПЕЧІНКИ' },
    subtitle: {
      fi: 'Krooninen maksakudoksen arpeutuminen.',
      uk: 'Хронічне незворотне заміщення тканини печінки рубцями.',
    },
    mainIcon: 'liver',
    actionIcon: 'clipboard',
    whatHappens: {
      bullets: [
        { fi: 'Alkoholi, rasvamaksa tai hepatiitti tuhoaa maksasoluja.', uk: 'Алкоголь, стеатоз або гепатит руйнують гепатоцити.' },
        { fi: 'Aiheuttaa askitesta, verenvuotoriskiä ja enkefalopatiaa.', uk: 'Викликає асцит, кровотечі та енцефалопатію.' },
      ],
    },
    symptoms: [
      { icon: 'edema', label: { fi: 'Askites (vatsaneste)', uk: 'Асцит (рідина в животі)' } },
      { icon: 'eye', label: { fi: 'Keltaisuus (ikterus)', uk: 'Жовтяниця' } },
      { icon: 'confusion', label: { fi: 'Sekavuus (ammoniak.)', uk: 'Сплутаність' } },
      { icon: 'bleeding', label: { fi: 'Mustelmat / variks.', uk: 'Синці / варикоз' } },
    ],
    nursingActions: [
      { fi: 'Mittaa päivittäinen paino ja vatsan ympärysmitta.', uk: 'Щодня вимірюй вагу та окружність живота.' },
      { fi: 'Huolehdi suolen toiminnasta (laktuloosi estää enkefalopatiaa).', uk: 'Стеж за стільцем (лактулоза знижує аміак).' },
      { fi: 'Ohjaa ehdottomaan alkoholittomuuteen ja vähäsuolaisuuteen.', uk: 'Підтримуй повну відмову від алкоголю та мінімум солі.' },
    ],
    alert: {
      fi: 'Verioksentelu (ruokatorven laskimolaajentumat), uusi sekavuus tai kuume askitespotilaalla — välitön hoito!',
      uk: 'Блювання кров’ю (варикоз стравоходу), раптова сплутаність або гарячка — негайно до лікаря!',
    },
  },
  {
    id: 'gi-sappikivet',
    number: 73,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'SAPPIKIVITAUTI', uk: 'ЖОВЧНОКАМ’ЯНА ХВОРОБА' },
    subtitle: {
      fi: 'Sappirakon kivet ja mahdollinen sappirakkotulehdus.',
      uk: 'Камені жовчного міхура та ризик холециститу.',
    },
    mainIcon: 'liver',
    actionIcon: 'pain',
    whatHappens: {
      bullets: [
        { fi: 'Kivi tukkii sappitiehyen → kova koliikkikipu aterian jälkeen.', uk: 'Камінь перекриває протоку → різка коліка після їжі.' },
        { fi: 'Pitkittyessään aiheuttaa tulehduksen (kolekystiitti).', uk: 'Застій спричиняє запалення (холецистит).' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Oikea ylävatsakipu', uk: 'Біль справа під ребрами' } },
      { icon: 'nausea', label: { fi: 'Pahoinv. / oksentelu', uk: 'Нудота / блювання' } },
      { icon: 'fever', label: { fi: 'Kuume (tulehdus)', uk: 'Гарячка (запалення)' } },
      { icon: 'eye', label: { fi: 'Keltaisuus (tiehyt)', uk: 'Жовтяниця (протока)' } },
    ],
    nursingActions: [
      { fi: 'Hoida kipu ja pahoinvointi; akuutissa vaiheessa NPO.', uk: 'Знеболюй, при гострому нападі — без їжі й пиття.' },
      { fi: 'Ohjaa välttämään rasvaisia ja raskaita ruokia.', uk: 'Рекомендуй уникати жирної та важкої їжі.' },
      { fi: 'Seuraa kuumetta, ihon väriä ja virtsan/ulosteen väriä.', uk: 'Стеж за Т, кольором шкіри, сечі та калу.' },
    ],
    alert: {
      fi: 'Kuume + keltaisuus + kova ylävatsakipu (Charcot’n triadi) = kolangiitti, välitön päivystys!',
      uk: 'Гарячка + жовтяниця + сильний біль = холангіт, потрібна екстрена допомога!',
    },
  },
  {
    id: 'gi-haimatulehdus',
    number: 74,
    categoryId: 'ruoansulatus',
    cardType: 'disease',
    title: { fi: 'AKUUTTI HAIMA-TULEHDUS', uk: 'ГОСТРИЙ ПАНКРЕАТИТ' },
    subtitle: {
      fi: 'Haiman äkillinen tulehdus (pankreatiitti).',
      uk: 'Гостре запалення підшлункової залози.',
    },
    mainIcon: 'pancreas',
    actionIcon: 'iv-drip',
    whatHappens: {
      bullets: [
        { fi: 'Yleisimmät syyt: alkoholi ja sappikivet.', uk: 'Найчастіші причини: алкоголь і жовчні камені.' },
        { fi: 'Haiman entsyymit alkavat vaurioittaa itse elintä.', uk: 'Ферменти починають «перетравлювати» саму залозу.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Vyömäinen ylävatsakipu', uk: 'Оперізуючий біль' } },
      { icon: 'nausea', label: { fi: 'Jatkuva oksentelu', uk: 'Нестримне блювання' } },
      { icon: 'pulse', label: { fi: 'Nopea syke', uk: 'Тахікардія' } },
      { icon: 'fever', label: { fi: 'Kuume / kuivuminen', uk: 'Гарячка / зневоднення' } },
    ],
    nursingActions: [
      { fi: 'Toteuta runsas i.v.-nesteytys ja tehokas kivunhoito.', uk: 'Забезпеч активну в/в інфузію та сильне знеболення.' },
      { fi: 'Seuraa tuntidiureesia, NEWS-pisteitä ja verensokeria.', uk: 'Контролюй діурез, NEWS та рівень глюкози.' },
      { fi: 'Aloita kevyt ravitsemus asteittain pahoinvoinnin hellittäessä.', uk: 'Відновлюй харчування поступово після зменшення болю.' },
    ],
    alert: {
      fi: 'Matala RR, oliguria, SpO₂ lasku tai sekavuus — vaikea haimatulehdus ja monielinhäiriön riski!',
      uk: 'Низький АТ, мало сечі, гіпоксія або сплутаність — ризик тяжкого некрозу і шоку!',
    },
  },
  {
    id: 'msk-murtuma',
    number: 75,
    categoryId: 'tuki_liikunta',
    cardType: 'disease',
    title: { fi: 'LUUNMURTUMA & AITIOPAINE', uk: 'ПЕРЕЛОМ ТА КОМПАРТМЕНТ' },
    subtitle: {
      fi: 'Luun eheyden katkeaminen ja vakavat komplikaatiot.',
      uk: 'Перелом кістки та ризик гострого компартмент-синдрому.',
    },
    mainIcon: 'bone-break',
    actionIcon: 'bandage',
    whatHappens: {
      bullets: [
        { fi: 'Suljettu tai avomurtuma (korkea infektioriski!).', uk: 'Закритий або відкритий перелом (ризик інфекції!).' },
        { fi: 'Aitiopaineoireyhtymä: turvotus puristaa hermoja ja suonia.', uk: 'Компартмент: набряк у футлярі стискає судини і нерви.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Kova kipu (liike ↑)', uk: 'Сильний біль' } },
      { icon: 'edema', label: { fi: 'Turvotus / mustelma', uk: 'Набряк / гематома' } },
      { icon: 'bone-break', label: { fi: 'Virheasento', uk: 'Деформація кінцівки' } },
      { icon: 'dizziness', label: { fi: 'Tunto / väri (5P)', uk: 'Оніміння / блідість' } },
    ],
    nursingActions: [
      { fi: 'Tarkista ääreisverenkierto ja tunto (väri, lämpö, pulssi, CRT).', uk: 'Перевіряй дистальний кровообіг: колір, тепло, пульс, CRT.' },
      { fi: 'Kohoasento, kylmähoito, immobilisaatio ja hyvä kivunhoito.', uk: 'Підняте положення, холод, іммобілізація та знеболення.' },
      { fi: 'Tarkkaile kipsin kireyttä ja opeta varoitusmerkit.', uk: 'Контролюй, чи не тисне гіпс або пов’язка.' },
    ],
    alert: {
      fi: 'Lääkkeisiin reagoimaton kova kipu (erityisesti sormia/varpaita ojentaessa) — AITIOPAINE, soita kirurgille HETI!',
      uk: 'Нестерпний біль при пасивному розгинанні пальців — КОМПАРТМЕНТ-СИНДРОМ, негайно до хірурга!',
    },
  },
  {
    id: 'msk-lonkkamurtuma',
    number: 76,
    categoryId: 'tuki_liikunta',
    cardType: 'disease',
    title: { fi: 'LONKKAMURTUMA', uk: 'ПЕРЕЛОМ ШИЙКИ СТЕГНА' },
    subtitle: {
      fi: 'Yleinen ikääntyneen kaatumisvamma.',
      uk: 'Часта травма після падіння у літніх людей.',
    },
    mainIcon: 'bone-break',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Usein osteoporoosin heikentämä reisiluun yläosa murtuu.', uk: 'Ламається верхній відділ стегна на фоні остеопорозу.' },
        { fi: 'Lisää delirium-, painehaava-, infektio- ja tukosriskiä.', uk: 'Високий ризик делірію, пролежнів, пневмонії та тромбозу.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Lonkka- / nivuskipu', uk: 'Біль у стегні/паху' } },
      { icon: 'bone-break', label: { fi: 'Lyhentynyt jalka', uk: 'Вкорочення ноги' } },
      { icon: 'dizziness', label: { fi: 'Jalka ulkokierrossa', uk: 'Стопа розвернута' } },
      { icon: 'fatigue', label: { fi: 'Ei kestä varaamista', uk: 'Не може встати' } },
    ],
    nursingActions: [
      { fi: 'Hoida kipu ajoissa (vähentää deliriumriskiä!).', uk: 'Ефективно знеболюй (це профілактика делірію!).' },
      { fi: 'Huolehdi varhaisesta mobilisaatiosta ja tromboosiprofylaksiasta.', uk: 'Забезпеч ранню активацію та антикоагулянти.' },
      { fi: 'Tarkista ravitsemus, nesteet, iho (kantapäät) ja rakon toiminta.', uk: 'Дбай про харчування, рідину, п’яти (пролежні) і діурез.' },
    ],
    alert: {
      fi: 'Uusi sekavuus (delirium), SpO₂ lasku, kuume tai Hb-lasku — tutki ja ilmoita heti lääkärille!',
      uk: 'Раптовий делірій, падіння SpO₂, гарячка або падіння Hb — негайно повідом лікаря!',
    },
  },
  {
    id: 'msk-tekonivel',
    number: 77,
    categoryId: 'tuki_liikunta',
    cardType: 'disease',
    title: { fi: 'TEKONIVELPOTILAS', uk: 'ЕНДОПРОТЕЗУВАННЯ СУГЛОБА' },
    subtitle: {
      fi: 'Lonkan tai polven tekonivelleikkauksen jälkihoito.',
      uk: 'Догляд після заміни кульшового або колінного суглоба.',
    },
    mainIcon: 'joint',
    actionIcon: 'shield',
    whatHappens: {
      bullets: [
        { fi: 'Kulunut nivel (artroosi) korvataan tekonivelellä.', uk: 'Зношений суглоб замінюється штучним протезом.' },
        { fi: 'Tavoitteena on kivun lievitys ja liikuntakyvyn palautus.', uk: 'Мета: усунути біль і повернути рухливість.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Leikkauskipu', uk: 'Післяопераційний біль' } },
      { icon: 'edema', label: { fi: 'Raajaturvotus', uk: 'Набряк кінцівки' } },
      { icon: 'wound', label: { fi: 'Leikkaushaava', uk: 'Шов / рана' } },
      { icon: 'fatigue', label: { fi: 'Liikkumisen haaste', uk: 'Обмеження рухів' } },
    ],
    nursingActions: [
      { fi: 'Aloita varhainen kävely apuvälineillä fysioterapeutin ohjein.', uk: 'Рання ходьба з ходунками/милицями за інструкцією.' },
      { fi: 'Noudata mahdollisia liikerajoituksia (luksatioesto) ja tyynyohjeita.', uk: 'Дотримуйся обмежень рухів (профілактика вивиху).' },
      { fi: 'Varmista aseptinen haavanhoito ja tromboosiprofylaksia.', uk: 'Забезпеч асептичний догляд за швом та LMWH.' },
    ],
    alert: {
      fi: 'Äkillinen kova kipu, jalan lyhentyminen (tekonivelen sijoiltaanmeno) tai kuume/punoitus (proteesi-infektio)!',
      uk: 'Різкий біль, вкорочення ноги (вивих протеза) або гарячка/почервоніння (інфекція)!',
    },
  },
  {
    id: 'msk-osteoporoosi',
    number: 78,
    categoryId: 'tuki_liikunta',
    cardType: 'disease',
    title: { fi: 'OSTEOPOROOSI', uk: 'ОСТЕОПОРОЗ' },
    subtitle: {
      fi: 'Luuston haurastuminen ja murtumariskin nousu.',
      uk: 'Зниження щільності кісток і високий ризик переломів.',
    },
    mainIcon: 'bone',
    actionIcon: 'apple',
    whatHappens: {
      bullets: [
        { fi: 'Luumassa vähenee ja luun rakenne huokoistuu.', uk: 'Кісткова маса зменшується, кістки стають крихкими.' },
        { fi: 'Usein oireeton ennen ensimmäistä murtumaa.', uk: 'Часто протікає непомітно до першого перелому.' },
      ],
    },
    symptoms: [
      { icon: 'bone-break', label: { fi: 'Helpot murtumat', uk: 'Легкі переломи' } },
      { icon: 'pain', label: { fi: 'Selkäkipu (nikamat)', uk: 'Біль у спині' } },
      { icon: 'weight', label: { fi: 'Pituuden lyheneminen', uk: 'Зменшення зросту' } },
      { icon: 'dizziness', label: { fi: 'Kaatumisriski', uk: 'Ризик падінь' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa riittävä kalsium (ruoka/lisä) ja D-vitamiinin saanti.', uk: 'Рекомендуй достатню кількість кальцію і вітаміну D.' },
      { fi: 'Kannusta monipuoliseen lihas- ja tasapainoharjoitteluun.', uk: 'Заохочуй вправи на силу м’язів і рівновагу.' },
      { fi: 'Poista kodin kompastumisesteet ja tue lääkehoitoa.', uk: 'Допоможи зробити дім безпечним від падінь.' },
    ],
    alert: {
      fi: 'Kaatumisen jälkeinen kova selkä- tai lonkkakipu — epäile murtumaa ja ohjaa kuvantamiseen!',
      uk: 'Різкий біль у спині або стегні після падіння — виключи перелом!',
    },
  },
  {
    id: 'msk-selkakipu',
    number: 79,
    categoryId: 'tuki_liikunta',
    cardType: 'disease',
    title: { fi: 'VÄLILEVYTYRÄ & SELKÄKIPU', uk: 'ГРИЖА ДИСКА І БІЛЬ У СПИНІ' },
    subtitle: {
      fi: 'Hermojuuren ärsytys (iskias) ja selän akuutti kipu.',
      uk: 'Компресія нервового корінця (ішіас) і біль у попереку.',
    },
    mainIcon: 'bone',
    actionIcon: 'pain',
    whatHappens: {
      bullets: [
        { fi: 'Välilevy pullistuu ja voi painaa selkäydinhermoa.', uk: 'Міжхребцевий диск випинається і тисне на нерв.' },
        { fi: 'Kipu säteilee usein pakarasta alaraajaan.', uk: 'Біль часто віддає в сідницю та ногу.' },
      ],
    },
    symptoms: [
      { icon: 'pain', label: { fi: 'Säteilevä selkäkipu', uk: 'Біль, що віддає в ногу' } },
      { icon: 'dizziness', label: { fi: 'Puutuminen / pistely', uk: 'Оніміння / поколювання' } },
      { icon: 'fatigue', label: { fi: 'Lihasheikkous', uk: 'Слабкість у нозі' } },
      { icon: 'joint', label: { fi: 'Liikejäykkyys', uk: 'Скутість рухів' } },
    ],
    nursingActions: [
      { fi: 'Ohjaa kevyeen liikkeeseen (ei pitkää vuodelepoa) ja ergonomiaan.', uk: 'Заохочуй легкий рух (без тривалого постільного режиму).' },
      { fi: 'Hoida kipua ja arvioi alaraajojen lihasvoimaa ja tuntoa.', uk: 'Контролюй біль, силу м’язів та чутливість ніг.' },
      { fi: 'Tarkista aina myös virtsaamisen ja ulostamisen hallinta.', uk: 'Завжди перевіряй контроль сечопуску і дефекації.' },
    ],
    alert: {
      fi: 'Cauda equina: virtsaumpi, ulosteen karkailu tai ratsupaikka-puutuminen = välitön päivystysleikkaus!',
      uk: 'Синдром кінського хвоста: затримка сечі, нетримання калу, оніміння промежини = екстрена операція!',
    },
  },
];
