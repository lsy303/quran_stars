import * as React from "react";
import { AuthShell, Field, FormError, LinkBtn } from "./AuthShell";
import { Btn, Input } from "../ui/primitives";
import { signUp, signIn, signOut, errorText } from "../backend";
import { resolveJoin, submitJoinRequest, cancelJoinRequest, useLiveValue } from "../data";
import { setGender } from "../theme";
import { LoadingScreen } from "./LoadingScreen";

// أثناء إنشاء الحساب وإرسال الطلب يبقى التطبيق على هذه الصفحة
export const joining = { current: false };

// صفحة الانضمام لمركز عبر الرابط: #/join/{code}
export function Join({ code, user, session, onDone }) {
  const [center, setCenter] = React.useState(null);
  const [mode, setMode] = React.useState(`new`);
  const [f, setF] = React.useState({ name: ``, email: ``, password: ``, password2: `` });
  const [err, setErr] = React.useState(``);
  const [busy, setBusy] = React.useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  React.useEffect(() => {
    let alive = true;
    resolveJoin(code)
      .then((r) => {
        if (!alive) return;
        setCenter(r);
        if (r.settings) setGender(r.settings.gender === `boys` ? `boys` : `girls`);
      })
      .catch(() => alive && setCenter({ unavailable: true }));
    return () => {
      alive = false;
    };
  }, [code]);

  if (!center) return <LoadingScreen />;
  if (center.notFound || center.unavailable)
    return (
      <AuthShell subtitle={``}>
        <div style={{ textAlign: `center`, fontSize: 14, color: `var(--ink-2)`, lineHeight: 2 }}>
          {center.notFound ? `🔍 رابط الانضمام غير صحيح أو تم تغييره` : `⏸️ الانضمام لهذا المركز غير متاح حالياً`}
          <div style={{ fontSize: 12.5, color: `var(--ink-3)` }}>{`اطلبي من مديرة المركز رابط الانضمام الجديد`}</div>
        </div>
      </AuthShell>
    );

  const s = center.settings;
  // مرتبطة بمركز بالفعل
  if (user && session?.cid)
    return (
      <AuthShell title={s.centerName} subtitle={`الانضمام للمركز`} logo={s}>
        <div style={{ textAlign: `center`, fontSize: 14, color: `var(--ink-2)`, lineHeight: 2, marginBottom: 12 }}>
          {session.cid === center.cid ? `✅ أنتِ عضوة في هذا المركز بالفعل` : `حسابك مرتبط بمركز آخر. سجّلي الخروج للانضمام بحساب مختلف.`}
        </div>
        <Btn onClick={() => (location.hash = `#/`)} style={{ width: `100%`, justifyContent: `center` }}>{`الذهاب للتطبيق`}</Btn>
      </AuthShell>
    );

  const submit = async (e) => {
    e?.preventDefault();
    setErr(``);
    const name = f.name.trim();
    if (!name) return setErr(`اكتبي اسمك كما سيظهر للمديرة`);
    if (!user) {
      if (!f.email.trim() || !f.password) return setErr(`اكتبي البريد الإلكتروني وكلمة المرور`);
      if (mode === `new` && f.password.length < 6) return setErr(`كلمة المرور 6 أحرف على الأقل`);
      if (mode === `new` && f.password !== f.password2) return setErr(`كلمتا المرور غير متطابقتين`);
    }
    setBusy(true);
    joining.current = true;
    try {
      let uid = user?.uid;
      let email = user?.email;
      if (!uid) {
        uid = mode === `new` ? await signUp(f.email.trim(), f.password) : await signIn(f.email.trim(), f.password);
        email = f.email.trim().toLowerCase();
      }
      await submitJoinRequest(center.cid, uid, { name, email, code });
      joining.current = false;
      location.hash = `#/`;
      onDone && onDone();
    } catch (e2) {
      joining.current = false;
      setErr(/PERMISSION_DENIED|permission/i.test(String(e2?.code || e2?.message)) ? `تعذّر إرسال الطلب — ربما حسابك مرتبط بمركز آخر` : errorText(e2));
      setBusy(false);
    }
  };

  return (
    <AuthShell title={s.centerName} subtitle={`انضمّي لفريق المركز على لوحة النجوم`} logo={s} maxWidth={420}>
      <form onSubmit={submit}>
        <div style={{ fontSize: 13, color: `var(--ink-2)`, background: `var(--subtle)`, border: `1px solid var(--line)`, borderRadius: 12, padding: `10px 12px`, marginBottom: 14, lineHeight: 1.8 }}>
          {`سجّلي بياناتك، وسيصل طلبك لمديرة المركز لتوافق عليه وتحدد حلقاتك.`}
        </div>
        <Field label={`اسمك`}>
          <Input value={f.name} onChange={(e) => set(`name`, e.target.value)} placeholder={`مثال: أ. مريم`} maxLength={60} />
        </Field>
        {!user && (
          <>
            <div style={{ display: `grid`, gridTemplateColumns: `1fr 1fr`, gap: 6, marginBottom: 12 }}>
              {[
                [`new`, `حساب جديد`],
                [`existing`, `لدي حساب`],
              ].map(([k, t]) => (
                <button
                  key={k}
                  type={`button`}
                  onClick={() => setMode(k)}
                  style={{
                    padding: `8px`,
                    borderRadius: 10,
                    border: `1.5px solid ${mode === k ? `var(--primary)` : `var(--line)`}`,
                    background: mode === k ? `var(--primary-pale)` : `#fff`,
                    color: mode === k ? `var(--primary-600)` : `var(--ink-2)`,
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: `pointer`,
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <Field label={`البريد الإلكتروني`}>
              <Input value={f.email} onChange={(e) => set(`email`, e.target.value)} type={`email`} dir={`ltr`} autoComplete={`email`} />
            </Field>
            <Field label={`كلمة المرور`}>
              <Input value={f.password} onChange={(e) => set(`password`, e.target.value)} type={`password`} dir={`ltr`} autoComplete={mode === `new` ? `new-password` : `current-password`} />
            </Field>
            {mode === `new` && (
              <Field label={`تأكيد كلمة المرور`}>
                <Input value={f.password2} onChange={(e) => set(`password2`, e.target.value)} type={`password`} dir={`ltr`} autoComplete={`new-password`} />
              </Field>
            )}
          </>
        )}
        {user && <div style={{ fontSize: 12.5, color: `var(--ink-2)`, marginBottom: 12 }}>{`سيُرسل الطلب بحسابك: ${user.email}`}</div>}
        <FormError>{err}</FormError>
        <Btn type={`submit`} disabled={busy} style={{ width: `100%`, justifyContent: `center`, padding: 13, fontSize: 15 }}>
          {busy ? `جاري الإرسال...` : `إرسال طلب الانضمام`}
        </Btn>
      </form>
      {user && (
        <div style={{ textAlign: `center`, marginTop: 10 }}>
          <LinkBtn onClick={() => signOut()}>{`تسجيل الخروج`}</LinkBtn>
        </div>
      )}
    </AuthShell>
  );
}

// شاشة الانتظار بعد إرسال الطلب
export function PendingJoin({ user, cid, onSignOut }) {
  const settings = useLiveValue(`public/${cid}/settings`);
  const cancel = async () => {
    try {
      await cancelJoinRequest(cid, user.uid);
    } catch {
      /* ignore */
    }
  };
  return (
    <AuthShell title={settings?.centerName || `لوحة النجوم`} subtitle={`طلب الانضمام`} logo={settings || null} maxWidth={420}>
      <div style={{ textAlign: `center` }}>
        <div style={{ fontSize: 44, marginBottom: 6 }}>{`⏳`}</div>
        <div style={{ fontWeight: 800, fontSize: 16, color: `var(--ink)`, marginBottom: 6 }}>{`طلبك بانتظار موافقة المديرة`}</div>
        <div style={{ fontSize: 13.5, color: `var(--ink-2)`, lineHeight: 1.9, marginBottom: 18 }}>
          {`ستفتح لك الصفحة تلقائياً بعد الموافقة. يمكنك إغلاقها والرجوع لاحقاً بنفس البريد وكلمة المرور.`}
        </div>
        <div style={{ display: `flex`, gap: 8, justifyContent: `center` }}>
          <Btn variant={`ghost`} onClick={cancel}>{`إلغاء الطلب`}</Btn>
          <Btn variant={`ghost`} onClick={onSignOut}>{`تسجيل الخروج`}</Btn>
        </div>
      </div>
    </AuthShell>
  );
}
