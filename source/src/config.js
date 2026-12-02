// إعدادات عامة للتطبيق — عدّليها حسب الحاجة

export const firebaseConfig = {
  apiKey: `AIzaSyBSthBOSIQHzedMj2vU3V5cvR33QYqFxLg`,
  authDomain: `quran-stars.firebaseapp.com`,
  databaseURL: `https://quran-stars-default-rtdb.firebaseio.com`,
  projectId: `quran-stars`,
  storageBucket: `quran-stars.firebasestorage.app`,
  messagingSenderId: `588782059378`,
  appId: `1:588782059378:web:f18354ab25669cc3ec67eb`,
};

// اسم التطبيق كما يظهر في صفحات الدخول والتسجيل
export const APP_NAME = `لوحة النجوم`;

// مدة الفترة التجريبية بالأيام
export const TRIAL_DAYS = 3;

// رقم واتساب للتواصل والتسجيل (بالصيغة الدولية بدون + أو أصفار)
export const SUPPORT_WHATSAPP = `97336777179`;
export const SUPPORT_WHATSAPP_DISPLAY = `+973 3677 7179`;

// حساب سُحُب (الجهة المطوّرة)
export const MAKER_NAME = `سُحُب`;
export const MAKER_HANDLE = `@suhub.apps`;
export const MAKER_URL = `https://instagram.com/suhub.apps`;

// مفتاح الدولة الافتراضي لأرقام المراكز (البحرين)
export const DEFAULT_COUNTRY_CODE = `973`;

// نص يظهر للمراكز عن طريقة الاشتراك والتحويل
// سعر الاشتراك المعروض في الصفحة التعريفية وصفحة الاشتراك
export const PRICE_TEXT = `5 د.ب`;
export const PRICE_PERIOD = `سنوياً`;
export const PRICE_BADGE = `سعر الإطلاق`;

export const SUBSCRIPTION_NOTE = `الاشتراك السنوي ${PRICE_TEXT} (${PRICE_BADGE}). لتفعيله: حوّلي المبلغ ثم أرسلي إيصال التحويل عبر الواتساب، ويتم التفعيل خلال يوم عمل.`;
