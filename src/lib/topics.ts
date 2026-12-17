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
    navDesc: 'General parking above, bus and accessible parking below',
    title: 'Gullfoss Parking | Upper Lot, Bus Bays & Accessible Spaces',
    description:
      'From Route 35, follow signs to the upper lot for general parking. Use the lower lot only for buses or designated accessible parking.',
    h1: 'Gullfoss Parking Guide',
    intro: [
      'Follow the signs for Gullfoss and use the upper car park by Gullfosskaffi for general parking. The path to the upper platform starts here.',
      'The lower car park is reserved for buses and accessible parking for visitors with reduced mobility. It is not overflow parking, even if the upper lot is full.',
    ],
    facts: [
      { label: 'Car parks', value: 'General parking above, bus and accessible parking below' },
      { label: 'Parking fee', value: 'Check posted terms' },
      { label: 'Walk to upper viewpoint', value: 'About 2 minutes from the upper lot' },
      { label: 'Walk to lower viewpoint', value: 'About 5–10 minutes, steeper and wetter' },
      { label: 'Accessible spaces', value: 'Lower lot' },
      { label: 'Overnight parking', value: 'Not permitted; camping is not allowed in the reserve' },
    ],
    sections: [
      {
        heading: 'The upper car park',
        paragraphs: [
          'For a single stop, start at the upper platform. From above you can follow the Hvítá over both drops and see where it turns into the canyon.',
          'For a closer look, take the lower path only if it is open. Spray can soak the trail. Allow time to retrace your steps and climb back to the upper lot.',
        ],
      },
      {
        heading: 'The lower car park',
        paragraphs: [
          'The two parking levels are linked by stairs. If you use a wheelchair or need to avoid steps, ask a ranger which route from your space to a viewpoint and back is passable today.',
          'Ask about the surface, slope and any steps all the way to your destination, including the building entrance if you need the facilities. A designated parking space alone does not establish a step-free route.',
        ],
      },
      {
        heading: 'How do I get back to the car?',
        paragraphs: [
          'Agree on a meeting point before splitting up. If you parked above, check the stairs before descending and allow time for the return climb.',
          'Check the upper approach separately. If it is open, you can still see both drops without descending. If that route is blocked too, turn back.',
        ],
      },
      {
        heading: 'Winter driving and road conditions',
        paragraphs: [
          'Check road and weather reports before driving. An open Route 35 tells you nothing about the condition of the footpaths.',
          'Frozen spray can close the lower footpath. Heavy snow can also close the stairs between the lots separately. Follow barriers and ranger instructions even if others walk past.',
        ],
      },
      {
        heading: 'Coaches, campervans and larger vehicles',
        paragraphs: [
          'Use the lower lot only for buses or designated accessible parking.',
          'Overnight stays and camping are not permitted inside Gullfoss Nature Reserve. Campervan travellers should plan to stay at an official campsite in the Geysir, Flúðir or Selfoss area.',
        ],
      },
    ],
    faq: [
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
        question: 'Which viewpoint should I choose at Gullfoss?',
        answer:
          'For a single stop, start at the upper platform. From above you can follow the Hvítá over both drops and see where it turns into the canyon.',
      },
      {
        question: 'How do I get back to the car?',
        answer:
          'Agree on a meeting point before splitting up. If you parked above, check the stairs before descending and allow time for the return climb.',
      },
      {
        question: 'How should I plan a visit with a wheelchair?',
        answer:
          'Ask about the surface, slope and any steps all the way to your destination, including the building entrance if you need the facilities. A designated parking space alone does not establish a step-free route.',
      },
      {
        question: 'Can I park overnight or sleep in a campervan at Gullfoss?',
        answer:
          'No. Overnight parking and camping are not permitted in the nature reserve. Use an official campsite in the Geysir, Flúðir or Selfoss area.',
      },
    ],
    updatedNote:
      'Gullfoss parking and winter access reviewed in December 2026.',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: 'Entrance Fee & Hours',
    navDesc: 'Confirm that Gullfoss is free to visit, when the viewpoints are open and what is seasonal.',
    title: 'Gullfoss Entrance Fee & Opening Hours | Is the Waterfall Free?',
    description:
      'The visitor center keeps its own seasonal hours. Confirm them with the operator and check trail notices separately. Frozen spray can close the lower footpath. Heavy snow can also close the stairs between the lots separately. Follow barriers and ranger instructions even if others walk past.',
    h1: 'Gullfoss Entrance Fee & Opening Hours',
    intro: [
      'Admission to Gullfoss Nature Reserve is free. Individual paths can close even when the visitor center is open.',
      'What does follow seasonal hours is the visitor center with its café, shop and restrooms. Below is exactly what is free, what is paid, and what can close in winter.',
    ],
    facts: [
      { label: 'Entrance fee', value: 'Free — no ticket, no booking' },
      { label: 'Viewpoints & paths', value: 'Check local signs' },
      { label: 'Parking', value: 'Check posted terms' },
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
          'The visitor center keeps its own seasonal hours. Confirm them with the operator and check trail notices separately.',
          'Check road and weather reports before driving. An open Route 35 tells you nothing about the condition of the footpaths.',
        ],
      },
      {
        heading: 'What is free and what costs money',
        paragraphs: [
          'The two levels have different parking rules. Check any payment signs where you park.',
          'Paid: food and drink at the café, souvenirs in the gift shop, and any guided Golden Circle tour you book separately. Prices on site are quoted in Icelandic króna (ISK), and cards are widely accepted.',
        ],
      },
      {
        heading: 'Winter and seasonal limits',
        paragraphs: [
          'Frozen spray can close the lower footpath. Heavy snow can also close the stairs between the lots separately. Follow barriers and ranger instructions even if others walk past.',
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
          'The visitor center keeps its own seasonal hours. Confirm them with the operator and check trail notices separately.',
      },
      {
        question: 'Who can park in the lower lot?',
        answer:
          'The lower car park is reserved for buses and accessible parking for visitors with reduced mobility. It is not overflow parking, even if the upper lot is full.',
      },
      {
        question: 'What if the lower path is closed?',
        answer:
          'Check the upper approach separately. If it is open, you can still see both drops without descending. If that route is blocked too, turn back.',
      },
      {
        question: 'What closes in winter?',
        answer:
          'Frozen spray can close the lower footpath. Heavy snow can also close the stairs between the lots separately. Follow barriers and ranger instructions even if others walk past.',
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
      { label: 'Accessibility', value: 'Check local signs' },
      { label: 'Walk to viewpoint', value: 'About 2 minutes' },
    ],
    sections: [
      {
        heading: 'Where the visitor center is',
        paragraphs: [
          'Follow the signs for Gullfoss and use the upper car park by Gullfosskaffi for general parking. The path to the upper platform starts here.',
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
          'Check road and weather reports before driving. An open Route 35 tells you nothing about the condition of the footpaths.',
        ],
      },
      {
        heading: 'Accessibility',
        paragraphs: [
          'Use the lower lot only for buses or designated accessible parking.',
          'The two parking levels are linked by stairs. If you use a wheelchair or need to avoid steps, ask a ranger which route from your space to a viewpoint and back is passable today.',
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
          'The visitor center keeps its own seasonal hours. Confirm them with the operator and check trail notices separately.',
      },
      {
        question: 'How should I plan a visit with a wheelchair?',
        answer:
          'Ask about the surface, slope and any steps all the way to your destination, including the building entrance if you need the facilities. A designated parking space alone does not establish a step-free route.',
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
      'For a single stop, start at the upper platform. From above you can follow the Hvítá over both drops and see where it turns into the canyon.',
      'For a closer look, take the lower path only if it is open. Spray can soak the trail. Allow time to retrace your steps and climb back to the upper lot.',
    ],
    facts: [
      { label: 'Trails', value: 'Short marked paths between car parks and viewpoints' },
      { label: 'Typical visit', value: '1–2 hours including both viewpoints' },
      { label: 'Difficulty', value: 'Easy, but uneven, wet and exposed' },
      { label: 'Upper platform', value: 'Upper lot by Gullfosskaffi' },
      { label: 'Lower path', value: 'Steeper, closer to the spray, may close in winter' },
      { label: 'Reserve rules', value: 'Stay on paths; no off-road driving; drones prohibited' },
    ],
    sections: [
      {
        heading: 'The two viewpoints',
        paragraphs: [
          'Follow the signs for Gullfoss and use the upper car park by Gullfosskaffi for general parking. The path to the upper platform starts here.',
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
          'Frozen spray can close the lower footpath. Heavy snow can also close the stairs between the lots separately. Follow barriers and ranger instructions even if others walk past.',
          'The agency recorded a lower path closure in November 2017 and a separate stair closure in February 2022. These are past examples. Check the signs on arrival for today’s route.',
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
        question: 'Can I reach a viewpoint without using stairs?',
        answer:
          'The two parking levels are linked by stairs. If you use a wheelchair or need to avoid steps, ask a ranger which route from your space to a viewpoint and back is passable today.',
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
      'Gullfoss parking and winter access reviewed in December 2026.',
  },
};

const zhTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: '停车指南',
    navDesc: '普通车停上层，巴士和无障碍车位在下层',
    title: '黄金瀑布停车指南｜上层普通车位、下层巴士与无障碍车位',
    description:
      '从 35 号公路按指示驶往上层普通停车场。 下层只设巴士和无障碍车位。',
    h1: 'Gullfoss 停车指南',
    intro: [
      '沿 Gullfoss 路牌进入，普通自驾车请前往 Gullfosskaffi 咖啡馆旁的上层停车场。通往上层观景台的步道从这里起步。',
      '下层停车场仅供巴士及行动不便游客使用的无障碍车辆停放。即使上层客满，也不要把下层当作普通备用车场。',
    ],
    facts: [
      { label: '停车场', value: '普通车停上层，巴士和无障碍车位在下层' },
      { label: '停车费用', value: '查看现场收费告示' },
      { label: '至上观景台', value: '从上停车场步行约 2 分钟' },
      { label: '至下观景台', value: '约 5–10 分钟，坡度更陡且更湿滑' },
      { label: '无障碍车位', value: '下层停车场' },
      { label: '过夜停车', value: '禁止；保护区内不允许露营' },
    ],
    sections: [
      {
        heading: '上停车场',
        paragraphs: [
          '只看一处，优先选上层观景台。从高处能看清 Hvítá 河接连跌落两级、转入峡谷的全貌。',
          '想靠近瀑布听水声，先确认下层步道开放再下行。水雾会打湿路面，别忘了预留原路折返和爬回上层的时间。',
        ],
      },
      {
        heading: '下停车场',
        paragraphs: [
          '两层停车场之间有楼梯。使用轮椅或需要避开台阶时，请先向巡护员确认当天从车位到观景点再返回的可行路线。',
          '请逐段确认路面、坡度和台阶。若要使用游客中心设施，记得一并询问建筑入口的情况。有无障碍车位并不代表全程无台阶。',
        ],
      },
      {
        heading: '分头游览后怎么回到停车场？',
        paragraphs: [
          '分开前约好集合点。车停在上层的话，下行前请确认楼梯开放，并为返程上楼留足时间。',
          '另行确认上层通道是否开放。若可通行，留在上层就能看到两级瀑布。若上层也被封闭，请折返。',
        ],
      },
      {
        heading: '冬季驾驶与路况',
        paragraphs: [
          '出发前查天气和路况。35 号公路能通车，不代表景区步道可以通行。',
          '水雾结冰时，下层步道可能关闭。大雪还可能单独封闭两层停车场之间的楼梯。请遵守围栏和巡护员指示，不要跟随他人越栏。',
        ],
      },
      {
        heading: '大巴、露营车与大型车辆',
        paragraphs: [
          '下层只设巴士和无障碍车位。',
          'Gullfoss 自然保护区内禁止过夜停留与露营。露营车旅客请改往 Geysir、Flúðir 或 Selfoss 一带的正式营地。',
        ],
      },
    ],
    faq: [
      {
        question: '从 35 号公路驶入后往哪里开？',
        answer: '沿 Gullfoss 路牌进入，普通自驾车请前往 Gullfosskaffi 咖啡馆旁的上层停车场。通往上层观景台的步道从这里起步。',
      },
      {
        question: '哪些车可以停在下层？',
        answer: '下层停车场仅供巴士及行动不便游客使用的无障碍车辆停放。即使上层客满，也不要把下层当作普通备用车场。',
      },
      {
        question: '黄金瀑布上下观景台怎么选？',
        answer: '只看一处，优先选上层观景台。从高处能看清 Hvítá 河接连跌落两级、转入峡谷的全貌。',
      },
      {
        question: '分头游览后怎么回到停车场？',
        answer: '分开前约好集合点。车停在上层的话，下行前请确认楼梯开放，并为返程上楼留足时间。',
      },
      {
        question: '使用轮椅时应提前确认什么？',
        answer: '请逐段确认路面、坡度和台阶。若要使用游客中心设施，记得一并询问建筑入口的情况。有无障碍车位并不代表全程无台阶。',
      },
      {
        question: '可以在 Gullfoss 过夜或在露营车里睡觉吗？',
        answer: '不可以。保护区内禁止过夜停车与露营，请改往 Geysir、Flúðir 或 Selfoss 一带的正式营地。',
      },
    ],
    updatedNote: '停车分区及冬季通行信息核于 2026 年 12 月。',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: '门票与开放时间',
    navDesc: '确认 Gullfoss 是否免费、观景区开放时间与季节性限制。',
    title: 'Gullfoss 门票与开放时间｜黄金瀑布需要门票吗？',
    description:
      '游客中心按季节安排营业时间，请向运营方确认。步道是否开放另看现场告示。 水雾结冰时，下层步道可能关闭。大雪还可能单独封闭两层停车场之间的楼梯。请遵守围栏和巡护员指示，不要跟随他人越栏。',
    h1: 'Gullfoss 门票与开放时间',
    intro: [
      '黄金瀑布自然保护区免门票。游客中心营业时，个别步道仍可能封闭。',
      '真正有季节营业时间的是游客中心及其咖啡厅、商店与洗手间。以下说明哪些免费、哪些付费，以及冬季可能关闭的部分。',
    ],
    facts: [
      { label: '门票', value: '免费 —— 不需门票、不需预约' },
      { label: '观景区与步道', value: '以现场告示为准' },
      { label: '停车', value: '查看现场收费告示' },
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
          '游客中心按季节安排营业时间，请向运营方确认。步道是否开放另看现场告示。',
          '出发前查天气和路况。35 号公路能通车，不代表景区步道可以通行。',
        ],
      },
      {
        heading: '哪些免费、哪些付费',
        paragraphs: [
          '两层停车场用途不同，收费规定请看所停车场的标牌。',
          '付费：咖啡厅餐饮、纪念品商店，以及另行预订的黄金圈导览行程。现场价格以冰岛克朗（ISK）标示，普遍可刷卡。',
        ],
      },
      {
        heading: '冬季与季节限制',
        paragraphs: [
          '水雾结冰时，下层步道可能关闭。大雪还可能单独封闭两层停车场之间的楼梯。请遵守围栏和巡护员指示，不要跟随他人越栏。',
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
        answer: '游客中心按季节安排营业时间，请向运营方确认。步道是否开放另看现场告示。',
      },
      {
        question: '哪些车可以停在下层？',
        answer: '下层停车场仅供巴士及行动不便游客使用的无障碍车辆停放。即使上层客满，也不要把下层当作普通备用车场。',
      },
      {
        question: '下层步道关闭后还能看什么？',
        answer: '另行确认上层通道是否开放。若可通行，留在上层就能看到两级瀑布。若上层也被封闭，请折返。',
      },
      {
        question: '冬季哪些路段可能封闭？',
        answer: '水雾结冰时，下层步道可能关闭。大雪还可能单独封闭两层停车场之间的楼梯。请遵守围栏和巡护员指示，不要跟随他人越栏。',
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
      { label: '无障碍', value: '以现场告示为准' },
      { label: '步行至观景台', value: '约 2 分钟' },
    ],
    sections: [
      {
        heading: '游客中心的位置',
        paragraphs: [
          '沿 Gullfoss 路牌进入，普通自驾车请前往 Gullfosskaffi 咖啡馆旁的上层停车场。通往上层观景台的步道从这里起步。',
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
          '出发前查天气和路况。35 号公路能通车，不代表景区步道可以通行。',
        ],
      },
      {
        heading: '无障碍',
        paragraphs: [
          '下层只设巴士和无障碍车位。',
          '两层停车场之间有楼梯。使用轮椅或需要避开台阶时，请先向巡护员确认当天从车位到观景点再返回的可行路线。',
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
        answer: '游客中心按季节安排营业时间，请向运营方确认。步道是否开放另看现场告示。',
      },
      {
        question: '使用轮椅时应提前确认什么？',
        answer: '请逐段确认路面、坡度和台阶。若要使用游客中心设施，记得一并询问建筑入口的情况。有无障碍车位并不代表全程无台阶。',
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
      '只看一处，优先选上层观景台。从高处能看清 Hvítá 河接连跌落两级、转入峡谷的全貌。',
      '想靠近瀑布听水声，先确认下层步道开放再下行。水雾会打湿路面，别忘了预留原路折返和爬回上层的时间。',
    ],
    facts: [
      { label: '步道', value: '连接停车场与观景台的短程标识步道' },
      { label: '建议停留', value: '含两个观景台约 1–2 小时' },
      { label: '难度', value: '轻松，但路面不平、湿滑且暴露' },
      { label: '上观景台', value: '咖啡馆旁的上层停车场' },
      { label: '下层步道', value: '坡度较陡、更接近水雾，冬季可能关闭' },
      { label: '保护区规定', value: '留在步道上；禁止越野驾驶；禁止无人机' },
    ],
    sections: [
      {
        heading: '两个观景台',
        paragraphs: [
          '沿 Gullfoss 路牌进入，普通自驾车请前往 Gullfosskaffi 咖啡馆旁的上层停车场。通往上层观景台的步道从这里起步。',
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
          '水雾结冰时，下层步道可能关闭。大雪还可能单独封闭两层停车场之间的楼梯。请遵守围栏和巡护员指示，不要跟随他人越栏。',
          '官方曾于 2017 年 11 月通告关闭下层步道，又于 2022 年 2 月通告临时关闭连接楼梯。这两则历史通告说明封闭范围可能不同，当天请看现场标志。',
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
        question: '能避开楼梯去看瀑布吗？',
        answer: '两层停车场之间有楼梯。使用轮椅或需要避开台阶时，请先向巡护员确认当天从车位到观景点再返回的可行路线。',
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
    updatedNote: '停车分区及冬季通行信息核于 2026 年 12 月。',
  },
};

const isTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: 'Bílastæði',
    navDesc: 'Almenn stæði að ofan, rútur og stæði hreyfihamlaðra að neðan',
    title: 'Bílastæði við Gullfoss | Almenn stæði og stæði fyrir rútur og hreyfihamlaða',
    description:
      'Fylgdu skiltum frá vegi 35 að almenna stæðinu á efra svæðinu. Neðra stæðið er aðeins fyrir hópferðabíla og bíla hreyfihamlaðra.',
    h1: 'Bílastæði við Gullfoss',
    intro: [
      'Fylgdu skiltum að Gullfossi. Almennt bílastæði er á efra svæðinu við Gullfosskaffi. Þar hefst gönguleiðin að efri útsýnispallinum.',
      'Neðra bílastæðið er eingöngu fyrir hópferðabíla og bíla hreyfihamlaðra. Það gildir líka þegar efra stæðið er fullt.',
    ],
    facts: [
      { label: 'Bílastæði', value: 'Almenn stæði að ofan, rútur og stæði hreyfihamlaðra að neðan' },
      { label: 'Gjald', value: 'Athugaðu gjaldskilti' },
      { label: 'Að efri útsýnispalli', value: 'Um 2 mínútur frá efra stæðinu' },
      { label: 'Að neðri útsýnisstöðum', value: 'Um 5–10 mínútur, brattara og blautara' },
      { label: 'Aðgengileg stæði', value: 'Neðra bílastæðið' },
      { label: 'Næturstæði', value: 'Ekki leyfilegt; tjaldsvæði eru ekki á friðlandinu' },
    ],
    sections: [
      {
        heading: 'Efra bílastæðið',
        paragraphs: [
          'Ef tíminn er knappur skaltu velja efri útsýnispallinn. Þaðan sérðu hvernig Hvítá fellur í tveimur þrepum og beygir inn í gljúfrið.',
          'Farðu aðeins nær fossinum eftir neðri stígnum ef hann er opinn. Úðinn bleytir stíginn. Gefðu þér tíma til að ganga til baka og upp á efra bílastæðið.',
        ],
      },
      {
        heading: 'Neðra bílastæðið',
        paragraphs: [
          'Stigi tengir bílastæðin. Ef þú notar hjólastól eða þarft að forðast tröppur skaltu spyrja landvörð hvaða leið sé fær frá bílastæðinu að útsýnisstað og til baka þann daginn.',
          'Spyrðu um undirlag, halla og þrep alla leiðina, líka við inngang gestamiðstöðvarinnar ef þú þarft á þjónustu að halda. Stæði fyrir hreyfihamlaða tryggir ekki þrepalausa leið.',
        ],
      },
      {
        heading: 'Hvernig kemst ég aftur að bílnum?',
        paragraphs: [
          'Ákveðið hvar þið hittist áður en hópurinn skiptist. Ef bíllinn er uppi skaltu athuga hvort stiginn sé opinn áður en þú ferð niður og ætla þér tíma í uppgönguna.',
          'Athugaðu sérstaklega leiðina að efri pallinum. Sé hún opin má sjá bæði þrep fossins án þess að ganga niður. Snúðu við ef sú leið er líka lokuð.',
        ],
      },
      {
        heading: 'Vetrarakstur og vegfar',
        paragraphs: [
          'Kannaðu veður og færð áður en þú leggur af stað. Þótt vegur 35 sé fær geta göngustígar verið lokaðir.',
          'Þegar úðinn frýs getur neðri stígurinn lokast. Mikill snjór getur líka lokað stiganum milli bílastæðanna óháð stígnum. Virtu lokanir og fylgdu leiðbeiningum landvarða.',
        ],
      },
      {
        heading: 'Rútur, húsbílar og stærri farartæki',
        paragraphs: [
          'Neðra stæðið er aðeins fyrir hópferðabíla og bíla hreyfihamlaðra.',
          'Næturdvöl og tjaldsvæði eru ekki leyfð innan friðlandsins við Gullfoss. Húsbílafólk ætti að velja opinbert tjaldsvæði, til dæmis við Geysi, Flúðir eða Selfoss.',
        ],
      },
    ],
    faq: [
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
        question: 'Hvaðan er best að sjá Gullfoss?',
        answer:
          'Ef tíminn er knappur skaltu velja efri útsýnispallinn. Þaðan sérðu hvernig Hvítá fellur í tveimur þrepum og beygir inn í gljúfrið.',
      },
      {
        question: 'Hvernig kemst ég aftur að bílnum?',
        answer:
          'Ákveðið hvar þið hittist áður en hópurinn skiptist. Ef bíllinn er uppi skaltu athuga hvort stiginn sé opinn áður en þú ferð niður og ætla þér tíma í uppgönguna.',
      },
      {
        question: 'Hvað þarf ég að kanna ef ég nota hjólastól?',
        answer:
          'Spyrðu um undirlag, halla og þrep alla leiðina, líka við inngang gestamiðstöðvarinnar ef þú þarft á þjónustu að halda. Stæði fyrir hreyfihamlaða tryggir ekki þrepalausa leið.',
      },
      {
        question: 'Má leggja yfir nótt eða sofa í húsbíl við Gullfoss?',
        answer:
          'Nei. Næturstæði og tjaldgisting eru ekki leyfð á friðlandinu. Notaðu opinbert tjaldsvæði við Geysi, Flúðir eða Selfoss.',
      },
    ],
    updatedNote:
      'Upplýsingar um bílastæði og vetrarfærð yfirfarnar í desember 2026.',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: 'Aðgangseyrir og opnunartími',
    navDesc: 'Staðfesting á því að Gullfoss er ókeypis, hvenær útsýnissvæðin eru opin og hvað er árstíðabundið.',
    title: 'Aðgangseyrir og opnunartími Gullfoss | er fossinn ókeypis?',
    description:
      'Opnunartími gestamiðstöðvarinnar fer eftir árstíð. Staðfestu tímann hjá rekstraraðila og kannaðu sérstaklega hvort stígar séu opnir. Þegar úðinn frýs getur neðri stígurinn lokast. Mikill snjór getur líka lokað stiganum milli bílastæðanna óháð stígnum. Virtu lokanir og fylgdu leiðbeiningum landvarða.',
    h1: 'Aðgangseyrir og opnunartími Gullfoss',
    intro: [
      'Aðgangur að friðlandinu við Gullfoss er ókeypis. Stígar geta lokast þótt gestamiðstöðin sé opin.',
      'Það sem fylgir árstíðabundnum opnunartíma er gestamiðstöðin með kaffihúsi, verslun og salernum. Hér er nákvæmlega hvað er ókeypis, hvað kostar og hvað getur lokað að vetri.',
    ],
    facts: [
      { label: 'Aðgangseyrir', value: 'Ókeypis — enginn miði, engin bókun' },
      { label: 'Útsýnissvæði og stígar', value: 'Skoðaðu skilti á staðnum' },
      { label: 'Bílastæði', value: 'Athugaðu gjaldskilti' },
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
          'Opnunartími gestamiðstöðvarinnar fer eftir árstíð. Staðfestu tímann hjá rekstraraðila og kannaðu sérstaklega hvort stígar séu opnir.',
          'Kannaðu veður og færð áður en þú leggur af stað. Þótt vegur 35 sé fær geta göngustígar verið lokaðir.',
        ],
      },
      {
        heading: 'Hvað er ókeypis og hvað kostar',
        paragraphs: [
          'Ólíkar reglur gilda á stæðunum. Athugaðu gjaldskilti þar sem þú leggur.',
          'Gjaldskyldur: matur og drykkir á kaffihúsinu, minjagripir í versluninni og leiðsagðar ferðir um Gullna hringinn sem þú bókar sérstaklega. Verð á staðnum er í íslenskum krónum (ISK) og kort eru víða tekin gild.',
        ],
      },
      {
        heading: 'Vetur og árstíðabundnar takmarkanir',
        paragraphs: [
          'Þegar úðinn frýs getur neðri stígurinn lokast. Mikill snjór getur líka lokað stiganum milli bílastæðanna óháð stígnum. Virtu lokanir og fylgdu leiðbeiningum landvarða.',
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
          'Opnunartími gestamiðstöðvarinnar fer eftir árstíð. Staðfestu tímann hjá rekstraraðila og kannaðu sérstaklega hvort stígar séu opnir.',
      },
      {
        question: 'Hverjir mega leggja á neðra bílastæðinu?',
        answer:
          'Neðra bílastæðið er eingöngu fyrir hópferðabíla og bíla hreyfihamlaðra. Það gildir líka þegar efra stæðið er fullt.',
      },
      {
        question: 'Hvað ef neðri stígurinn er lokaður?',
        answer:
          'Athugaðu sérstaklega leiðina að efri pallinum. Sé hún opin má sjá bæði þrep fossins án þess að ganga niður. Snúðu við ef sú leið er líka lokuð.',
      },
      {
        question: 'Hvað getur lokast á veturna?',
        answer:
          'Þegar úðinn frýs getur neðri stígurinn lokast. Mikill snjór getur líka lokað stiganum milli bílastæðanna óháð stígnum. Virtu lokanir og fylgdu leiðbeiningum landvarða.',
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
      { label: 'Aðgengi', value: 'Skoðaðu skilti á staðnum' },
      { label: 'Ganga að útsýni', value: 'Um 2 mínútur' },
    ],
    sections: [
      {
        heading: 'Hvar gestamiðstöðin er',
        paragraphs: [
          'Fylgdu skiltum að Gullfossi. Almennt bílastæði er á efra svæðinu við Gullfosskaffi. Þar hefst gönguleiðin að efri útsýnispallinum.',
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
          'Kannaðu veður og færð áður en þú leggur af stað. Þótt vegur 35 sé fær geta göngustígar verið lokaðir.',
        ],
      },
      {
        heading: 'Aðgengi',
        paragraphs: [
          'Neðra stæðið er aðeins fyrir hópferðabíla og bíla hreyfihamlaðra.',
          'Stigi tengir bílastæðin. Ef þú notar hjólastól eða þarft að forðast tröppur skaltu spyrja landvörð hvaða leið sé fær frá bílastæðinu að útsýnisstað og til baka þann daginn.',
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
          'Opnunartími gestamiðstöðvarinnar fer eftir árstíð. Staðfestu tímann hjá rekstraraðila og kannaðu sérstaklega hvort stígar séu opnir.',
      },
      {
        question: 'Hvað þarf ég að kanna ef ég nota hjólastól?',
        answer:
          'Spyrðu um undirlag, halla og þrep alla leiðina, líka við inngang gestamiðstöðvarinnar ef þú þarft á þjónustu að halda. Stæði fyrir hreyfihamlaða tryggir ekki þrepalausa leið.',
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
      'Ef tíminn er knappur skaltu velja efri útsýnispallinn. Þaðan sérðu hvernig Hvítá fellur í tveimur þrepum og beygir inn í gljúfrið.',
      'Farðu aðeins nær fossinum eftir neðri stígnum ef hann er opinn. Úðinn bleytir stíginn. Gefðu þér tíma til að ganga til baka og upp á efra bílastæðið.',
    ],
    facts: [
      { label: 'Stígar', value: 'Stuttir merktir stígar milli bílastæða og útsýnisstaða' },
      { label: 'Dæmigerð heimsókn', value: '1–2 klukkustundir með báðum útsýnisstöðum' },
      { label: 'Erfiðleikastig', value: 'Auðvelt, en ójafnt, blautt og berskjaldað' },
      { label: 'Efri pallur', value: 'Efra stæðið við Gullfosskaffi' },
      { label: 'Neðri stígur', value: 'Brattari, nær úðanum, getur lokað að vetri' },
      { label: 'Reglur friðlandsins', value: 'Haltu þig á stígunum; ekki utanvegaakstur; drónar bannaðir' },
    ],
    sections: [
      {
        heading: 'Tveir útsýnisstaðir',
        paragraphs: [
          'Fylgdu skiltum að Gullfossi. Almennt bílastæði er á efra svæðinu við Gullfosskaffi. Þar hefst gönguleiðin að efri útsýnispallinum.',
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
          'Þegar úðinn frýs getur neðri stígurinn lokast. Mikill snjór getur líka lokað stiganum milli bílastæðanna óháð stígnum. Virtu lokanir og fylgdu leiðbeiningum landvarða.',
          'Í nóvember 2017 var tilkynnt um lokun neðri stígsins og í febrúar 2022 um tímabundna lokun stigans. Þetta eru eldri dæmi. Kannaðu skilti á staðnum í dag.',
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
        question: 'Er hægt að komast að útsýnisstað án þess að fara um stiga?',
        answer:
          'Stigi tengir bílastæðin. Ef þú notar hjólastól eða þarft að forðast tröppur skaltu spyrja landvörð hvaða leið sé fær frá bílastæðinu að útsýnisstað og til baka þann daginn.',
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
      'Upplýsingar um bílastæði og vetrarfærð yfirfarnar í desember 2026.',
  },
};

const daTopics: Record<TopicSlug, TopicContent> = {
  parking: {
    slug: 'parking',
    navLabel: 'Parkering',
    navDesc: 'Almindelig parkering øverst, busser og handicapparkering nederst',
    title: 'Parkering ved Gullfoss | Øvre plads, busser og handicapparkering',
    description:
      'Følg skiltene fra vej 35 til almindelig parkering på den øvre plads. Den nedre plads er kun til busser og handicapparkering.',
    h1: 'Parkering ved Gullfoss',
    intro: [
      'Følg skiltene mod Gullfoss. Brug den øvre parkeringsplads ved Gullfosskaffi til almindelig parkering. Her begynder stien til den øvre platform.',
      'Den nedre plads er forbeholdt busser og handicapparkering for besøgende med nedsat mobilitet. Det gælder også, når den øvre plads er fuld.',
    ],
    facts: [
      { label: 'Parkeringspladser', value: 'Almindelig parkering øverst, busser og handicapparkering nederst' },
      { label: 'Parkeringsgebyr', value: 'Se lokal skiltning om betaling' },
      { label: 'Til øvre udsigtspunkt', value: 'Ca. 2 minutter fra den øvre plads' },
      { label: 'Til nedre udsigtspunkt', value: 'Ca. 5–10 minutter, stejlere og vådere' },
      { label: 'Handicappladser', value: 'Nedre plads' },
      { label: 'Natparkering', value: 'Ikke tilladt; camping er ikke tilladt i reservatet' },
    ],
    sections: [
      {
        heading: 'Den øvre parkeringsplads',
        paragraphs: [
          'Har du kun tid til ét stop, så vælg den øvre platform. Her kan du følge Hvítá over begge fald og se floden dreje ind i kløften.',
          'Vil du tættere på, så tag kun den nedre sti, hvis den er åben. Vandstøvet gør stien våd. Sæt tid af til at gå samme vej tilbage og op til den øvre plads.',
        ],
      },
      {
        heading: 'Den nedre parkeringsplads',
        paragraphs: [
          'En trappe forbinder de to parkeringspladser. Bruger du kørestol eller har du brug for at undgå trin, så spørg en naturvejleder på stedet, hvilken vej der er farbar fra bilen til udsigtspunktet og tilbage i dag.',
          'Spørg om belægning, hældning og trin på hele ruten, også ved indgangen til besøgscentret, hvis du skal bruge faciliteterne. En handicapplads sikrer ikke en trinfri rute.',
        ],
      },
      {
        heading: 'Hvordan kommer jeg tilbage til bilen?',
        paragraphs: [
          'Aftal et mødested, før I deler jer. Holder bilen øverst, så tjek trappen, før du går ned, og sæt tid af til turen op igen.',
          'Undersøg adgangen til den øvre platform særskilt. Er vejen fri, kan du se begge fald uden at gå ned. Vend om, hvis også den vej er spærret.',
        ],
      },
      {
        heading: 'Vinterkørsel og vejforhold',
        paragraphs: [
          'Tjek vejr og vejforhold inden afgang. Selv når vej 35 er åben, kan stierne være lukkede.',
          'Når vandstøvet fryser, kan den nedre sti lukke. Kraftigt snefald kan også lukke trappen mellem pladserne uafhængigt af stien. Respektér afspærringer og personalets anvisninger.',
        ],
      },
      {
        heading: 'Busser, autocamperne og større køretøjer',
        paragraphs: [
          'Den nedre plads er kun til busser og handicapparkering.',
          'Overnatning og camping er ikke tilladt i Gullfoss Naturreservat. Rejsende i autocamper bør overnatte på en officiel campingplads, for eksempel ved Geysir, Flúðir eller Selfoss.',
        ],
      },
    ],
    faq: [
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
        question: 'Hvilket udsigtspunkt ved Gullfoss skal jeg vælge?',
        answer:
          'Har du kun tid til ét stop, så vælg den øvre platform. Her kan du følge Hvítá over begge fald og se floden dreje ind i kløften.',
      },
      {
        question: 'Hvordan kommer jeg tilbage til bilen?',
        answer:
          'Aftal et mødested, før I deler jer. Holder bilen øverst, så tjek trappen, før du går ned, og sæt tid af til turen op igen.',
      },
      {
        question: 'Hvad bør jeg undersøge som kørestolsbruger?',
        answer:
          'Spørg om belægning, hældning og trin på hele ruten, også ved indgangen til besøgscentret, hvis du skal bruge faciliteterne. En handicapplads sikrer ikke en trinfri rute.',
      },
      {
        question: 'Må man parkere natten over eller sove i autocamper ved Gullfoss?',
        answer:
          'Nej. Natparkering og camping er ikke tilladt i reservatet. Brug en officiel campingplads ved Geysir, Flúðir eller Selfoss.',
      },
    ],
    updatedNote:
      'Parkering og vinteradgang gennemgået i december 2026.',
  },
  'entrance-fee': {
    slug: 'entrance-fee',
    navLabel: 'Entré og åbningstider',
    navDesc: 'Bekræft at Gullfoss er gratis, hvornår udsigtspunkterne er åbne, og hvad der er sæsonbestemt.',
    title: 'Entré og åbningstider ved Gullfoss | er vandfaldet gratis?',
    description:
      'Besøgscentrets åbningstider varierer med årstiden. Spørg operatøren om tiderne, og tjek særskilt, hvilke stier der er åbne. Når vandstøvet fryser, kan den nedre sti lukke. Kraftigt snefald kan også lukke trappen mellem pladserne uafhængigt af stien. Respektér afspærringer og personalets anvisninger.',
    h1: 'Entré og åbningstider ved Gullfoss',
    intro: [
      'Der er gratis adgang til naturreservatet ved Gullfoss. Stier kan lukke, selv om besøgscentret er åbent.',
      'Det, der følger sæsonbestemte åbningstider, er visitor centeret med café, butik og toiletter. Herunder præcist hvad der er gratis, hvad der koster, og hvad der kan lukke om vinteren.',
    ],
    facts: [
      { label: 'Entré', value: 'Gratis — ingen billet, ingen booking' },
      { label: 'Udsigtspunkter og stier', value: 'Se skiltene på stedet' },
      { label: 'Parkering', value: 'Se lokal skiltning om betaling' },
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
          'Besøgscentrets åbningstider varierer med årstiden. Spørg operatøren om tiderne, og tjek særskilt, hvilke stier der er åbne.',
          'Tjek vejr og vejforhold inden afgang. Selv når vej 35 er åben, kan stierne være lukkede.',
        ],
      },
      {
        heading: 'Hvad er gratis, og hvad koster penge',
        paragraphs: [
          'Der gælder forskellige regler på de to pladser. Se efter betalingsskilte, hvor du parkerer.',
          'Mod betaling: mad og drikke i caféen, souvenirs i butikken og eventuelle guidede Golden Circle-ture, du booker separat. Priser på stedet angives i islandske kroner (ISK), og kort accepteres næsten overalt.',
        ],
      },
      {
        heading: 'Vinter og sæsonbestemte begrænsninger',
        paragraphs: [
          'Når vandstøvet fryser, kan den nedre sti lukke. Kraftigt snefald kan også lukke trappen mellem pladserne uafhængigt af stien. Respektér afspærringer og personalets anvisninger.',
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
          'Besøgscentrets åbningstider varierer med årstiden. Spørg operatøren om tiderne, og tjek særskilt, hvilke stier der er åbne.',
      },
      {
        question: 'Hvem må parkere på den nedre plads?',
        answer:
          'Den nedre plads er forbeholdt busser og handicapparkering for besøgende med nedsat mobilitet. Det gælder også, når den øvre plads er fuld.',
      },
      {
        question: 'Hvad kan jeg se, hvis den nedre sti er lukket?',
        answer:
          'Undersøg adgangen til den øvre platform særskilt. Er vejen fri, kan du se begge fald uden at gå ned. Vend om, hvis også den vej er spærret.',
      },
      {
        question: 'Hvad kan lukke om vinteren?',
        answer:
          'Når vandstøvet fryser, kan den nedre sti lukke. Kraftigt snefald kan også lukke trappen mellem pladserne uafhængigt af stien. Respektér afspærringer og personalets anvisninger.',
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
      { label: 'Tilgængelighed', value: 'Se skiltene på stedet' },
      { label: 'Gang til udsigtspunkt', value: 'Ca. 2 minutter' },
    ],
    sections: [
      {
        heading: 'Hvor visitor center ligger',
        paragraphs: [
          'Følg skiltene mod Gullfoss. Brug den øvre parkeringsplads ved Gullfosskaffi til almindelig parkering. Her begynder stien til den øvre platform.',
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
          'Tjek vejr og vejforhold inden afgang. Selv når vej 35 er åben, kan stierne være lukkede.',
        ],
      },
      {
        heading: 'Tilgængelighed',
        paragraphs: [
          'Den nedre plads er kun til busser og handicapparkering.',
          'En trappe forbinder de to parkeringspladser. Bruger du kørestol eller har du brug for at undgå trin, så spørg en naturvejleder på stedet, hvilken vej der er farbar fra bilen til udsigtspunktet og tilbage i dag.',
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
          'Besøgscentrets åbningstider varierer med årstiden. Spørg operatøren om tiderne, og tjek særskilt, hvilke stier der er åbne.',
      },
      {
        question: 'Hvad bør jeg undersøge som kørestolsbruger?',
        answer:
          'Spørg om belægning, hældning og trin på hele ruten, også ved indgangen til besøgscentret, hvis du skal bruge faciliteterne. En handicapplads sikrer ikke en trinfri rute.',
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
      'Har du kun tid til ét stop, så vælg den øvre platform. Her kan du følge Hvítá over begge fald og se floden dreje ind i kløften.',
      'Vil du tættere på, så tag kun den nedre sti, hvis den er åben. Vandstøvet gør stien våd. Sæt tid af til at gå samme vej tilbage og op til den øvre plads.',
    ],
    facts: [
      { label: 'Stier', value: 'Korte afmærkede stier mellem parkering og udsigtspunkter' },
      { label: 'Typisk besøg', value: '1–2 timer inklusive begge udsigtspunkter' },
      { label: 'Sværhedsgrad', value: 'Let, men ujævnt, vådt og udsat' },
      { label: 'Øvre udsigtspunkt', value: 'Øvre plads ved Gullfosskaffi' },
      { label: 'Nedre sti', value: 'Stejlere, tættere på vandstøvet, kan lukke om vinteren' },
      { label: 'Reservatets regler', value: 'Bliv på stierne; ingen offroad-kørsel; droner forbudt' },
    ],
    sections: [
      {
        heading: 'De to udsigtspunkter',
        paragraphs: [
          'Følg skiltene mod Gullfoss. Brug den øvre parkeringsplads ved Gullfosskaffi til almindelig parkering. Her begynder stien til den øvre platform.',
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
          'Når vandstøvet fryser, kan den nedre sti lukke. Kraftigt snefald kan også lukke trappen mellem pladserne uafhængigt af stien. Respektér afspærringer og personalets anvisninger.',
          'Myndighederne meddelte i november 2017, at den nedre sti var lukket, og i februar 2022, at trappen var midlertidigt lukket. Det er historiske eksempler. Se dagens skiltning på stedet.',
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
        question: 'Kan jeg komme til et udsigtspunkt uden trapper?',
        answer:
          'En trappe forbinder de to parkeringspladser. Bruger du kørestol eller har du brug for at undgå trin, så spørg en naturvejleder på stedet, hvilken vej der er farbar fra bilen til udsigtspunktet og tilbage i dag.',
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
      'Parkering og vinteradgang gennemgået i december 2026.',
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
