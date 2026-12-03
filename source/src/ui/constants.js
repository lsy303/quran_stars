export const DEFAULT_LEVELS = [
  {
    id: `l1`,
    name: `برونزي`,
    icon: `🥉`,
    min: 0,
    max: 20,
    color: `#92400E`,
    bg: `#FEF3C7`,
  },
  {
    id: `l2`,
    name: `فضي`,
    icon: `🥈`,
    min: 21,
    max: 50,
    color: `#374151`,
    bg: `#F3F4F6`,
  },
  {
    id: `l3`,
    name: `ذهبي`,
    icon: `🥇`,
    min: 51,
    max: 100,
    color: `#B45309`,
    bg: `#FFFBEB`,
  },
  {
    id: `l4`,
    name: `ماسي`,
    icon: `💎`,
    min: 101,
    max: 9999,
    color: `#1D4ED8`,
    bg: `#EFF6FF`,
  },
];
export const DEFAULT_CATEGORIES = [
  {
    id: `hifz`,
    label: `إنجاز الحفظ`,
    icon: `📖`,
    pts: 3,
  },
  {
    id: `tajweed`,
    label: `جودة التسميع`,
    icon: `🎙️`,
    pts: 2,
  },
  {
    id: `plan`,
    label: `الالتزام بالخطة`,
    icon: `📅`,
    pts: 2,
  },
  {
    id: `attendance`,
    label: `الانتظام والحضور`,
    icon: `✅`,
    pts: 1,
  },
  {
    id: `behavior`,
    label: `حسن السلوك`,
    icon: `🌸`,
    pts: 1,
  },
  {
    id: `review`,
    label: `مراجعة ممتازة`,
    icon: `🔄`,
    pts: 2,
  },
  {
    id: `juz_exam`,
    label: `اجتياز اختبار الجزء`,
    icon: `📘`,
    pts: 20,
    min: 15,
  },
  {
    id: `five_juz_exam`,
    label: `اجتياز اختبار الخمسة أجزاء`,
    icon: `📗`,
    pts: 30,
    min: 20,
  },
];
// أنواع الشهادات الافتراضية (تعدّلها الإدارة من الإعدادات ← الشهادات)
export const DEFAULT_CERT_TYPES = [
  { id: `shine`, icon: `✨`, title: `شهادة تألّق`, reason: `لتألّقها وتميّزها في الحلقة، واجتهادها في الحفظ والمراجعة` },
  { id: `achieve`, icon: `🏆`, title: `شهادة إنجاز`, reason: `لإنجازها المتميز ومثابرتها في حفظ كتاب الله` },
  { id: `surah`, icon: `📖`, title: `شهادة ختم سورة`, reason: `لإتمامها حفظ سورة ... بإتقان` },
  { id: `course`, icon: `🎓`, title: `شهادة إتمام دورة`, reason: `لإتمامها الدورة القرآنية بنجاح وتميّز` },
];

export const DEFAULT_SETTINGS = {
  centerName: `مركز تحفيظ القرآن الكريم`,
  centerSubtitle: `لوحة النجوم`,
  centerEmoji: `🕌`,
  centerLogo: null,
  accentColor: `#FF4F93`,
  leaderboardTitle: `المتميزات في حفظ القرآن الكريم`,
  bestGroup: ``,
  bestGroupWeek: ``,
  levels: DEFAULT_LEVELS,
  categories: DEFAULT_CATEGORIES,
  tickerMessages: [
    `خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ`,
    `مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا`,
    `أنتِ نجمة تضيء بنور القرآن ✨`,
    `كل يوم تحفظين فيه آية هو يوم مبارك 🌸`,
    `اجتهدي اليوم وستفخرين بنفسك غداً ⭐`,
  ],
  certTypes: DEFAULT_CERT_TYPES,
  certFooter: `«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»`,
};
export const AVATARS = [`🌺`, `🌸`, `🌼`, `🦋`, `🌙`, `⭐`, `🌿`, `💐`, `🕊️`, `🌻`, `🍃`, `✨`, `🌈`, `🎀`, `🌾`, `🏵️`];
export const LEVEL_ICONS = [`🥉`, `🥈`, `🥇`, `💎`, `🏆`, `⭐`, `🌟`, `🎖️`, `🏅`, `👑`, `🌺`, `🌸`];
export const AYAT = [
  `خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ`,
  `مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا`,
  `إِنَّ الَّذِي لَيْسَ فِي جَوْفِهِ شَيْءٌ مِنَ الْقُرْآنِ كَالْبَيْتِ الْخَرِبِ`,
];
export const MAX_ACHIEVEMENTS = 500;
export const THEME = {
  pageBg: `#FFFBF7`,
  cardBg: `#FFFFFF`,
  subtleBg: `#FFF7FA`,
  borderCol: `#F5E1EA`,
  primary: `#FF4F93`,
  primaryMid: `#FF7AB0`,
  primaryLight: `#FFC2DA`,
  primaryPale: `#FFEAF2`,
  pink: `#FF4F93`,
  pinkLight: `#FFC2DA`,
  pinkPale: `#FFEAF2`,
  gold: `#F5A800`,
  goldLight: `#FFE08A`,
  goldPale: `#FFF8DB`,
  textDark: `#2B2130`,
  textMid: `#6E5D69`,
  textLight: `#A8979F`,
  danger: `#E5484D`,
  green: `#1DB370`,
  greenMid: `#3DCB86`,
  greenLight: `#A8EBC9`,
  greenPale: `#E6F9EF`,
  blue: `#1BA7E0`,
  blueLight: `#9EDDF8`,
  bluePale: `#EAF7FE`,
  yellow: `#FFC93C`,
};
export function getLevel(stars, levels) {
  let n = levels || DEFAULT_LEVELS;
  return n.find((t) => stars >= t.min && stars <= t.max) || n[0];
}
export const DAY_START_HOUR = 4;
export function dayKey(e) {
  let t = new Date(e);
  if (t.getHours() < DAY_START_HOUR) {
    t.setDate(t.getDate() - 1);
  }
  return `${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`;
}
export function grantedToday(achievements, t, n = Date.now()) {
  let r = dayKey(n);
  return (achievements || []).some((e) => e.studentId === t && dayKey(e.time) === r);
}
