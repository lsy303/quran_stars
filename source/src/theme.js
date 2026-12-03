// ثيم البنات وثيم البنين: الألوان، رموز الطلاب، وصيغة الكلام (مؤنث/مذكر)
//
// - الألوان: متغيرات CSS في index.css تتبدل عبر html[data-gender]، وكائن THEME يُحدَّث للأماكن التي تحسب الألوان في JS.
// - الكلام: نصوص الواجهة مكتوبة بالمؤنث. في ثيم البنين تُحوَّل نصوص الصفحة للمذكر تلقائياً بقاموس (BOYS_PHRASES ثم BOYS_WORDS).
//   لإضافة نص جديد: اكتبيه بالمؤنث، وإن لم يتحول صحيحاً أضيفي له سطراً في القاموس.
// - العناصر داخل [data-keep-gender] لا تُحوَّل (مثل لوحة المالكة).
import * as React from "react";
import { THEME, AVATARS } from "./ui/constants";

export const GENDERS = [`girls`, `boys`];
const LS_KEY = `qs_gender`;

const PALETTE = {
  girls: {
    pageBg: `#FFFBF7`,
    subtleBg: `#FFF7FA`,
    borderCol: `#F5E1EA`,
    primary: `#FF4F93`,
    primaryMid: `#FF7AB0`,
    primaryLight: `#FFC2DA`,
    primaryPale: `#FFEAF2`,
    pink: `#FF4F93`,
    pinkLight: `#FFC2DA`,
    pinkPale: `#FFEAF2`,
    blue: `#1BA7E0`,
    blueLight: `#9EDDF8`,
    bluePale: `#EAF7FE`,
    textDark: `#2B2130`,
    textMid: `#6E5D69`,
    textLight: `#A8979F`,
  },
  boys: {
    pageBg: `#F8FBFF`,
    subtleBg: `#F5F9FF`,
    borderCol: `#DDE8F5`,
    primary: `#1E7BE8`,
    primaryMid: `#4C9BF5`,
    primaryLight: `#B9D7FB`,
    primaryPale: `#E7F1FE`,
    pink: `#1E7BE8`,
    pinkLight: `#B9D7FB`,
    pinkPale: `#E7F1FE`,
    blue: `#FF8A3D`,
    blueLight: `#FFCBA4`,
    bluePale: `#FFF1E6`,
    textDark: `#1D2433`,
    textMid: `#5A6477`,
    textLight: `#98A1B3`,
  },
};

const AVATAR_SETS = {
  girls: [`🌺`, `🌸`, `🌼`, `🦋`, `🌙`, `⭐`, `🌿`, `💐`, `🕊️`, `🌻`, `🍃`, `✨`, `🌈`, `🎀`, `🌾`, `🏵️`],
  boys: [`🦁`, `🦅`, `🐎`, `⚽`, `🚀`, `🌙`, `⭐`, `🏆`, `🛡️`, `⛰️`, `🌴`, `⚡`, `🐯`, `🏹`, `🧭`, `🌊`],
};

export const ACCENT_DEFAULT = { girls: `#FF4F93`, boys: `#1E7BE8` };

// ===== القاموس: مؤنث ← مذكر =====
// عبارات كاملة (تُطبَّق أولاً) للجمل التي يتغير فيها الفعل والضمير معاً
const BOYS_PHRASES = [
  [`المعلمة ترى طالبات حلقاتها فقط وتمنحهن النجوم، والمديرة ترى`, `المعلم يرى طلاب حلقاته فقط ويمنحهم النجوم، والمدير يرى`],
  [`تدخل كل واحدة ببريدها وكلمة مرورها`, `يدخل كل واحد ببريده وكلمة مروره`],
  [`أرسليها للمعلمة، وتقدر تغيّرها`, `أرسلها للمعلم، ويقدر يغيّرها`],
  [`تتابع منه الأم نجوم ابنتها وترتيبها`, `يتابع منه ولي الأمر نجوم ابنه وترتيبه`],
  [`كل معلمة تمنح طالبات حلقتها النجوم من جوالها، والمديرة ترى`, `كل معلم يمنح طلاب حلقته النجوم من جواله، والمدير يرى`],
  [`والمعلمة لا تستطيع الاطلاع إلا على حلقاتها`, `والمعلم لا يستطيع الاطلاع إلا على حلقاته`],
  [`تفهمه المعلمة`, `يفهمه المعلم`],
  [`تمنحها المعلمات`, `يمنحها المعلمون`],
  [`ليتابعن من البيت`, `ليتابعوا من البيت`],
  [`لطالبات حلقتها`, `لطلاب حلقته`],
  [`بصلاحيات حلقتها`, `بصلاحيات حلقته`],
  [`للطالبة والأم`, `للطالب وولي الأمر`],
  [`اطلبي من مديرة مركزك`, `اطلب من مدير مركزك`],
  [`التواصل مع مديرة المركز`, `التواصل مع إدارة المركز`],
  [`المعلمة ترى`, `المعلم يرى`],
  [`هذه الطالبة`, `هذا الطالب`],
  [`طالبة جديدة`, `طالب جديد`],
  [`طالبة أخرى`, `طالب آخر`],
  [`اختر طالبة`, `اختر طالباً`],
  [`لم تُضف طالبات`, `لم يُضف طلاب`],
  [`لا توجد طالبات`, `لا يوجد طلاب`],
  [`عدد المتميزات`, `عدد المتميزين`],
  [`نجمة الأسبوع`, `نجم الأسبوع`],
  [`مريم وصلت`, `عبدالله وصل`],
  [`جاهزة لدورتك`, `جاهز لدورتك`],
  [`لوحة شرف تليق بطالباتك`, `لوحة شرف تليق بطلابك`],
  [`أنتِ نجمة تضيء`, `أنت نجم يضيء`],
  [`🌸 إضافة`, `⭐ إضافة`],
  [`لمراكز البنات`, `لمراكز البنين`],
  [`تُمنح بكل فخر واعتزاز للطالبة`, `تُمنح بكل فخر واعتزاز للطالب`],
  [`موافقة المديرة`, `موافقة المدير`],
  [`👩‍🏫`, `👨‍🏫`],
  [`🌸`, `🌟`],
];

// كلمات مفردة (تُستبدل فقط ككلمة كاملة)
const BOYS_WORDS = {
  // الأسماء
  طالبة: `طالب`,
  طالبات: `طلاب`,
  الطالبة: `الطالب`,
  الطالبات: `الطلاب`,
  للطالبة: `للطالب`,
  لطالبة: `لطالب`,
  لطالبات: `لطلاب`,
  وطالبة: `وطالب`,
  وطالبات: `وطلاب`,
  والطالبات: `والطلاب`,
  والطالبة: `والطالب`,
  بالطالبات: `بالطلاب`,
  طالباتك: `طلابك`,
  طالباتها: `طلابها`,
  بطالباتك: `بطلابك`,
  طالبتك: `طالبك`,
  معلمة: `معلم`,
  معلمات: `معلمين`,
  المعلمة: `المعلم`,
  المعلمات: `المعلمين`,
  للمعلمة: `للمعلم`,
  والمعلمة: `والمعلم`,
  والمعلمات: `والمعلمين`,
  ومعلمات: `ومعلمين`,
  مديرة: `مدير`,
  المديرة: `المدير`,
  للمديرة: `للمدير`,
  والمديرة: `والمدير`,
  المتميزات: `المتميزون`,
  المحددات: `المحددين`,
  موجودات: `موجودون`,
  أُعطين: `أُعطوا`,
  نجومهن: `نجومهم`,
  بحلقاتهن: `بحلقاتهم`,
  عليهن: `عليهم`,
  بياناتهن: `بياناتهم`,
  المستخدمات: `المستخدمين`,
  المستخدمة: `المستخدم`,
  الأمهات: `أولياء الأمور`,
  للأمهات: `لأولياء الأمور`,
  ابنتها: `ابنه`,
  لتألّقها: `لتألّقه`,
  وتميّزها: `وتميّزه`,
  واجتهادها: `واجتهاده`,
  لإنجازها: `لإنجازه`,
  ومثابرتها: `ومثابرته`,
  لإتمامها: `لإتمامه`,
  لتميّزها: `لتميّزه`,
  وحصولها: `وحصوله`,
  وبلوغها: `وبلوغه`,
  المكرّمة: `المكرّم`,
  عضوة: `عضو`,
  انضمّي: `انضم`,
  انضمي: `انضم`,
  البنات: `البنين`,
  بنات: `بنين`,
  // أفعال الأمر
  أدخلي: `أدخل`,
  أرسلي: `أرسل`,
  وأرسلي: `وأرسل`,
  أرسليها: `أرسلها`,
  أرسليه: `أرسله`,
  أرشفي: `أرشف`,
  أضيفي: `أضف`,
  أضيفيهن: `أضفهم`,
  أعيدي: `أعد`,
  أكملي: `أكمل`,
  أنشئي: `أنشئ`,
  ابدئي: `ابدأ`,
  وابدئي: `وابدأ`,
  اجتهدي: `اجتهد`,
  احفظي: `احفظ`,
  اختاري: `اختر`,
  استخدمي: `استخدم`,
  استوردي: `استورد`,
  اضغطي: `اضغط`,
  اطلبي: `اطلب`,
  اطلبيه: `اطلبه`,
  اعرضي: `اعرض`,
  اعرضيه: `اعرضه`,
  افتحي: `افتح`,
  اكتبي: `اكتب`,
  امنحي: `امنح`,
  انسخي: `انسخ`,
  انطلقي: `انطلق`,
  تأكدي: `تأكد`,
  تحققي: `تحقق`,
  تواصلي: `تواصل`,
  جرّبي: `جرّب`,
  جربي: `جرب`,
  حاولي: `حاول`,
  حددي: `حدد`,
  حفّزي: `حفّز`,
  حوّلي: `حوّل`,
  سجّلي: `سجّل`,
  عدّليها: `عدّلها`,
  وأشعلي: `وأشعل`,
  واحصلي: `واحصل`,
  واطبعي: `واطبع`,
  وتابعي: `وتابع`,
  ووزّعي: `ووزّع`,
  // أفعال المخاطبة
  تريدين: `تريد`,
  تحددينها: `تحددها`,
  تحتاجينه: `تحتاجه`,
  ترسلينه: `ترسله`,
  تستخدمينه: `تستخدمه`,
  تحفظين: `تحفظ`,
  وتعودين: `وتعود`,
  وترين: `وترى`,
  وستفخرين: `وستفخر`,
  توقفتِ: `توقفت`,
  أحسنتِ: `أحسنت`,
  أنتِ: `أنت`,
  لكِ: `لك`,
  // أسماء المعاينة في الصفحة التعريفية
  فاطمة: `محمد`,
  لفاطمة: `لمحمد`,
  مريم: `عبدالله`,
  نورة: `يوسف`,
  حصة: `أحمد`,
  جود: `خالد`,
};

// نصوص قصيرة تتغير فقط إذا كانت هي النص كاملاً
const BOYS_EXACT = {
  الأولى: `الأول`,
  الثانية: `الثاني`,
  الثالثة: `الثالث`,
  "الأولى:": `الأول:`,
  المعلمات: `المعلمون`,
  "👩‍🏫 معلمة": `👨‍🏫 معلم`,
  "👩‍🏫 المعلمات": `👨‍🏫 المعلمون`,
  "👑 مديرة": `👑 مدير`,
};

const AR = `\\u0621-\\u064A\\u064B-\\u065F\\u0670\\u0640`;
const WORD_RE = new RegExp(`(^|[^${AR}])(${Object.keys(BOYS_WORDS).sort((a, b) => b.length - a.length).join(`|`)})(?=$|[^${AR}])`, `g`);

export function toBoys(text) {
  if (!text || !/[؀-ۿ]/.test(text)) return text;
  const trimmed = text.trim();
  if (BOYS_EXACT[trimmed]) return text.replace(trimmed, BOYS_EXACT[trimmed]);
  let out = text;
  for (const [a, b] of BOYS_PHRASES) if (out.includes(a)) out = out.split(a).join(b);
  out = out.replace(WORD_RE, (m, pre, w) => pre + BOYS_WORDS[w]);
  return out;
}

// ===== الحالة =====
let current = `girls`;
const subs = new Set();
try {
  const saved = localStorage.getItem(LS_KEY);
  if (GENDERS.includes(saved)) current = saved;
} catch {
  /* ignore */
}

export const getGender = () => current;
export const genderText = (s) => (current === `boys` ? toBoys(s) : s);

export function setGender(g, { remember = true } = {}) {
  if (!GENDERS.includes(g)) g = `girls`;
  if (remember) {
    try {
      localStorage.setItem(LS_KEY, g);
    } catch {
      /* ignore */
    }
  }
  if (g === current && document.documentElement.dataset.gender === g) return;
  const prev = current;
  current = g;
  applyAll();
  subs.forEach((cb) => cb(g, prev));
}

export function useGender() {
  const [g, setG] = React.useState(current);
  React.useEffect(() => {
    const cb = (n) => setG(n);
    subs.add(cb);
    return () => subs.delete(cb);
  }, []);
  return g;
}
export function onGenderChange(cb) {
  subs.add(cb);
  return () => subs.delete(cb);
}

function applyAll() {
  Object.assign(THEME, PALETTE[current]);
  AVATARS.splice(0, AVATARS.length, ...AVATAR_SETS[current]);
  document.documentElement.dataset.gender = current;
  const meta = document.querySelector(`meta[name="theme-color"]`);
  if (meta) meta.setAttribute(`content`, PALETTE[current].primary);
  if (current === `boys`) startTextObserver();
  else stopTextObserver();
}

// ===== تحويل نصوص الصفحة في ثيم البنين =====
let observer = null;
const ATTRS = [`placeholder`, `title`, `aria-label`];
const skip = (el) => el && el.closest && el.closest(`[data-keep-gender],script,style,textarea`);

function fixText(node) {
  if (skip(node.parentElement)) return;
  const v = node.nodeValue;
  const n = toBoys(v);
  if (n !== v) node.nodeValue = n;
}
function fixAttrs(el) {
  if (skip(el)) return;
  for (const a of ATTRS) {
    const v = el.getAttribute && el.getAttribute(a);
    if (v) {
      const n = toBoys(v);
      if (n !== v) el.setAttribute(a, n);
    }
  }
}
function fixTree(root) {
  if (root.nodeType === 3) return fixText(root);
  if (root.nodeType !== 1 || skip(root)) return;
  fixAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let t;
  while ((t = w.nextNode())) fixText(t);
  root.querySelectorAll(`[placeholder],[title],[aria-label]`).forEach(fixAttrs);
}
function startTextObserver() {
  if (observer) return;
  fixTree(document.body);
  document.title = toBoys(document.title);
  observer = new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === `characterData`) fixText(m.target);
      else if (m.type === `attributes`) fixAttrs(m.target);
      else m.addedNodes.forEach(fixTree);
    }
    const t = toBoys(document.title);
    if (t !== document.title) document.title = t;
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
function stopTextObserver() {
  if (observer) observer.disconnect();
  observer = null;
}

// ===== صفحات الطباعة (نافذة مستقلة) =====
export function printHtml(html) {
  const cs = getComputedStyle(document.documentElement);
  const names = [`--primary`, `--primary-mid`, `--primary-600`, `--primary-light`, `--primary-pale`, `--primary-50`, `--second`, `--second-light`, `--second-dark`, `--second-pale`, `--line`, `--subtle`, `--page`, `--ink`, `--ink-2`, `--ink-3`];
  const rgb = [`--primary-rgb`, `--second-rgb`];
  const vars = [...names, ...rgb].map((n) => `${n}:${cs.getPropertyValue(n).trim()}`).join(`;`);
  const withVars = html.replace(`<head>`, `<head><style>:root{${vars}}</style>`);
  return current === `boys` ? toBoys(withVars) : withVars;
}

// إعدادات افتراضية لمركز جديد حسب النوع (تُحفظ في قاعدة البيانات بصيغتها الصحيحة)
export function genderDefaults(settings, g) {
  if (g !== `boys`) return { ...settings, gender: `girls`, accentColor: ACCENT_DEFAULT.girls };
  const conv = (v) => (typeof v === `string` ? toBoys(v) : Array.isArray(v) ? v.map(conv) : v && typeof v === `object` ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, conv(x)])) : v);
  return { ...conv(settings), gender: `boys`, accentColor: ACCENT_DEFAULT.boys };
}

applyAll();
