export const siteConfig = {
  name: 'Gullfoss Iceland',
  guideName: 'Gullfoss Waterfall Iceland',
  url: 'https://www.gullfossiceland.com',
  locales: ['en', 'zh', 'is', 'da'] as const,
  defaultLocale: 'en' as const,
};

export type SiteLocale = (typeof siteConfig.locales)[number];

/**
 * Single source of truth for the attraction.
 * Facts below come from the Google Maps listing for the site
 * ("Gullfoss Nature Reserve / Friðland við Gullfoss") and from the
 * Environment Agency of Iceland (Umhverfisstofnun). Keep every page and
 * every JSON-LD block reading from here so numbers never drift apart.
 */
export const ATTRACTION = {
  name: 'Gullfoss Waterfall',
  officialName: 'Friðland við Gullfoss',
  alternateNames: ['Gullfoss', 'Gullfoss Nature Reserve', 'Golden Falls', 'Gullfossfoss'],
  description:
    'Gullfoss is a two-tier waterfall on the Hvítá river in southwest Iceland, protected as a nature reserve since 1979 and one of the three core stops on the Golden Circle.',
  type: 'Waterfall / Nature Reserve',
  address: {
    streetAddress: 'Gullfoss, Route 35',
    postalCode: '846',
    addressLocality: 'Bláskógabyggð',
    addressRegion: 'Suðurland',
    addressCountry: 'IS',
    full: 'Gullfoss, Route 35, 846 Iceland',
  },
  geo: {
    latitude: 64.3281,
    longitude: -20.1225,
  },
  rating: {
    value: 4.8,
    reviewCount: 9143,
    checkedAt: 'October 2026',
    sourceLabel: 'Google Maps',
  },
  mapsUrl: 'https://maps.app.goo.gl/FKUpAyktZua15RVK8',
  embedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3028.5714285714284!2d-20.2988!3d64.3282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48d7168f9a6f8e6b%3A0x8b8b8b8b8b8b8b8b!2sGullfoss!5e0!3m2!1sen!2sis!4v1700000000000!5m2!1sen!2sis',
  openingHours: 'Open 24 hours, year-round (viewing areas and paths)',
  isAccessibleForFree: true,
  sameAs: [
    'https://ust.is/english/nature/protected-areas/nature-reserves/gullfoss/',
    'https://en.wikipedia.org/wiki/Gullfoss',
  ],
  image: '/gallery/Gullfoss Nature Reserve_03.jpg',
} as const;

const htmlLangByLocale: Record<SiteLocale, string> = {
  en: 'en',
  zh: 'zh-CN',
  is: 'is',
  da: 'da',
};

const hreflangByLocale: Record<SiteLocale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  is: 'is',
  da: 'da',
};

const homeSeoByLocale: Record<SiteLocale, { title: string; description: string }> = {
  en: {
    title: 'Gullfoss Waterfall, Iceland | Viewpoints, Parking & Winter Access',
    description:
      'Choose between the upper panorama and the lower spray trail at Gullfoss Waterfall. Find the right car park on Route 35 and check which paths can close in winter.',
  },
  zh: {
    title: '冰岛黄金瀑布 Gullfoss｜上下观景台、停车与冬季通行',
    description:
      '黄金瀑布只看一处选哪里？比较上层全景和下层近水步道，辨认 35 号公路旁的普通停车场、巴士与无障碍车位，了解冬季步道和楼梯封闭时如何调整路线。',
  },
  is: {
    title: 'Gullfoss á Íslandi | Útsýnisstaðir, bílastæði og vetrarfærð',
    description:
      'Sjáðu báðar fossbrúnir frá efri pallinum eða fylgdu neðri stígnum nær Gullfossi. Kynntu þér bílastæðin við veg 35 og mögulegar lokanir að vetri.',
  },
  da: {
    title: 'Gullfoss i Island | Udsigtspunkter, parkering og vinteradgang',
    description:
      'Se begge fald fra den øvre platform, eller følg den nedre sti tættere på Gullfoss. Find den rette parkering ved vej 35, og læs om vinterlukninger.',
  },
};

const ratingNoteByLocale: Record<SiteLocale, string> = {
  en: 'Google Maps rating · checked October 2026',
  zh: 'Google 地图评分 · 2026 年 10 月核对',
  is: 'Google-einkunn · skoðuð í október 2026',
  da: 'Google-vurdering · kontrolleret oktober 2026',
};

const addressByLocale: Record<SiteLocale, string> = {
  en: 'Gullfoss, Route 35, 846 Iceland',
  zh: 'Gullfoss, Route 35, 846 冰岛',
  is: 'Gullfoss, vegur 35, 846 Ísland',
  da: 'Gullfoss, vej 35, 846 Island',
};

const faqTitleByLocale: Record<SiteLocale, string> = {
  en: 'Frequently Asked Questions',
  zh: '常见问题',
  is: 'Algengar spurningar',
  da: 'Ofte stillede spørgsmål',
};

const homeFaqByLocale: Record<SiteLocale, Array<{ question: string; answer: string }>> = {
  en: [
    {
      question: 'Which viewpoint should I choose at Gullfoss?',
      answer:
        'For a single stop, start at the upper platform. From above you can follow the Hvítá over both drops and see where it turns into the canyon.',
    },
    {
      question: 'Where should I turn off Route 35?',
      answer:
        'Follow the signs for Gullfoss and use the upper car park by Gullfosskaffi for general parking. The path to the upper platform starts here.',
    },
    {
      question: 'Who can park in the lower lot?',
      answer:
        'The lower car park is reserved for buses and accessible parking for visitors with reduced mobility. It is not overflow parking, even if the upper lot is full.',
    },
    {
      question: 'Can I reach a viewpoint without using stairs?',
      answer:
        'The two parking levels are linked by stairs. If you use a wheelchair or need to avoid steps, ask a ranger which route from your space to a viewpoint and back is passable today.',
    },
    {
      question: 'What closes in winter?',
      answer:
        'Frozen spray can close the lower footpath. Heavy snow can also close the stairs between the lots separately. Follow barriers and ranger instructions even if others walk past.',
    },
    {
      question: 'What if the lower path is closed?',
      answer:
        'Check the upper approach separately. If it is open, you can still see both drops without descending. If that route is blocked too, turn back.',
    },
  ],
  zh: [
    {
      question: '黄金瀑布上下观景台怎么选？',
      answer:
        '只看一处，优先选上层观景台。从高处能看清 Hvítá 河接连跌落两级、转入峡谷的全貌。',
    },
    {
      question: '从 35 号公路驶入后往哪里开？',
      answer:
        '沿 Gullfoss 路牌进入，普通自驾车请前往 Gullfosskaffi 咖啡馆旁的上层停车场。通往上层观景台的步道从这里起步。',
    },
    {
      question: '哪些车可以停在下层？',
      answer:
        '下层停车场仅供巴士及行动不便游客使用的无障碍车辆停放。即使上层客满，也不要把下层当作普通备用车场。',
    },
    {
      question: '能避开楼梯去看瀑布吗？',
      answer:
        '两层停车场之间有楼梯。使用轮椅或需要避开台阶时，请先向巡护员确认当天从车位到观景点再返回的可行路线。',
    },
    {
      question: '冬季哪些路段可能封闭？',
      answer:
        '水雾结冰时，下层步道可能关闭。大雪还可能单独封闭两层停车场之间的楼梯。请遵守围栏和巡护员指示，不要跟随他人越栏。',
    },
    {
      question: '下层步道关闭后还能看什么？',
      answer:
        '另行确认上层通道是否开放。若可通行，留在上层就能看到两级瀑布。若上层也被封闭，请折返。',
    },
  ],
  is: [
    {
      question: 'Hvaðan er best að sjá Gullfoss?',
      answer:
        'Ef tíminn er knappur skaltu velja efri útsýnispallinn. Þaðan sérðu hvernig Hvítá fellur í tveimur þrepum og beygir inn í gljúfrið.',
    },
    {
      question: 'Hvert á ég að aka af vegi 35?',
      answer:
        'Fylgdu skiltum að Gullfossi. Almennt bílastæði er á efra svæðinu við Gullfosskaffi. Þar hefst gönguleiðin að efri útsýnispallinum.',
    },
    {
      question: 'Hverjir mega leggja á neðra bílastæðinu?',
      answer:
        'Neðra bílastæðið er eingöngu fyrir hópferðabíla og bíla hreyfihamlaðra. Það gildir líka þegar efra stæðið er fullt.',
    },
    {
      question: 'Er hægt að komast að útsýnisstað án þess að fara um stiga?',
      answer:
        'Stigi tengir bílastæðin. Ef þú notar hjólastól eða þarft að forðast tröppur skaltu spyrja landvörð hvaða leið sé fær frá bílastæðinu að útsýnisstað og til baka þann daginn.',
    },
    {
      question: 'Hvað getur lokast á veturna?',
      answer:
        'Þegar úðinn frýs getur neðri stígurinn lokast. Mikill snjór getur líka lokað stiganum milli bílastæðanna óháð stígnum. Virtu lokanir og fylgdu leiðbeiningum landvarða.',
    },
    {
      question: 'Hvað ef neðri stígurinn er lokaður?',
      answer:
        'Athugaðu sérstaklega leiðina að efri pallinum. Sé hún opin má sjá bæði þrep fossins án þess að ganga niður. Snúðu við ef sú leið er líka lokuð.',
    },
  ],
  da: [
    {
      question: 'Hvilket udsigtspunkt ved Gullfoss skal jeg vælge?',
      answer:
        'Har du kun tid til ét stop, så vælg den øvre platform. Her kan du følge Hvítá over begge fald og se floden dreje ind i kløften.',
    },
    {
      question: 'Hvor skal jeg køre hen fra vej 35?',
      answer:
        'Følg skiltene mod Gullfoss. Brug den øvre parkeringsplads ved Gullfosskaffi til almindelig parkering. Her begynder stien til den øvre platform.',
    },
    {
      question: 'Hvem må parkere på den nedre plads?',
      answer:
        'Den nedre plads er forbeholdt busser og handicapparkering for besøgende med nedsat mobilitet. Det gælder også, når den øvre plads er fuld.',
    },
    {
      question: 'Kan jeg komme til et udsigtspunkt uden trapper?',
      answer:
        'En trappe forbinder de to parkeringspladser. Bruger du kørestol eller har du brug for at undgå trin, så spørg en naturvejleder på stedet, hvilken vej der er farbar fra bilen til udsigtspunktet og tilbage i dag.',
    },
    {
      question: 'Hvad kan lukke om vinteren?',
      answer:
        'Når vandstøvet fryser, kan den nedre sti lukke. Kraftigt snefald kan også lukke trappen mellem pladserne uafhængigt af stien. Respektér afspærringer og personalets anvisninger.',
    },
    {
      question: 'Hvad kan jeg se, hvis den nedre sti er lukket?',
      answer:
        'Undersøg adgangen til den øvre platform særskilt. Er vejen fri, kan du se begge fald uden at gå ned. Vend om, hvis også den vej er spærret.',
    },
  ],
};

function normalizePath(pathname = '') {
  if (!pathname || pathname === '/') {
    return '';
  }

  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function getHtmlLang(locale: string) {
  return htmlLangByLocale[(locale as SiteLocale) || siteConfig.defaultLocale] ?? 'en';
}

export function getHreflang(locale: SiteLocale) {
  return hreflangByLocale[locale];
}

export function getLocalePath(locale: SiteLocale, pathname = '') {
  return `/${locale}${normalizePath(pathname)}`;
}

export function getAbsoluteUrl(pathname = '') {
  return `${siteConfig.url}${normalizePath(pathname)}`;
}

/**
 * Self-referencing canonical for the given locale, plus reciprocal hreflang
 * for every language version of the same path.
 */
export function buildAlternates(pathname = '', locale: SiteLocale = siteConfig.defaultLocale) {
  const languages = Object.fromEntries(
    siteConfig.locales.map((item) => [getHreflang(item), getAbsoluteUrl(getLocalePath(item, pathname))]),
  );

  return {
    canonical: getAbsoluteUrl(getLocalePath(locale, pathname)),
    languages: {
      ...languages,
      'x-default': getAbsoluteUrl(getLocalePath(siteConfig.defaultLocale, pathname)),
    },
  };
}

export function getHomeSeo(locale: SiteLocale) {
  return homeSeoByLocale[locale] ?? homeSeoByLocale.en;
}

export function getFaqTitle(locale: SiteLocale) {
  return faqTitleByLocale[locale] ?? faqTitleByLocale.en;
}

export function getHomeFaq(locale: SiteLocale) {
  return homeFaqByLocale[locale] ?? homeFaqByLocale.en;
}

/** Backwards-compatible alias used by the home page. */
export const getParkingFaq = getHomeFaq;

export function getRatingNote(locale: SiteLocale) {
  return ratingNoteByLocale[locale] ?? ratingNoteByLocale.en;
}

export function getLocalizedAddress(locale: SiteLocale) {
  return addressByLocale[locale] ?? addressByLocale.en;
}

export function getAttractionName(locale: SiteLocale) {
  if (locale === 'is') {
    return ATTRACTION.officialName;
  }

  return ATTRACTION.name;
}

export function buildAttractionSchema(locale: SiteLocale, pathname = '') {
  const url = `${getAbsoluteUrl(getLocalePath(locale, pathname))}`;

  return {
    '@context': 'https://schema.org',
    '@type': ['TouristAttraction', 'Place'],
    '@id': `${siteConfig.url}/#attraction`,
    name: getAttractionName(locale),
    alternateName: ATTRACTION.alternateNames,
    description: ATTRACTION.description,
    url,
    image: `${siteConfig.url}${ATTRACTION.image}`,
    inLanguage: getHtmlLang(locale),
    isAccessibleForFree: ATTRACTION.isAccessibleForFree,
    touristType: ['Independent travellers', 'Golden Circle day trips', 'Photography'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: ATTRACTION.address.streetAddress,
      postalCode: ATTRACTION.address.postalCode,
      addressLocality: ATTRACTION.address.addressLocality,
      addressRegion: ATTRACTION.address.addressRegion,
      addressCountry: ATTRACTION.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ATTRACTION.geo.latitude,
      longitude: ATTRACTION.geo.longitude,
    },
    hasMap: ATTRACTION.mapsUrl,
    sameAs: [...ATTRACTION.sameAs],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ATTRACTION.rating.value,
      reviewCount: ATTRACTION.rating.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

export function buildBreadcrumbSchema(
  locale: SiteLocale,
  trail: Array<{ name: string; pathname: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(getLocalePath(locale, item.pathname)),
    })),
  };
}

export function buildFaqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
