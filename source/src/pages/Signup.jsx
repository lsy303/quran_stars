import * as React from "react";
import { AuthShell, Field, FormError, LinkBtn } from "./AuthShell";
import { Btn, Input } from "../ui/primitives";
import { signUp, signOut, errorText } from "../backend";
import { createCenter, SLUG_RE } from "../data";
import { TRIAL_DAYS } from "../config";
import { boardUrl } from "./CenterAdminModal";
import { getGender, setGender } from "../theme";
import { GenderPicker } from "./GenderPicker";

// أثناء إنشاء المركز يبقى التطبيق على هذه الصفحة حتى لا تضيع البيانات عند تغيّر حالة الدخول
export const creating = { current: false };

// تسجيل مركز جديد بفترة تجريبية
// إذا كانت المستخدمة مسجّلة دخول بلا مركز (مثلاً تعطل التسجيل في منتصفه) نكمل بيانات المركز فقط
export function Signup({ user, onDone }) {
  const [f, setF] = React.useState({
    centerName: ``,
    managerName: ``,
    phone: ``,
    email: ``,
    password: ``,
    password2: ``,
    slug: ``,
    gender: getGender(),
  });
  const [err, setErr] = React.useState(``);
  const [busy, setBusy] = React.useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e?.preventDefault();
    setErr(``);
    const slug = f.slug.trim().toLowerCase();
    if (!f.centerName.trim() || !f.managerName.trim()) return setErr(`أكملي اسم المركز واسم المديرة`);
    if (!f.phone.trim()) return setErr(`أدخلي رقم الجوال للتواصل بخصوص الاشتراك`);
    if (!SLUG_RE.test(slug)) return setErr(`رابط اللوحة: أحرف إنجليزية صغيرة وأرقام وشرطة (-) فقط، من 3 إلى 30 حرفاً`);
    if (!user) {
      if (!f.email.trim()) return setErr(`أدخلي البريد الإلكتروني`);
      if (f.password.length < 6) return setErr(`كلمة المرور 6 أحرف على الأقل`);
      if (f.password !== f.password2) return setErr(`كلمتا المرور غير متطابقتين`);
    }
    setBusy(true);
    creating.current = true;
    try {
      let uid = user?.uid;
      let email = user?.email;
      if (!uid) {
        uid = await signUp(f.email.trim(), f.password);
        email = f.email.trim().toLowerCase();
      }
      // إن فشل هذا بعد إنشاء الحساب تبقى مسجلة الدخول وتعيد المحاولة من هذه الصفحة
      await createCenter({
        uid,
        email,
        centerName: f.centerName.trim(),
        managerName: f.managerName.trim(),
        phone: f.phone.trim(),
        slug,
        gender: f.gender,
      });
      creating.current = false;
      location.hash = `#/`;
      onDone && onDone();
    } catch (e) {
      creating.current = false;
      setErr(e.message === `slug-taken` ? `رابط اللوحة مستخدم — اختاري اسماً آخر` : errorText(e));
      setBusy(false);
    }
  };

  return (
    <AuthShell subtitle={`تسجيل مركز جديد — تجربة مجانية ${TRIAL_DAYS} أيام`} maxWidth={420}>
      <form onSubmit={submit}>
        {user && (
          <div style={{ fontSize: 12.5, background: `#FFFBEB`, border: `1px solid #FDE68A`, color: `#92400E`, borderRadius: 10, padding: `9px 12px`, marginBottom: 14, lineHeight: 1.7 }}>
            {`حسابك (${user.email}) غير مرتبط بأي مركز. أكملي بيانات المركز لإنشائه، أو افتحي رابط الانضمام الذي ترسله مديرة مركزك.`}
          </div>
        )}
        <Field label={`نوع المركز`} hint={`يحدد ألوان التطبيق وصيغة الكلام، ويمكن تغييره لاحقاً من الإعدادات`}>
          <GenderPicker
            value={f.gender}
            onChange={(g) => {
              set(`gender`, g);
              setGender(g);
            }}
          />
        </Field>
        <Field label={`اسم المركز`}>
          <Input value={f.centerName} onChange={(e) => set(`centerName`, e.target.value)} placeholder={`مثال: مركز النور لتحفيظ القرآن`} />
        </Field>
        <Field label={`اسم المديرة`}>
          <Input value={f.managerName} onChange={(e) => set(`managerName`, e.target.value)} />
        </Field>
        <Field label={`رقم الجوال`} hint={`للتواصل بخصوص الاشتراك (واتساب)`}>
          <Input value={f.phone} onChange={(e) => set(`phone`, e.target.value)} type={`tel`} dir={`ltr`} placeholder={`3xxxxxxx`} />
        </Field>
        <Field
          label={`رابط لوحة النجوم`}
          hint={f.slug ? boardUrl(f.slug.toLowerCase()) : `اسم قصير بالإنجليزية يظهر في رابط عرض اللوحة، مثال: alnoor`}
        >
          <Input
            value={f.slug}
            onChange={(e) => set(`slug`, e.target.value.toLowerCase().replace(/\s+/g, `-`))}
            dir={`ltr`}
            placeholder={`alnoor`}
          />
        </Field>
        {!user && (
          <>
            <Field label={`البريد الإلكتروني`} hint={`تستخدمينه لتسجيل الدخول`}>
              <Input value={f.email} onChange={(e) => set(`email`, e.target.value)} type={`email`} dir={`ltr`} autoComplete={`email`} />
            </Field>
            <Field label={`كلمة المرور`}>
              <Input value={f.password} onChange={(e) => set(`password`, e.target.value)} type={`password`} dir={`ltr`} autoComplete={`new-password`} />
            </Field>
            <Field label={`تأكيد كلمة المرور`}>
              <Input value={f.password2} onChange={(e) => set(`password2`, e.target.value)} type={`password`} dir={`ltr`} autoComplete={`new-password`} />
            </Field>
          </>
        )}
        <FormError>{err}</FormError>
        <Btn type={`submit`} disabled={busy} style={{ width: `100%`, justifyContent: `center`, padding: 13, fontSize: 15 }}>
          {busy ? `جاري إنشاء المركز...` : `🚀 ابدئي التجربة المجانية`}
        </Btn>
      </form>
      <div style={{ textAlign: `center`, marginTop: 10 }}>
        {user ? (
          <LinkBtn onClick={() => signOut()}>{`تسجيل الخروج`}</LinkBtn>
        ) : (
          <LinkBtn href={`#/login`}>{`لديك حساب؟ تسجيل الدخول`}</LinkBtn>
        )}
      </div>
    </AuthShell>
  );
}
