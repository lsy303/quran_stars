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
export const TRIAL_DAYS = 7;

// رقم واتساب للتواصل بخصوص الاشتراك (بالصيغة الدولية بدون + أو أصفار، مثال: 9665XXXXXXXX)
// اتركيه فارغاً لإخفاء زر الواتساب
export const SUPPORT_WHATSAPP = ``;

// نص يظهر للمراكز عن طريقة الاشتراك والتحويل
export const SUBSCRIPTION_NOTE = `لتفعيل الاشتراك: حوّلي قيمة الاشتراك ثم تواصلي معنا لإرسال إيصال التحويل، وسيتم التفعيل خلال يوم عمل.`;
