// SAMPLE DATA ONLY — for the prototype. In production this comes from the company's database / API.
// Shape of one plant = the shape we ask their IT team for (see "Technical request" PDF).
export const PLANTS = [
  {
    id: '10452', kind: 'tree', foliage: ['#4a9660', '#8fd0a0'],
    name: { ar: 'شجرة الزيتون', en: 'Olive Tree' }, sci: 'Olea europaea',
    place: 'outdoor', waterLevel: 1, sunLevel: 3, heightM: [2, 5], price: 85,
    water: { ar: 'قليل إلى متوسط', en: 'Low to moderate' },
    sun: { ar: 'شمس كاملة', en: 'Full sun' },
    season: { ar: 'تُزرع في الخريف', en: 'Best planted in autumn' },
    desc: {
      ar: 'شجرة معمّرة تتحمل الحرارة وقلة الماء. أوراقها رمادية مخضرّة، وتناسب الحدائق والمداخل.',
      en: 'A long-lived tree that handles heat and dry spells well. Silvery-green leaves make it a good fit for gardens and entrances.',
    },
    tips: {
      ar: ['تربة جيدة التصريف', 'لا تُكثر من الري', 'تقليم خفيف في نهاية الشتاء'],
      en: ['Well-drained soil', 'Avoid overwatering', 'Light pruning in late winter'],
    },
  },
  {
    id: '10517', kind: 'palm', foliage: ['#3f8a5f', '#7ac08a'],
    name: { ar: 'نخلة التمر', en: 'Date Palm' }, sci: 'Phoenix dactylifera',
    place: 'outdoor', waterLevel: 2, sunLevel: 3, heightM: [3, 6], price: 450,
    water: { ar: 'ري عميق منتظم', en: 'Regular deep watering' },
    sun: { ar: 'شمس كاملة', en: 'Full sun' },
    season: { ar: 'الأشهر الدافئة', en: 'Best planted in warm months' },
    desc: {
      ar: 'نخلة رمزية تتحمل الحر الشديد. تعطي ظلاً وهيبة للحدائق والمساحات الواسعة.',
      en: 'An iconic palm that thrives in intense heat. Gives shade and presence to gardens and wide open spaces.',
    },
    tips: {
      ar: ['ري عميق بدل الري الخفيف المتكرر', 'مساحة واسعة للنمو', 'إزالة السعف الجاف'],
      en: ['Water deeply rather than often and lightly', 'Leave plenty of room to grow', 'Remove dry fronds'],
    },
  },
  {
    id: '10621', kind: 'flower', foliage: ['#4f9a63', '#86c995'], bloom: ['#ffffff', '#f6e7b4'],
    name: { ar: 'ياسمين عربي', en: 'Arabian Jasmine' }, sci: 'Jasminum sambac',
    place: 'both', waterLevel: 2, sunLevel: 2, heightM: [0.5, 1.5], price: 35,
    water: { ar: 'ري منتظم', en: 'Regular watering' },
    sun: { ar: 'شمس إلى ظل جزئي', en: 'Sun to partial shade' },
    season: { ar: 'تزهر في الأشهر الدافئة', en: 'Blooms in warm months' },
    desc: {
      ar: 'شجيرة عطرية بأزهار بيضاء صغيرة. مناسبة للأصص والشرفات والحدائق الصغيرة.',
      en: 'A fragrant shrub with small white flowers. Suits pots, balconies and small gardens.',
    },
    tips: {
      ar: ['حافظ على رطوبة التربة دون تشبّع', 'تسميد خفيف في موسم الإزهار', 'قصّ الأغصان الجافة'],
      en: ['Keep soil moist, not soggy', 'Feed lightly in the flowering season', 'Trim dry branches'],
    },
  },
  {
    id: '10733', kind: 'vine', foliage: ['#4f9a63', '#86c995'], bloom: ['#E0457B', '#F27BA4'],
    name: { ar: 'جهنمية', en: 'Bougainvillea' }, sci: 'Bougainvillea glabra',
    place: 'outdoor', waterLevel: 1, sunLevel: 3, heightM: [2, 4], price: 60,
    water: { ar: 'متوسط، دع التربة تجفّ بين الريّات', en: 'Moderate, let soil dry between waterings' },
    sun: { ar: 'شمس كاملة', en: 'Full sun' },
    season: { ar: 'تزهر في الأشهر الدافئة', en: 'Blooms in warm months' },
    desc: {
      ar: 'متسلقة بألوان زاهية تغطي الجدران والأسوار. تحب الشمس القوية.',
      en: 'A climber with vivid colour that covers walls and fences. Loves strong sunshine.',
    },
    tips: {
      ar: ['يحتاج دعامة أو سياج للتسلق', 'قلّل الري لتشجيع الإزهار', 'تقليم بعد الإزهار'],
      en: ['Needs a support or fence to climb', 'Water less to encourage flowers', 'Prune after flowering'],
    },
  },
  {
    id: '10840', kind: 'flower', foliage: ['#3f8a5f', '#7ac08a'], bloom: ['#E8505B', '#F4A3AA'],
    name: { ar: 'وردة', en: 'Garden Rose' }, sci: 'Rosa',
    place: 'both', waterLevel: 2, sunLevel: 3, heightM: [0.6, 1.5], price: 40,
    water: { ar: 'ري منتظم', en: 'Regular watering' },
    sun: { ar: 'شمس معظم اليوم', en: 'Sun most of the day' },
    season: { ar: 'تزهر في الربيع', en: 'Blooms in spring' },
    desc: {
      ar: 'وردة حدائق كلاسيكية بأزهار عطرية. تحتاج عناية منتظمة لتعطي أجمل إزهار.',
      en: 'A classic garden rose with fragrant blooms. Regular care gives the best flowering.',
    },
    tips: {
      ar: ['اسقِ عند الجذور وتجنّب البلل على الأوراق', 'أزل الأزهار الذابلة', 'تقليم في نهاية الشتاء'],
      en: ['Water at the roots, keep leaves dry', 'Remove faded flowers', 'Prune in late winter'],
    },
  },
]
