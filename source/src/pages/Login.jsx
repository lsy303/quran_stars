import * as React from "react";
import { AuthShell, Field, FormError, LinkBtn } from "./AuthShell";
import { Btn, Input } from "../ui/primitives";
import { signIn, resetPassword, errorText } from "../backend";
import { TRIAL_DAYS } from "../config";

export function Login() {
  const [email, setEmail] = React.useState(``);
  const [password, setPassword] = React.useState(``);
  const [err, setErr] = React.useState(``);
  const [msg, setMsg] = React.useState(``);
  const [busy, setBusy] = React.useState(false);

  const submit = async (e) => {
    e?.preventDefault();
    setErr(``);
    setMsg(``);
    if (!email.trim() || !password) return setErr(`أدخلي البريد الإلكتروني وكلمة المرور`);
    setBusy(true);
    try {
      await signIn(email.trim(), password);
    } catch (e) {
      setErr(errorText(e));
      setBusy(false);
    }
  };
  const forgot = async () => {
    setErr(``);
    setMsg(``);
    if (!email.trim()) return setErr(`اكتبي بريدك الإلكتروني أولاً ثم اضغطي «نسيت كلمة المرور»`);
    try {
      await resetPassword(email.trim());
      setMsg(`📧 أرسلنا رابط تعيين كلمة المرور إلى بريدك (تحققي من البريد غير المرغوب أيضاً)`);
    } catch (e) {
      setErr(errorText(e));
    }
  };

  return (
    <AuthShell subtitle={`أهلاً بعودتك، سجّلي دخولك لمتابعة نجوم طالباتك`}>
      <form onSubmit={submit}>
        <Field label={`البريد الإلكتروني`}>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type={`email`} dir={`ltr`} autoComplete={`email`} />
        </Field>
        <Field label={`كلمة المرور`}>
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={`password`}
            dir={`ltr`}
            autoComplete={`current-password`}
          />
        </Field>
        <FormError>{err}</FormError>
        {msg && <div style={{ fontSize: 12.5, color: `var(--primary)`, background: `var(--primary-pale)`, borderRadius: 10, padding: `9px 12px`, marginBottom: 12, lineHeight: 1.7 }}>{msg}</div>}
        <Btn type={`submit`} disabled={busy} style={{ width: `100%`, justifyContent: `center`, padding: 13, fontSize: 15 }}>
          {busy ? `جاري الدخول...` : `دخول`}
        </Btn>
        <div style={{ textAlign: `center`, marginTop: 8 }}>
          <LinkBtn onClick={forgot}>{`نسيت كلمة المرور؟`}</LinkBtn>
        </div>
      </form>
      <div style={{ borderTop: `1px solid var(--line)`, marginTop: 14, paddingTop: 14, textAlign: `center` }}>
        <div style={{ fontSize: 12.5, color: `var(--ink-3)`, marginBottom: 8 }}>{`مركز جديد؟ جرّبي التطبيق مجاناً ${TRIAL_DAYS} أيام`}</div>
        <Btn variant={`ghost`} onClick={() => (location.hash = `#/signup`)} style={{ width: `100%`, justifyContent: `center` }}>
          {`✨ تسجيل مركز جديد`}
        </Btn>
      </div>
      <div style={{ textAlign: `center`, marginTop: 6 }}>
        <LinkBtn href={`#/`}>{`← العودة للصفحة الرئيسية`}</LinkBtn>
      </div>
    </AuthShell>
  );
}
