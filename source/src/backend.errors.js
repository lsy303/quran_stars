// ترجمة أخطاء Firebase للعربية
export function errorText(e) {
  const code = (e && (e.code || e.message)) || ``;
  if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(code))
    return `البريد الإلكتروني أو كلمة المرور غير صحيحة`;
  if (/email-already-in-use/.test(code)) return `هذا البريد مسجّل مسبقاً`;
  if (/invalid-email/.test(code)) return `البريد الإلكتروني غير صحيح`;
  if (/weak-password/.test(code)) return `كلمة المرور ضعيفة — 6 أحرف على الأقل`;
  if (/requires-recent-login/.test(code)) return `لأمان حسابك، سجّلي الخروج ثم الدخول وأعيدي المحاولة`;
  if (/operation-not-allowed/.test(code)) return `هذه العملية غير مفعّلة في إعدادات Firebase`;
  if (/too-many-requests/.test(code)) return `محاولات كثيرة — حاولي بعد قليل`;
  if (/network/.test(code)) return `تحقق من الاتصال بالإنترنت`;
  if (/PERMISSION_DENIED|permission/i.test(code)) return `لا توجد صلاحية لهذه العملية`;
  return `حدث خطأ غير متوقع${code ? ` (${code})` : ``}`;
}
