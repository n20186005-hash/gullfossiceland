import type { SiteLocale } from './site';

export const topicSlugs = ['parking', 'entrance-fee', 'visitor-center', 'hiking-trails'] as const;

export type TopicSlug = (typeof topicSlugs)[number];

export type TopicContent = {
  slug: TopicSlug;
  /** Short label used in navigation, breadcrumbs and internal links. */
  navLabel: string;
  navDesc: string;
  /** SEO title / meta description / H1. */
  title: string;
  description: string;
  h1: string;
  intro: string[];
  facts: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faq: Array<{ question: string; answer: string }>;
  updatedNote: string;
};

const enTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: 'Parking Guide',
    navDesc: 'Compare the upper and lower car parks, walking distances and the current parking fees.',
    title: 'Gullfoss Parking Guide | Upper & Lower Car Parks, Fees & Walking Distances',
    description:
      'Where to park at Gullfoss Waterfall: the upper and lower car parks, walking distances to each viewpoint, current parking fees, accessible spaces, coach parking and winter driving tips.',
    h1: 'Gullfoss Parking Guide',
    intro: [
      'Gullfoss has two car parks, both a few metres off Route 35: an upper lot next to the visitor center and a lower lot closer to the canyon rim. Either one puts you within a few minutes’ walk of the waterfall viewpoints.',
      'Parking at Gullfoss is currently free of charge for private cars, tour buses and accessible spaces. Any change to fees or layout is decided by the site management and signposted on arrival, so always read the signs in the lot.',
    ],
    facts: [
      { label: 'Car parks', value: 'Upper lot (by the visitor center) and lower lot (near the canyon rim)' },
      { label: 'Parking fee', value: 'Free — checked October 2026' },
      { label: 'Walk to upper viewpoint', value: 'About 2 minutes from the upper lot' },
      { label: 'Walk to lower viewpoint', value: 'About 5–10 minutes, steeper and wetter' },
      { label: 'Accessible spaces', value: 'In the upper lot, close to the visitor center' },
      { label: 'Overnight parking', value: 'Not permitted; camping is not allowed in the reserve' },
    ],
    sections: [
      {
        heading: 'The upper car park',
        paragraphs: [
          'The upper lot sits directly beside the Gullfoss visitor center, café and restrooms, and it holds the accessible parking spaces. It is the most convenient choice if you want facilities, a warm indoor stop, or the shortest step-free route to the upper viewing platform.',
          'Because tour buses also use this lot, it fills up quickly between roughly 10:00 and 16:00 in summer. Arriving before 09:00 or after 17:00 usually means a much quieter stop.',
        ],
      },
      {
        heading: 'The lower car park',
        paragraphs: [
          'The lower lot is closer to the lower viewing area and gives a shorter, but steeper and rougher, walk down towards the canyon. You will feel the spray here, so waterproofs help.',
          'The lower path is also the first to close when ice and snow build up in winter. When it is closed, park in the upper lot and use the upper platform instead.',
        ],
      },
      {
        heading: 'Is parking free at Gullfoss?',
        paragraphs: [
          'Yes — at the time of writing both car parks are free for private cars, motorbikes, campervans on a day visit, tour buses and accessible parking users. There are no ticket machines and no barriers in either lot.',
          'Free parking here is a long-standing arrangement rather than a guarantee, so it is worth checking the signage in the lot on arrival. If you join a guided Golden Circle tour, parking is included in your tour price and your driver chooses the lot.',
        ],
      },
      {
        heading: 'Winter driving and road conditions',
        paragraphs: [
          'Route 35 to Gullfoss is paved and regularly ploughed, but Icelandic winter conditions change within hours. Check road conditions and the weather forecast before setting off, and allow extra time: winter tyres are mandatory in winter months and a 4x4 is strongly recommended.',
          'Do not assume the road is always passable after a storm. Even when the road is open, car parks and paths can be icy, so walk carefully and keep to the marked routes.',
        ],
      },
      {
        heading: 'Coaches, campervans and larger vehicles',
        paragraphs: [
          'Tour buses and coaches use designated spaces in the upper lot. If you are driving a larger campervan, use the outer rows so you do not block the accessible spaces or bus manoeuvring.',
          'Overnight stays and camping are not permitted inside Gullfoss Nature Reserve. Campervan travellers should plan to stay at an official campsite in the Geysir, Flúðir or Selfoss area.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is parking free at Gullfoss?',
        answer:
          'Yes. Both the upper and lower car parks are currently free for private cars, tour buses and accessible parking users. This was checked in October 2026; always confirm on the signs in the lot.',
      },
      {
        question: 'Where exactly is the Gullfoss car park?',
        answer:
          'Both lots sit just off Route 35 at the end of the Gullfoss access road, about 10 minutes’ drive from Geysir and 1.5–2 hours from Reykjavík. Follow the Gullfoss signs from Route 35.',
      },
      {
        question: 'Which car park is closest to the waterfall?',
        answer:
          'The lower lot is closest to the lower viewing area, while the upper lot is closest to the upper viewing platform and the visitor center. Most first-time visitors park in the upper lot.',
      },
      {
        question: 'How far is the walk from the car park to the waterfall?',
        answer:
          'Around two minutes from the upper lot to the upper platform, and about five to ten minutes from the lower lot down to the lower viewpoint. Allow one to two hours for the whole visit.',
      },
      {
        question: 'Is there accessible parking at Gullfoss?',
        answer:
          'Yes. Accessible spaces are in the upper car park next to the visitor center, and the path from there to the upper viewing platform is step-free and suitable for wheelchairs and pushchairs.',
      },
      {
        question: 'Can I park overnight or sleep in a campervan at Gullfoss?',
        answer:
          'No. Overnight parking and camping are not permitted in the nature reserve. Use an official campsite in the Geysir, Flúðir or Selfoss area.',
      },
    ],
    updatedNote:
      'Parking information checked October 2026. Fees and traffic arrangements are set by the site management and may change — please check the signage on arrival.',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: 'Entrance Fee & Hours',
    navDesc: 'Confirm that Gullfoss is free to visit, when the viewpoints are open and what is seasonal.',
    title: 'Gullfoss Entrance Fee & Opening Hours | Is the Waterfall Free?',
    description:
      'Gullfoss Waterfall is free to visit and open 24 hours a day, year-round. Find out about the entrance fee, what is included, winter access limits and visitor center opening hours.',
    h1: 'Gullfoss Entrance Fee & Opening Hours',
    intro: [
      'There is no entrance fee at Gullfoss. The waterfall, the viewpoints and the walking paths inside the nature reserve are free and open around the clock, all year.',
      'What does follow seasonal hours is the visitor center with its café, shop and restrooms. Below is exactly what is free, what is paid, and what can close in winter.',
    ],
    facts: [
      { label: 'Entrance fee', value: 'Free — no ticket, no booking' },
      { label: 'Viewpoints & paths', value: 'Open 24 hours, year-round' },
      { label: 'Parking', value: 'Free — checked October 2026' },
      { label: 'Visitor center & café', value: 'Seasonal hours, longer in summer' },
      { label: 'Guided tours', value: 'Priced separately by each operator' },
      { label: 'Winter limits', value: 'Lower path can close in ice or snow' },
    ],
    sections: [
      {
        heading: 'Is there an entrance fee for Gullfoss?',
        paragraphs: [
          'No. Gullfoss Waterfall and Gullfoss Nature Reserve (Friðland við Gullfoss) are free to visit. There is no ticket office, no turnstile and no advance booking — you simply park and walk to the viewpoints.',
          'The site has been protected since 1979 and is managed as a nature reserve, which is why access to the waterfall itself stays free of charge.',
        ],
      },
      {
        heading: 'Opening hours',
        paragraphs: [
          'The viewing areas and walking paths are open 24 hours a day, every day of the year, including public holidays. That makes Gullfoss a popular stop for sunrise, sunset and, in the right season, the northern lights.',
          'The visitor center, café and shop keep seasonal hours — broadly longer days from spring to early autumn and shorter hours in winter. Treat any published hours as indicative and check locally if your visit depends on the café or the restrooms.',
        ],
      },
      {
        heading: 'What is free and what costs money',
        paragraphs: [
          'Free: the viewpoints, the walking paths, parking, and access to the nature reserve itself.',
          'Paid: food and drink at the café, souvenirs in the gift shop, and any guided Golden Circle tour you book separately. Prices on site are quoted in Icelandic króna (ISK), and cards are widely accepted.',
        ],
      },
      {
        heading: 'Winter and seasonal limits',
        paragraphs: [
          'Winter does not close the waterfall, but it can close individual paths. When spray freezes on the steps and railings, the lower path is often shut for safety and only the upper platform stays open.',
          'Daylight is the other limit: in December there are only a few hours of usable light, while in June the midnight sun lets you visit at almost any hour.',
        ],
      },
      {
        heading: 'Practical tips before you arrive',
        paragraphs: [
          'Dress for the weather rather than for the forecast — wind and spray are constant at the lower viewpoint, and waterproof layers make the difference between a quick photo and a long stay.',
          'If you are building a full Golden Circle day, plan Gullfoss after Geysir (about 10 minutes’ drive) so you reach the falls in softer afternoon light.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Gullfoss free to enter?',
        answer:
          'Yes. Visiting Gullfoss Waterfall and the nature reserve costs nothing — there is no entrance fee, no ticket and no reservation.',
      },
      {
        question: 'Do I need to book tickets in advance?',
        answer:
          'No. Independent visits need no booking at all. Only guided tours and bus excursions are booked in advance, directly with the operator.',
      },
      {
        question: 'What are the opening hours of Gullfoss?',
        answer:
          'The waterfall viewpoints and paths are open 24/7 year-round. The visitor center, café and shop follow seasonal hours that are longer in summer and shorter in winter.',
      },
      {
        question: 'Is parking also free?',
        answer:
          'Yes. Both the upper and lower car parks are currently free for cars, buses and accessible spaces. See the parking page for details.',
      },
      {
        question: 'Can I visit Gullfoss at night?',
        answer:
          'Yes, the viewpoints never close. Night visits are popular for the northern lights from roughly September to March, but bring a torch, warm layers and check road conditions first.',
      },
      {
        question: 'Does Gullfoss ever close?',
        answer:
          'The waterfall itself does not close, but individual paths — especially the lower path to the canyon rim — can be closed temporarily because of ice, snow or high water.',
      },
    ],
    updatedNote:
      'Entrance and opening information checked October 2026. Seasonal facilities may change — verify with the site on arrival.',
  },
  'visitor-center': {
    slug: 'visitor-center',
    navLabel: 'Visitor Center',
    navDesc: 'Facilities, restrooms, café, shop, accessibility and seasonal opening hours.',
    title: 'Gullfoss Visitor Center | Facilities, Toilets, Café & Opening Hours',
    description:
      'Everything about the Gullfoss visitor center: its location beside the upper car park, toilets, café and shop, accessibility, and seasonal opening hours.',
    h1: 'Gullfoss Visitor Center',
    intro: [
      'The Gullfoss visitor center stands next to the upper car park, a couple of minutes’ walk from the upper viewing platform. It is the warm, dry base for the visit: restrooms, food, a shop and information about the falls and the nature reserve.',
      'Entry to the building is free, and it is the natural first stop in bad weather — you can orient yourself, use the facilities and then walk out onto the platform.',
    ],
    facts: [
      { label: 'Location', value: 'Upper car park, next to the viewing platform' },
      { label: 'Facilities', value: 'Restrooms, café, gift shop, information' },
      { label: 'Entry', value: 'Free' },
      { label: 'Opening', value: 'Seasonal — longer hours in summer' },
      { label: 'Accessibility', value: 'Step-free from the upper lot; accessible restrooms' },
      { label: 'Walk to viewpoint', value: 'About 2 minutes' },
    ],
    sections: [
      {
        heading: 'Where the visitor center is',
        paragraphs: [
          'The building sits at the top of the site, directly beside the upper car park and the accessible parking spaces. From Route 35, follow the Gullfoss signs to the upper lot; the center is the large building you see as you park.',
          'Because of its position, it is the easiest meeting point for groups and the fastest route to the panoramic upper platform.',
        ],
      },
      {
        heading: 'Facilities inside',
        paragraphs: [
          'Expect public restrooms, a café serving hot drinks and light meals, and a gift shop with Icelandic woollens and souvenirs. Information panels cover the geology of the canyon, the Hvítá river, and the story of Sigríður Tómasdóttir, whose campaign helped save the falls from a hydroelectric scheme.',
          'The restrooms here are the main facilities on site, so it is worth using them before you walk down towards the canyon rim.',
        ],
      },
      {
        heading: 'Opening hours',
        paragraphs: [
          'The visitor center follows seasonal hours: the longest days generally run through summer and early autumn, with shorter opening in winter. Hours are set year by year, so treat published times as indicative rather than fixed.',
          'The waterfall viewpoints themselves are not affected — they stay open 24 hours even when the building is closed.',
        ],
      },
      {
        heading: 'Accessibility',
        paragraphs: [
          'The route from the upper car park past the visitor center to the upper viewing platform is paved and step-free, which makes it workable for wheelchairs, pushchairs and visitors with limited mobility. Accessible parking and accessible restrooms are in the same area.',
          'The lower path towards the canyon rim is steeper, uneven and often wet from spray, and it is frequently closed in winter. If you need a level surface, plan around the upper platform.',
        ],
      },
      {
        heading: 'When to use it',
        paragraphs: [
          'Mid-day in summer is peak season: this is when the Golden Circle coaches arrive. If you want a quieter café and an emptier platform, come before 09:00 or later in the afternoon.',
          'In winter the center doubles as a shelter. Warm up there before and after standing on the platform, where wind chill and frozen spray bite quickly.',
        ],
      },
    ],
    faq: [
      {
        question: 'Where is the Gullfoss visitor center?',
        answer:
          'Next to the upper car park, about a two-minute walk from the upper viewing platform. Follow the signs to the upper lot when you turn off Route 35.',
      },
      {
        question: 'Are there toilets at Gullfoss?',
        answer:
          'Yes. Public restrooms are in the visitor center beside the upper car park, including accessible facilities.',
      },
      {
        question: 'Is there a café or restaurant at Gullfoss?',
        answer:
          'Yes. The visitor center has a café serving hot drinks and light meals, with quick access to the viewpoints.',
      },
      {
        question: 'Is the visitor center open in winter?',
        answer:
          'Yes, but with reduced seasonal hours. The building may close earlier in winter, while the waterfall viewpoints remain open 24 hours.',
      },
      {
        question: 'Is the Gullfoss visitor center wheelchair accessible?',
        answer:
          'Yes. Accessible parking and restrooms are at the upper lot, and the path from there to the upper viewing platform is paved and step-free.',
      },
      {
        question: 'Is there a gift shop at Gullfoss?',
        answer:
          'Yes. The visitor center shop sells Icelandic wool products, souvenirs and small travel items.',
      },
    ],
    updatedNote:
      'Visitor center information checked October 2026. Seasonal hours are set by the operator and may change.',
  },
  'hiking-trails': {
    slug: 'hiking-trails',
    navLabel: 'Hiking & Viewpoints',
    navDesc: 'The upper and lower viewpoints, walking times, what to wear and winter safety.',
    title: 'Gullfoss Hiking & Viewpoints | Trails, Lookouts and Winter Safety',
    description:
      'The short walking paths at Gullfoss: the upper and lower viewpoints, trail lengths and difficulty, what to wear, reserve rules on drones and off-road driving, and winter safety.',
    h1: 'Gullfoss Walking Trails & Viewpoints',
    intro: [
      'Gullfoss is not a long hike — it is a compact network of short, maintained paths linking the two car parks with the upper and lower viewpoints. Most visitors spend one to two hours on site.',
      'The reward is two very different perspectives: a wide panorama from the upper platform, and a close, soaking view from the lower path where the Hvítá river drops into the canyon.',
    ],
    facts: [
      { label: 'Trails', value: 'Short marked paths between car parks and viewpoints' },
      { label: 'Typical visit', value: '1–2 hours including both viewpoints' },
      { label: 'Difficulty', value: 'Easy, but uneven, wet and exposed' },
      { label: 'Upper platform', value: 'Paved and step-free from the upper lot' },
      { label: 'Lower path', value: 'Steeper, closer to the spray, may close in winter' },
      { label: 'Reserve rules', value: 'Stay on paths; no off-road driving; drones prohibited' },
    ],
    sections: [
      {
        heading: 'The two viewpoints',
        paragraphs: [
          'The upper viewing platform gives the classic postcard view: both tiers of the falls, the canyon below and, on sunny days, the rainbow that forms in the spray. It is reached in a couple of minutes on a paved, step-free path from the upper car park.',
          'The lower path takes you closer to the brink, where the noise and the spray are at their strongest. This is the more dramatic angle, and the one that gets your camera wet.',
        ],
      },
      {
        heading: 'How long does the walk take?',
        paragraphs: [
          'Plan on roughly two minutes from the upper lot to the upper platform, and five to ten minutes each way on the lower path. Walking between the two car parks takes about ten minutes.',
          'With time for photographs and a café stop, a realistic visit is one to two hours. On a Golden Circle day that fits comfortably between Geysir and the drive back towards Reykjavík.',
        ],
      },
      {
        heading: 'What to wear and bring',
        paragraphs: [
          'A waterproof jacket and trousers are genuinely useful at the lower viewpoint — the spray travels further than visitors expect. Sturdy shoes with grip matter more than hiking boots, since the surface is a mix of gravel, boardwalk and stone.',
          'In winter add gloves, a hat and, ideally, ice grips for your shoes. Keep a dry bag or cover for your camera.',
        ],
      },
      {
        heading: 'Winter walking and safety',
        paragraphs: [
          'Frozen spray turns the lower path into an ice rink, and it is regularly closed for that reason. Never cross a barrier or a closure sign to reach a viewpoint — the ground beyond can be sheet ice with a long drop.',
          'Daylight is short in midwinter. If you are walking in the dark, bring a head torch, stay on the marked path and avoid the canyon edge.',
        ],
      },
      {
        heading: 'Rules inside Gullfoss Nature Reserve',
        paragraphs: [
          'Gullfoss has been protected since 1979 and is managed by the Environment Agency of Iceland. Inside the reserve, walking is limited to the marked paths and off-road driving is prohibited.',
          'Flying drones is not permitted within the nature reserve, camping is not allowed outside designated areas, and both the vegetation and the canyon edge are fragile. Keep to the path, take your litter with you and leave the site as you found it.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is there a hike at Gullfoss?',
        answer:
          'There is no long trail, but there are short maintained paths linking the car parks with the upper and lower viewpoints. A full visit takes about one to two hours.',
      },
      {
        question: 'How long is the Gullfoss walk?',
        answer:
          'About two minutes from the upper car park to the upper platform and five to ten minutes each way on the lower path.',
      },
      {
        question: 'Can I walk down to the bottom of the falls?',
        answer:
          'No. The paths stay on the rim of the canyon; there is no public route down to the base of Gullfoss, and barriers mark the closed sections.',
      },
      {
        question: 'Is the trail suitable for children and wheelchairs?',
        answer:
          'The upper platform is paved, step-free and suitable for pushchairs and wheelchairs. The lower path is steeper and uneven, so small children need close supervision.',
      },
      {
        question: 'Can I fly a drone at Gullfoss?',
        answer:
          'No. Drone flights are not permitted within Gullfoss Nature Reserve; the restriction is set by the Environment Agency of Iceland.',
      },
      {
        question: 'Are dogs allowed on the trails?',
        answer:
          'Yes. Dogs are generally welcome on a leash on the marked paths. Keep them off the fragile vegetation and away from the canyon edge.',
      },
    ],
    updatedNote:
      'Trail and safety information checked October 2026. Paths may close at short notice because of ice, snow or high water.',
  },
};

const zhTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: '停车指南',
    navDesc: '比较上下停车场、步行距离与最新停车费用。',
    title: 'Gullfoss 停车指南｜上下停车场、费用与步行距离',
    description:
      '黄金瀑布（Gullfoss）停车全攻略：上停车场与下停车场位置、到各观景台的步行距离、最新停车费用、无障碍车位、旅游大巴停车与冬季驾驶提示。',
    h1: 'Gullfoss 停车指南',
    intro: [
      'Gullfoss 有两处停车场，都紧邻 35 号公路：上停车场位于游客中心旁，下停车场更靠近峡谷边缘。无论停在哪一处，步行几分钟都能抵达瀑布观景台。',
      '目前 Gullfoss 停车对私家车、旅游巴士与无障碍车位均免费。若未来调整收费或动线，由景区管理方决定并在现场公告，抵达时请留意停车场告示。',
    ],
    facts: [
      { label: '停车场', value: '上停车场（游客中心旁）与下停车场（近峡谷边缘）' },
      { label: '停车费用', value: '免费 —— 2026 年 10 月核对' },
      { label: '至上观景台', value: '从上停车场步行约 2 分钟' },
      { label: '至下观景台', value: '约 5–10 分钟，坡度更陡且更湿滑' },
      { label: '无障碍车位', value: '位于上停车场，靠近游客中心' },
      { label: '过夜停车', value: '禁止；保护区内不允许露营' },
    ],
    sections: [
      {
        heading: '上停车场',
        paragraphs: [
          '上停车场紧邻 Gullfoss 游客中心、咖啡厅与洗手间，并设有无障碍车位。如果想使用设施、有温暖的室内空间，或走上观景台的无障碍平缓步道，这里最方便。',
          '旅游巴士也使用这一区，夏季约 10:00–16:00 最容易停满。09:00 前或 17:00 后抵达通常安静许多。',
        ],
      },
      {
        heading: '下停车场',
        paragraphs: [
          '下停车场离下层观景区更近，通往峡谷的下坡路更短，但坡度更陡、路面更粗糙。这里水雾很大，建议穿防水衣物。',
          '冬季结冰积雪时，下层步道也最先关闭。若已封闭，请停上停车场并改走上观景台。',
        ],
      },
      {
        heading: 'Gullfoss 停车免费吗？',
        paragraphs: [
          '免费——就目前而言，两处停车场对私家车、摩托车、当日游览的露营车、旅游巴士与无障碍车位均不收费，也没有缴费机或道闸。',
          '免费停车是长期惯例而非永久保证，抵达时仍建议查看现场告示。若参加黄金圈导览团，停车费已包含在团费中，由司机决定停放位置。',
        ],
      },
      {
        heading: '冬季驾驶与路况',
        paragraphs: [
          '通往 Gullfoss 的 35 号公路为铺装路面并会定期除雪，但冰岛冬季路况可能在数小时内改变。出发前请查询路况与天气预报，并预留更多时间：冬季必须使用冬季胎，强烈建议四驱车。',
          '不要假定暴风雪后道路必定通行。即使道路开放，停车场与步道仍可能结冰，行走时请放慢脚步并留在标识路线内。',
        ],
      },
      {
        heading: '大巴、露营车与大型车辆',
        paragraphs: [
          '旅游大巴使用上停车场的指定车位。若驾驶较大型露营车，请停在外侧车位，避免挡住无障碍车位或巴士回转空间。',
          'Gullfoss 自然保护区内禁止过夜停留与露营。露营车旅客请改往 Geysir、Flúðir 或 Selfoss 一带的正式营地。',
        ],
      },
    ],
    faq: [
      {
        question: 'Gullfoss 停车免费吗？',
        answer: '免费。上下两处停车场目前对私家车、旅游巴士与无障碍车位均免费（2026 年 10 月核对）。抵达时请再确认现场告示。',
      },
      {
        question: 'Gullfoss 停车场在哪里？',
        answer: '两处停车场都在 35 号公路转入 Gullfoss 联络道的尽头，距 Geysir 约 10 分钟车程，距雷克雅未克约 1.5–2 小时。沿 35 号公路上的 Gullfoss 指示牌行驶即可。',
      },
      {
        question: '哪个停车场离瀑布最近？',
        answer: '下停车场离下层观景区最近，上停车场则离上观景台与游客中心最近。初次造访的旅客多半停上停车场。',
      },
      {
        question: '从停车场走到瀑布要多久？',
        answer: '从上停车场到上观景台约 2 分钟；从下停车场走到下层观景点单程约 5–10 分钟。整趟行程建议预留 1–2 小时。',
      },
      {
        question: 'Gullfoss 有无障碍停车位吗？',
        answer: '有。无障碍车位位于游客中心旁的上停车场，从那里到上观景台的步道无台阶，适合轮椅与婴儿车。',
      },
      {
        question: '可以在 Gullfoss 过夜或在露营车里睡觉吗？',
        answer: '不可以。保护区内禁止过夜停车与露营，请改往 Geysir、Flúðir 或 Selfoss 一带的正式营地。',
      },
    ],
    updatedNote: '停车信息于 2026 年 10 月核对。收费与动线由景区管理方决定，可能变动，抵达时请查看现场告示。',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: '门票与开放时间',
    navDesc: '确认 Gullfoss 是否免费、观景区开放时间与季节性限制。',
    title: 'Gullfoss 门票与开放时间｜黄金瀑布需要门票吗？',
    description:
      'Gullfoss 黄金瀑布免费参观、全年 24 小时开放。了解门票、免费与付费项目、冬季限制以及游客中心营业时间。',
    h1: 'Gullfoss 门票与开放时间',
    intro: [
      'Gullfoss 不收门票。瀑布、各观景台与自然保护区内的步道全年全天免费开放。',
      '真正有季节营业时间的是游客中心及其咖啡厅、商店与洗手间。以下说明哪些免费、哪些付费，以及冬季可能关闭的部分。',
    ],
    facts: [
      { label: '门票', value: '免费 —— 不需门票、不需预约' },
      { label: '观景区与步道', value: '全年 24 小时开放' },
      { label: '停车', value: '免费 —— 2026 年 10 月核对' },
      { label: '游客中心与咖啡厅', value: '季节营业，夏季时间较长' },
      { label: '导览行程', value: '由各业者另行定价' },
      { label: '冬季限制', value: '下层步道可能因结冰或积雪关闭' },
    ],
    sections: [
      {
        heading: 'Gullfoss 需要门票吗？',
        paragraphs: [
          '不需要。Gullfoss 瀑布与黄金瀑布自然保护区（Friðland við Gullfoss）免费参观，没有售票口、没有闸门，也无需预约，停车后直接走到观景台即可。',
          '此地自 1979 年起受保护并以自然保护区方式管理，这也是瀑布本身始终免费开放的原因。',
        ],
      },
      {
        heading: '开放时间',
        paragraphs: [
          '观景区与步道全年每天 24 小时开放，包含公共假日。因此 Gullfoss 也是观赏日出、日落，以及在合适季节守候极光的热门地点。',
          '游客中心、咖啡厅与商店则按季节营业：大致春季到初秋时间较长，冬季较短。营业时间每年调整，若行程依赖咖啡厅或洗手间，请以现场公告为准。',
        ],
      },
      {
        heading: '哪些免费、哪些付费',
        paragraphs: [
          '免费：观景区、步道、停车，以及进入自然保护区本身。',
          '付费：咖啡厅餐饮、纪念品商店，以及另行预订的黄金圈导览行程。现场价格以冰岛克朗（ISK）标示，普遍可刷卡。',
        ],
      },
      {
        heading: '冬季与季节限制',
        paragraphs: [
          '冬季不会关闭瀑布，但可能关闭个别步道。当水雾在台阶与护栏上结冰时，下层步道常因安全考量封闭，仅开放上观景台。',
          '另一个限制是日照：12 月可用光线只有几个小时，而 6 月的午夜阳光几乎让任何时段都能造访。',
        ],
      },
      {
        heading: '出发前的实用建议',
        paragraphs: [
          '请依照天气穿着，而不只是看预报——下层观景点风势与水雾持续存在，防水衣物决定了你是匆匆拍一张还是能久留。',
          '若安排一整天黄金圈行程，建议把 Gullfoss 排在 Geysir 之后（车程约 10 分钟），可在午后较柔和的光线中抵达瀑布。',
        ],
      },
    ],
    faq: [
      {
        question: 'Gullfoss 需要门票吗？',
        answer: '不需要。参观 Gullfoss 瀑布与自然保护区完全免费，没有门票、没有闸口，也不需要预约。',
      },
      {
        question: '需要提前订票吗？',
        answer: '不需要。自助前往完全不必订票；只有导览团与巴士行程需要向业者提前预订。',
      },
      {
        question: 'Gullfoss 的开放时间是？',
        answer: '瀑布观景区与步道全年 24 小时开放。游客中心、咖啡厅与商店按季节营业，夏季较长、冬季较短。',
      },
      {
        question: '停车也免费吗？',
        answer: '是的。上下两处停车场目前对私家车、巴士与无障碍车位免费，详见停车指南页面。',
      },
      {
        question: '可以夜间参观 Gullfoss 吗？',
        answer: '可以，观景区从不关闭。约 9 月至 3 月夜间常有人守候极光，但请携带手电筒、保暖衣物，并先查询路况。',
      },
      {
        question: 'Gullfoss 会关闭吗？',
        answer: '瀑布本身不会关闭，但个别步道——尤其通往峡谷边缘的下层步道——可能因结冰、积雪或水位过高而临时封闭。',
      },
    ],
    updatedNote: '门票与开放信息于 2026 年 10 月核对。季节性设施可能调整，抵达时请向现场确认。',
  },
  'visitor-center': {
    slug: 'visitor-center',
    navLabel: '游客中心',
    navDesc: '设施、洗手间、咖啡厅、商店、无障碍与季节营业时间。',
    title: 'Gullfoss 游客中心｜设施、洗手间、咖啡厅与营业时间',
    description:
      'Gullfoss 游客中心完整介绍：位于上停车场旁的位置、洗手间、咖啡厅与商店、无障碍设施以及季节营业时间。',
    h1: 'Gullfoss 游客中心',
    intro: [
      'Gullfoss 游客中心位于上停车场旁，步行约 2 分钟即可抵达上观景台。这里是行程中温暖干燥的基地：洗手间、餐饮、商店，以及关于瀑布与自然保护区的解说信息。',
      '进入游客中心免费；天气不佳时它也是理所当然的第一站——先弄清楚方位、使用设施，再走到观景台。',
    ],
    facts: [
      { label: '位置', value: '上停车场旁，紧邻观景台' },
      { label: '设施', value: '洗手间、咖啡厅、纪念品店、咨询信息' },
      { label: '入场', value: '免费' },
      { label: '营业时间', value: '季节性 —— 夏季时间较长' },
      { label: '无障碍', value: '自上车场无台阶；设有无障碍洗手间' },
      { label: '步行至观景台', value: '约 2 分钟' },
    ],
    sections: [
      {
        heading: '游客中心的位置',
        paragraphs: [
          '游客中心位于园区上方，紧邻上停车场与无障碍车位。从 35 号公路依 Gullfoss 指示牌进入上停车场，停车时看到的那栋大建筑就是游客中心。',
          '由于位置使然，这里是团体最容易集合的地点，也是前往全景上观景台最快的路线。',
        ],
      },
      {
        heading: '内部设施',
        paragraphs: [
          '内有公共洗手间、供应热饮与轻食的咖啡厅，以及贩售冰岛羊毛制品与纪念品的商店。解说牌介绍峡谷地质、Hvítá 河，以及 Sigríður Tómasdóttir 的故事——她的奔走让瀑布免于水力开发。',
          '这里的洗手间是全园区主要设施，建议在下前往峡谷边缘前先使用。',
        ],
      },
      {
        heading: '营业时间',
        paragraphs: [
          '游客中心按季节营业：通常夏季与初秋时间最长，冬季缩短。营业时间逐年调整，因此公布的时间仅供参考，不宜视为固定。',
          '瀑布观景区不受影响——即使建筑关闭，观景区仍 24 小时开放。',
        ],
      },
      {
        heading: '无障碍',
        paragraphs: [
          '从上停车场经游客中心通往上观景台的路线为铺装路面且无台阶，轮椅、婴儿车与行动不便者皆可使用。无障碍车位与无障碍洗手间也在同一区。',
          '通往峡谷边缘的下层步道坡度较陡、路面不平，且常因水雾湿滑，冬季更频繁关闭。若需要平坦路面，请以上观景台为主。',
        ],
      },
      {
        heading: '什么时候使用最合适',
        paragraphs: [
          '夏季正午是高峰时段，黄金圈游览巴士多在此抵达。想要安静的咖啡厅与空旷的观景台，请在 09:00 前或下午较晚时抵达。',
          '冬季游客中心同时是避风取暖处。站上观景台前后都可进来回暖，那里风寒与结冰水雾会迅速带走体温。',
        ],
      },
    ],
    faq: [
      {
        question: 'Gullfoss 游客中心在哪里？',
        answer: '位于上停车场旁，步行约 2 分钟可抵上观景台。从 35 号公路转入后，依指示牌前往上停车场即可。',
      },
      {
        question: 'Gullfoss 有洗手间吗？',
        answer: '有。公共洗手间位于上停车场旁的游客中心内，并设有无障碍设施。',
      },
      {
        question: 'Gullfoss 有咖啡厅或餐厅吗？',
        answer: '有。游客中心内设有咖啡厅，供应热饮与轻食，并可快速前往各观景台。',
      },
      {
        question: '游客中心冬季营业吗？',
        answer: '营业，但为缩短的季节时间。冬季建筑可能较早关闭，而瀑布观景区仍 24 小时开放。',
      },
      {
        question: 'Gullfoss 游客中心可轮椅通行吗？',
        answer: '可以。无障碍车位与洗手间位于上停车场，从那里到上观景台的步道为铺装路面且无台阶。',
      },
      {
        question: 'Gullfoss 有纪念品店吗？',
        answer: '有。游客中心商店贩售冰岛羊毛制品、纪念品与小型旅行用品。',
      },
    ],
    updatedNote: '游客中心信息于 2026 年 10 月核对。季节营业时间由营运方决定，可能变动。',
  },
  'hiking-trails': {
    slug: 'hiking-trails',
    navLabel: '步道与观景台',
    navDesc: '上下观景台、步行时间、穿着建议与冬季安全须知。',
    title: 'Gullfoss 步道与观景台｜路线、观景点与冬季安全',
    description:
      'Gullfoss 的短程步道介绍：上下观景台、步道长度与难度、穿着建议、保护区内无人机与越野驾驶规定，以及冬季安全须知。',
    h1: 'Gullfoss 步道与观景台',
    intro: [
      'Gullfoss 不是长程徒步，而是由连接两处停车场与上下观景台的短程维护步道组成的紧凑路网。多数旅客在此停留 1–2 小时。',
      '回报是两种截然不同的视角：上观景台的全景，以及下层步道上 Hvítá 河坠入峡谷时水雾扑面的近距离体验。',
    ],
    facts: [
      { label: '步道', value: '连接停车场与观景台的短程标识步道' },
      { label: '建议停留', value: '含两个观景台约 1–2 小时' },
      { label: '难度', value: '轻松，但路面不平、湿滑且暴露' },
      { label: '上观景台', value: '自上停车场为铺装无台阶步道' },
      { label: '下层步道', value: '坡度较陡、更接近水雾，冬季可能关闭' },
      { label: '保护区规定', value: '留在步道上；禁止越野驾驶；禁止无人机' },
    ],
    sections: [
      {
        heading: '两个观景台',
        paragraphs: [
          '上观景台提供经典的明信片视角：瀑布两段落差、下方峡谷，以及晴天时水雾中形成的彩虹。自上停车场走铺装无台阶步道约 2 分钟可达。',
          '下层步道带你更靠近崖缘，水声与水雾最强。这里是最有戏剧性的角度，也最容易让相机进水。',
        ],
      },
      {
        heading: '步行需要多久？',
        paragraphs: [
          '从上停车场到上观景台约 2 分钟，下层步道单程约 5–10 分钟。两处停车场之间步行约 10 分钟。',
          '加上拍照与咖啡厅停留，实际行程约 1–2 小时。安排在黄金圈一日游时，可轻松夹在 Geysir 与返回雷克雅未克之间。',
        ],
      },
      {
        heading: '穿着与携带',
        paragraphs: [
          '在下层观景点，防水外套与裤子非常实用——水雾飘散范围超出旅客预期。抓地力好的鞋子比登山靴更重要，因为路面混合了砾石、木栈道与石块。',
          '冬季请加手套、帽子，最好再准备冰爪。相机请准备防水袋或保护套。',
        ],
      },
      {
        heading: '冬季行走与安全',
        paragraphs: [
          '结冰的水雾会让下层步道变成溜冰场，这也是它经常被封闭的原因。切勿越过护栏或封闭告示前往观景点——后方地面可能是薄冰，且落差极大。',
          '隆冬日照很短。若在黑暗中行走，请携带头灯、留在标识步道上，并远离峡谷边缘。',
        ],
      },
      {
        heading: 'Gullfoss 自然保护区规定',
        paragraphs: [
          'Gullfoss 自 1979 年起受保护，由冰岛环境署（Umhverfisstofnun）管理。保护区内仅能在标识步道行走，禁止越野驾驶。',
          '保护区内禁止飞行无人机，也不得在指定区域外露营；植被与峡谷边缘都很脆弱。请留在步道上、带走垃圾，让景点维持原貌。',
        ],
      },
    ],
    faq: [
      {
        question: 'Gullfoss 有徒步路线吗？',
        answer: '没有长程步道，但有连接停车场与上下观景台的短程维护步道，完整游逛约需 1–2 小时。',
      },
      {
        question: 'Gullfoss 的步道要走多久？',
        answer: '从上停车场到上观景台约 2 分钟，下层步道单程约 5–10 分钟。',
      },
      {
        question: '可以走到瀑布底部吗？',
        answer: '不行。步道都在峡谷边缘，Gullfoss 底部没有对外开放路线，封闭区段设有护栏标示。',
      },
      {
        question: '步道适合儿童与轮椅吗？',
        answer: '上观景台为铺装无台阶路面，适合婴儿车与轮椅。下层步道坡度较陡且不平，幼童需全程密切看顾。',
      },
      {
        question: '可以在 Gullfoss 飞无人机吗？',
        answer: '不可以。Gullfoss 自然保护区内禁止无人机飞行，该限制由冰岛环境署规定。',
      },
      {
        question: '步道可以带狗吗？',
        answer: '可以。一般允许牵引犬只行走标识步道，请让牠们远离脆弱植被与峡谷边缘。',
      },
    ],
    updatedNote: '步道与安全信息于 2026 年 10 月核对。步道可能因结冰、积雪或水位过高而临时关闭。',
  },
};

const isTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: 'Bílastæði',
    navDesc: 'Samanburður á efra og neðra bílastæðinu, göngufjarlægðir og gjald fyrir stæði.',
    title: 'Bílastæði við Gullfoss | efra og neðra stæði, gjald og göngufjarlægðir',
    description:
      'Hvar á að leggja við Gullfoss: efra og neðra bílastæðið, göngufjarlægðir að útsýnispöllunum, gjald fyrir bílastæði, aðgengileg stæði, rútustæði og góð ráð um vetrarakstur.',
    h1: 'Bílastæði við Gullfoss',
    intro: [
      'Við Gullfoss eru tvö bílastæði, bæði rétt hjá vegi 35: efra stæðið við gestamiðstöðina og neðra stæðið nær gljúfrinu. Hvort sem er er stutt gönguleið að útsýnispöllunum.',
      'Bílastæðin við Gullfoss eru um þessar mundir ókeypis fyrir einkabíla, ferðamannarútur og aðgengileg stæði. Breytingar á gjaldskrá eða fyrirkomulagi eru ákveðnar af umsjónaraðila og tilkynntar á staðnum, svo kynntu þér merkingar þegar þú kemur.',
    ],
    facts: [
      { label: 'Bílastæði', value: 'Efra stæðið (við gestamiðstöðina) og neðra stæðið (nær gljúfrinu)' },
      { label: 'Gjald', value: 'Ókeypis — skoðað í október 2026' },
      { label: 'Að efri útsýnispalli', value: 'Um 2 mínútur frá efra stæðinu' },
      { label: 'Að neðri útsýnisstöðum', value: 'Um 5–10 mínútur, brattara og blautara' },
      { label: 'Aðgengileg stæði', value: 'Á efra stæðinu, við gestamiðstöðina' },
      { label: 'Næturstæði', value: 'Ekki leyfilegt; tjaldsvæði eru ekki á friðlandinu' },
    ],
    sections: [
      {
        heading: 'Efra bílastæðið',
        paragraphs: [
          'Efra stæðið er beint við gestamiðstöð, kaffihús og salerni og þar eru aðgengileg stæði. Það hentar best ef þú vilt nýta þjónustu, fá þurrt og heitt innirými, eða fara stystu og þrepalausu leiðina á efri útsýnispallinn.',
          'Ferðamannarútur nota einnig þetta stæði, svo það fyllist fljótt milli u.þ.b. 10:00 og 16:00 á sumrin. Að koma fyrir 09:00 eða eftir 17:00 gefur mun rólegri stopp.',
        ],
      },
      {
        heading: 'Neðra bílastæðið',
        paragraphs: [
          'Neðra stæðið er nær neðri útsýnisstöðunum og gefur styttri en brattari gönguleið niður að gljúfrinu. Úðinn er mikill þar, svo vatnsheld föt koma að góðum notum.',
          'Neðri stígurinn er einnig sá fyrsti sem lokar þegar ís og snjór safnast að vetri. Þegar hann er lokaður er best að leggja á efra stæðinu og nota efri pallinn.',
        ],
      },
      {
        heading: 'Er ókeypis að leggja við Gullfoss?',
        paragraphs: [
          'Já — eins og staðan er nú eru bæði stæðin ókeypis fyrir einkabíla, bifhjól, húsbíla í dagsheimsókn, ferðamannarútur og aðgengileg stæði. Hvorki eru gjaldvélar né hlið á stæðunum.',
          'Ókeypis bílastæði hér er löng hefð fremur en trygging, svo vert er að kynna sér merkingar á staðnum. Fylgir þú leiðsagðri ferð um Gullna hringinn er bílastæði innifalið í verðinu og bílstjórinn velur stæðið.',
        ],
      },
      {
        heading: 'Vetrarakstur og vegfar',
        paragraphs: [
          'Vegur 35 að Gullfossi er malbikaður og mokaður reglulega, en íslenskar vetraraðstæður geta breyst á fáeinum klukkustundum. Kynntu þér veg- og veðurfar áður en þú leggur af stað og gefðu þér aukatíma: vetrardekk eru skylda að vetri og fjórhjóladrif er sterklega ráðlagt.',
          'Ekki gera ráð fyrir að vegurinn sé alltaf fær eftir óveður. Jafnvel þótt vegurinn sé opinn geta stæði og stígar verið hálkukenndir, svo gakktu varlega og haltu þig á merktum leiðum.',
        ],
      },
      {
        heading: 'Rútur, húsbílar og stærri farartæki',
        paragraphs: [
          'Ferðamannarútur nota merkt stæði á efra bílastæðinu. Ef þú ekur stærri húsbíl skaltu nota ystu raðir svo þú lokir ekki aðgengilegum stæðum eða vegi fyrir rútur.',
          'Næturdvöl og tjaldsvæði eru ekki leyfð innan friðlandsins við Gullfoss. Húsbílafólk ætti að velja opinbert tjaldsvæði, til dæmis við Geysi, Flúðir eða Selfoss.',
        ],
      },
    ],
    faq: [
      {
        question: 'Er ókeypis að leggja við Gullfoss?',
        answer:
          'Já. Bæði efra og neðra bílastæðið eru um þessar mundir ókeypis fyrir einkabíla, ferðamannarútur og aðgengileg stæði. Staðan var skoðuð í október 2026; athugaðu ávallt merkingar á staðnum.',
      },
      {
        question: 'Hvar nákvæmlega eru bílastæðin við Gullfoss?',
        answer:
          'Bæði stæðin eru rétt við veg 35 við enda Gullfossvegar, um 10 mínútna akstur frá Geysi og 1,5–2 klukkustundir frá Reykjavík. Fylgdu merkingum frá vegi 35.',
      },
      {
        question: 'Hvaða bílastæði er næst fossinum?',
        answer:
          'Neðra stæðið er næst neðri útsýnisstöðunum en efra stæðið er næst efri útsýnispallinum og gestamiðstöðinni. Flestir sem koma í fyrsta sinn leggja á efra stæðinu.',
      },
      {
        question: 'Hversu langt er að ganga frá bílastæði að fossinum?',
        answer:
          'Um tvær mínútur frá efra stæðinu að efri palli og um fimm til tíu mínútur frá neðra stæðinu niður að neðri útsýnisstöðunum. Gefðu þér einn til tvo tíma fyrir heimsóknina.',
      },
      {
        question: 'Eru aðgengileg bílastæði við Gullfoss?',
        answer:
          'Já. Aðgengileg stæði eru á efra bílastæðinu við gestamiðstöðina og leiðin þaðan á efri útsýnispallinn er þrepalaus og hentar hjólastólum og barnavögnum.',
      },
      {
        question: 'Má leggja yfir nótt eða sofa í húsbíl við Gullfoss?',
        answer:
          'Nei. Næturstæði og tjaldgisting eru ekki leyfð á friðlandinu. Notaðu opinbert tjaldsvæði við Geysi, Flúðir eða Selfoss.',
      },
    ],
    updatedNote:
      'Upplýsingar um bílastæði skoðaðar í október 2026. Gjald og umferðarfyrirkomulag er ákveðið af umsjónaraðila og getur breyst — kynntu þér merkingar á staðnum.',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: 'Aðgangseyrir og opnunartími',
    navDesc: 'Staðfesting á því að Gullfoss er ókeypis, hvenær útsýnissvæðin eru opin og hvað er árstíðabundið.',
    title: 'Aðgangseyrir og opnunartími Gullfoss | er fossinn ókeypis?',
    description:
      'Gullfoss er ókeypis og opin allan sólarhringinn, allt árið. Upplýsingar um aðgangseyri, hvað er innifalið, vetrartakmarkanir og opnunartíma gestamiðstöðvarinnar.',
    h1: 'Aðgangseyrir og opnunartími Gullfoss',
    intro: [
      'Enginn aðgangseyrir er að Gullfossi. Fossinn, útsýnispallarnir og göngustígarnir á friðlandinu eru ókeypis og opnir allan sólarhringinn, allt árið.',
      'Það sem fylgir árstíðabundnum opnunartíma er gestamiðstöðin með kaffihúsi, verslun og salernum. Hér er nákvæmlega hvað er ókeypis, hvað kostar og hvað getur lokað að vetri.',
    ],
    facts: [
      { label: 'Aðgangseyrir', value: 'Ókeypis — enginn miði, engin bókun' },
      { label: 'Útsýnissvæði og stígar', value: 'Opið allan sólarhringinn, allt árið' },
      { label: 'Bílastæði', value: 'Ókeypis — skoðað í október 2026' },
      { label: 'Gestamiðstöð og kaffi', value: 'Árstíðabundinn opnunartími, lengri að sumri' },
      { label: 'Leiðsagðar ferðir', value: 'Verðlagt sérstaklega af hverjum ferðaskipuleggjanda' },
      { label: 'Vetrartakmarkanir', value: 'Neðri stígur getur lokað vegna hálku eða snjóa' },
    ],
    sections: [
      {
        heading: 'Er aðgangseyrir að Gullfossi?',
        paragraphs: [
          'Nei. Gullfoss og friðlandið við Gullfoss eru ókeypis. Þar er hvorki miðasala, hlið né fyrirfram bókun — þú leggur bílnum og gengur að útsýnispöllunum.',
          'Svæðið hefur verið friðlýst frá 1979 og er rekið sem friðland, sem er ástæðan fyrir því að aðgangur að fossinum sjálfum er áfram ókeypis.',
        ],
      },
      {
        heading: 'Opnunartími',
        paragraphs: [
          'Útsýnissvæðin og göngustígarnir eru opin allan sólarhringinn alla daga ársins, þar með talda frídaga. Þess vegna er Gullfoss vinsælt stopp fyrir sólarupprás, sólsetur og norðurljós þegar árstíðin býður upp á það.',
          'Gestamiðstöð, kaffihús og verslun fylgja árstíðabundnum opnunartímum — að jafnaði lengri dögum frá vori til snemmhausts og styttri að vetri. Líttu á birtan opnunartíma sem viðmið og athugaðu á staðnum ef heimsókin byggir á kaffihúsinu eða salernunum.',
        ],
      },
      {
        heading: 'Hvað er ókeypis og hvað kostar',
        paragraphs: [
          'Ókeypis: útsýnispallarnir, göngustígarnir, bílastæðin og aðgangurinn að friðlandinu sjálfu.',
          'Gjaldskyldur: matur og drykkir á kaffihúsinu, minjagripir í versluninni og leiðsagðar ferðir um Gullna hringinn sem þú bókar sérstaklega. Verð á staðnum er í íslenskum krónum (ISK) og kort eru víða tekin gild.',
        ],
      },
      {
        heading: 'Vetur og árstíðabundnar takmarkanir',
        paragraphs: [
          'Veturinn lokar ekki fossinum en hann getur lokað einstökum stígum. Þegar fossúðinn frýs á þrepum og handriðum er neðri stígurinn oft lokaður af öryggisástæðum og aðeins efri pallurinn er opinn.',
          'Dagsbirtan er hin takmörkunin: í desember eru aðeins fáeinar bjartar klukkustundir en í júní gerir miðnætursólin heimsókn mögulega nær hvenær sem er.',
        ],
      },
      {
        heading: 'Góð ráð áður en þú kemur',
        paragraphs: [
          'Klæddu þig eftir veðri frekar en spánni — vindur og úði eru stöðug á neðri útsýnisstöðunum og vatnsheld föt ráða því hvort þú tekur eina fljóta mynd eða nýtur dvalarinnar.',
          'Ef þú skipuleggur allan dag á Gullna hringnum skaltu setja Gullfoss á eftir Geysi (um 10 mínútna akstur) svo þú komir að fossinum í mýkri eftirmiðdagsbirtu.',
        ],
      },
    ],
    faq: [
      {
        question: 'Er Gullfoss ókeypis?',
        answer:
          'Já. Það kostar ekkert að heimsækja Gullfoss og friðlandið — enginn aðgangseyrir, enginn miði og engin bókun.',
      },
      {
        question: 'Þarf að bóka miða fyrirfram?',
        answer:
          'Nei. Heimsóknir á eigin vegum þurfa alls enga bókun. Aðeins leiðsagðar ferðir og rútuferðir eru bókaðar fyrirfram, beint hjá ferðaskipuleggjanda.',
      },
      {
        question: 'Hver er opnunartími Gullfoss?',
        answer:
          'Útsýnispallar og stígar eru opnir allan sólarhringinn allt árið. Gestamiðstöð, kaffihús og verslun fylgja árstíðabundnum tíma sem er lengri að sumri og styttri að vetri.',
      },
      {
        question: 'Er bílastæði líka ókeypis?',
        answer:
          'Já. Bæði efra og neðra bílastæðið eru um þessar mundir ókeypis fyrir bíla, rútur og aðgengileg stæði. Sjá bílastæðasíðuna fyrir nánari upplýsingar.',
      },
      {
        question: 'Má heimsækja Gullfoss að næturlagi?',
        answer:
          'Já, útsýnissvæðin loka aldrei. Næturheimsóknir eru vinsælar fyrir norðurljós frá u.þ.b. september til mars, en hafðu vasaljós, hlý föt og kynntu þér vegarfarið fyrst.',
      },
      {
        question: 'Lokar Gullfoss einhvern tímann?',
        answer:
          'Fossinn sjálfur lokar aldrei, en einstakir stígar — einkum neðri stígurinn að gljúfurbrúninni — geta lokað tímabundið vegna hálku, snjóa eða mikils vatns.',
      },
    ],
    updatedNote:
      'Upplýsingar um aðgang og opnunartíma skoðaðar í október 2026. Árstíðabundin þjónusta getur breyst — athugaðu á staðnum.',
  },
  'visitor-center': {
    slug: 'visitor-center',
    navLabel: 'Gestamiðstöð',
    navDesc: 'Þjónusta, salerni, kaffihús, verslun, aðgengi og árstíðabundinn opnunartími.',
    title: 'Gestamiðstöðin við Gullfoss | þjónusta, salerni, kaffi og opnunartími',
    description:
      'Allt um gestamiðstöðina við Gullfoss: staðsetninguna við efra bílastæðið, salerni, kaffihús og verslun, aðgengi og árstíðabundinn opnunartíma.',
    h1: 'Gestamiðstöðin við Gullfoss',
    intro: [
      'Gestamiðstöðin við Gullfoss stendur við efra bílastæðið, um tveggja mínútna göngu frá efri útsýnispallinum. Hún er hlýi og þurri grunnur heimsóknarinnar: salerni, veitingar, verslun og upplýsingar um fossinn og friðlandið.',
      'Aðgangur að byggingunni er ókeypis og hún er eðlilegasti fyrsti stoppið í slæmu veðri — þú getur kynnt þér aðstæður, nýtt þjónustuna og gengið síðan út á pallinn.',
    ],
    facts: [
      { label: 'Staðsetning', value: 'Við efra bílastæðið, rétt hjá útsýnispallinum' },
      { label: 'Þjónusta', value: 'Salerni, kaffihús, gjafavöruverslun, upplýsingar' },
      { label: 'Aðgangur', value: 'Ókeypis' },
      { label: 'Opið', value: 'Árstíðabundið — lengra opið að sumri' },
      { label: 'Aðgengi', value: 'Þrepalaust frá efra stæðinu; aðgengileg salerni' },
      { label: 'Ganga að útsýni', value: 'Um 2 mínútur' },
    ],
    sections: [
      {
        heading: 'Hvar gestamiðstöðin er',
        paragraphs: [
          'Byggingin stendur efst á svæðinu, beint við efra bílastæðið og aðgengilegu stæðin. Frá vegi 35 fylgir þú merkingum að efra stæðinu; gestamiðstöðin er stóra byggingin sem þú sérð þegar þú leggur.',
          'Vegna staðsetningarinnar er hún auðveldasti fundarstaðurinn fyrir hópa og stysta leiðin á efri útsýnispallinn.',
        ],
      },
      {
        heading: 'Þjónusta innandyra',
        paragraphs: [
          'Þar eru almenningssalerni, kaffihús með heitum drykkjum og léttum máltíðum og gjafavöruverslun með íslenskum ullarvörum og minjagripum. Upplýsingaspjöld fjalla um jarðfræði gljúfursins, Hvítá og sögu Sigríðar Tómasdóttur, sem barðist fyrir því að fossinn væri ekki virkjaður.',
          'Salernin hér eru aðal salernisaðstaðan á svæðinu, svo vert er að nýta þau áður en þú gengur niður að gljúfurbrúninni.',
        ],
      },
      {
        heading: 'Opnunartími',
        paragraphs: [
          'Gestamiðstöðin fylgir árstíðabundnum opnunartímum: lengstu dagarnir eru að jafnaði frá sumri til snemmhausts og styttri opnun að vetri. Tímarnir eru ákveðnir frá ári til árs, svo líttu á birta tíma sem viðmið fremur en fasta tíma.',
          'Útsýnissvæðin við fossinn verða ekki fyrir áhrifum — þau eru opin allan sólarhringinn jafnvel þótt byggingin sé lokuð.',
        ],
      },
      {
        heading: 'Aðgengi',
        paragraphs: [
          'Leiðin frá efra bílastæðinu framhjá gestamiðstöðinni á efri útsýnispallinn er malbikuð og þrepalaus, sem gerir hana færa fyrir hjólastóla, barnavagna og þá sem eru með skerta hreyfigetu. Aðgengileg stæði og salerni eru á sama svæði.',
          'Neðri stígurinn að gljúfurbrúninni er brattari, ójafnari og oft blautur af úða og er tíðum lokaður að vetri. Ef þú þarft slétt yfirborð skaltu miða heimsóknina við efri pallinn.',
        ],
      },
      {
        heading: 'Hvenær best er að nýta hana',
        paragraphs: [
          'Hádegi að sumri er hátíðin: þá koma rútur Gullna hringsins. Ef þú vilt rólegt kaffihús og tómari pall skaltu koma fyrir 09:00 eða síðar um eftirmiðdaginn.',
          'Að vetri er gestamiðstöðin einnig skjól. Hitaðu þig þar fyrir og eftir dvöl á pallinum, þar sem vindkæling og frosinn úði bíta fljótt.',
        ],
      },
    ],
    faq: [
      {
        question: 'Hvar er gestamiðstöðin við Gullfoss?',
        answer:
          'Við efra bílastæðið, um tveggja mínútna göngu frá efri útsýnispallinum. Fylgdu merkingunum að efra stæðinu þegar þú beygir af vegi 35.',
      },
      {
        question: 'Eru salerni við Gullfoss?',
        answer:
          'Já. Almenningssalerni eru í gestamiðstöðinni við efra bílastæðið, þar á meðal aðgengileg salerni.',
      },
      {
        question: 'Er kaffihús eða veitingastaður við Gullfoss?',
        answer:
          'Já. Í gestamiðstöðinni er kaffihús með heitum drykkjum og léttum máltíðum og stutt er þaðan að útsýnispöllunum.',
      },
      {
        question: 'Er gestamiðstöðin opin að vetri?',
        answer:
          'Já, en með styttri árstíðabundnum opnunartíma. Byggingin getur lokað fyrr að vetri, en útsýnissvæðin eru áfram opin allan sólarhringinn.',
      },
      {
        question: 'Er gestamiðstöðin aðgengileg fyrir hjólastóla?',
        answer:
          'Já. Aðgengileg stæði og salerni eru við efra stæðið og leiðin þaðan á efri útsýnispallinn er malbikuð og þrepalaus.',
      },
      {
        question: 'Er gjafavöruverslun við Gullfoss?',
        answer:
          'Já. Verslunin í gestamiðstöðinni selur íslenskar ullarvörur, minjagripi og smávöru fyrir ferðalagið.',
      },
    ],
    updatedNote:
      'Upplýsingar um gestamiðstöðina skoðaðar í október 2026. Árstíðabundinn opnunartími er ákveðinn af rekstraraðila og getur breyst.',
  },
  'hiking-trails': {
    slug: 'hiking-trails',
    navLabel: 'Gönguleiðir og útsýni',
    navDesc: 'Efri og neðri útsýnisstaðirnir, göngutími, klæðnaður og öryggi að vetri.',
    title: 'Gönguleiðir og útsýni við Gullfoss | stígar, útsýnispallar og öryggi að vetri',
    description:
      'Stuttu göngustígarnir við Gullfoss: efri og neðri útsýnisstaðirnir, lengd og erfiðleikastig, klæðnaður, reglur friðlandsins um dróna og utanvegaakstur og vetraröryggi.',
    h1: 'Gönguleiðir og útsýni við Gullfoss',
    intro: [
      'Gullfoss er ekki löng ganga — þetta er þétt net stuttra og vel viðhaldinna stíga sem tengja bílastæðin við efri og neðri útsýnisstaðina. Flestir gestir eyða einum til tveimur tímum á svæðinu.',
      'Umbreytingin eru tvö mjög ólík sjónarhorn: víðfeðmt útsýni af efri pallinum og náinn, blautur útsýnisstaður á neðri stígnum þar sem Hvítá fellur ofan í gljúfrið.',
    ],
    facts: [
      { label: 'Stígar', value: 'Stuttir merktir stígar milli bílastæða og útsýnisstaða' },
      { label: 'Dæmigerð heimsókn', value: '1–2 klukkustundir með báðum útsýnisstöðum' },
      { label: 'Erfiðleikastig', value: 'Auðvelt, en ójafnt, blautt og berskjaldað' },
      { label: 'Efri pallur', value: 'Malbikaður og þrepalaus frá efra stæðinu' },
      { label: 'Neðri stígur', value: 'Brattari, nær úðanum, getur lokað að vetri' },
      { label: 'Reglur friðlandsins', value: 'Haltu þig á stígunum; ekki utanvegaakstur; drónar bannaðir' },
    ],
    sections: [
      {
        heading: 'Tveir útsýnisstaðir',
        paragraphs: [
          'Efri útsýnispallurinn gefur klassíska póstkortsmyndina: bæði þrep fossins, gljúfrið fyrir neðan og regnbogann sem myndast í úðanum á sólríkum dögum. Hann er í um tveggja mínútna göngu eftir malbikuðum, þrepalausum stíg frá efra bílastæðinu.',
          'Neðri stígurinn fer nær brúninni, þar sem gnýr og úði eru mest. Þetta er dramatískara sjónarhornið og það sem gerir myndavélina blauta.',
        ],
      },
      {
        heading: 'Hversu langan tíma tekur gangan?',
        paragraphs: [
          'Reiknaðu með um tveimur mínútum frá efra stæðinu að efri palli og fimm til tíu mínútum í hvora átt á neðri stígnum. Gangan milli bílastæðanna tekur um tíu mínútur.',
          'Með tíma fyrir myndatökur og kaffi er raunhæf heimsókn einn til tveir tímar. Á degi á Gullna hringnum passar það vel á milli Geysis og akstursins til baka til Reykjavíkur.',
        ],
      },
      {
        heading: 'Klæðnaður og búnaður',
        paragraphs: [
          'Vatnsheld jakki og buxur koma sannarlega að gagni á neðri útsýnisstaðnum — úðinn berst lengra en gestir gera sér grein fyrir. Skór með góðu gripi skipta meira máli en gönguskór, því undirlagið er blanda af möl, göngubrúm og steini.',
          'Að vetri bætirðu við hönskum, húfu og helst ísnöglum fyrir skóna. Hafðu þurran poka eða hlíf fyrir myndavélina.',
        ],
      },
      {
        heading: 'Vetrarganga og öryggi',
        paragraphs: [
          'Frosinn úðinn breytir neðri stígnum í skautasvelli og hann er reglulega lokaður af þeirri ástæðu. Farðu aldrei yfir girðingu eða lokunarmerki til að komast á útsýnisstað — undirlagið fyrir handan getur verið hálkukennt með löngu falli.',
          'Dagsbirtan er stutt um miðjan vetur. Ef þú gengur í myrkri skaltu hafa höfuðljós, halda þig á merktum stíg og forðast gljúfurbrúnina.',
        ],
      },
      {
        heading: 'Reglur á friðlandinu við Gullfoss',
        paragraphs: [
          'Gullfoss hefur verið friðlýst frá 1979 og er á umsjón Umhverfisstofnunar. Á friðlandinu er ganga takmörkuð við merkta stíga og utanvegaakstur er bannaður.',
          'Drónaflug er ekki leyfilegt innan friðlandsins, tjaldgisting er ekki leyfð utan tilgreindra svæða og bæði gróður og gljúfurbrún eru viðkvæm. Haltu þig á stígnum, taktu ruslið með þér og skildu svæðið eftir eins og þú fannst það.',
        ],
      },
    ],
    faq: [
      {
        question: 'Er einhver gönguleið við Gullfoss?',
        answer:
          'Það er engin löng gönguleið, en stuttir og merktir stígar tengja bílastæðin við efri og neðri útsýnisstaðina. Heimsóknin tekur um einn til tvo tíma.',
      },
      {
        question: 'Hversu löng er gangan við Gullfoss?',
        answer:
          'Um tvær mínútur frá efra bílastæðinu að efri palli og fimm til tíu mínútur í hvora átt á neðri stígnum.',
      },
      {
        question: 'Má ganga niður að botni fossins?',
        answer:
          'Nei. Stígarnir eru á brún gljúfursins; engin opin leið er niður að botni Gullfoss og girðingar merkja lokaða kafla.',
      },
      {
        question: 'Hentar stígurinn börnum og hjólastólum?',
        answer:
          'Efri pallurinn er malbikaður, þrepalaus og hentar barnavögnum og hjólastólum. Neðri stígurinn er brattari og ójafnari, svo lítil börn þurfa nána umsjón.',
      },
      {
        question: 'Má fljúga dróna við Gullfoss?',
        answer:
          'Nei. Drónaflug er ekki leyfilegt innan friðlandsins við Gullfoss; reglan er sett af Umhverfisstofnun.',
      },
      {
        question: 'Má vera með hund á stígunum?',
        answer:
          'Já. Hundar eru almennt velkomnir á taumi á merktum stígum. Haltu þeim frá viðkvæmum gróðri og frá gljúfurbrúninni.',
      },
    ],
    updatedNote:
      'Upplýsingar um stíga og öryggi skoðaðar í október 2026. Stígar geta lokað með skömmum fyrirvara vegna hálku, snjóa eða mikils vatns.',
  },
};

const daTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: 'Parkering',
    navDesc: 'Sammenlign den øvre og nedre parkeringsplads, gangafstande og de gældende parkeringsgebyrer.',
    title: 'Parkering ved Gullfoss | øvre og nedre plads, gebyr og gangafstande',
    description:
      'Hvor du skal parkere ved Gullfoss: den øvre og den nedre parkeringsplads, gangafstand til udsigtspunkterne, gældende parkeringsgebyrer, handicappladser, busparkering og vintertips.',
    h1: 'Parkering ved Gullfoss',
    intro: [
      'Gullfoss har to parkeringspladser, begge få meter fra vej 35: en øvre plads ved visitor center og en nedre plads tættere på kløftekanten. Uanset hvilken du vælger, er der få minutters gang til vandfaldets udsigtspunkter.',
      'Parkering ved Gullfoss er i øjeblikket gratis for personbiler, turistbusser og handicappladser. Ændringer i gebyr eller indretning besluttes af driftsherren og skiltes på stedet, så læs altid skiltningen, når du ankommer.',
    ],
    facts: [
      { label: 'Parkeringspladser', value: 'Øvre plads (ved visitor center) og nedre plads (tæt på kløften)' },
      { label: 'Parkeringsgebyr', value: 'Gratis — kontrolleret oktober 2026' },
      { label: 'Til øvre udsigtspunkt', value: 'Ca. 2 minutter fra den øvre plads' },
      { label: 'Til nedre udsigtspunkt', value: 'Ca. 5–10 minutter, stejlere og vådere' },
      { label: 'Handicappladser', value: 'På den øvre plads ved visitor center' },
      { label: 'Natparkering', value: 'Ikke tilladt; camping er ikke tilladt i reservatet' },
    ],
    sections: [
      {
        heading: 'Den øvre parkeringsplads',
        paragraphs: [
          'Den øvre plads ligger direkte ved Gullfoss visitor center, café og toiletter, og her findes handicappladserne. Den er det bedste valg, hvis du vil bruge faciliteterne, få et varmt opholdsrum eller den korteste trinfri rute til det øvre udsigtspunkt.',
          'Turistbusser bruger også denne plads, så den fyldes hurtigt mellem cirka 10:00 og 16:00 om sommeren. Kommer du før 09:00 eller efter 17:00, er der som regel langt roligere.',
        ],
      },
      {
        heading: 'Den nedre parkeringsplads',
        paragraphs: [
          'Den nedre plads ligger tættere på det nedre udsigtspunkt og giver en kortere, men stejlere og mere ujævn, tur ned mod kløften. Her mærker du vandstøvet, så regntøj er en fordel.',
          'Den nedre sti er også den første, der lukker, når is og sne bygger sig op om vinteren. Er den lukket, så parker på den øvre plads og brug det øvre udsigtspunkt i stedet.',
        ],
      },
      {
        heading: 'Er parkering gratis ved Gullfoss?',
        paragraphs: [
          'Ja — i skrivende stund er begge parkeringspladser gratis for personbiler, motorcykler, autocamperne på endagsbesøg, turistbusser og handicappladser. Der er hverken betalingsautomater eller bomme på pladserne.',
          'Gratis parkering her er en lang tradition frem for en garanti, så det er værd at tjekke skiltningen ved ankomst. Er du med på en guidet Golden Circle-tur, er parkeringen inkluderet i prisen, og chaufføren vælger pladsen.',
        ],
      },
      {
        heading: 'Vinterkørsel og vejforhold',
        paragraphs: [
          'Vej 35 til Gullfoss er asfalteret og bliver ryddet jævnligt, men islandske vinterforhold kan ændre sig på få timer. Tjek vej- og vejrforhold, før du kører, og sæt ekstra tid af: vinterdæk er påkrævet i vintermånederne, og firehjulstræk anbefales kraftigt.',
          'Gå ikke ud fra, at vejen altid er farbar efter et uvejr. Selv når vejen er åben, kan pladser og stier være glatte, så gå forsigtigt og hold dig på de afmærkede ruter.',
        ],
      },
      {
        heading: 'Busser, autocamperne og større køretøjer',
        paragraphs: [
          'Turistbusser bruger de afmærkede pladser på den øvre parkeringsplads. Kører du i en større autocamper, så brug de yderste rækker, så du ikke blokerer handicappladserne eller busserne.',
          'Overnatning og camping er ikke tilladt i Gullfoss Naturreservat. Rejsende i autocamper bør overnatte på en officiel campingplads, for eksempel ved Geysir, Flúðir eller Selfoss.',
        ],
      },
    ],
    faq: [
      {
        question: 'Er parkering gratis ved Gullfoss?',
        answer:
          'Ja. Både den øvre og den nedre parkeringsplads er i øjeblikket gratis for personbiler, turistbusser og handicappladser. Det blev kontrolleret i oktober 2026; tjek altid skiltningen på stedet.',
      },
      {
        question: 'Hvor ligger parkeringspladsen ved Gullfoss præcist?',
        answer:
          'Begge pladser ligger lige ved vej 35 for enden af Gullfoss-vejen, ca. 10 minutters kørsel fra Geysir og 1,5–2 timer fra Reykjavík. Følg skiltningen fra vej 35.',
      },
      {
        question: 'Hvilken parkeringsplads er tættest på vandfaldet?',
        answer:
          'Den nedre plads er tættest på det nedre udsigtspunkt, mens den øvre plads er tættest på det øvre udsigtspunkt og visitor center. De fleste førstegangsbesøgende parkerer på den øvre plads.',
      },
      {
        question: 'Hvor langt er der fra parkeringspladsen til vandfaldet?',
        answer:
          'Ca. to minutter fra den øvre plads til det øvre udsigtspunkt og ca. fem til ti minutter fra den nedre plads ned til det nedre udsigtspunkt. Sæt en til to timer af til hele besøget.',
      },
      {
        question: 'Er der handicapparkering ved Gullfoss?',
        answer:
          'Ja. Handicappladserne ligger på den øvre parkeringsplads ved visitor center, og ruten derfra til det øvre udsigtspunkt er trinfri og egnet til kørestole og barnevogne.',
      },
      {
        question: 'Må man parkere natten over eller sove i autocamper ved Gullfoss?',
        answer:
          'Nej. Natparkering og camping er ikke tilladt i reservatet. Brug en officiel campingplads ved Geysir, Flúðir eller Selfoss.',
      },
    ],
    updatedNote:
      'Parkeringsoplysninger kontrolleret oktober 2026. Gebyrer og trafikafvikling fastsættes af driftsherren og kan ændre sig — tjek skiltningen ved ankomst.',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: 'Entré og åbningstider',
    navDesc: 'Bekræft at Gullfoss er gratis, hvornår udsigtspunkterne er åbne, og hvad der er sæsonbestemt.',
    title: 'Entré og åbningstider ved Gullfoss | er vandfaldet gratis?',
    description:
      'Gullfoss er gratis at besøge og åbent døgnet rundt hele året. Få overblik over entré, hvad der er inkluderet, vinterbegrænsninger og visitor centerets åbningstider.',
    h1: 'Entré og åbningstider ved Gullfoss',
    intro: [
      'Der er ingen entré ved Gullfoss. Vandfaldet, udsigtspunkterne og stierne i naturreservatet er gratis og åbne døgnet rundt hele året.',
      'Det, der følger sæsonbestemte åbningstider, er visitor centeret med café, butik og toiletter. Herunder præcist hvad der er gratis, hvad der koster, og hvad der kan lukke om vinteren.',
    ],
    facts: [
      { label: 'Entré', value: 'Gratis — ingen billet, ingen booking' },
      { label: 'Udsigtspunkter og stier', value: 'Åbne døgnet rundt hele året' },
      { label: 'Parkering', value: 'Gratis — kontrolleret oktober 2026' },
      { label: 'Visitor center og café', value: 'Sæsonbestemt, længere åbent om sommeren' },
      { label: 'Guidede ture', value: 'Prisfastsættes af den enkelte arrangør' },
      { label: 'Vinterbegrænsninger', value: 'Den nedre sti kan lukke ved is eller sne' },
    ],
    sections: [
      {
        heading: 'Er der entré til Gullfoss?',
        paragraphs: [
          'Nej. Gullfoss og Gullfoss Naturreservat (Friðland við Gullfoss) er gratis at besøge. Der er ingen billetkontor, ingen indgangsport og ingen forhåndsbooking — du parkerer blot og går ud til udsigtspunkterne.',
          'Området har været fredet siden 1979 og drives som naturreservat, hvilket er grunden til, at adgangen til selve vandfaldet fortsat er gratis.',
        ],
      },
      {
        heading: 'Åbningstider',
        paragraphs: [
          'Udsigtsområderne og stierne er åbne døgnet rundt alle årets dage, også på helligdage. Derfor er Gullfoss et populært stop ved solopgang, solnedgang og — i den rigtige sæson — for nordlys.',
          'Visitor center, café og butik følger sæsonbestemte åbningstider: groft sagt længere dage fra forår til tidligt efterår og kortere om vinteren. Behandl offentliggjorte tider som vejledende, og tjek lokalt, hvis dit besøg afhænger af caféen eller toiletterne.',
        ],
      },
      {
        heading: 'Hvad er gratis, og hvad koster penge',
        paragraphs: [
          'Gratis: udsigtspunkterne, stierne, parkeringen og selve adgangen til naturreservatet.',
          'Mod betaling: mad og drikke i caféen, souvenirs i butikken og eventuelle guidede Golden Circle-ture, du booker separat. Priser på stedet angives i islandske kroner (ISK), og kort accepteres næsten overalt.',
        ],
      },
      {
        heading: 'Vinter og sæsonbestemte begrænsninger',
        paragraphs: [
          'Vinteren lukker ikke vandfaldet, men den kan lukke enkelte stier. Når vandstøvet fryser på trin og rækværk, lukkes den nedre sti ofte af sikkerhedshensyn, og kun det øvre udsigtspunkt holdes åbent.',
          'Dagslyset er den anden begrænsning: i december er der kun få timers brugbart lys, mens midnatssolen i juni gør det muligt at besøge stedet næsten når som helst.',
        ],
      },
      {
        heading: 'Gode råd inden du ankommer',
        paragraphs: [
          'Klæd dig efter vejret frem for efter prognosen — vind og vandstøv er konstante ved det nedre udsigtspunkt, og regntøj er forskellen på et hurtigt foto og et langt besøg.',
          'Planlægger du en hel dag på Golden Circle, så læg Gullfoss efter Geysir (ca. 10 minutters kørsel), så du når vandfaldet i blødere eftermiddagslys.',
        ],
      },
    ],
    faq: [
      {
        question: 'Er Gullfoss gratis at besøge?',
        answer:
          'Ja. Det koster ingenting at besøge Gullfoss og naturreservatet — der er ingen entré, ingen billet og ingen reservation.',
      },
      {
        question: 'Skal man booke billetter på forhånd?',
        answer:
          'Nej. Besøg på egen hånd kræver ingen booking overhovedet. Kun guidede ture og busudflugter bookes på forhånd, direkte hos arrangøren.',
      },
      {
        question: 'Hvad er åbningstiderne ved Gullfoss?',
        answer:
          'Vandfaldets udsigtspunkter og stier er åbne døgnet rundt hele året. Visitor center, café og butik følger sæsonbestemte tider, der er længere om sommeren og kortere om vinteren.',
      },
      {
        question: 'Er parkeringen også gratis?',
        answer:
          'Ja. Både den øvre og den nedre parkeringsplads er i øjeblikket gratis for biler, busser og handicappladser. Se parkeringssiden for detaljer.',
      },
      {
        question: 'Kan man besøge Gullfoss om natten?',
        answer:
          'Ja, udsigtspunkterne lukker aldrig. Natbesøg er populære for nordlys fra cirka september til marts, men tag lommelygte, varmt tøj og tjek vejforholdene først.',
      },
      {
        question: 'Lukker Gullfoss nogensinde?',
        answer:
          'Selve vandfaldet lukker ikke, men enkelte stier — især den nedre sti til kløftekanten — kan lukkes midlertidigt på grund af is, sne eller høj vandstand.',
      },
    ],
    updatedNote:
      'Oplysninger om entré og åbningstider kontrolleret oktober 2026. Sæsonbestemte faciliteter kan ændre sig — bekræft på stedet.',
  },
  'visitor-center': {
    slug: 'visitor-center',
    navLabel: 'Visitor center',
    navDesc: 'Faciliteter, toiletter, café, butik, tilgængelighed og sæsonbestemte åbningstider.',
    title: 'Gullfoss Visitor Center | faciliteter, toiletter, café og åbningstider',
    description:
      'Alt om Gullfoss visitor center: placeringen ved den øvre parkeringsplads, toiletter, café og butik, tilgængelighed og sæsonbestemte åbningstider.',
    h1: 'Gullfoss Visitor Center',
    intro: [
      'Gullfoss visitor center ligger ved den øvre parkeringsplads, et par minutters gang fra det øvre udsigtspunkt. Det er besøgets varme, tørre base: toiletter, mad, butik og information om vandfaldet og naturreservatet.',
      'Adgang til bygningen er gratis, og den er det naturlige første stop i dårligt vejr — du kan orientere dig, bruge faciliteterne og derefter gå ud på udsigtspunktet.',
    ],
    facts: [
      { label: 'Placering', value: 'Ved den øvre parkeringsplads, tæt på udsigtspunktet' },
      { label: 'Faciliteter', value: 'Toiletter, café, gavebutik, information' },
      { label: 'Adgang', value: 'Gratis' },
      { label: 'Åbningstider', value: 'Sæsonbestemt — længere åbent om sommeren' },
      { label: 'Tilgængelighed', value: 'Trinfri fra den øvre plads; handicaptoilet' },
      { label: 'Gang til udsigtspunkt', value: 'Ca. 2 minutter' },
    ],
    sections: [
      {
        heading: 'Hvor visitor center ligger',
        paragraphs: [
          'Bygningen ligger øverst på området, direkte ved den øvre parkeringsplads og handicappladserne. Fra vej 35 følger du skiltningen til den øvre plads; centeret er den store bygning, du ser, når du parkerer.',
          'På grund af placeringen er det det letteste mødested for grupper og den hurtigste rute til det øvre udsigtspunkt med panoramaudsigt.',
        ],
      },
      {
        heading: 'Faciliteter indenfor',
        paragraphs: [
          'Her er offentlige toiletter, en café med varme drikke og lette måltider samt en gavebutik med islandske uldvarer og souvenirs. Informationstavlerne dækker kløftens geologi, Hvítá-floden og historien om Sigríður Tómasdóttir, hvis kamp var med til at redde vandfaldet fra et vandkraftprojekt.',
          'Toiletterne her er områdets vigtigste facilitet, så brug dem inden du går ned mod kløftekanten.',
        ],
      },
      {
        heading: 'Åbningstider',
        paragraphs: [
          'Visitor center følger sæsonbestemte åbningstider: de længste dage ligger typisk fra sommer til tidligt efterår, med kortere åbningstid om vinteren. Tiderne fastsættes fra år til år, så betragt offentliggjorte tider som vejledende frem for faste.',
          'Vandfaldets udsigtspunkter er ikke berørt — de er åbne døgnet rundt, også når bygningen er lukket.',
        ],
      },
      {
        heading: 'Tilgængelighed',
        paragraphs: [
          'Ruten fra den øvre parkeringsplads forbi visitor center til det øvre udsigtspunkt er asfalteret og trinfri, hvilket gør den brugbar for kørestole, barnevogne og besøgende med nedsat mobilitet. Handicapparkering og handicaptoilet ligger samme sted.',
          'Den nedre sti mod kløftekanten er stejlere, ujævn og ofte våd af vandstøv, og den er hyppigt lukket om vinteren. Har du brug for et jævnt underlag, så planlæg efter det øvre udsigtspunkt.',
        ],
      },
      {
        heading: 'Hvornår du bør bruge det',
        paragraphs: [
          'Midt på dagen om sommeren er højsæsonen: her ankommer Golden Circle-busserne. Vil du have en roligere café og et mere tomt udsigtspunkt, så kom før 09:00 eller senere på eftermiddagen.',
          'Om vinteren fungerer centeret også som læ. Varm dig der før og efter opholdet på udsigtspunktet, hvor vindafkøling og frossent vandstøv bider hurtigt.',
        ],
      },
    ],
    faq: [
      {
        question: 'Hvor ligger Gullfoss visitor center?',
        answer:
          'Ved den øvre parkeringsplads, ca. to minutters gang fra det øvre udsigtspunkt. Følg skiltningen til den øvre plads, når du drejer fra vej 35.',
      },
      {
        question: 'Er der toiletter ved Gullfoss?',
        answer:
          'Ja. Der er offentlige toiletter i visitor center ved den øvre parkeringsplads, herunder handicapfaciliteter.',
      },
      {
        question: 'Er der en café eller restaurant ved Gullfoss?',
        answer:
          'Ja. I visitor center er der en café, der serverer varme drikke og lette måltider, og der er kort vej derfra til udsigtspunkterne.',
      },
      {
        question: 'Er visitor center åbent om vinteren?',
        answer:
          'Ja, men med reducerede sæsonåbningstider. Bygningen kan lukke tidligere om vinteren, mens vandfaldets udsigtspunkter er åbne døgnet rundt.',
      },
      {
        question: 'Er Gullfoss visitor center tilgængeligt for kørestole?',
        answer:
          'Ja. Handicapparkering og handicaptoilet ligger ved den øvre plads, og ruten derfra til det øvre udsigtspunkt er asfalteret og trinfri.',
      },
      {
        question: 'Er der en gavebutik ved Gullfoss?',
        answer:
          'Ja. Butikken i visitor center sælger islandske uldprodukter, souvenirs og små rejseartikler.',
      },
    ],
    updatedNote:
      'Oplysninger om visitor center kontrolleret oktober 2026. Sæsonbestemte åbningstider fastsættes af driftsherren og kan ændre sig.',
  },
  'hiking-trails': {
    slug: 'hiking-trails',
    navLabel: 'Vandrestier og udsigtspunkter',
    navDesc: 'Øvre og nedre udsigtspunkter, gåtider, påklædning og vintersikkerhed.',
    title: 'Gullfoss vandrestier og udsigtspunkter | ruter, udsigt og vintersikkerhed',
    description:
      'De korte stier ved Gullfoss: de øvre og nedre udsigtspunkter, længde og sværhedsgrad, påklædning, reservatets regler for droner og offroad-kørsel samt vintersikkerhed.',
    h1: 'Gullfoss vandrestier og udsigtspunkter',
    intro: [
      'Gullfoss er ikke en lang vandretur — det er et kompakt net af korte, vedligeholdte stier, der forbinder de to parkeringspladser med de øvre og nedre udsigtspunkter. De fleste besøgende bruger en til to timer på stedet.',
      'Belønningen er to meget forskellige perspektiver: et bredt panorama fra det øvre udsigtspunkt og en tæt, våd oplevelse på den nedre sti, hvor Hvítá styrter ned i kløften.',
    ],
    facts: [
      { label: 'Stier', value: 'Korte afmærkede stier mellem parkering og udsigtspunkter' },
      { label: 'Typisk besøg', value: '1–2 timer inklusive begge udsigtspunkter' },
      { label: 'Sværhedsgrad', value: 'Let, men ujævnt, vådt og udsat' },
      { label: 'Øvre udsigtspunkt', value: 'Asfalteret og trinfrit fra den øvre plads' },
      { label: 'Nedre sti', value: 'Stejlere, tættere på vandstøvet, kan lukke om vinteren' },
      { label: 'Reservatets regler', value: 'Bliv på stierne; ingen offroad-kørsel; droner forbudt' },
    ],
    sections: [
      {
        heading: 'De to udsigtspunkter',
        paragraphs: [
          'Det øvre udsigtspunkt giver det klassiske postkortmotiv: begge fald, kløften nedenfor og — på solrige dage — regnbuen, der dannes i vandstøvet. Det nås på et par minutter ad en asfalteret, trinfri sti fra den øvre parkeringsplads.',
          'Den nedre sti fører dig tættere på kanten, hvor larmen og vandstøvet er stærkest. Det er den mere dramatiske vinkel, og den der gør kameraet vådt.',
        ],
      },
      {
        heading: 'Hvor lang tid tager turen?',
        paragraphs: [
          'Regn med cirka to minutter fra den øvre plads til det øvre udsigtspunkt og fem til ti minutter hver vej på den nedre sti. Mellem de to parkeringspladser tager det ca. ti minutter at gå.',
          'Med tid til fotos og en cafépause er et realistisk besøg en til to timer. På en Golden Circle-dag passer det fint ind mellem Geysir og turen tilbage mod Reykjavík.',
        ],
      },
      {
        heading: 'Hvad du skal have på og med',
        paragraphs: [
          'Vandtæt jakke og bukser er virkelig nyttige ved det nedre udsigtspunkt — vandstøvet bærer længere, end besøgende regner med. Sko med godt greb betyder mere end vandrestøvler, da underlaget er en blanding af grus, trædæk og sten.',
          'Om vinteren tilføjer du handsker, hue og gerne isgreb til skoene. Hav en tør pose eller et cover til kameraet.',
        ],
      },
      {
        heading: 'Vintervandring og sikkerhed',
        paragraphs: [
          'Frossent vandstøv gør den nedre sti til en skøjtebane, og den lukkes jævnligt af den grund. Gå aldrig forbi et rækværk eller et lukningsskilt for at nå et udsigtspunkt — underlaget bagved kan være blank is med et langt fald.',
          'Dagslyset er kort midt på vinteren. Går du i mørke, så tag en pandelygte, bliv på den afmærkede sti og hold dig fra kløftekanten.',
        ],
      },
      {
        heading: 'Regler i Gullfoss Naturreservat',
        paragraphs: [
          'Gullfoss har været fredet siden 1979 og forvaltes af Miljøstyrelsen (Umhverfisstofnun). I reservatet er gåture begrænset til de afmærkede stier, og offroad-kørsel er forbudt.',
          'Droneflyvning er ikke tilladt i naturreservatet, camping er ikke tilladt uden for anviste områder, og både vegetationen og kløftekanten er sårbare. Bliv på stien, tag dit affald med, og efterlad stedet, som du fandt det.',
        ],
      },
    ],
    faq: [
      {
        question: 'Er der en vandretur ved Gullfoss?',
        answer:
          'Der er ingen lang rute, men korte afmærkede stier forbinder parkeringspladserne med de øvre og nedre udsigtspunkter. Et helt besøg tager ca. en til to timer.',
      },
      {
        question: 'Hvor lang er gåturen ved Gullfoss?',
        answer:
          'Ca. to minutter fra den øvre parkeringsplads til det øvre udsigtspunkt og fem til ti minutter hver vej på den nedre sti.',
      },
      {
        question: 'Kan man gå ned til bunden af vandfaldet?',
        answer:
          'Nej. Stierne bliver på kanten af kløften; der er ingen offentlig rute ned til bunden af Gullfoss, og rækværk markerer de lukkede afsnit.',
      },
      {
        question: 'Er stien egnet til børn og kørestole?',
        answer:
          'Det øvre udsigtspunkt er asfalteret, trinfrit og egnet til barnevogne og kørestole. Den nedre sti er stejlere og ujævn, så små børn kræver tæt opsyn.',
      },
      {
        question: 'Må man flyve drone ved Gullfoss?',
        answer:
          'Nej. Droneflyvning er ikke tilladt i Gullfoss Naturreservat; reglen er fastsat af Miljøstyrelsen.',
      },
      {
        question: 'Må man have hund med på stierne?',
        answer:
          'Ja. Hunde er som udgangspunkt velkomne i snor på de afmærkede stier. Hold dem fra den sårbare vegetation og fra kløftekanten.',
      },
    ],
    updatedNote:
      'Oplysninger om stier og sikkerhed kontrolleret oktober 2026. Stier kan lukke med kort varsel på grund af is, sne eller høj vandstand.',
  },
};

const topicsByLocale: Record<SiteLocale, Record<TopicSlug, TopicContent>> = {
  en: enTopics,
  zh: zhTopics,
  is: isTopics,
  da: daTopics,
};

const homeLabelByLocale: Record<SiteLocale, string> = {
  en: 'Home',
  zh: '首页',
  is: 'Heim',
  da: 'Forside',
};

export function isTopicSlug(value: string): value is TopicSlug {
  return (topicSlugs as readonly string[]).includes(value);
}

export function getTopic(locale: SiteLocale, slug: TopicSlug): TopicContent {
  return topicsByLocale[locale][slug] ?? topicsByLocale.en[slug];
}

export function getAllTopics(locale: SiteLocale): TopicContent[] {
  return topicSlugs.map((slug) => getTopic(locale, slug));
}

export function getHomeLabel(locale: SiteLocale) {
  return homeLabelByLocale[locale] ?? homeLabelByLocale.en;
}

export function getTopicTrail(locale: SiteLocale, content: TopicContent) {
  return [
    { name: getHomeLabel(locale), pathname: '' },
    { name: content.navLabel, pathname: `/${content.slug}` },
  ];
}

const topicUiByLocale: Record<
  SiteLocale,
  {
    factsTitle: string;
    faqTitle: string;
    relatedTitle: string;
    updatedLabel: string;
    backToHome: string;
    readMore: string;
  }
> = {
  en: {
    factsTitle: 'Quick Facts',
    faqTitle: 'Frequently Asked Questions',
    relatedTitle: 'Continue Planning',
    updatedLabel: 'Information checked',
    backToHome: 'Back to the Gullfoss guide',
    readMore: 'Read more',
  },
  zh: {
    factsTitle: '快速信息',
    faqTitle: '常见问题',
    relatedTitle: '继续规划行程',
    updatedLabel: '信息核对',
    backToHome: '返回 Gullfoss 指南',
    readMore: '阅读更多',
  },
  is: {
    factsTitle: 'Helstu upplýsingar',
    faqTitle: 'Algengar spurningar',
    relatedTitle: 'Áfram með skipulagið',
    updatedLabel: 'Upplýsingar skoðaðar',
    backToHome: 'Til baka í leiðarvísirinn um Gullfoss',
    readMore: 'Lesa meira',
  },
  da: {
    factsTitle: 'Hurtige fakta',
    faqTitle: 'Ofte stillede spørgsmål',
    relatedTitle: 'Fortsæt planlægningen',
    updatedLabel: 'Oplysninger kontrolleret',
    backToHome: 'Tilbage til Gullfoss-guiden',
    readMore: 'Læs mere',
  },
};

export function getTopicUi(locale: SiteLocale) {
  return topicUiByLocale[locale] ?? topicUiByLocale.en;
}
