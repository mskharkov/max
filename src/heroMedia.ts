import type { Language } from './content'

type LocalizedCase = {
  category: string
  title: string
  kicker: string
  tags: string[]
  nav: string[]
}

export const heroVideos = [
  {
    id: 'barber',
    src: 'https://cdn.coverr.co/videos/coverr-cutting-hair-in-the-barbershop-6113/1080p.mp4',
    poster: 'https://cdn.coverr.co/videos/coverr-cutting-hair-in-the-barbershop-6113/thumbnail?width=1280',
    position: 'left',
  },
  {
    id: 'construction',
    src: 'https://cdn.coverr.co/videos/coverr-construction-workers-in-the-city-5507/1080p.mp4',
    poster: 'https://cdn.coverr.co/videos/coverr-construction-workers-in-the-city-5507/thumbnail?width=1280',
    position: 'center',
  },
  {
    id: 'flowers',
    src: 'https://cdn.coverr.co/videos/coverr-flower-shop-1612/1080p.mp4',
    poster: 'https://cdn.coverr.co/videos/coverr-flower-shop-1612/thumbnail?width=1280',
    position: 'right',
  },
] as const

export const featuredCases: Record<Language, LocalizedCase[]> = {
  pl: [
    {
      category: 'Beauty studio',
      title: 'Barber premium',
      kicker: 'Spokojny klimat, szybki zapis, lokalne zaufanie',
      tags: ['Book now', 'Męskie strzyżenie', 'Premium care'],
      nav: ['Usługi', 'Galeria', 'Zespół', 'Kontakt'],
    },
    {
      category: 'Budownictwo',
      title: 'Renowacje i wykończenia',
      kicker: 'Mocna oferta dla klientów, którzy chcą konkretów od pierwszego ekranu',
      tags: ['Wycena 24h', 'Mieszkania', 'Ekipa'],
      nav: ['Zakres', 'Realizacje', 'Opinie', 'Kontakt'],
    },
    {
      category: 'Kwiaty i sklep',
      title: 'Flower shop',
      kicker: 'Lekka estetyka dla butikowej marki i lokalnego ruchu',
      tags: ['Bukiety', 'Dostawa', 'Instagram'],
      nav: ['Oferta', 'Kompozycje', 'Dostawa', 'Kontakt'],
    },
  ],
  ua: [
    {
      category: 'Beauty studio',
      title: 'Barber premium',
      kicker: 'Спокійна атмосфера, швидкий запис і локальна довіра',
      tags: ['Book now', 'Чоловічі стрижки', 'Premium care'],
      nav: ['Послуги', 'Галерея', 'Команда', 'Контакт'],
    },
    {
      category: 'Будівництво',
      title: 'Ремонт і оздоблення',
      kicker: 'Сильна подача для клієнтів, яким потрібна ясність з першого екрана',
      tags: ['Кошторис 24h', 'Квартири', 'Команда'],
      nav: ['Послуги', 'Проєкти', 'Відгуки', 'Контакт'],
    },
    {
      category: 'Квіти і магазин',
      title: 'Flower shop',
      kicker: 'Легка естетика для бутікового бренду й локального трафіку',
      tags: ['Букети', 'Доставка', 'Instagram'],
      nav: ['Каталог', 'Композиції', 'Доставка', 'Контакт'],
    },
  ],
  ru: [
    {
      category: 'Beauty studio',
      title: 'Barber premium',
      kicker: 'Спокойная атмосфера, быстрая запись и локальное доверие',
      tags: ['Book now', 'Мужские стрижки', 'Premium care'],
      nav: ['Услуги', 'Галерея', 'Команда', 'Контакт'],
    },
    {
      category: 'Строительство',
      title: 'Ремонт и отделка',
      kicker: 'Сильная подача для клиентов, которым нужна ясность с первого экрана',
      tags: ['Смета 24h', 'Квартиры', 'Бригада'],
      nav: ['Услуги', 'Проекты', 'Отзывы', 'Контакт'],
    },
    {
      category: 'Цветы и магазин',
      title: 'Flower shop',
      kicker: 'Легкая эстетика для бутикового бренда и локального трафика',
      tags: ['Букеты', 'Доставка', 'Instagram'],
      nav: ['Каталог', 'Композиции', 'Доставка', 'Контакт'],
    },
  ],
  en: [
    {
      category: 'Beauty studio',
      title: 'Barber premium',
      kicker: 'Calm atmosphere, easy booking, and local trust',
      tags: ['Book now', 'Men grooming', 'Premium care'],
      nav: ['Services', 'Gallery', 'Team', 'Contact'],
    },
    {
      category: 'Construction',
      title: 'Renovation and finish',
      kicker: 'A strong offer presentation for clients who need clarity from the first screen',
      tags: ['Quote 24h', 'Apartments', 'Crew'],
      nav: ['Scope', 'Projects', 'Reviews', 'Contact'],
    },
    {
      category: 'Flowers and store',
      title: 'Flower shop',
      kicker: 'A lighter aesthetic for a boutique brand and local demand',
      tags: ['Bouquets', 'Delivery', 'Instagram'],
      nav: ['Catalog', 'Arrangements', 'Delivery', 'Contact'],
    },
  ],
}

export const galleryImages = [
  'https://cdn.coverr.co/videos/coverr-cutting-hair-in-the-barbershop-6113/thumbnail?width=1280',
  'https://cdn.coverr.co/videos/coverr-construction-workers-in-the-city-5507/thumbnail?width=1280',
  'https://cdn.coverr.co/videos/coverr-flower-shop-1612/thumbnail?width=1280',
]
