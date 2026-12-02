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
export const DEFAULT_SETTINGS = {
  centerName: `مركز تحفيظ القرآن الكريم`,
  centerSubtitle: `لوحة النجوم`,
  centerEmoji: `🕌`,
  centerLogo: null,
  accentColor: `#4A5E4A`,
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
  pageBg: `#F0F7F0`,
  cardBg: `#FFFFFF`,
  subtleBg: `#F4FAF4`,
  borderCol: `#D4E8D4`,
  primary: `#4A7A4A`,
  primaryMid: `#5A8A5A`,
  primaryLight: `#B8D5B8`,
  primaryPale: `#E8F4E8`,
  pink: `#C9A84C`,
  pinkLight: `#E8D5A0`,
  pinkPale: `#FDF8EC`,
  gold: `#C9A84C`,
  goldLight: `#E8D5A0`,
  goldPale: `#FDF8EC`,
  textDark: `#1A2E1A`,
  textMid: `#4A6B4A`,
  textLight: `#8AAA8A`,
  danger: `#DC2626`,
  green: `#4A7A4A`,
  greenMid: `#5A8A5A`,
  greenLight: `#B8D5B8`,
  greenPale: `#E8F4E8`,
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
