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
    title: 'Gullfoss Waterfall Iceland | Parking, Views & Visitor Guide',
    description:
      'Plan your visit to Gullfoss Waterfall in Iceland. Find parking information, entrance fees, viewpoints, walking trails, winter access tips and Golden Circle travel advice.',
  },
  zh: {
    title: '冰岛黄金瀑布 Gullfoss｜停车、观景台与游览指南',
    description:
      '规划您的冰岛黄金瀑布（Gullfoss）行程：停车场与停车费用、门票与开放时间、观景台、徒步步道、冬季路况提示以及黄金圈路线建议。',
  },
  is: {
    title: 'Gullfoss: bílastæði, útsýnispallar og leiðarvísir fyrir gesti',
    description:
      'Skipuleggðu heimsókn að Gullfossi. Upplýsingar um bílastæði, aðgang, útsýnispalla, gönguleiðir, vetraraðstæður og ferðir um Gullna hringinn.',
  },
  da: {
    title: 'Gullfoss Island | parkering, udsigtspunkter og besøgsguide',
    description:
      'Planlæg dit besøg ved Gullfoss på Island: parkering, entré, udsigtspunkter, vandrestier, vinterforhold og gode råd til turen på Golden Circle.',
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
      question: 'Is parking free at Gullfoss?',
      answer:
        'Yes. Parking at both the upper and lower Gullfoss car parks is currently free for private cars, tour buses and accessible parking users. Details, walking distances and winter tips are on our Gullfoss parking page.',
    },
    {
      question: 'Is there an entrance fee for Gullfoss Waterfall?',
      answer:
        'No. Gullfoss Waterfall and the surrounding nature reserve are free to visit, with no ticket and no gate. The viewing areas are open 24 hours a day, year-round.',
    },
    {
      question: 'What are the opening hours for Gullfoss Nature Reserve?',
      answer:
        'The nature reserve (Friðland við Gullfoss) and the waterfall viewpoints are open 24 hours a day, year-round. The visitor center, restaurant and shop follow seasonal opening hours.',
    },
    {
      question: 'Are there hiking trails and is the area dog-friendly?',
      answer:
        'Yes. Short maintained walking paths connect the car parks with the upper and lower viewpoints. Dogs are generally welcome on a leash on the marked paths.',
    },
    {
      question: 'Is Gullfoss part of a national park in Iceland?',
      answer:
        'No. Gullfoss is a designated nature reserve, protected since 1979, and one of the three core stops on the Golden Circle, usually visited together with Þingvellir National Park and the Geysir geothermal area.',
    },
    {
      question: 'Can I visit Gullfoss in winter?',
      answer:
        'Yes, and the frozen spray is spectacular. Route 35 is ploughed but conditions change quickly, and the lower path can close when it is icy. Check road and weather conditions before you drive.',
    },
  ],
  zh: [
    {
      question: 'Gullfoss 停车免费吗？',
      answer:
        '免费。Gullfoss 上下两个停车场目前对私家车、旅游巴士和无障碍停车位使用者均免费开放。步行距离、上下停车场差异与冬季停车提示请见我们的停车指南页面。',
    },
    {
      question: '黄金瀑布需要门票吗？',
      answer:
        '不需要。Gullfoss 瀑布及其周边自然保护区免费开放，不设门票与闸口，各观景区全年 24 小时开放。',
    },
    {
      question: '黄金瀑布自然保护区的开放时间是？',
      answer:
        '黄金瀑布自然保护区（Friðland við Gullfoss）与瀑布观景区全年 24 小时开放。游客中心、餐厅和商店则按季节调整营业时间。',
    },
    {
      question: '景区内有步道吗？可以带宠物吗？',
      answer:
        '有。景区内设有维护良好的短途步道，连接停车场与上下观景台。通常允许牵引宠物犬沿标识步道同行。',
    },
    {
      question: '黄金瀑布属于冰岛国家公园吗？',
      answer:
        '不属于。Gullfoss 是自 1979 年起受保护的自然保护区，也是黄金圈三大核心景点之一，通常与辛格韦德利国家公园和 Geysir 地热区一同游览。',
    },
    {
      question: '冬季可以参观 Gullfoss 吗？',
      answer:
        '可以，冬季结冰的水雾景观非常壮观。35 号公路会除雪，但路况变化很快，步道结冰时下层步道可能关闭，出发前请查询路况与天气。',
    },
  ],
  is: [
    {
      question: 'Er ókeypis að leggja við Gullfoss?',
      answer:
        'Já. Bæði efra og neðra bílastæðið við Gullfoss eru um þessar mundir ókeypis fyrir einkabíla, ferðamannarútur og aðgengileg stæði. Nánar um göngufjarlægðir og vetrarakstur er á bílastæðasíðunni.',
    },
    {
      question: 'Er aðgangseyrir að Gullfossi?',
      answer:
        'Nei. Gullfoss og fríðlandið í kring eru ókeypis og án aðgangseyris. Útsýnissvæðin eru opin allan sólarhringinn, allt árið.',
    },
    {
      question: 'Hver er opnunartími Gullfoss?',
      answer:
        'Friðlandið við Gullfoss og útsýnissvæðin eru opin allan sólarhringinn, allt árið. Gestamiðstöð, veitingastaður og verslun fylgja hins vegar árstíðabundnum opnunartímum.',
    },
    {
      question: 'Eru gönguleiðir og má taka með hund?',
      answer:
        'Já. Stuttar og merktar gönguleiðir tengja bílastæðin við efri og neðri útsýnispallana. Hundar eru almennt velkomnir á taumi á merktum leiðum.',
    },
    {
      question: 'Er Gullfoss hluti af þjóðgarði?',
      answer:
        'Nei. Gullfoss er friðland sem hefur verið friðlýst frá 1979 og eitt af þremur meginstoppum Gullna hringsins, oft heimsótt samhliða Þingvöllum og Geysi.',
    },
    {
      question: 'Er hægt að heimsækja Gullfoss að vetri?',
      answer:
        'Já, og frosinn fossúðinn er stórkostlegur. Vegur 35 er mokaður en aðstæður breytast hratt og neðri stígurinn getur lokast vegna hálku. Kynntu þér veg- og veðurfar áður en þú leggur af stað.',
    },
  ],
  da: [
    {
      question: 'Er parkering gratis ved Gullfoss?',
      answer:
        'Ja. Både den øvre og den nedre parkeringsplads ved Gullfoss er i øjeblikket gratis for personbiler, turistbusser og handicapparkering. Se vores parkeringsside for gangafstande og vintertips.',
    },
    {
      question: 'Er der entré til Gullfoss?',
      answer:
        'Nej. Gullfoss og naturreservatet omkring er gratis at besøge, uden billet og uden indgangsport. Udsigtsområderne er åbne døgnet rundt hele året.',
    },
    {
      question: 'Hvad er åbningstiderne for Gullfoss Naturreservat?',
      answer:
        'Naturreservatet (Friðland við Gullfoss) og vandfaldets udsigtspunkter er åbne døgnet rundt hele året. Visitor center, restaurant og butik følger sæsonbestemte åbningstider.',
    },
    {
      question: 'Er der vandrestier, og er området hundevenligt?',
      answer:
        'Ja. Korte, afmærkede stier forbinder parkeringspladserne med de øvre og nedre udsigtspunkter. Hunde er normalt velkomne i snor på de afmærkede ruter.',
    },
    {
      question: 'Er Gullfoss en del af en nationalpark på Island?',
      answer:
        'Nej. Gullfoss er et naturreservat, fredet siden 1979, og et af de tre hovedstop på Golden Circle – ofte besøgt sammen med Þingvellir National Park og Geysir-området.',
    },
    {
      question: 'Kan man besøge Gullfoss om vinteren?',
      answer:
        'Ja, og den frosne vandstøv er spektakulær. Vej 35 bliver ryddet, men forholdene skifter hurtigt, og den nedre sti kan lukke ved is. Tjek vej- og vejrforhold, før du kører.',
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
