import { useEffect, useMemo, useRef, useState } from 'react'
import { applyTheme, getInitialTheme, THEME_STORAGE_KEY, type Theme } from './theme'

type Language = 'pl' | 'ua' | 'ru' | 'en'

const languages: Language[] = ['pl', 'ua', 'ru', 'en']

const siteCopy = {
  pl: {
    nav: ['Landingi', 'Dla kogo', 'Case studies', 'Usługi', 'FAQ', 'Kontakt'],
    heroLabel: 'Biznes w Polsce',
    heroTitle: 'Mocna strona\nna nowy rynek',
    heroSub: 'Strona pod klucz.\nSzybko, jasno, premium.',
    cta: 'Omów projekt',
    stats: [
      { value: 500, suffix: '+', label: 'projektów' },
      { value: 20, suffix: '+', label: 'branż' },
      { value: 3, suffix: '', label: 'kraje' },
      { value: 95, suffix: '%', label: 'klientów otrzymuje zapytania' },
    ],
    statsLead: 'Dołącz do biznesów, które chcą wyglądać mocno już od pierwszego ekranu.',
    showcaseTitle: 'Rozwiązania pod branżę',
    showcaseText: 'Nie pokazujemy tych samych zdjęć. Pokazujemy, jak landing może pracować dla konkretnej usługi.',
    allInOneTitle: 'Everything in one flow',
    allInOneText: 'Od strony po domenę, branding i lekkie wsparcie sprzedaży. Bez chaosu i bez zbędnych warstw.',
    functionsTitle: 'Real business interfaces',
    functionsText: 'Kalkulatory, booking, szybka wycena i formularze, które wyglądają jak część strony, a nie obcy widget.',
    easyTitle: 'Łatwo zacząć',
    domainTitle: 'Znajdź dobrą domenę dla swojej strony',
    domainHint: 'Wyszukaj nazwę domeny',
    proofTitle: 'Trusted by businesses entering the European market',
    proofText: 'Pracujemy z usługami lokalnymi, które potrzebują jasnej prezentacji, szybkiego startu i pewnego pierwszego wrażenia.',
    faqTitle: 'Najczęstsze pytania',
    finalTitle: 'Zacznij swój сайт już dziś',
    finalText: 'Jedna dobra strona może od razu pokazać poziom Twojej usługi i zamienić uwagę w kontakt.',
    contactEyebrow: 'Kontakt',
    contactTitle: 'Omówmy Twój start',
    contactText: 'Zostaw kontakt. Odezwę się i podpowiem, jaki układ strony najlepiej pokaże Twoją usługę.',
    nameLabel: 'Imię',
    phoneLabel: 'Telefon',
    submitLabel: 'Wyślij zgłoszenie',
    contactSuccess: 'Dziękuję. Wiadomość została wysłana do Telegrama.',
    contactError: 'Nie udało się wysłać formularza. Sprawdź konfigurację Telegrama.',
    rodoLabel:
      'Wyrażam zgodę na przetwarzanie moich danych osobowych przez Jumboo w celu kontaktu w sprawie zapytania złożonego przez formularz. Szczegóły znajdują się w Polityce prywatności.',
  },
  ua: {
    nav: ['Лендінги', 'Для кого', 'Кейси', 'Послуги', 'FAQ', 'Контакт'],
    heroLabel: 'Бізнес у Польщі',
    heroTitle: 'Сильний сайт\nна новий ринок',
    heroSub: 'Сайт під ключ.\nШвидко, зрозуміло, premium.',
    cta: 'Обговорити проєкт',
    stats: [
      { value: 500, suffix: '+', label: 'проєктів' },
      { value: 20, suffix: '+', label: 'ніш' },
      { value: 3, suffix: '', label: 'країни' },
      { value: 95, suffix: '%', label: 'клієнтів отримують заявки' },
    ],
    statsLead: 'Приєднуйтесь до бізнесів, які хочуть виглядати сильно вже з першого екрана.',
    showcaseTitle: 'Рішення під нішу',
    showcaseText: 'Ми не повторюємо ті самі фото. Ми показуємо, як landing може працювати для конкретної послуги.',
    allInOneTitle: 'Everything in one flow',
    allInOneText: 'Від сторінки до домену, брендингу та легкої підтримки продажів. Без хаосу і зайвих шарів.',
    functionsTitle: 'Real business interfaces',
    functionsText: 'Калькулятори, booking, швидка оцінка та форми, які виглядають як частина сайту, а не сторонній widget.',
    easyTitle: 'Легко почати',
    domainTitle: 'Знайдіть хорошу доменну назву для сайту',
    domainHint: 'Пошук домену',
    proofTitle: 'Trusted by businesses entering the European market',
    proofText: 'Працюємо з локальними сервісами, яким потрібна чітка подача, швидкий старт і сильне перше враження.',
    faqTitle: 'Поширені питання',
    finalTitle: 'Почніть свій сайт уже сьогодні',
    finalText: 'Одна сильна сторінка може одразу показати рівень вашої послуги та привести реальні звернення.',
    contactEyebrow: 'Контакт',
    contactTitle: 'Обговорімо ваш старт',
    contactText: 'Залиште контакт, і я підкажу, яка структура сторінки найкраще покаже вашу послугу.',
    nameLabel: 'Імя',
    phoneLabel: 'Телефон',
    submitLabel: 'Надіслати заявку',
    contactSuccess: 'Дякую. Заявку відправлено в Telegram.',
    contactError: 'Не вдалося надіслати форму. Перевірте конфігурацію Telegram.',
    rodoLabel:
      'Я даю згоду на обробку моїх персональних даних компанією Jumboo з метою контакту щодо запиту, надісланого через цю форму. Деталі в Політиці конфіденційності.',
  },
  ru: {
    nav: ['Лендинги', 'Для кого', 'Кейсы', 'Услуги', 'FAQ', 'Контакт'],
    heroLabel: 'Бизнес в Польше',
    heroTitle: 'Сильный сайт\nна новый рынок',
    heroSub: 'Сайт под ключ.\nБыстро, понятно, premium.',
    cta: 'Обсудить проект',
    stats: [
      { value: 500, suffix: '+', label: 'проектов' },
      { value: 20, suffix: '+', label: 'ниш' },
      { value: 3, suffix: '', label: 'страны' },
      { value: 95, suffix: '%', label: 'клиентов получают заявки' },
    ],
    statsLead: 'Присоединяйтесь к бизнесам, которые хотят выглядеть сильно уже с первого экрана.',
    showcaseTitle: 'Решения под нишу',
    showcaseText: 'Мы не повторяем одни и те же фото. Мы показываем, как landing может работать для конкретной услуги.',
    allInOneTitle: 'Everything in one flow',
    allInOneText: 'От страницы до домена, брендинга и легкой поддержки продаж. Без хаоса и лишних слоев.',
    functionsTitle: 'Real business interfaces',
    functionsText: 'Калькуляторы, booking, быстрая оценка и формы, которые выглядят как часть сайта, а не чужой widget.',
    easyTitle: 'Легко начать',
    domainTitle: 'Найдите хорошее доменное имя для сайта',
    domainHint: 'Поиск домена',
    proofTitle: 'Trusted by businesses entering the European market',
    proofText: 'Работаем с локальными сервисами, которым нужна ясная подача, быстрый старт и сильное первое впечатление.',
    faqTitle: 'Частые вопросы',
    finalTitle: 'Запустите свой сайт уже сегодня',
    finalText: 'Одна сильная страница может сразу показать уровень вашей услуги и привести реальные обращения.',
    contactEyebrow: 'Контакт',
    contactTitle: 'Обсудим ваш старт',
    contactText: 'Оставьте контакт, и я подскажу, какая структура страницы лучше всего покажет вашу услугу.',
    nameLabel: 'Имя',
    phoneLabel: 'Телефон',
    submitLabel: 'Отправить заявку',
    contactSuccess: 'Спасибо. Заявка отправлена в Telegram.',
    contactError: 'Не удалось отправить форму. Проверьте конфигурацию Telegram.',
    rodoLabel:
      'Я даю согласие на обработку моих персональных данных компанией Jumboo с целью связи по запросу, отправленному через эту форму. Подробности указаны в Политике конфиденциальности.',
  },
  en: {
    nav: ['Landing pages', 'Who it is for', 'Case studies', 'Services', 'FAQ', 'Contact'],
    heroLabel: 'Business in Poland',
    heroTitle: 'A strong website\nfor a new market',
    heroSub: 'Built turnkey.\nFast, clear, premium.',
    cta: 'Discuss project',
    stats: [
      { value: 500, suffix: '+', label: 'projects' },
      { value: 20, suffix: '+', label: 'industries' },
      { value: 3, suffix: '', label: 'countries' },
      { value: 95, suffix: '%', label: 'clients receive enquiries' },
    ],
    statsLead: 'Join businesses that want to look strong from the very first screen.',
    showcaseTitle: 'Solutions by niche',
    showcaseText: 'We are not repeating the same photos. We are showing how a landing page can work for a specific service.',
    allInOneTitle: 'Everything in one flow',
    allInOneText: 'From page to domain, branding and light sales support. No chaos and no unnecessary layers.',
    functionsTitle: 'Real business interfaces',
    functionsText: 'Calculators, booking, fast quote flows and forms that feel like part of the website, not an external widget.',
    easyTitle: 'Easy to start',
    domainTitle: 'Find the right domain for your website',
    domainHint: 'Search for a domain',
    proofTitle: 'Trusted by businesses entering the European market',
    proofText: 'We work with local service businesses that need clarity, speed and a strong first impression.',
    faqTitle: 'Common questions',
    finalTitle: 'Start your website today',
    finalText: 'One strong page can immediately show the level of your service and turn attention into contact.',
    contactEyebrow: 'Contact',
    contactTitle: 'Let’s discuss your launch',
    contactText: 'Leave your contact details and I’ll suggest the page structure that best presents your service.',
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    submitLabel: 'Send request',
    contactSuccess: 'Thank you. The request has been sent to Telegram.',
    contactError: 'The form could not be sent. Check the Telegram configuration.',
    rodoLabel:
      'I consent to the processing of my personal data by Jumboo for the purpose of contacting me about the enquiry submitted through this form. Details are available in the Privacy policy.',
  },
} as const

const carouselCards = [
  {
    title: 'Renovation premium',
    subtitle: 'Offer, portfolio, contact',
    nav: ['Offer', 'Portfolio', 'Contact'],
    accent: 'Fast quote',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    tone: 'dark',
  },
  {
    title: 'Cleaning premium',
    subtitle: 'Packages, price list, quick booking',
    nav: ['Packages', 'Prices', 'FAQ'],
    accent: 'Book cleaning',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    tone: 'light',
  },
  {
    title: 'Solar solutions',
    subtitle: 'Calculator, lead form, audit',
    nav: ['Offer', 'Calculator', 'Contact'],
    accent: 'Check savings',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    tone: 'light',
  },
  {
    title: 'Handyman express',
    subtitle: 'Clear services and fast arrival',
    nav: ['Services', 'Prices', 'Book'],
    accent: 'Book visit',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    tone: 'dark',
  },
  {
    title: 'Beauty studio',
    subtitle: 'Editorial layout, booking, pricing',
    nav: ['Offer', 'Prices', 'Book'],
    accent: 'Book now',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    tone: 'light',
  },
  {
    title: 'Cafe delivery',
    subtitle: 'Menu, delivery, social proof',
    nav: ['Menu', 'Delivery', 'Reviews'],
    accent: 'See menu',
    image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80',
    tone: 'dark',
  },
  {
    title: 'Auto service',
    subtitle: 'Diagnostics, timing, location',
    nav: ['Service', 'Timing', 'Map'],
    accent: 'Reserve slot',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=80',
    tone: 'dark',
  },
] as const

const nicheShowcaseBasePl = [
  {
    menu: 'Kursy jezykowe',
    brand: 'Lingua Atelier',
    title: 'Kursy polskiego i niemieckiego',
    text: 'Plan zajec, poziomy, zapis online i szybkie pokazanie, dla kogo jest kurs.',
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80',
    nav: ['Kursy', 'Grafik', 'Cennik', 'Kontakt'],
    chips: ['A1-C1', 'Online / offline'],
    cta: 'Zapisz sie',
    insightTag: 'Dlaczego dziala',
    insightTitle: 'Kurs od razu staje sie czytelny',
    insightText: 'Na pierwszym ekranie klient widzi poziom, format zajec i prosty zapis bez dzwonienia.',
    insightItems: [
      { label: 'Poziomy', value: 'A1-C1' },
      { label: 'Format', value: 'online / stacjonarnie' },
      { label: 'Wejscie', value: 'test poziomu + zapis' },
    ],
    widgetTag: 'Flow',
    widgetStat: '3 kroki do zapisu',
    widgetTitle: 'Sciezka zapisu',
    widgetText: 'Grafik, test poziomu i formularz kontaktu zebrane w jednym miejscu.',
    widgetFields: ['Wybierz poziom', 'Wybierz format', 'Zostaw kontakt'],
    widgetButton: 'Zarezerwuj miejsce',
  },
  {
    menu: 'Fortepian',
    brand: 'Overture Haus',
    title: 'Lekcje fortepianu premium',
    text: 'Editorial landing z planem zajec, nauczycielem, probna lekcja i formularzem zapisu.',
    image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1400&q=80',
    nav: ['Lessons', 'Rates', 'About'],
    chips: ['1:1 classes', 'Probna lekcja'],
    cta: 'Umow probe',
    insightTag: 'Dlaczego dziala',
    insightTitle: 'Wysoki poziom czuc od razu',
    insightText: 'Styl, poziom i droga do kontaktu sa widoczne od pierwszych sekund.',
    insightItems: [
      { label: 'Format', value: 'lekcje 1:1' },
      { label: 'Trust', value: 'profil nauczyciela' },
      { label: 'CTA', value: 'probna lekcja' },
    ],
    widgetTag: 'Flow',
    widgetStat: 'book trial',
    widgetTitle: 'Premium piano lessons',
    widgetText: 'Lekcje prywatne, pakiety miesieczne i rezerwacja online w jednym bloku.',
    widgetFields: ['Prywatne lekcje', 'Pakiety miesieczne', 'Online booking'],
    widgetButton: 'Book trial',
  },
  {
    menu: 'Domy pod klucz',
    brand: 'Dom+',
    title: 'Budowa domow pod klucz',
    text: 'Landing z etapami budowy, wycena, galeria realizacji i lead form pod inwestora.',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
    nav: ['Etapy', 'Realizacje', 'Koszt', 'Kontakt'],
    chips: ['Kosztorys', 'Dom od 90m2'],
    cta: 'Policz koszt',
    insightTag: 'Pod budowlanke',
    insightTitle: 'Duza decyzja wymaga jasnej sciezki',
    insightText: 'Klient ma od razu widziec etapy, widezki kosztow i jak zaczac rozmowe.',
    insightItems: [
      { label: 'Etapy', value: 'od projektu do oddania' },
      { label: 'Trust', value: 'realizacje + zakres' },
      { label: 'Lead', value: 'szybka wycena' },
    ],
    widgetTag: 'Estimator',
    widgetStat: 'lead ready',
    widgetTitle: 'Scenariusz wyceny',
    widgetText: 'Landing prowadzi od zakresu budowy do formularza kontaktowego dla inwestora.',
    widgetFields: ['Zakres budowy', 'Termin startu', 'Budzet orientacyjny'],
    widgetButton: 'Oblicz wycene',
  },
  {
    menu: 'Transport',
    brand: 'North Route',
    title: 'Transport i przeprowadzki',
    text: 'Oferta tras, formularz wyceny, strefy obslugi i szybkie CTA dla pilnych zlecen.',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80',
    nav: ['Trasy', 'Wycena', 'Flota', 'Kontakt'],
    chips: ['24/7 dispatch', 'UE / PL'],
    cta: 'Zamow transport',
    insightTag: 'Pod szybka decyzje',
    insightTitle: 'Klient od razu rozumie trase i termin',
    insightText: 'Najwazniejsze jest tempo: zasieg, termin odbioru i szybkie wyslanie zapytania.',
    insightItems: [
      { label: 'Obszar', value: 'PL + UE' },
      { label: 'Tryb', value: 'pilne / planowane' },
      { label: 'Kontakt', value: '1 formularz wyceny' },
    ],
    widgetTag: 'Dispatch',
    widgetStat: '24/7',
    widgetTitle: 'Flow wyceny transportu',
    widgetText: 'Trasa, typ ladunku i termin odbioru ulozone w prosty formularz dla klienta.',
    widgetFields: ['Punkt A-B', 'Typ ladunku', 'Termin odbioru'],
    widgetButton: 'Wycen transport',
  },
  {
    menu: 'Ogrody pod klucz',
    brand: 'Green Forma',
    title: 'Landscape design pod klucz',
    text: 'Projekt, wizualizacja, realizacja i opieka sezonowa pokazane w jednej premium strukturze.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
    nav: ['Projekty', 'Pakiety', 'Realizacja', 'Kontakt'],
    chips: ['Projekt + realizacja', 'Wizualizacja'],
    cta: 'Umow konsultacje',
    insightTag: 'Pod decyzje premium',
    insightTitle: 'Klient widzi efekt jeszcze przed rozmowa',
    insightText: 'W tej niszy dziala obraz, proces i poczucie opieki od projektu do wykonania.',
    insightItems: [
      { label: 'Etap 1', value: 'audyt ogrodu' },
      { label: 'Etap 2', value: 'wizualizacja 3D' },
      { label: 'Etap 3', value: 'realizacja pod klucz' },
    ],
    widgetTag: 'Consultation',
    widgetStat: '2 dni do audytu',
    widgetTitle: 'Sciezka realizacji',
    widgetText: 'Landing prowadzi od inspiracji i pakietow do rezerwacji pierwszej konsultacji.',
    widgetFields: ['Typ dzialki', 'Zakres projektu', 'Termin konsultacji'],
    widgetButton: 'Rezerwuj audyt',
  },
  {
    menu: 'Sklep budowlany',
    brand: 'Buildmart',
    title: 'Sklep materialow budowlanych',
    text: 'Landing z kategoriami, szybkimi zamowieniami, dostawa i sekcja dla ekip wykonawczych.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
    nav: ['Kategorie', 'Dostawa', 'Dla ekip', 'Kontakt'],
    chips: ['Dostawa 24h', 'Oferta hurtowa'],
    cta: 'Sprawdz katalog',
    insightTag: 'Pod szybkie zamowienie',
    insightTitle: 'Oferta musi byc prosta i natychmiastowa',
    insightText: 'Klient szuka konkretu: kategorii, dostepnosci, ceny i szybkiego kontaktu z magazynem.',
    insightItems: [
      { label: 'Kategorie', value: 'cement, gips, chemia' },
      { label: 'Sprzedaz', value: 'detal + hurt' },
      { label: 'Dostawa', value: 'lokalna / na budowe' },
    ],
    widgetTag: 'Order flow',
    widgetStat: 'same day',
    widgetTitle: 'Blok zamowien',
    widgetText: 'Widoczne kategorie, szybkie zapytanie o cene i osobny moduł dla ekip.',
    widgetFields: ['Wybierz material', 'Ilosc / palety', 'Adres dostawy'],
    widgetButton: 'Zapytaj o cene',
  },
  {
    menu: 'Skrzynie biegow',
    brand: 'Gearbox Lab',
    title: 'Remont skrzyn automatycznych',
    text: 'Mocny landing pod diagnostyke, objawy, widełki kosztowe i szybkie zapisanie auta.',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80',
    nav: ['Objawy', 'Diagnostyka', 'Cennik', 'Kontakt'],
    chips: ['DSG / ZF / CVT', 'Diagnostyka'],
    cta: 'Umow diagnoze',
    insightTag: 'Pod zaufanie',
    insightTitle: 'Najpierw objawy, potem decyzja',
    insightText: 'Klient nie szuka designu, tylko pewnosci: co sie dzieje, ile to moze kosztowac i gdzie przyjechac.',
    insightItems: [
      { label: 'Objawy', value: 'szarpanie / opoznienie / blad' },
      { label: 'Trust', value: 'modele skrzyn + proces' },
      { label: 'Lead', value: 'rezerwacja diagnozy' },
    ],
    widgetTag: 'Diagnostics',
    widgetStat: '24h slot',
    widgetTitle: 'Formularz przyjecia auta',
    widgetText: 'Marka auta, rodzaj objawu i proponowany termin kontaktu w jednym miejscu.',
    widgetFields: ['Model auta', 'Objaw skrzyni', 'Preferowany termin'],
    widgetButton: 'Zglos auto',
  },
  {
    menu: 'Torty na zamowienie',
    brand: 'Atelier Cake',
    title: 'Torty pod zamowienie',
    text: 'Landing z galeria smakow, terminami, wielkoscia zamowienia i prostym formularzem rezerwacji.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1400&q=80',
    nav: ['Smaki', 'Galeria', 'Zamow', 'Kontakt'],
    chips: ['Wesela / urodziny', 'Custom design'],
    cta: 'Zamow tort',
    insightTag: 'Pod emocje i termin',
    insightTitle: 'Klient musi szybko zobaczyc styl i termin',
    insightText: 'W tej niszy wazne sa zdjecia, rozmiary, terminy i poczucie, ze wszystko da sie zamowic bez chaosu.',
    insightItems: [
      { label: 'Oferta', value: 'smaki + rozmiary' },
      { label: 'Trust', value: 'galeria realizacji' },
      { label: 'Lead', value: 'data + okazja + kontakt' },
    ],
    widgetTag: 'Order',
    widgetStat: '72h lead time',
    widgetTitle: 'Szybki brief zamowienia',
    widgetText: 'Formularz prowadzi klienta przez date, liczbe osob i styl dekoracji.',
    widgetFields: ['Data wydarzenia', 'Liczba osob', 'Styl tortu'],
    widgetButton: 'Wyslij brief',
  },
  {
    menu: 'Kawiarnia',
    brand: 'Capsula',
    title: 'Kawiarnia i delivery',
    text: 'Menu, bestsellery, dostawa i social proof polaczone w landing dla lokalu premium.',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1400&q=80',
    nav: ['Menu', 'Delivery', 'About', 'Order'],
    chips: ['Best sellers', 'Avg 27 min'],
    cta: 'Zobacz menu',
    insightTag: 'Pod lokal i zamowienia',
    insightTitle: 'Najpierw apetyt, potem klik',
    insightText: 'Klient musi od razu zobaczyc produkty, dostawe i prosty przycisk zamowienia.',
    insightItems: [
      { label: 'Widok', value: 'menu + bestsellers' },
      { label: 'Dowod', value: 'opinie i social proof' },
      { label: 'Akcja', value: 'zamow online' },
    ],
    widgetTag: 'Delivery',
    widgetStat: 'avg 27 min',
    widgetTitle: 'Sciezka zamowienia',
    widgetText: 'Menu, adres dostawy i platnosc online zamkniete w jednym prostym flow.',
    widgetFields: ['Wybierz pozycje', 'Adres dostawy', 'Zaplac online'],
    widgetButton: 'Zamow teraz',
  },
] as const

const nicheShowcases = {
  pl: nicheShowcaseBasePl,
  ua: [
    {
      menu: 'Мовні курси',
      brand: 'Lingua Atelier',
      title: 'Курси польської та німецької',
      text: 'Розклад, рівні, онлайн-запис і швидке пояснення, для кого саме цей курс.',
      image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80',
      nav: ['Курси', 'Розклад', 'Ціни', 'Контакт'],
      chips: ['A1-C1', 'Онлайн / офлайн'],
      cta: 'Записатися',
      insightTag: 'Чому це працює',
      insightTitle: 'Курс одразу стає зрозумілим',
      insightText: 'На першому екрані клієнт бачить рівень, формат занять і простий запис без дзвінків.',
      insightItems: [
        { label: 'Рівні', value: 'A1-C1' },
        { label: 'Формат', value: 'онлайн / офлайн' },
        { label: 'Вхід', value: 'тест рівня + запис' },
      ],
      widgetTag: 'Flow',
      widgetStat: '3 кроки до запису',
      widgetTitle: 'Сценарій запису',
      widgetText: 'Розклад, тест рівня та форма контакту зібрані в одному місці.',
      widgetFields: ['Оберіть рівень', 'Оберіть формат', 'Залиште контакт'],
      widgetButton: 'Забронювати місце',
    },
    {
      menu: 'Фортепіано',
      brand: 'Overture Haus',
      title: 'Преміальні уроки фортепіано',
      text: 'Editorial landing з розкладом, викладачем, пробним уроком і формою запису.',
      image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1400&q=80',
      nav: ['Уроки', 'Тарифи', 'Про нас'],
      chips: ['1:1 заняття', 'Пробний урок'],
      cta: 'Запис на пробне',
      insightTag: 'Чому це працює',
      insightTitle: 'Рівень відчувається одразу',
      insightText: 'Стиль, рівень і шлях до контакту видно з перших секунд.',
      insightItems: [
        { label: 'Формат', value: 'уроки 1:1' },
        { label: 'Довіра', value: 'профіль викладача' },
        { label: 'CTA', value: 'пробний урок' },
      ],
      widgetTag: 'Flow',
      widgetStat: 'book trial',
      widgetTitle: 'Преміальні уроки фортепіано',
      widgetText: 'Приватні заняття, пакети та онлайн-бронювання в одному блоці.',
      widgetFields: ['Приватні уроки', 'Місячні пакети', 'Онлайн-бронювання'],
      widgetButton: 'Забронювати пробне',
    },
    {
      menu: 'Будинки під ключ',
      brand: 'Dom+',
      title: 'Будівництво будинків під ключ',
      text: 'Landing зі стадіями будівництва, кошторисом, реалізаціями та lead form для інвестора.',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
      nav: ['Етапи', 'Роботи', 'Вартість', 'Контакт'],
      chips: ['Кошторис', 'Будинок від 90м2'],
      cta: 'Порахувати вартість',
      insightTag: 'Під будівництво',
      insightTitle: 'Велике рішення потребує ясного шляху',
      insightText: 'Клієнт одразу має бачити етапи, діапазон бюджету і як почати розмову.',
      insightItems: [
        { label: 'Етапи', value: 'від проєкту до здачі' },
        { label: 'Довіра', value: 'реалізації + обсяг робіт' },
        { label: 'Lead', value: 'швидкий кошторис' },
      ],
      widgetTag: 'Estimator',
      widgetStat: 'lead ready',
      widgetTitle: 'Сценарій прорахунку',
      widgetText: 'Landing веде від обсягу будівництва до форми контакту для інвестора.',
      widgetFields: ['Обсяг будівництва', 'Дата старту', 'Орієнтовний бюджет'],
      widgetButton: 'Розрахувати кошторис',
    },
    {
      menu: 'Транспорт',
      brand: 'North Route',
      title: 'Транспорт і переїзди',
      text: 'Маршрути, форма оцінки, зона обслуговування та швидке CTA для термінових заявок.',
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80',
      nav: ['Маршрути', 'Оцінка', 'Флот', 'Контакт'],
      chips: ['24/7 dispatch', 'ЄС / PL'],
      cta: 'Замовити транспорт',
      insightTag: 'Для швидкого рішення',
      insightTitle: 'Клієнт одразу розуміє маршрут і термін',
      insightText: 'Найважливіше тут темп: охоплення, дата забору і швидке відправлення заявки.',
      insightItems: [
        { label: 'Зона', value: 'PL + ЄС' },
        { label: 'Режим', value: 'терміново / планово' },
        { label: 'Контакт', value: '1 форма оцінки' },
      ],
      widgetTag: 'Dispatch',
      widgetStat: '24/7',
      widgetTitle: 'Flow оцінки транспорту',
      widgetText: 'Маршрут, тип вантажу і дата забору зібрані в просту форму для клієнта.',
      widgetFields: ['Пункт A-B', 'Тип вантажу', 'Дата забору'],
      widgetButton: 'Оцінити перевезення',
    },
    {
      menu: 'Сади під ключ',
      brand: 'Green Forma',
      title: 'Ландшафтний дизайн під ключ',
      text: 'Проєкт, візуалізація, реалізація та сезонний догляд у єдиній преміальній структурі.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      nav: ['Проєкти', 'Пакети', 'Реалізація', 'Контакт'],
      chips: ['Проєкт + реалізація', 'Візуалізація'],
      cta: 'Запис на консультацію',
      insightTag: 'Для преміального вибору',
      insightTitle: 'Клієнт бачить результат ще до розмови',
      insightText: 'У цій ніші працює образ, процес і відчуття супроводу від концепції до виконання.',
      insightItems: [
        { label: 'Етап 1', value: 'аудит ділянки' },
        { label: 'Етап 2', value: '3D-візуалізація' },
        { label: 'Етап 3', value: 'реалізація під ключ' },
      ],
      widgetTag: 'Consultation',
      widgetStat: '2 дні до аудиту',
      widgetTitle: 'Сценарій реалізації',
      widgetText: 'Landing веде від натхнення та пакетів до бронювання першої консультації.',
      widgetFields: ['Тип ділянки', 'Обсяг проєкту', 'Дата консультації'],
      widgetButton: 'Забронювати аудит',
    },
    {
      menu: 'Будматеріали',
      brand: 'Buildmart',
      title: 'Магазин будматеріалів',
      text: 'Landing з категоріями, швидкими замовленнями, доставкою і окремим блоком для бригад.',
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
      nav: ['Категорії', 'Доставка', 'Для бригад', 'Контакт'],
      chips: ['Доставка 24h', 'Гуртові ціни'],
      cta: 'Переглянути каталог',
      insightTag: 'Для швидкого замовлення',
      insightTitle: 'Пропозиція має бути миттєво зрозумілою',
      insightText: 'Клієнт шукає конкретику: категорію, наявність, ціну і швидкий контакт зі складом.',
      insightItems: [
        { label: 'Категорії', value: 'цемент, гіпс, хімія' },
        { label: 'Продаж', value: 'роздріб + гурт' },
        { label: 'Доставка', value: 'локально / на обєкт' },
      ],
      widgetTag: 'Order flow',
      widgetStat: 'same day',
      widgetTitle: 'Блок замовлення',
      widgetText: 'Категорії, швидкий запит на ціну і окремий модуль для бригад в одному місці.',
      widgetFields: ['Оберіть матеріал', 'Кількість / палети', 'Адреса доставки'],
      widgetButton: 'Запитати ціну',
    },
    {
      menu: 'Коробки передач',
      brand: 'Gearbox Lab',
      title: 'Ремонт автоматичних коробок',
      text: 'Сильний landing під діагностику, симптоми, діапазон вартості і швидкий запис авто.',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80',
      nav: ['Симптоми', 'Діагностика', 'Ціни', 'Контакт'],
      chips: ['DSG / ZF / CVT', 'Діагностика'],
      cta: 'Записати авто',
      insightTag: 'Для довіри',
      insightTitle: 'Спочатку симптоми, потім рішення',
      insightText: 'Клієнт шукає не дизайн, а впевненість: що сталося, скільки це може коштувати і куди приїхати.',
      insightItems: [
        { label: 'Симптоми', value: 'ривки / затримка / помилка' },
        { label: 'Довіра', value: 'типи коробок + процес' },
        { label: 'Lead', value: 'запис на діагностику' },
      ],
      widgetTag: 'Diagnostics',
      widgetStat: '24h slot',
      widgetTitle: 'Форма прийому авто',
      widgetText: 'Марка авто, тип симптому і бажаний час контакту в одному місці.',
      widgetFields: ['Модель авто', 'Симптом коробки', 'Бажана дата'],
      widgetButton: 'Надіслати авто',
    },
    {
      menu: 'Торти на замовлення',
      brand: 'Atelier Cake',
      title: 'Торти під замовлення',
      text: 'Landing з галереєю смаків, датами, розміром замовлення і простою формою бронювання.',
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1400&q=80',
      nav: ['Смаки', 'Галерея', 'Замовити', 'Контакт'],
      chips: ['Весілля / дні народження', 'Custom design'],
      cta: 'Замовити торт',
      insightTag: 'Для емоції і дати',
      insightTitle: 'Клієнт має одразу побачити стиль і термін',
      insightText: 'У цій ніші важливі фото, розміри, дати і відчуття, що все можна замовити без хаосу.',
      insightItems: [
        { label: 'Пропозиція', value: 'смаки + розміри' },
        { label: 'Довіра', value: 'галерея робіт' },
        { label: 'Lead', value: 'дата + подія + контакт' },
      ],
      widgetTag: 'Order',
      widgetStat: '72h lead time',
      widgetTitle: 'Швидкий brief замовлення',
      widgetText: 'Форма веде клієнта через дату, кількість гостей і стиль декору.',
      widgetFields: ['Дата події', 'Кількість гостей', 'Стиль торта'],
      widgetButton: 'Надіслати brief',
    },
    {
      menu: 'Кавярня',
      brand: 'Capsula',
      title: 'Кавярня і delivery',
      text: 'Меню, бестселери, доставка і social proof зібрані в landing для преміального локалу.',
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1400&q=80',
      nav: ['Меню', 'Доставка', 'Про нас', 'Замовити'],
      chips: ['Best sellers', 'Avg 27 min'],
      cta: 'Переглянути меню',
      insightTag: 'Для локалу і замовлень',
      insightTitle: 'Спочатку апетит, потім клік',
      insightText: 'Клієнт має одразу побачити продукти, доставку і просту кнопку замовлення.',
      insightItems: [
        { label: 'Вид', value: 'меню + хіти' },
        { label: 'Доказ', value: 'відгуки і social proof' },
        { label: 'Дія', value: 'замовити онлайн' },
      ],
      widgetTag: 'Delivery',
      widgetStat: 'avg 27 min',
      widgetTitle: 'Сценарій замовлення',
      widgetText: 'Меню, адреса доставки і онлайн-оплата зібрані в одному flow.',
      widgetFields: ['Оберіть позиції', 'Адреса доставки', 'Оплата онлайн'],
      widgetButton: 'Замовити зараз',
    },
  ],
  ru: [
    {
      menu: 'Языковые курсы',
      brand: 'Lingua Atelier',
      title: 'Курсы польского и немецкого',
      text: 'Расписание, уровни, онлайн-запись и быстрое объяснение, для кого этот курс.',
      image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80',
      nav: ['Курсы', 'Расписание', 'Цены', 'Контакт'],
      chips: ['A1-C1', 'Онлайн / офлайн'],
      cta: 'Записаться',
      insightTag: 'Почему это работает',
      insightTitle: 'Курс сразу становится понятным',
      insightText: 'На первом экране клиент видит уровень, формат занятий и простой вход без звонков.',
      insightItems: [
        { label: 'Уровни', value: 'A1-C1' },
        { label: 'Формат', value: 'онлайн / офлайн' },
        { label: 'Вход', value: 'тест уровня + запись' },
      ],
      widgetTag: 'Flow',
      widgetStat: '3 шага до записи',
      widgetTitle: 'Сценарий записи',
      widgetText: 'Расписание, тест уровня и форма контакта собраны в одном месте.',
      widgetFields: ['Выберите уровень', 'Выберите формат', 'Оставьте контакт'],
      widgetButton: 'Забронировать место',
    },
    {
      menu: 'Фортепиано',
      brand: 'Overture Haus',
      title: 'Премиальные уроки фортепиано',
      text: 'Editorial landing с расписанием, преподавателем, пробным уроком и формой записи.',
      image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1400&q=80',
      nav: ['Уроки', 'Тарифы', 'О нас'],
      chips: ['1:1 занятия', 'Пробный урок'],
      cta: 'Записаться на пробный',
      insightTag: 'Почему это работает',
      insightTitle: 'Уровень ощущается сразу',
      insightText: 'Стиль, уровень и путь к контакту видны с первых секунд.',
      insightItems: [
        { label: 'Формат', value: 'уроки 1:1' },
        { label: 'Доверие', value: 'профиль преподавателя' },
        { label: 'CTA', value: 'пробный урок' },
      ],
      widgetTag: 'Flow',
      widgetStat: 'book trial',
      widgetTitle: 'Премиальные уроки фортепиано',
      widgetText: 'Частные занятия, пакеты и онлайн-бронирование в одном блоке.',
      widgetFields: ['Частные уроки', 'Месячные пакеты', 'Онлайн-бронирование'],
      widgetButton: 'Забронировать пробный',
    },
    {
      menu: 'Дома под ключ',
      brand: 'Dom+',
      title: 'Строительство домов под ключ',
      text: 'Landing со стадиями строительства, сметой, реализованными объектами и lead form для инвестора.',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
      nav: ['Этапы', 'Работы', 'Стоимость', 'Контакт'],
      chips: ['Смета', 'Дом от 90м2'],
      cta: 'Рассчитать стоимость',
      insightTag: 'Под строительство',
      insightTitle: 'Большое решение требует ясного пути',
      insightText: 'Клиент должен сразу видеть этапы, диапазон бюджета и как начать разговор.',
      insightItems: [
        { label: 'Этапы', value: 'от проекта до сдачи' },
        { label: 'Доверие', value: 'реализации + объем работ' },
        { label: 'Lead', value: 'быстрая смета' },
      ],
      widgetTag: 'Estimator',
      widgetStat: 'lead ready',
      widgetTitle: 'Сценарий расчета',
      widgetText: 'Landing ведет от объема строительства до формы контакта для инвестора.',
      widgetFields: ['Объем строительства', 'Дата старта', 'Ориентировочный бюджет'],
      widgetButton: 'Рассчитать смету',
    },
    {
      menu: 'Транспорт',
      brand: 'North Route',
      title: 'Транспорт и переезды',
      text: 'Маршруты, форма оценки, зона обслуживания и быстрое CTA для срочных заявок.',
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80',
      nav: ['Маршруты', 'Оценка', 'Флот', 'Контакт'],
      chips: ['24/7 dispatch', 'ЕС / PL'],
      cta: 'Заказать транспорт',
      insightTag: 'Для быстрого решения',
      insightTitle: 'Клиент сразу понимает маршрут и срок',
      insightText: 'Здесь важен темп: география, дата забора и быстрая отправка заявки.',
      insightItems: [
        { label: 'Зона', value: 'PL + ЕС' },
        { label: 'Режим', value: 'срочно / планово' },
        { label: 'Контакт', value: '1 форма оценки' },
      ],
      widgetTag: 'Dispatch',
      widgetStat: '24/7',
      widgetTitle: 'Flow оценки транспорта',
      widgetText: 'Маршрут, тип груза и дата забора собраны в простой форме для клиента.',
      widgetFields: ['Пункт A-B', 'Тип груза', 'Дата забора'],
      widgetButton: 'Оценить перевозку',
    },
    {
      menu: 'Ландшафт',
      brand: 'Green Forma',
      title: 'Ландшафтный дизайн под ключ',
      text: 'Проект, визуализация, реализация и сезонный уход собраны в одной премиальной структуре.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      nav: ['Проекты', 'Пакеты', 'Реализация', 'Контакт'],
      chips: ['Проект + реализация', 'Визуализация'],
      cta: 'Записаться на консультацию',
      insightTag: 'Для премиального выбора',
      insightTitle: 'Клиент видит результат еще до разговора',
      insightText: 'В этой нише работает образ, процесс и ощущение сопровождения от идеи до результата.',
      insightItems: [
        { label: 'Этап 1', value: 'аудит участка' },
        { label: 'Этап 2', value: '3D-визуализация' },
        { label: 'Этап 3', value: 'реализация под ключ' },
      ],
      widgetTag: 'Consultation',
      widgetStat: '2 дня до аудита',
      widgetTitle: 'Сценарий реализации',
      widgetText: 'Landing ведет от вдохновения и пакетов к бронированию первой консультации.',
      widgetFields: ['Тип участка', 'Объем проекта', 'Дата консультации'],
      widgetButton: 'Забронировать аудит',
    },
    {
      menu: 'Стройматериалы',
      brand: 'Buildmart',
      title: 'Магазин стройматериалов',
      text: 'Landing с категориями, быстрыми заказами, доставкой и отдельным блоком для бригад.',
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
      nav: ['Категории', 'Доставка', 'Для бригад', 'Контакт'],
      chips: ['Доставка 24h', 'Опт'],
      cta: 'Открыть каталог',
      insightTag: 'Для быстрого заказа',
      insightTitle: 'Предложение должно считываться мгновенно',
      insightText: 'Клиент ищет конкретику: категорию, наличие, цену и быстрый контакт со складом.',
      insightItems: [
        { label: 'Категории', value: 'цемент, гипс, химия' },
        { label: 'Продажа', value: 'розница + опт' },
        { label: 'Доставка', value: 'локально / на объект' },
      ],
      widgetTag: 'Order flow',
      widgetStat: 'same day',
      widgetTitle: 'Блок заказа',
      widgetText: 'Категории, быстрый запрос цены и отдельный модуль для бригад в одном месте.',
      widgetFields: ['Выберите материал', 'Количество / палеты', 'Адрес доставки'],
      widgetButton: 'Запросить цену',
    },
    {
      menu: 'Коробки передач',
      brand: 'Gearbox Lab',
      title: 'Ремонт автоматических коробок',
      text: 'Сильный landing под диагностику, симптомы, диапазон стоимости и быстрый прием авто.',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80',
      nav: ['Симптомы', 'Диагностика', 'Цены', 'Контакт'],
      chips: ['DSG / ZF / CVT', 'Диагностика'],
      cta: 'Записать авто',
      insightTag: 'Для доверия',
      insightTitle: 'Сначала симптомы, потом решение',
      insightText: 'Клиент ищет не дизайн, а уверенность: что случилось, сколько это может стоить и куда ехать.',
      insightItems: [
        { label: 'Симптомы', value: 'рывки / задержка / ошибка' },
        { label: 'Доверие', value: 'типы коробок + процесс' },
        { label: 'Lead', value: 'запись на диагностику' },
      ],
      widgetTag: 'Diagnostics',
      widgetStat: '24h slot',
      widgetTitle: 'Форма приема авто',
      widgetText: 'Марка авто, симптом и желаемое время контакта собраны в одном месте.',
      widgetFields: ['Модель авто', 'Симптом коробки', 'Желаемая дата'],
      widgetButton: 'Отправить авто',
    },
    {
      menu: 'Торты на заказ',
      brand: 'Atelier Cake',
      title: 'Торты под заказ',
      text: 'Landing с галереей вкусов, датами, размером заказа и простой формой бронирования.',
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1400&q=80',
      nav: ['Вкусы', 'Галерея', 'Заказать', 'Контакт'],
      chips: ['Свадьбы / дни рождения', 'Custom design'],
      cta: 'Заказать торт',
      insightTag: 'Для эмоции и срока',
      insightTitle: 'Клиент должен сразу увидеть стиль и дату',
      insightText: 'Здесь важны фото, размеры, даты и ощущение, что все можно заказать без хаоса.',
      insightItems: [
        { label: 'Предложение', value: 'вкусы + размеры' },
        { label: 'Доверие', value: 'галерея работ' },
        { label: 'Lead', value: 'дата + повод + контакт' },
      ],
      widgetTag: 'Order',
      widgetStat: '72h lead time',
      widgetTitle: 'Быстрый brief заказа',
      widgetText: 'Форма проводит клиента через дату, количество гостей и стиль декора.',
      widgetFields: ['Дата события', 'Количество гостей', 'Стиль торта'],
      widgetButton: 'Отправить brief',
    },
    {
      menu: 'Кафе',
      brand: 'Capsula',
      title: 'Кафе и delivery',
      text: 'Меню, бестселлеры, доставка и social proof собраны в landing для премиального локала.',
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1400&q=80',
      nav: ['Меню', 'Доставка', 'О нас', 'Заказать'],
      chips: ['Best sellers', 'Avg 27 min'],
      cta: 'Посмотреть меню',
      insightTag: 'Для локала и заказов',
      insightTitle: 'Сначала аппетит, потом клик',
      insightText: 'Клиент должен сразу увидеть продукты, доставку и простую кнопку заказа.',
      insightItems: [
        { label: 'Вид', value: 'меню + хиты' },
        { label: 'Доказательство', value: 'отзывы и social proof' },
        { label: 'Действие', value: 'заказать онлайн' },
      ],
      widgetTag: 'Delivery',
      widgetStat: 'avg 27 min',
      widgetTitle: 'Сценарий заказа',
      widgetText: 'Меню, адрес доставки и онлайн-оплата собраны в одном flow.',
      widgetFields: ['Выберите позиции', 'Адрес доставки', 'Оплата онлайн'],
      widgetButton: 'Заказать сейчас',
    },
  ],
  en: [
    {
      menu: 'Language courses',
      brand: 'Lingua Atelier',
      title: 'Polish and German courses',
      text: 'Schedule, levels, online sign-up and a clear explanation of who the course is for.',
      image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80',
      nav: ['Courses', 'Schedule', 'Pricing', 'Contact'],
      chips: ['A1-C1', 'Online / offline'],
      cta: 'Book a place',
      insightTag: 'Why it works',
      insightTitle: 'The course becomes clear immediately',
      insightText: 'On the first screen the client sees the level, lesson format and a simple sign-up without calls.',
      insightItems: [
        { label: 'Levels', value: 'A1-C1' },
        { label: 'Format', value: 'online / offline' },
        { label: 'Entry', value: 'level test + sign-up' },
      ],
      widgetTag: 'Flow',
      widgetStat: '3 steps to enrol',
      widgetTitle: 'Sign-up journey',
      widgetText: 'Schedule, level test and contact form are gathered in one place.',
      widgetFields: ['Choose level', 'Choose format', 'Leave contact'],
      widgetButton: 'Reserve a place',
    },
    {
      menu: 'Piano lessons',
      brand: 'Overture Haus',
      title: 'Premium piano lessons',
      text: 'Editorial landing with schedule, teacher profile, trial lesson and booking form.',
      image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1400&q=80',
      nav: ['Lessons', 'Rates', 'About'],
      chips: ['1:1 classes', 'Trial lesson'],
      cta: 'Book trial',
      insightTag: 'Why it works',
      insightTitle: 'The level is felt right away',
      insightText: 'Style, quality and the path to contact are visible within seconds.',
      insightItems: [
        { label: 'Format', value: '1:1 lessons' },
        { label: 'Trust', value: 'teacher profile' },
        { label: 'CTA', value: 'trial lesson' },
      ],
      widgetTag: 'Flow',
      widgetStat: 'book trial',
      widgetTitle: 'Premium piano lessons',
      widgetText: 'Private lessons, monthly packs and online booking in one block.',
      widgetFields: ['Private lessons', 'Monthly packs', 'Online booking'],
      widgetButton: 'Book trial',
    },
    {
      menu: 'Turnkey homes',
      brand: 'Dom+',
      title: 'Turnkey house construction',
      text: 'Landing with stages, quote, built projects and a lead form for investors.',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
      nav: ['Stages', 'Projects', 'Cost', 'Contact'],
      chips: ['Quote flow', 'From 90m2'],
      cta: 'Estimate cost',
      insightTag: 'Built for construction',
      insightTitle: 'A big decision needs a clear path',
      insightText: 'The client should instantly see the stages, budget range and how to start the conversation.',
      insightItems: [
        { label: 'Stages', value: 'from design to handover' },
        { label: 'Trust', value: 'projects + work scope' },
        { label: 'Lead', value: 'fast estimate' },
      ],
      widgetTag: 'Estimator',
      widgetStat: 'lead ready',
      widgetTitle: 'Estimate flow',
      widgetText: 'The landing leads from building scope to a contact form for the investor.',
      widgetFields: ['Build scope', 'Start date', 'Approx. budget'],
      widgetButton: 'Calculate estimate',
    },
    {
      menu: 'Transport',
      brand: 'North Route',
      title: 'Transport and moving services',
      text: 'Routes, quote form, service area and quick CTA for urgent requests.',
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80',
      nav: ['Routes', 'Quote', 'Fleet', 'Contact'],
      chips: ['24/7 dispatch', 'EU / PL'],
      cta: 'Book transport',
      insightTag: 'Built for quick choice',
      insightTitle: 'The client understands route and timing instantly',
      insightText: 'Speed matters here: service area, pickup date and a fast enquiry route.',
      insightItems: [
        { label: 'Area', value: 'PL + EU' },
        { label: 'Mode', value: 'urgent / planned' },
        { label: 'Contact', value: 'one quote form' },
      ],
      widgetTag: 'Dispatch',
      widgetStat: '24/7',
      widgetTitle: 'Transport quote flow',
      widgetText: 'Route, cargo type and pickup date are structured in one clear client form.',
      widgetFields: ['Point A-B', 'Cargo type', 'Pickup date'],
      widgetButton: 'Estimate transport',
    },
    {
      menu: 'Landscape design',
      brand: 'Green Forma',
      title: 'Landscape design turnkey',
      text: 'Project, visualisation, implementation and seasonal care shown in one premium structure.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      nav: ['Projects', 'Packages', 'Implementation', 'Contact'],
      chips: ['Project + build', 'Visualisation'],
      cta: 'Book consultation',
      insightTag: 'For a premium decision',
      insightTitle: 'The client sees the result before the call',
      insightText: 'This niche needs image, process and a feeling of guidance from concept to execution.',
      insightItems: [
        { label: 'Step 1', value: 'site audit' },
        { label: 'Step 2', value: '3D visualisation' },
        { label: 'Step 3', value: 'turnkey delivery' },
      ],
      widgetTag: 'Consultation',
      widgetStat: '2 days to audit',
      widgetTitle: 'Delivery path',
      widgetText: 'The landing leads from inspiration and packages to the first consultation booking.',
      widgetFields: ['Plot type', 'Project scope', 'Consultation date'],
      widgetButton: 'Book audit',
    },
    {
      menu: 'Building materials',
      brand: 'Buildmart',
      title: 'Building materials store',
      text: 'Landing with categories, quick orders, delivery and a separate block for contractor teams.',
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
      nav: ['Categories', 'Delivery', 'For teams', 'Contact'],
      chips: ['24h delivery', 'Wholesale'],
      cta: 'Open catalogue',
      insightTag: 'For fast ordering',
      insightTitle: 'The offer has to be understood instantly',
      insightText: 'The client is looking for category, availability, price and quick contact with the warehouse.',
      insightItems: [
        { label: 'Categories', value: 'cement, plaster, chemicals' },
        { label: 'Sales', value: 'retail + wholesale' },
        { label: 'Delivery', value: 'local / site delivery' },
      ],
      widgetTag: 'Order flow',
      widgetStat: 'same day',
      widgetTitle: 'Order block',
      widgetText: 'Categories, quick price request and a dedicated module for teams in one place.',
      widgetFields: ['Choose material', 'Quantity / pallets', 'Delivery address'],
      widgetButton: 'Request price',
    },
    {
      menu: 'Gearbox repair',
      brand: 'Gearbox Lab',
      title: 'Automatic gearbox repair',
      text: 'A strong landing for diagnostics, symptoms, price range and quick vehicle intake.',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80',
      nav: ['Symptoms', 'Diagnostics', 'Pricing', 'Contact'],
      chips: ['DSG / ZF / CVT', 'Diagnostics'],
      cta: 'Book diagnosis',
      insightTag: 'Built for trust',
      insightTitle: 'Symptoms first, decision second',
      insightText: 'The client is looking for certainty: what happened, what it may cost and where to go.',
      insightItems: [
        { label: 'Symptoms', value: 'jerk / delay / error' },
        { label: 'Trust', value: 'gearbox types + process' },
        { label: 'Lead', value: 'diagnostic booking' },
      ],
      widgetTag: 'Diagnostics',
      widgetStat: '24h slot',
      widgetTitle: 'Vehicle intake form',
      widgetText: 'Car model, symptom and preferred contact time collected in one place.',
      widgetFields: ['Car model', 'Gearbox symptom', 'Preferred date'],
      widgetButton: 'Submit vehicle',
    },
    {
      menu: 'Custom cakes',
      brand: 'Atelier Cake',
      title: 'Custom cakes to order',
      text: 'Landing with flavour gallery, dates, order size and a simple booking form.',
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1400&q=80',
      nav: ['Flavours', 'Gallery', 'Order', 'Contact'],
      chips: ['Weddings / birthdays', 'Custom design'],
      cta: 'Order cake',
      insightTag: 'For emotion and timing',
      insightTitle: 'The client must see style and date instantly',
      insightText: 'This niche relies on imagery, sizes, dates and the feeling that ordering is easy.',
      insightItems: [
        { label: 'Offer', value: 'flavours + sizes' },
        { label: 'Trust', value: 'portfolio gallery' },
        { label: 'Lead', value: 'date + event + contact' },
      ],
      widgetTag: 'Order',
      widgetStat: '72h lead time',
      widgetTitle: 'Quick order brief',
      widgetText: 'The form guides the client through date, guest count and decoration style.',
      widgetFields: ['Event date', 'Guest count', 'Cake style'],
      widgetButton: 'Send brief',
    },
    {
      menu: 'Cafe',
      brand: 'Capsula',
      title: 'Cafe and delivery',
      text: 'Menu, best sellers, delivery and social proof combined in a landing for a premium local venue.',
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1400&q=80',
      nav: ['Menu', 'Delivery', 'About', 'Order'],
      chips: ['Best sellers', 'Avg 27 min'],
      cta: 'See menu',
      insightTag: 'For venue and orders',
      insightTitle: 'Appetite first, click second',
      insightText: 'The client should instantly see products, delivery and a clear order action.',
      insightItems: [
        { label: 'View', value: 'menu + best sellers' },
        { label: 'Proof', value: 'reviews and social proof' },
        { label: 'Action', value: 'order online' },
      ],
      widgetTag: 'Delivery',
      widgetStat: 'avg 27 min',
      widgetTitle: 'Order flow',
      widgetText: 'Menu, delivery address and online payment combined in one simple flow.',
      widgetFields: ['Choose items', 'Delivery address', 'Pay online'],
      widgetButton: 'Order now',
    },
  ],
} as const

const faqItems = {
  pl: [
    {
      q: 'Czy musze sie znac na stronach, reklamie albo tekstach?',
      a: 'Nie. To jest wlasnie powod, dla ktorego ten format dziala. Prowadzimy Cie przez strukture, podpowiadamy co pokazac i skladamy strone tak, zeby byla zrozumiala dla klienta, a nie dla developera.',
    },
    {
      q: 'Czy to ma sens tylko dla jednej konkretnej branzy?',
      a: 'Nie. Landing dziala tam, gdzie trzeba szybko i jasno pokazac oferte: uslugi lokalne, kursy, budowlanka, beauty, transport, serwis, gastronomia. Uklad dostosowujemy do tego, jak klient wybiera w Twojej niszy.',
    },
    {
      q: 'Po co mi strona, skoro mam Instagram albo OLX?',
      a: 'Bo strona porzadkuje pierwsze wrazenie. To Twoje miejsce w internecie, gdzie klient od razu widzi czym sie zajmujesz, ile to kosztuje, jak wyglada proces i jak sie z Toba skontaktowac.',
    },
    {
      q: 'Czy strona moze byc wielojezyczna?',
      a: 'Tak. Od poczatku projektujemy uklad tak, zeby dobrze dzialal w PL, UA, RU i EN, bez rozjechanych przyciskow i przypadkowego tekstu.',
    },
    {
      q: 'Czy zrobicie wszystko pod klucz?',
      a: 'Tak. Mozemy przygotowac strukture, design, sklad, wdrozenie i podstawowe rzeczy wokol startu. Nie musisz zbierac kilku wykonawcow i laczyc tego samodzielnie.',
    },
    {
      q: 'Od jakiej kwoty mozna wystartowac?',
      a: 'Landing startuje od 799 zl. Glowny nacisk kladziemy nie na najtansza opcje, tylko na taka, ktora wyglada mocno i od razu pomaga zbierac zapytania.',
    },
  ],
  ua: [
    {
      q: 'Чи потрібно мені розбиратися у сайтах, рекламі чи текстах?',
      a: 'Ні. Саме тому такий формат і працює. Ми ведемо по структурі, підказуємо що показати першим і збираємо сторінку так, щоб вона була зрозуміла клієнту, а не тільки виконавцю.',
    },
    {
      q: 'Це працює тільки для якоїсь однієї ніші?',
      a: 'Ні. Landing працює там, де потрібно швидко і ясно показати послугу: локальні сервіси, курси, будівництво, beauty, транспорт, сервіс, HoReCa. Ми адаптуємо структуру під те, як клієнт обирає саме у вашій ніші.',
    },
    {
      q: 'Навіщо мені сайт, якщо вже є Instagram чи маркетплейси?',
      a: 'Тому що сайт збирає перше враження в одному місці. Клієнт одразу бачить чим ви займаєтеся, як це працює, скільки це може коштувати і як з вами звязатися.',
    },
    {
      q: 'Чи може сайт бути багатомовним?',
      a: 'Так. Від початку проєктуємо структуру так, щоб вона добре працювала в PL, UA, RU та EN без розїзду кнопок і блоків.',
    },
    {
      q: 'Чи можете ви зробити все під ключ?',
      a: 'Так. Можемо взяти на себе структуру, дизайн, збірку, запуск і базові речі навколо старту, щоб вам не потрібно було збирати кількох підрядників окремо.',
    },
    {
      q: 'З якої суми можна стартувати?',
      a: 'Landing стартує від 799 zł. Ми не женемося за найдешевшим варіантом, а робимо акцент на сильній подачі та зрозумілому потоці заявок.',
    },
  ],
  ru: [
    {
      q: 'Нужно ли мне разбираться в сайтах, рекламе или текстах?',
      a: 'Нет. Именно поэтому этот формат и работает. Мы ведем по структуре, подсказываем что показать в первую очередь и собираем страницу так, чтобы она была понятна клиенту, а не только исполнителю.',
    },
    {
      q: 'Это работает только для какой-то одной ниши?',
      a: 'Нет. Landing работает там, где нужно быстро и ясно показать услугу: локальные сервисы, курсы, строительство, beauty, транспорт, сервис, HoReCa. Мы адаптируем структуру под то, как клиент выбирает именно в вашей нише.',
    },
    {
      q: 'Зачем мне сайт, если уже есть Instagram или маркетплейсы?',
      a: 'Потому что сайт собирает первое впечатление в одном месте. Клиент сразу видит чем вы занимаетесь, как это работает, сколько это может стоить и как с вами связаться.',
    },
    {
      q: 'Может ли сайт быть многоязычным?',
      a: 'Да. Мы изначально проектируем структуру так, чтобы она нормально работала в PL, UA, RU и EN без разъехавшихся кнопок и блоков.',
    },
    {
      q: 'Можете ли вы сделать все под ключ?',
      a: 'Да. Мы можем взять на себя структуру, дизайн, сборку, запуск и базовый стартовый слой, чтобы вам не приходилось собирать нескольких подрядчиков отдельно.',
    },
    {
      q: 'С какой суммы можно стартовать?',
      a: 'Landing стартует от 799 zł. Мы делаем акцент не на самой дешевой опции, а на сильной подаче и понятном потоке заявок.',
    },
  ],
  en: [
    {
      q: 'Do I need to understand websites, ads or copy?',
      a: 'No. We guide the structure, help decide what should be shown first and build the page so it is clear for the client, not only for the creator.',
    },
    {
      q: 'Does this only work for one type of niche?',
      a: 'No. It works for local services, courses, construction, beauty, transport, service and hospitality. We adapt the layout to how people choose in your niche.',
    },
    {
      q: 'Why do I need a website if I already have Instagram or marketplace listings?',
      a: 'Because a website gives one clear place where the client quickly understands what you do, how it works and how to contact you.',
    },
    {
      q: 'Can the website be multilingual?',
      a: 'Yes. The structure is prepared for PL, UA, RU and EN from the start.',
    },
    {
      q: 'Can you do everything turnkey?',
      a: 'Yes. Structure, design, build and the basic launch layer can all be handled in one flow.',
    },
    {
      q: 'What is the starting budget?',
      a: 'Landing pages start from 799 zl. The focus is on a strong first impression and clear lead flow, not on looking cheap.',
    },
  ],
} as const

const ecosystemCards = [
  { title: 'Strony pod klucz', text: 'Od struktury po publikację.', accent: 'Start' },
  { title: 'Landing pages pod reklamy', text: 'Pod Google Ads i Meta.', accent: 'Lead flow' },
  { title: 'Strony prezentacyjne / cenniki', text: 'Jasna oferta i sekcje usług.', accent: 'Offer' },
  { title: 'Rozwiązania pod biznes', text: 'Układ pod realny typ klienta.', accent: 'Custom' },
  { title: 'Rejestracja domen', text: 'Krótka, czysta nazwa i konfiguracja.', accent: 'Domain' },
  { title: 'Branding / znaki towarowe', text: 'Lekka identyfikacja dla startu.', accent: 'Brand' },
] as const

const interfaceCards = [
  { title: 'Kalkulator kosztów', values: ['84 m2', 'Kompleksowy remont'], cta: 'Oblicz wstępnie' },
  { title: 'Forma zapisu', values: ['Imię i nazwisko', 'Termin wizyty'], cta: 'Zarezerwuj termin' },
  { title: 'Solar estimate', values: ['420 zł', 'Dom jednorodzinny'], cta: 'Sprawdź zwrot' },
  { title: 'Szybka wycena', values: ['Typ usługi', 'Lokalizacja'], cta: 'Wyślij zapytanie' },
] as const

const easyStartCards = ['Start w 2-3 dni', 'Gotowe szablony', 'Pomoc z treścią'] as const
const proofPoints = ['Polska', 'Niemcy', 'Europa usług lokalnych'] as const

function App() {
  const [language, setLanguage] = useState<Language>('pl')
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())
  const [activeIndex, setActiveIndex] = useState(2)
  const [activeNicheIndex, setActiveNicheIndex] = useState(0)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)
  const [countsReady, setCountsReady] = useState(false)
  const [displayCounts, setDisplayCounts] = useState([0, 0, 0, 0])
  const [hoverZone, setHoverZone] = useState<'left' | 'right' | null>(null)
  const [navSolid, setNavSolid] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [contactConsent, setContactConsent] = useState(false)
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [cookiesAccepted, setCookiesAccepted] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('studio_lp_cookies') === 'accepted'
  })
  const dragStartRef = useRef<number | null>(null)

  const copy = siteCopy[language]
  const nicheItems = nicheShowcases[language]
  const activeNiche = nicheItems[activeNicheIndex]
  const currentFaqItems = faqItems[language]
  const legalCopy: {
    cookiesTitle: string
    cookiesText: string
    accept: string
    privacy: string
    footerText: string
    rights: string
    privacyTitle: string
    themeToggle?: string
  } = {
    pl: {
      cookiesTitle: 'Ta strona używa plików cookie',
      cookiesText: 'Używamy podstawowych cookies dla działania strony oraz formularzy kontaktowych. Możesz zaakceptować ich użycie, aby korzystać z witryny zgodnie z wymaganiami UE.',
      accept: 'Akceptuję',
      privacy: 'Polityka prywatności',
      footerText: 'Landing pages dla biznesów usługowych w Polsce i Europie.',
      rights: 'Wszelkie prawa zastrzeżone.',
      privacyTitle: 'Polityka prywatności',
    },
    ua: {
      cookiesTitle: 'Цей сайт використовує cookie',
      cookiesText: 'Ми використовуємо базові cookies для роботи сайту та контактних форм. Ви можете погодитися на їх використання відповідно до вимог ЄС.',
      accept: 'Приймаю',
      privacy: 'Політика конфіденційності',
      footerText: 'Landing pages для сервісного бізнесу в Польщі та Європі.',
      rights: 'Усі права захищені.',
      privacyTitle: 'Політика конфіденційності',
    },
    ru: {
      cookiesTitle: 'Этот сайт использует cookie',
      cookiesText: 'Мы используем базовые cookies для работы сайта и контактных форм. Вы можете согласиться на их использование в соответствии с требованиями ЕС.',
      accept: 'Принимаю',
      privacy: 'Политика конфиденциальности',
      footerText: 'Landing pages для сервисного бизнеса в Польше и Европе.',
      rights: 'Все права защищены.',
      privacyTitle: 'Политика конфиденциальности',
    },
    en: {
      cookiesTitle: 'This website uses cookies',
      cookiesText: 'We use essential cookies for the website and contact forms to work properly. You can accept their use in line with EU requirements.',
      accept: 'Accept',
      privacy: 'Privacy policy',
      footerText: 'Landing pages for local service businesses in Poland and Europe.',
      rights: 'All rights reserved.',
      privacyTitle: 'Privacy policy',
      themeToggle: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
    },
  }[language]

  const themeToggleLabel =
    language === 'pl'
      ? theme === 'dark'
        ? 'Przełącz na jasny motyw'
        : 'Przełącz na ciemny motyw'
      : language === 'ua'
        ? theme === 'dark'
          ? 'Перемкнути на світлу тему'
          : 'Перемкнути на темну тему'
        : language === 'ru'
          ? theme === 'dark'
            ? 'Переключить на светлую тему'
            : 'Переключить на тёмную тему'
          : legalCopy.themeToggle

  const sceneCards = useMemo(() => {
    const total = carouselCards.length
    return carouselCards.map((card, index) => {
      const raw = index - activeIndex
      const wrapped = ((raw + total + total / 2) % total) - total / 2
      let slot: 'left' | 'center' | 'right' | 'hidden' = 'hidden'
      if (wrapped === 0) slot = 'center'
      else if (wrapped === -1) slot = 'left'
      else if (wrapped === 1) slot = 'right'
      return { ...card, index, slot }
    })
  }, [activeIndex])

  useEffect(() => {
    document.documentElement.lang = language === 'ua' ? 'uk' : language
  }, [language])

  useEffect(() => {
    applyTheme(theme)
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCountsReady(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    const target = document.getElementById('stats')
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!countsReady) return
    const targets = copy.stats.map((item) => item.value)
    const duration = 1200
    const start = performance.now()
    let frame = 0

    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1)
      setDisplayCounts(targets.map((value) => Math.round(value * progress)))
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [copy.stats, countsReady])

  const handlePointerDown = (clientX: number) => {
    dragStartRef.current = clientX
  }

  const handlePointerUp = (clientX: number) => {
    if (dragStartRef.current === null) return
    const delta = clientX - dragStartRef.current
    if (delta < -40) setActiveIndex((current) => (current + 1) % carouselCards.length)
    if (delta > 40) setActiveIndex((current) => (current - 1 + carouselCards.length) % carouselCards.length)
    dragStartRef.current = null
  }

  const handleSceneClick = (clientX: number, currentTarget: HTMLDivElement) => {
    const rect = currentTarget.getBoundingClientRect()
    const pct = (clientX - rect.left) / rect.width
    if (pct < 0.36) setActiveIndex((current) => (current - 1 + carouselCards.length) % carouselCards.length)
    else if (pct > 0.64) setActiveIndex((current) => (current + 1) % carouselCards.length)
  }

  const acceptCookies = () => {
    window.localStorage.setItem('studio_lp_cookies', 'accepted')
    setCookiesAccepted(true)
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactName.trim() || !contactPhone.trim() || !contactConsent) return

    setContactStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName.trim(),
          phone: contactPhone.trim(),
          consent: contactConsent,
          language,
        }),
      })

      if (!response.ok) throw new Error('Contact submit failed')

      setContactStatus('success')
      setContactName('')
      setContactPhone('')
      setContactConsent(false)
    } catch {
      setContactStatus('error')
    }
  }

  return (
    <div className="page-shell">
      <header className={`navbar ${navSolid ? 'navbar--solid' : ''}`}>
        <div className="navbar__inner">
          <a href="#hero" className="navbar__logo">
            <img src="/favicon.svg" alt="" className="brand-mark" />
            <span>Jumboo</span>
          </a>

          <nav className="navbar__links">
            {copy.nav.map((item, index) => (
              <a
                key={item}
                className="navbar__link"
                href={index === 0 ? '#hero' : index === 1 ? '#mockups' : index === 2 ? '#features' : index === 3 ? '#all-in-one' : index === 4 ? '#faq' : '#contact'}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="navbar__right">
            <a href="#contact" className="navbar__cta">
              {copy.cta}
            </a>

            <button
              type="button"
              className="theme-toggle"
              aria-label={themeToggleLabel ?? 'Toggle theme'}
              aria-pressed={theme === 'light'}
              onClick={toggleTheme}
            >
              <span className="theme-toggle__icon" aria-hidden="true">
                {theme === 'dark' ? '☀' : '☾'}
              </span>
              <span className="theme-toggle__label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <div className="lang-switcher">
              {languages.map((item) => (
                <button key={item} className={`lang-btn ${item === language ? 'active' : ''}`} onClick={() => setLanguage(item)}>
                  {item.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`navbar__burger ${mobileMenuOpen ? 'is-open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? 'is-open' : ''}`}>
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <strong className="mobile-menu__brand">
                <img src="/favicon.svg" alt="" className="brand-mark" />
                <span>Jumboo</span>
              </strong>
              <button type="button" className="mobile-menu__close" onClick={() => setMobileMenuOpen(false)}>
                Close
              </button>
            </div>

            <nav className="mobile-menu__links">
              {copy.nav.map((item, index) => (
                <a
                  key={item}
                  className="mobile-menu__link"
                  href={index === 0 ? '#hero' : index === 1 ? '#mockups' : index === 2 ? '#features' : index === 3 ? '#all-in-one' : index === 4 ? '#faq' : '#contact'}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>

            <a href="#contact" className="mobile-menu__cta" onClick={() => setMobileMenuOpen(false)}>
              {copy.cta}
            </a>

            <div className="mobile-menu__langs">
              <button type="button" className="mobile-menu__theme" onClick={toggleTheme} aria-label={themeToggleLabel ?? 'Toggle theme'}>
                <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
                <span>{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
              </button>

              {languages.map((item) => (
                <button
                  key={item}
                  className={`mobile-menu__lang ${item === language ? 'active' : ''}`}
                  onClick={() => setLanguage(item)}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="hero">
          <img className="hero__bg" src="/warszaw.webp" alt="" />
          <div className="hero__overlay" />

          <div className="hero__copy">
            <span className="hero__eyebrow">{copy.heroLabel}</span>
            <h1>{copy.heroTitle}</h1>
            <p>{copy.heroSub}</p>
            <a href="#contact" className="hero__button">
              {copy.cta}
            </a>
          </div>

          <div
            className="carousel-wrapper"
            id="mockups"
            onPointerDown={(event) => handlePointerDown(event.clientX)}
            onPointerUp={(event) => handlePointerUp(event.clientX)}
            onTouchStart={(event) => handlePointerDown(event.touches[0].clientX)}
            onTouchEnd={(event) => handlePointerUp(event.changedTouches[0].clientX)}
          >
            <div
              className="carousel-scene"
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect()
                const pct = (event.clientX - rect.left) / rect.width
                if (pct < 0.36) setHoverZone('left')
                else if (pct > 0.64) setHoverZone('right')
                else setHoverZone(null)
              }}
              onMouseLeave={() => setHoverZone(null)}
              onClick={(event) => {
                if (dragStartRef.current !== null) return
                handleSceneClick(event.clientX, event.currentTarget)
              }}
            >
              <div className={`carousel-zone carousel-zone--left ${hoverZone === 'left' ? 'is-visible' : ''}`}>Poprzedni</div>
              <div className={`carousel-zone carousel-zone--right ${hoverZone === 'right' ? 'is-visible' : ''}`}>Następny</div>

              {sceneCards.map((card) => (
                <article
                  key={card.title}
                  className={`carousel-card carousel-card--${card.slot} ${card.tone === 'light' ? 'light' : 'dark'}`}
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.52)), url(${card.image})`,
                  }}
                  onClick={() => card.slot !== 'hidden' && setActiveIndex(card.index)}
                >
                  <div className="carousel-card__browser">
                    <div className="carousel-card__dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="carousel-card__url">{card.title.toLowerCase().replace(/\s+/g, '')}.studio</div>
                  </div>
                  <div className="carousel-card__top">
                    <span className="carousel-card__brand">{card.title}</span>
                    <div className="carousel-card__nav">
                      {card.nav.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div className="carousel-card__bottom">
                    <div className="carousel-card__eyebrow">{card.subtitle}</div>
                    <h3>{card.title}</h3>
                    <p>{card.subtitle}</p>
                    <div className="carousel-card__actions">
                      <span className="carousel-card__chip">Lead form</span>
                      <span className="carousel-card__button">{card.accent}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="stats-band" id="stats">
          <p className="stats-band__lead">{copy.statsLead}</p>
          <div className="stats-grid">
            {copy.stats.map((item, index) => (
              <article key={item.label} className="stat-card">
                <strong>
                  {displayCounts[index]}
                  {item.suffix}
                </strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--light section--showcase" id="features">
          <div className="section__head">
            <span>{copy.showcaseTitle}</span>
            <h2>{copy.showcaseTitle}</h2>
            <p>{copy.showcaseText}</p>
          </div>

          <div className="niche-switcher">
            {nicheItems.map((item, index) => (
              <button
                key={item.menu}
                type="button"
                className={`niche-switcher__tab ${index === activeNicheIndex ? 'is-active' : ''}`}
                onClick={() => setActiveNicheIndex(index)}
              >
                {item.menu}
              </button>
            ))}
          </div>

          <div className="showcase-stack showcase-stack--niche">
            <article className="niche-hero-card">
              <div className="niche-hero-card__top">
                <span>{activeNiche.brand}</span>
                <nav>
                  {activeNiche.nav.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </nav>
              </div>

              <div className="niche-hero-card__visual">
                <img src={activeNiche.image} alt={activeNiche.title} />
                <div className="niche-hero-card__veil" />
                <div className="niche-hero-card__overlay">
                  <div className="niche-hero-card__chips">
                    {activeNiche.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                  <h3>{activeNiche.title}</h3>
                  <p>{activeNiche.text}</p>
                  <div className="niche-hero-card__cta">{activeNiche.cta}</div>
                </div>
              </div>
            </article>

            <div className="showcase-side-grid">
              <article className="solution-side solution-side--1 solution-side--showcase">
                <div className="solution-side__top">
                  <span>{activeNiche.insightTag}</span>
                  <strong>{activeNiche.brand}</strong>
                </div>
                <h3>{activeNiche.insightTitle}</h3>
                <p>{activeNiche.insightText}</p>
                <div className="solution-side__stack">
                  {activeNiche.insightItems.map((item) => (
                    <div key={item.label} className="solution-side__row solution-side__row--split">
                      <span className="solution-side__label">{item.label}</span>
                      <span className="solution-side__value">{item.value}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="solution-side solution-side--2 solution-side--showcase">
                <div className="solution-side__top">
                  <span>{activeNiche.widgetTag}</span>
                  <strong>{activeNiche.widgetStat}</strong>
                </div>
                <h3>{activeNiche.widgetTitle}</h3>
                <p>{activeNiche.widgetText}</p>
                <div className="solution-side__stack">
                  {activeNiche.widgetFields.map((field) => (
                    <div key={`${field}-secondary`} className="solution-side__row">
                      {field}
                    </div>
                  ))}
                  <button type="button" className="solution-side__button">
                    {activeNiche.widgetButton}
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--dark" id="all-in-one">
          <div className="section__head section__head--left">
            <span>All in one</span>
            <h2>{copy.allInOneTitle}</h2>
            <p>{copy.allInOneText}</p>
          </div>

          <div className="ecosystem-grid">
            {ecosystemCards.map((item, index) => (
              <article key={item.title} className={`ecosystem-card ecosystem-card--${(index % 3) + 1}`}>
                <div className="ecosystem-card__topline">
                  <span />
                  <span />
                </div>
                <div className="ecosystem-card__accent">{item.accent}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--light">
          <div className="section__head">
            <span>Interfaces</span>
            <h2>{copy.functionsTitle}</h2>
            <p>{copy.functionsText}</p>
          </div>

          <div className="interfaces-hero">
            {interfaceCards.map((item) => (
              <article key={item.title} className="interface-panel">
                <div className="interface-panel__header">
                  <strong>{item.title}</strong>
                  <span>Live block</span>
                </div>
                <div className="interface-panel__body">
                  {item.values.map((value) => (
                    <div key={value} className="interface-panel__field">
                      {value}
                    </div>
                  ))}
                  <button>{item.cta}</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--dark">
          <div className="section__head section__head--left">
            <span>Easy start</span>
            <h2>{copy.easyTitle}</h2>
          </div>

          <div className="easy-strip">
            {easyStartCards.map((item) => (
              <article key={item} className="easy-strip__card">
                {item}
              </article>
            ))}
          </div>
        </section>

        <section className="section section--light">
          <div className="section__head">
            <span>Domain</span>
            <h2>{copy.domainTitle}</h2>
          </div>

          <div className="domain-shell">
            <div className="domain-search domain-search--wide">
              <input type="text" value="twojanazwa.pl" readOnly aria-label={copy.domainHint} />
              <button>Search</button>
            </div>
          </div>
        </section>

        <section className="section section--dark">
          <div className="proof-shell">
            <div className="proof-block">
              <span>Social proof</span>
              <h2>{copy.proofTitle}</h2>
              <p>{copy.proofText}</p>
              <div className="proof-points">
                {proofPoints.map((item) => (
                  <div key={item} className="proof-point">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--dark" id="faq">
          <div className="section__head section__head--left">
            <span>FAQ</span>
            <h2>{copy.faqTitle}</h2>
          </div>

          <div className="faq-list">
            {currentFaqItems.map((item, index) => (
              <article key={item.q} className={`faq-row ${openFaqIndex === index ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-row__button"
                  onClick={() => setOpenFaqIndex((current) => (current === index ? -1 : index))}
                >
                  <strong>{item.q}</strong>
                  <span className="faq-row__icon">{openFaqIndex === index ? '−' : '+'}</span>
                </button>
                <div className="faq-row__answer">
                  <p>{item.a}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--dark section--cta" id="contact">
          <div className="contact-shell">
            <div className="final-cta final-cta--large final-cta--form">
              <span>{copy.contactEyebrow}</span>
              <h2>{copy.contactTitle}</h2>
              <p>{copy.contactText}</p>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label className="contact-form__field">
                <span>{copy.nameLabel}</span>
                <input
                  type="text"
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                  placeholder={copy.nameLabel}
                  autoComplete="name"
                  required
                />
              </label>

              <label className="contact-form__field">
                <span>{copy.phoneLabel}</span>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(event) => setContactPhone(event.target.value)}
                  placeholder="+48 000 000 000"
                  autoComplete="tel"
                  required
                />
              </label>

              <label className="contact-form__consent">
                <input
                  type="checkbox"
                  checked={contactConsent}
                  onChange={(event) => setContactConsent(event.target.checked)}
                  required
                />
                <span>
                  {copy.rodoLabel}{' '}
                  <button type="button" className="contact-form__privacy" onClick={() => setPrivacyOpen(true)}>
                    {legalCopy.privacy}
                  </button>
                </span>
              </label>

              <button type="submit" className="contact-form__submit" disabled={contactStatus === 'sending'}>
                {contactStatus === 'sending' ? '...' : copy.submitLabel}
              </button>

              {contactStatus === 'success' ? <p className="contact-form__message is-success">{copy.contactSuccess}</p> : null}
              {contactStatus === 'error' ? <p className="contact-form__message is-error">{copy.contactError}</p> : null}
            </form>
          </div>
        </section>

        <footer className="site-footer">
          <div className="site-footer__inner">
            <div className="site-footer__brand">
              <strong className="site-footer__logo">
                <img src="/favicon.svg" alt="" className="brand-mark" />
                <span>Jumboo</span>
              </strong>
              <p>{legalCopy.footerText}</p>
            </div>

            <div className="site-footer__links">
              <a href="#hero">Home</a>
              <a href="#features">Solutions</a>
              <a href="#faq">FAQ</a>
              <button type="button" onClick={() => setPrivacyOpen(true)}>
                {legalCopy.privacy}
              </button>
            </div>

            <div className="site-footer__meta">
              <span>© 2026 Jumboo</span>
              <span>{legalCopy.rights}</span>
            </div>
          </div>
        </footer>
      </main>

      {!cookiesAccepted ? (
        <div className="cookie-banner">
          <div className="cookie-banner__inner">
            <div className="cookie-banner__copy">
              <strong>{legalCopy.cookiesTitle}</strong>
              <p>{legalCopy.cookiesText}</p>
            </div>
            <div className="cookie-banner__actions">
              <button type="button" className="cookie-banner__link" onClick={() => setPrivacyOpen(true)}>
                {legalCopy.privacy}
              </button>
              <button type="button" className="cookie-banner__accept" onClick={acceptCookies}>
                {legalCopy.accept}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {privacyOpen ? (
        <div className="privacy-modal" role="dialog" aria-modal="true">
          <div className="privacy-modal__backdrop" onClick={() => setPrivacyOpen(false)} />
          <div className="privacy-modal__panel">
            <div className="privacy-modal__top">
              <strong>{legalCopy.privacyTitle}</strong>
              <button type="button" onClick={() => setPrivacyOpen(false)}>
                Close
              </button>
            </div>
            <div className="privacy-modal__body">
              <p>
                Jumboo processes contact form data only to answer enquiries about landing pages and related services.
              </p>
              <p>
                The data may include the name and phone number provided voluntarily by the visitor in the contact form.
              </p>
              <p>
                Essential cookies are used to ensure the website, consent banner and contact interactions work correctly. Form submission is based on the visitor consent expressed through the checkbox before sending.
              </p>
              <p>
                Users may request information, correction or deletion of their submitted personal data by contacting the site owner.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default App
