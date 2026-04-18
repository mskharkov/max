export type Language = 'pl' | 'ua' | 'ru' | 'en'

type Translation = {
  nav: {
    logo: string
    landing: string
    audience: string
    cases: string
    services: string
    faq: string
    contact: string
    cta: string
  }
  hero: {
    label: string
    title: string
    subtitle: string
    cta: string
    industries: string
    price: string
  }
  stats: string[]
  audience: { title: string; description: string; items: string[] }
  value: { eyebrow: string; title: string; text: string }
  showcase: { eyebrow: string; title: string; text: string; points: string[] }
  services: {
    eyebrow: string
    title: string
    primaryLabel: string
    primaryTitle: string
    primaryText: string
    secondaryLabel: string
    secondary: string[]
  }
  gallery: { eyebrow: string; title: string }
  process: { eyebrow: string; title: string; steps: string[] }
  faq: { title: string; items: Array<{ q: string; a: string }> }
  final: { title: string; text: string; cta: string }
  footer: { note: string; rights: string }
  mockups: Array<{ title: string; category: string; accent: string; metric: string }>
}

export const languages: Language[] = ['pl', 'ua', 'ru', 'en']

export const sectionIds = {
  hero: 'hero',
  audience: 'audience',
  cases: 'cases',
  services: 'services',
  faq: 'faq',
  contact: 'contact',
} as const

export const translations: Record<Language, Translation> = {
  pl: {
    nav: {
      logo: 'Studio LP',
      landing: 'Landingi',
      audience: 'Dla kogo',
      cases: 'Case studies',
      services: 'Usługi',
      faq: 'FAQ',
      contact: 'Kontakt',
      cta: 'Omów projekt',
    },
    hero: {
      label: 'Start biznesu w Polsce i Europie',
      title: 'Mocna strona dla tych,\nktórzy budują biznes na nowym rynku',
      subtitle:
        'Dla przedsiębiorców z Ukrainy. Żeby klienci od razu rozumieli ofertę, ufali i zostawiali zapytania.',
      cta: 'Omów projekt',
      industries: 'Remonty, cleaning, instalacje, serwis, beauty, HoReCa i inne usługi',
      price: 'Landing page od 799 zł',
    },
    stats: ['Jasna struktura', 'Strona pod zapytania', 'Dodatkowe usługi tylko gdy są potrzebne'],
    audience: {
      title: 'Dla kogo to działa najlepiej',
      description:
        'Usługi lokalne, które muszą szybko wzbudzić zaufanie i wytłumaczyć ofertę nowym klientom.',
      items: ['Remont mieszkań', 'Sprzątanie', 'Instalacje solarne', 'Złota rączka', 'Beauty', 'Kawiarnia i dostawa', 'Auto serwis', 'Montaż i serwis'],
    },
    value: {
      eyebrow: 'Główna wartość',
      title: 'To nie jest po prostu strona',
      text:
        'To czytelna prezentacja Twojego biznesu, dzięki której klient od razu rozumie co oferujesz i dlaczego warto Ci zaufać.',
    },
    showcase: {
      eyebrow: 'Jak to wygląda',
      title: 'Landing, który sprzedaje spokojem i klarownością',
      text:
        'Budujemy kompozycję, która prowadzi użytkownika od pierwszego wrażenia do kontaktu bez chaosu, bez przeładowania i bez tanich sztuczek.',
      points: [
        'Wyraźna oferta już na pierwszym ekranie',
        'Sekcje ułożone pod realne pytania klientów',
        'Język i struktura dopasowane do rynku w Polsce i Europie',
      ],
    },
    services: {
      eyebrow: 'Usługi',
      title: 'Landing page jest głównym produktem',
      primaryLabel: 'Główna oferta',
      primaryTitle: 'Landing page od 799 zł',
      primaryText:
        'Projekt, copy, struktura i wdrożenie w jednej spójnej prezentacji, która wygląda premium i pracuje na kontakt.',
      secondaryLabel: 'Dodatkowo, jeśli potrzebne',
      secondary: ['Analiza popytu', 'Start reklam', 'Podstawowa analityka', 'Materiały drukowane z QR'],
    },
    gallery: { eyebrow: 'Przykładowe kierunki', title: 'Biznesy, które od razu rozpoznasz' },
    process: {
      eyebrow: 'Proces',
      title: 'Krótko, jasno, bez przeciągania',
      steps: ['Omówienie', 'Struktura', 'Design', 'Wdrożenie', 'Start'],
    },
    faq: {
      title: 'Najczęstsze pytania',
      items: [
        {
          q: 'Czy pracujecie tylko z jedną branżą?',
          a: 'Nie. Specjalizujemy się w usługach lokalnych, gdzie liczy się zaufanie, czytelna oferta i szybki kontakt.',
        },
        {
          q: 'Czy mogę zamówić tylko landing?',
          a: 'Tak. To główna usługa. Pozostałe elementy dokładamy tylko wtedy, gdy naprawdę wzmacniają wynik.',
        },
        {
          q: 'Czy strona może być w kilku językach?',
          a: 'Tak. Od początku projektujemy strukturę tak, żeby treść działała po polsku, ukraińsku, rosyjsku i angielsku.',
        },
      ],
    },
    final: {
      title: 'Jeśli potrzebujesz mocnego startu, zacznij od właściwej prezentacji',
      text: 'Jedna strona może od razu pokazać poziom Twojej usługi i zamienić uwagę w realny kontakt.',
      cta: 'Omów projekt',
    },
    footer: {
      note: 'Premium landing pages dla przedsiębiorców z Ukrainy w Polsce i Europie',
      rights: 'Studio LP. Wszystkie prawa zastrzeżone.',
    },
    mockups: [
      { title: 'Remont mieszkań', category: 'Renowacja', accent: 'Nowy standard wnętrza', metric: 'Wyjazd i wycena w 24h' },
      { title: 'Cleaning premium', category: 'Usługi porządkowe', accent: 'Czysto, terminowo, spokojnie', metric: 'Abonament dla biur i mieszkań' },
      { title: 'Solar i montaż', category: 'Instalacje', accent: 'Energia dla domu i firmy', metric: 'Audyt + montaż pod klucz' },
      { title: 'Handyman service', category: 'Naprawy', accent: 'Małe prace bez chaosu', metric: 'Szybki termin w Twojej okolicy' },
      { title: 'Beauty room', category: 'Beauty', accent: 'Prywatna atmosfera i estetyka', metric: 'Rezerwacje i cennik online' },
      { title: 'Cafe delivery', category: 'HoReCa', accent: 'Menu, dostawa, social proof', metric: 'Lunch i kawa dla okolicy' },
      { title: 'Auto serwis', category: 'Motoryzacja', accent: 'Obsługa bez zbędnych słów', metric: 'Diagnostyka i szybkie terminy' },
    ],
  },
  ua: {
    nav: {
      logo: 'Studio LP',
      landing: 'Лендінги',
      audience: 'Для кого',
      cases: 'Кейси',
      services: 'Послуги',
      faq: 'FAQ',
      contact: 'Контакт',
      cta: 'Обговорити проєкт',
    },
    hero: {
      label: 'Запуск бізнесу в Польщі та Європі',
      title: 'Сильний сайт для тих,\nхто будує бізнес на новому ринку',
      subtitle: 'Для підприємців з України. Щоб вас одразу розуміли, вам довіряли й залишали заявки.',
      cta: 'Обговорити проєкт',
      industries: 'Ремонт, клінінг, монтаж, сервіс, beauty, HoReCa та інші послуги',
      price: 'Лендінг від 799 zł',
    },
    stats: ['Зрозуміла структура', 'Сайт під заявки', 'Додаткові послуги лише за потреби'],
    audience: {
      title: 'Кому це підходить найкраще',
      description:
        'Локальним сервісам, яким потрібно швидко викликати довіру та чітко пояснити пропозицію новому клієнту.',
      items: ['Ремонт квартир', 'Клінінг', 'Сонячні системи', 'Майстер на годину', 'Beauty', 'Кафе та доставка', 'Автосервіс', 'Монтаж і сервіс'],
    },
    value: {
      eyebrow: 'Головна цінність',
      title: 'Це не просто сайт',
      text: 'Це зрозуміла подача вашого бізнесу, щоб клієнт одразу побачив що ви пропонуєте і чому вам можна довіряти.',
    },
    showcase: {
      eyebrow: 'Як це виглядає',
      title: 'Лендінг, який продає спокоєм і ясністю',
      text:
        'Ми будуємо композицію, яка веде людину від першого враження до контакту без хаосу, перевантаження та дешевих прийомів.',
      points: [
        'Чітка пропозиція вже на першому екрані',
        'Секції зібрані навколо реальних запитань клієнта',
        'Мова і структура адаптовані під Польщу та Європу',
      ],
    },
    services: {
      eyebrow: 'Послуги',
      title: 'Лендінг є головним продуктом',
      primaryLabel: 'Головна пропозиція',
      primaryTitle: 'Лендінг від 799 zł',
      primaryText:
        'Дизайн, структура, тексти й збірка в одній цілісній подачі, яка виглядає дорого і приводить до контакту.',
      secondaryLabel: 'Додатково, якщо потрібно',
      secondary: ['Аналіз попиту', 'Запуск реклами', 'Базова аналітика', 'QR-поліграфія'],
    },
    gallery: { eyebrow: 'Приклади напрямів', title: 'Бізнеси, які впізнаються одразу' },
    process: {
      eyebrow: 'Процес',
      title: 'Коротко, чітко, без затягування',
      steps: ['Обговорення', 'Структура', 'Дизайн', 'Збірка', 'Запуск'],
    },
    faq: {
      title: 'Поширені питання',
      items: [
        {
          q: 'Ви працюєте лише з однією нішею?',
          a: 'Ні. Ми фокусуємось на локальних сервісах, де вирішальними є довіра, зрозуміла пропозиція та швидкий контакт.',
        },
        {
          q: 'Можна замовити тільки лендінг?',
          a: 'Так. Це головна послуга. Усе інше підключається лише тоді, коли реально посилює результат.',
        },
        {
          q: 'Сайт може бути кількома мовами?',
          a: 'Так. Ми від початку закладаємо структуру так, щоб тексти працювали польською, українською, російською та англійською.',
        },
      ],
    },
    final: {
      title: 'Якщо вам потрібен сильний старт, почніть із правильної подачі',
      text: 'Одна сторінка може одразу показати рівень вашої послуги й перетворити увагу на реальне звернення.',
      cta: 'Обговорити проєкт',
    },
    footer: {
      note: 'Преміальні лендінги для підприємців з України в Польщі та Європі',
      rights: 'Studio LP. Усі права захищено.',
    },
    mockups: [
      { title: 'Ремонт квартир', category: 'Реновація', accent: 'Новий стандарт інтерʼєру', metric: 'Виїзд і кошторис за 24 години' },
      { title: 'Cleaning premium', category: 'Клінінг', accent: 'Чисто, спокійно, вчасно', metric: 'Абонемент для офісів і квартир' },
      { title: 'Solar та монтаж', category: 'Інсталяції', accent: 'Енергія для дому та бізнесу', metric: 'Аудит і монтаж під ключ' },
      { title: 'Handyman service', category: 'Ремонт', accent: 'Дрібні роботи без хаосу', metric: 'Швидкий виїзд у ваш район' },
      { title: 'Beauty room', category: 'Beauty', accent: 'Приватна атмосфера та естетика', metric: 'Онлайн-запис і прайс' },
      { title: 'Cafe delivery', category: 'HoReCa', accent: 'Меню, доставка, довіра', metric: 'Ланчі та кава для району' },
      { title: 'Автосервіс', category: 'Авто', accent: 'Сервіс без зайвих слів', metric: 'Діагностика і швидкі слоти' },
    ],
  },
  ru: {
    nav: {
      logo: 'Studio LP',
      landing: 'Лендинги',
      audience: 'Для кого',
      cases: 'Кейсы',
      services: 'Услуги',
      faq: 'FAQ',
      contact: 'Контакт',
      cta: 'Обсудить проект',
    },
    hero: {
      label: 'Запуск бизнеса в Польше и Европе',
      title: 'Сильный сайт для тех,\nкто строит бизнес на новом рынке',
      subtitle: 'Для предпринимателей из Украины. Чтобы вас сразу понимали, вам доверяли и оставляли заявки.',
      cta: 'Обсудить проект',
      industries: 'Ремонт, клининг, монтаж, сервис, beauty, HoReCa и другие услуги',
      price: 'Лендинг от 799 zł',
    },
    stats: ['Понятная структура', 'Сайт под заявки', 'Дополнительные услуги только при необходимости'],
    audience: {
      title: 'Для кого это работает лучше всего',
      description:
        'Для локальных сервисов, которым нужно быстро вызвать доверие и ясно объяснить предложение новому клиенту.',
      items: ['Ремонт квартир', 'Клининг', 'Солнечные системы', 'Мастер на час', 'Beauty', 'Кафе и доставка', 'Автосервис', 'Монтаж и сервис'],
    },
    value: {
      eyebrow: 'Главная ценность',
      title: 'Это не просто сайт',
      text: 'Это понятная подача вашего бизнеса, чтобы клиент сразу понял что вы предлагаете и почему вам можно доверять.',
    },
    showcase: {
      eyebrow: 'Как это выглядит',
      title: 'Лендинг, который продает спокойствием и ясностью',
      text:
        'Мы строим композицию, которая ведет пользователя от первого впечатления к контакту без хаоса, перегруза и дешевых трюков.',
      points: [
        'Четкое предложение уже на первом экране',
        'Секции собраны вокруг реальных вопросов клиента',
        'Язык и структура адаптированы под Польшу и Европу',
      ],
    },
    services: {
      eyebrow: 'Услуги',
      title: 'Лендинг является главным продуктом',
      primaryLabel: 'Основное предложение',
      primaryTitle: 'Лендинг от 799 zł',
      primaryText:
        'Дизайн, структура, тексты и сборка в одной цельной подаче, которая выглядит дорого и приводит к контакту.',
      secondaryLabel: 'Дополнительно, если нужно',
      secondary: ['Анализ спроса', 'Запуск рекламы', 'Базовая аналитика', 'QR-полиграфия'],
    },
    gallery: { eyebrow: 'Примеры направлений', title: 'Бизнесы, которые узнаются сразу' },
    process: {
      eyebrow: 'Процесс',
      title: 'Коротко, ясно, без затягивания',
      steps: ['Обсуждение', 'Структура', 'Дизайн', 'Сборка', 'Запуск'],
    },
    faq: {
      title: 'Частые вопросы',
      items: [
        {
          q: 'Вы работаете только с одной нишей?',
          a: 'Нет. Мы фокусируемся на локальных услугах, где важны доверие, понятная подача и быстрый контакт.',
        },
        {
          q: 'Можно заказать только лендинг?',
          a: 'Да. Это основная услуга. Все остальное подключается только тогда, когда реально усиливает результат.',
        },
        {
          q: 'Сайт может быть на нескольких языках?',
          a: 'Да. Мы сразу проектируем структуру так, чтобы контент работал на польском, украинском, русском и английском.',
        },
      ],
    },
    final: {
      title: 'Если вам нужен сильный старт, начните с правильной подачи',
      text: 'Одна страница может сразу показать уровень вашей услуги и превратить внимание в реальное обращение.',
      cta: 'Обсудить проект',
    },
    footer: {
      note: 'Премиальные лендинги для предпринимателей из Украины в Польше и Европе',
      rights: 'Studio LP. Все права защищены.',
    },
    mockups: [
      { title: 'Ремонт квартир', category: 'Реновация', accent: 'Новый стандарт интерьера', metric: 'Выезд и смета за 24 часа' },
      { title: 'Cleaning premium', category: 'Клининг', accent: 'Чисто, спокойно, вовремя', metric: 'Абонемент для офисов и квартир' },
      { title: 'Solar и монтаж', category: 'Инсталляции', accent: 'Энергия для дома и бизнеса', metric: 'Аудит и монтаж под ключ' },
      { title: 'Handyman service', category: 'Ремонт', accent: 'Мелкие работы без хаоса', metric: 'Быстрый выезд по району' },
      { title: 'Beauty room', category: 'Beauty', accent: 'Приватная атмосфера и эстетика', metric: 'Онлайн-запись и прайс' },
      { title: 'Cafe delivery', category: 'HoReCa', accent: 'Меню, доставка, доверие', metric: 'Ланчи и кофе для района' },
      { title: 'Автосервис', category: 'Авто', accent: 'Сервис без лишних слов', metric: 'Диагностика и быстрые слоты' },
    ],
  },
  en: {
    nav: {
      logo: 'Studio LP',
      landing: 'Landing pages',
      audience: 'Who it is for',
      cases: 'Cases',
      services: 'Services',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Discuss project',
    },
    hero: {
      label: 'Launching a business in Poland and Europe',
      title: 'A strong website for people\nbuilding a business in a new market',
      subtitle: 'For entrepreneurs from Ukraine. So people understand your offer, trust you, and leave enquiries.',
      cta: 'Discuss project',
      industries: 'Renovation, cleaning, installation, service, beauty, HoReCa and other local services',
      price: 'Landing page from 799 zł',
    },
    stats: ['Clear structure', 'Built to generate enquiries', 'Extra services only when needed'],
    audience: {
      title: 'Who this works best for',
      description:
        'Local service businesses that need to build trust fast and explain the offer clearly to a new audience.',
      items: ['Apartment renovation', 'Cleaning services', 'Solar installation', 'Handyman', 'Beauty', 'Cafe and delivery', 'Auto service', 'Installation and repair'],
    },
    value: {
      eyebrow: 'Core value',
      title: 'This is not just a website',
      text: 'It is a clear presentation of your business so the client immediately understands what you offer and why they can trust you.',
    },
    showcase: {
      eyebrow: 'How it feels',
      title: 'A landing page that sells through clarity and confidence',
      text:
        'We build a composition that moves a visitor from first impression to contact without clutter, noise, or agency-style excess.',
      points: [
        'A clear offer on the very first screen',
        'Sections shaped around real customer questions',
        'Language and structure tuned for Poland and Europe',
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'Landing pages stay the main offer',
      primaryLabel: 'Primary offer',
      primaryTitle: 'Landing page from 799 zł',
      primaryText: 'Design, structure, copy and build in one focused presentation that looks premium and drives contact.',
      secondaryLabel: 'Additional, if needed',
      secondary: ['Demand research', 'Ads launch', 'Basic analytics', 'QR print materials'],
    },
    gallery: { eyebrow: 'Industry directions', title: 'Real businesses people recognize instantly' },
    process: {
      eyebrow: 'Process',
      title: 'Short, clear, and well paced',
      steps: ['Discovery', 'Structure', 'Design', 'Build', 'Launch'],
    },
    faq: {
      title: 'Common questions',
      items: [
        {
          q: 'Do you only work with one niche?',
          a: 'No. The focus is on local service businesses where trust, clarity, and fast contact matter most.',
        },
        {
          q: 'Can I order only the landing page?',
          a: 'Yes. That is the core product. Everything else is optional and added only if it strengthens the result.',
        },
        {
          q: 'Can the site support several languages?',
          a: 'Yes. We design the structure from the start so it works in Polish, Ukrainian, Russian, and English.',
        },
      ],
    },
    final: {
      title: 'If you need a strong start, begin with the right presentation',
      text: 'One page can immediately show the level of your business and turn attention into a real conversation.',
      cta: 'Discuss project',
    },
    footer: {
      note: 'Premium landing pages for entrepreneurs from Ukraine working in Poland and Europe',
      rights: 'Studio LP. All rights reserved.',
    },
    mockups: [
      { title: 'Apartment renovation', category: 'Renovation', accent: 'A new interior standard', metric: 'Visit and estimate in 24h' },
      { title: 'Cleaning premium', category: 'Cleaning', accent: 'Calm, clean, on time', metric: 'Subscriptions for flats and offices' },
      { title: 'Solar installation', category: 'Installations', accent: 'Energy for home and business', metric: 'Audit and turnkey build' },
      { title: 'Handyman service', category: 'Repair', accent: 'Small jobs without chaos', metric: 'Fast local availability' },
      { title: 'Beauty room', category: 'Beauty', accent: 'Private atmosphere and polish', metric: 'Bookings and pricing online' },
      { title: 'Cafe delivery', category: 'HoReCa', accent: 'Menu, delivery, social proof', metric: 'Lunch and coffee for the area' },
      { title: 'Auto service', category: 'Automotive', accent: 'Service without extra noise', metric: 'Diagnostics and quick slots' },
    ],
  },
}
