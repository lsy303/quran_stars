import * as React from "react";
import { Modal, Btn, Input } from "../ui/primitives";
import { THEME } from "../ui/constants";
import { confirmDialog } from "../ui/dialogs";
import { useMembers, addMember, updateMember, removeMember, memberGroupsMap, changeSlug, SLUG_RE, centerState, updateOwnName, useLiveValue, newJoinCode, approveRequest, rejectRequest } from "../data";
import { createStaffAccount, errorText, changeEmail, changePassword } from "../backend";
import { SUBSCRIPTION_NOTE, SUPPORT_WHATSAPP } from "../config";
import { genderText } from "../theme";

export const boardUrl = (slug) => `${location.origin}${location.pathname}#/b/${slug}`;
export const fmtDate = (t) =>
  t ? new Date(t).toLocaleDateString(`ar-SA-u-ca-gregory-nu-latn`, { year: `numeric`, month: `long`, day: `numeric` }) : `—`;

const label = { fontSize: 13, fontWeight: 700, color: `var(--ink-2)`, display: `block`, marginBottom: 6 };
const box = {
  background: `var(--subtle)`,
  border: `1px solid ${`var(--line)`}`,
  borderRadius: 12,
  padding: 14,
  marginBottom: 14,
};
const chip = (on) => ({
  padding: `6px 12px`,
  borderRadius: 20,
  border: `1.5px solid ${on ? `var(--green-600)` : `var(--line)`}`,
  background: on ? `var(--green-50)` : `#fff`,
  color: on ? `var(--green-600)` : `var(--ink-2)`,
  fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
  fontSize: 12,
  fontWeight: 700,
  cursor: `pointer`,
});

function GroupPicker({ groups, value, onChange }) {
  if (!groups.length)
    return <div style={{ fontSize: 12, color: THEME.textLight }}>{`لا توجد حلقات بعد — أضيفي طالبات بحلقاتهن أولاً`}</div>;
  return (
    <div style={{ display: `flex`, flexWrap: `wrap`, gap: 6 }}>
      {groups.map((g) => {
        const on = value.includes(g);
        return (
          <button key={g} type={`button`} style={chip(on)} onClick={() => onChange(on ? value.filter((x) => x !== g) : [...value, g])}>
            {on ? `✓ ` : ``}
            {g}
          </button>
        );
      })}
    </div>
  );
}

export const joinUrl = (code) => `${location.origin}${location.pathname}#/join/${code}`;

// رابط الانضمام: ترسله المديرة للمعلمات فيسجّلن بأنفسهن
function JoinLinkCard({ cid, toast }) {
  const code = useLiveValue(`centers/${cid}/joinCode`);
  const [busy, setBusy] = React.useState(false);
  const url = code ? joinUrl(code) : ``;
  const make = async (regen) => {
    if (regen && !(await confirmDialog(`إنشاء رابط جديد سيوقف الرابط الحالي، ومن لم تستخدمه بعد ستحتاج الرابط الجديد. متابعة؟`, { okText: `رابط جديد`, danger: false })))
      return;
    setBusy(true);
    try {
      await newJoinCode(cid, code);
      toast(regen ? `🔄 تم إنشاء رابط جديد` : `✅ رابط الانضمام جاهز`);
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
    setBusy(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast(`📋 تم نسخ الرابط`);
    } catch {
      toast(`انسخي الرابط يدوياً`, `error`);
    }
  };
  const wa = `https://wa.me/?text=${encodeURIComponent(genderText(`السلام عليكم 🌸\nللانضمام لفريق المركز على لوحة النجوم، افتحي هذا الرابط وسجّلي بياناتك:\n${url}`))}`;
  return (
    <div style={{ ...box, background: `var(--primary-50)`, border: `1.5px solid var(--primary-light)` }}>
      <div style={{ fontWeight: 800, fontSize: 14.5, marginBottom: 6, color: `var(--ink)` }}>{`🔗 رابط انضمام المعلمات`}</div>
      <div style={{ fontSize: 12.5, color: `var(--ink-2)`, lineHeight: 1.8, marginBottom: 12 }}>
        {`أرسلي هذا الرابط للمعلمات. كل معلمة تسجّل ببريدها وكلمة مرورها، ويصلك طلبها هنا لتوافقي وتحددي حلقاتها.`}
      </div>
      {code === undefined ? (
        <div style={{ fontSize: 13, color: `var(--ink-3)` }}>{`...`}</div>
      ) : !code ? (
        <Btn onClick={() => make(false)} disabled={busy}>{busy ? `...` : `إنشاء رابط الانضمام`}</Btn>
      ) : (
        <>
          <div style={{ background: `#fff`, border: `1px solid var(--line)`, borderRadius: 10, padding: `9px 12px`, direction: `ltr`, textAlign: `left`, fontSize: 12.5, fontWeight: 700, color: `var(--primary-600)`, wordBreak: `break-all`, marginBottom: 10 }}>
            {url}
          </div>
          <div style={{ display: `flex`, gap: 6, flexWrap: `wrap` }}>
            <Btn onClick={copy} style={{ fontSize: 13 }}>{`📋 نسخ`}</Btn>
            <Btn variant={`ghost`} onClick={() => window.open(wa, `_blank`)} style={{ fontSize: 13 }}>{`💬 إرسال بالواتساب`}</Btn>
            <Btn variant={`ghost`} onClick={() => make(true)} disabled={busy} style={{ fontSize: 13 }}>{`🔄 رابط جديد`}</Btn>
          </div>
        </>
      )}
    </div>
  );
}

function RequestsList({ cid, allGroups, toast }) {
  const reqs = useLiveValue(`centers/${cid}/requests`);
  const [picks, setPicks] = React.useState({});
  const [roles, setRoles] = React.useState({});
  const [busy, setBusy] = React.useState(null);
  const list = Object.entries(reqs || {}).sort((a, b) => (a[1].at || 0) - (b[1].at || 0));
  if (!list.length) return null;
  const approve = async (uid, r) => {
    const role = roles[uid] || `teacher`;
    const groupNames = picks[uid] || [];
    if (role === `teacher` && !groupNames.length) return toast(`⚠️ اختاري حلقة واحدة على الأقل`, `error`);
    setBusy(uid);
    try {
      await approveRequest(cid, uid, r, { role, groupNames });
      toast(`✅ تمت إضافة ${r.name}`);
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
    setBusy(null);
  };
  const reject = async (uid, r) => {
    if (!(await confirmDialog(`رفض طلب «${r.name}»؟`, { okText: `رفض` }))) return;
    try {
      await rejectRequest(cid, uid);
      toast(`تم رفض الطلب`);
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
  };
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontWeight: 800, fontSize: 14.5, margin: `4px 0 10px`, color: `var(--ink)` }}>{`📥 طلبات الانضمام (${list.length})`}</div>
      {list.map(([uid, r]) => {
        const role = roles[uid] || `teacher`;
        return (
          <div key={uid} style={{ ...box, background: `#fff`, border: `1.5px solid #FFE08A` }}>
            <div style={{ display: `flex`, justifyContent: `space-between`, gap: 8, flexWrap: `wrap`, marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: `var(--ink-3)`, direction: `ltr`, textAlign: `right` }}>{r.email}</div>
              </div>
              <div style={{ display: `flex`, gap: 5 }}>
                {[
                  [`teacher`, `👩‍🏫 معلمة`],
                  [`manager`, `👑 مديرة`],
                ].map(([k, t]) => (
                  <button key={k} type={`button`} style={{ ...chip(role === k), padding: `4px 10px` }} onClick={() => setRoles((p) => ({ ...p, [uid]: k }))}>{t}</button>
                ))}
              </div>
            </div>
            {role === `teacher` && (
              <div style={{ marginBottom: 10 }}>
                <label style={label}>{`حلقاتها`}</label>
                <GroupPicker groups={allGroups} value={picks[uid] || []} onChange={(v) => setPicks((p) => ({ ...p, [uid]: v }))} />
              </div>
            )}
            <div style={{ display: `flex`, gap: 8 }}>
              <Btn onClick={() => approve(uid, r)} disabled={busy === uid} style={{ fontSize: 13 }}>{busy === uid ? `...` : `✓ قبول`}</Btn>
              <Btn variant={`danger`} onClick={() => reject(uid, r)} style={{ fontSize: 13 }}>{`رفض`}</Btn>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MembersTab({ cid, user, existingGroups, toast }) {
  const members = useMembers(cid, true);
  const [form, setForm] = React.useState({ name: ``, email: ``, password: ``, role: `teacher`, groups: [] });
  const [busy, setBusy] = React.useState(false);
  const [err, setErr] = React.useState(``);
  const [editing, setEditing] = React.useState(null);
  const [editGroups, setEditGroups] = React.useState([]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const allGroups = React.useMemo(() => {
    const s = new Set(existingGroups);
    for (const m of Object.values(members || {})) for (const g of Object.values(m.groups || {})) s.add(g);
    return [...s];
  }, [existingGroups, members]);

  const submit = async () => {
    setErr(``);
    if (!form.name.trim() || !form.email.trim() || form.password.length < 6)
      return setErr(`أكملي الاسم والبريد وكلمة مرور من 6 أحرف على الأقل`);
    if (form.role === `teacher` && !form.groups.length) return setErr(`اختاري حلقة واحدة على الأقل للمعلمة`);
    setBusy(true);
    try {
      const uid = await createStaffAccount(form.email.trim(), form.password);
      await addMember(cid, uid, {
        role: form.role,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        groupNames: form.groups,
      });
      toast(`✅ تم إنشاء حساب ${form.name.trim()}`);
      setForm({ name: ``, email: ``, password: ``, role: `teacher`, groups: [] });
    } catch (e) {
      setErr(errorText(e));
    }
    setBusy(false);
  };

  const remove = async (uid, m) => {
    if (!(await confirmDialog(`حذف «${m.name}» من المركز؟\nلن تتمكن من الدخول بعد الآن.`, { okText: `حذف` }))) return;
    try {
      await removeMember(cid, uid);
      toast(`🗑️ تم حذف ${m.name}`);
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
  };

  const saveGroups = async (uid) => {
    try {
      await updateMember(cid, uid, { groups: memberGroupsMap(editGroups) });
      setEditing(null);
      toast(`✅ تم تحديث الحلقات`);
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
  };

  const list = Object.entries(members || {}).sort((a, b) => (a[1].role === `manager` ? -1 : 1) - (b[1].role === `manager` ? -1 : 1));

  return (
    <div>
      <div style={{ fontSize: 12.5, color: THEME.textMid, marginBottom: 14, lineHeight: 1.8 }}>
        {`المعلمة ترى طالبات حلقاتها فقط وتمنحهن النجوم، والمديرة ترى كل الحلقات والتقارير والإعدادات. تدخل كل واحدة ببريدها وكلمة مرورها من صفحة الدخول نفسها.`}
      </div>
      <JoinLinkCard cid={cid} toast={toast} />
      <RequestsList cid={cid} allGroups={allGroups} toast={toast} />
      <div style={{ fontWeight: 800, fontSize: 14.5, margin: `4px 0 10px`, color: `var(--ink)` }}>{`👥 فريق المركز`}</div>
      {members === null ? (
        <div style={{ fontSize: 13, color: THEME.textLight, padding: 10 }}>{`جاري التحميل...`}</div>
      ) : (
        list.map(([uid, m]) => (
          <div key={uid} style={box}>
            <div style={{ display: `flex`, alignItems: `center`, gap: 10, justifyContent: `space-between`, flexWrap: `wrap` }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: THEME.textDark }}>
                  {m.role === `manager` ? `👑 ` : `👩‍🏫 `}
                  {m.name}
                  {uid === user.uid && <span style={{ fontSize: 11, color: THEME.textLight }}>{` (أنتِ)`}</span>}
                </div>
                <div style={{ fontSize: 12, color: THEME.textLight, direction: `ltr`, textAlign: `right` }}>{m.email}</div>
              </div>
              {uid !== user.uid && (
                <div style={{ display: `flex`, gap: 6 }}>
                  {m.role === `teacher` && editing !== uid && (
                    <Btn
                      variant={`ghost`}
                      style={{ fontSize: 12, padding: `6px 12px` }}
                      onClick={() => {
                        setEditing(uid);
                        setEditGroups(Object.values(m.groups || {}));
                      }}
                    >{`✏️ الحلقات`}</Btn>
                  )}
                  <Btn variant={`danger`} style={{ fontSize: 12, padding: `6px 12px` }} onClick={() => remove(uid, m)}>{`حذف`}</Btn>
                </div>
              )}
            </div>
            {m.role === `teacher` &&
              (editing === uid ? (
                <div style={{ marginTop: 10 }}>
                  <GroupPicker groups={allGroups} value={editGroups} onChange={setEditGroups} />
                  <div style={{ display: `flex`, gap: 8, marginTop: 10 }}>
                    <Btn onClick={() => saveGroups(uid)} disabled={!editGroups.length} style={{ fontSize: 12, padding: `7px 14px` }}>{`حفظ`}</Btn>
                    <Btn variant={`ghost`} onClick={() => setEditing(null)} style={{ fontSize: 12, padding: `7px 14px` }}>{`إلغاء`}</Btn>
                  </div>
                </div>
              ) : (
                <div style={{ display: `flex`, flexWrap: `wrap`, gap: 5, marginTop: 8 }}>
                  {Object.values(m.groups || {}).map((g) => (
                    <span key={g} style={{ ...chip(true), cursor: `default`, padding: `3px 10px`, fontSize: 11 }}>{g}</span>
                  ))}
                </div>
              ))}
          </div>
        ))
      )}

      <details style={{ ...box, background: `#fff`, marginTop: 20 }}>
        <summary style={{ fontWeight: 800, fontSize: 14, color: THEME.textDark, cursor: `pointer` }}>{`➕ إضافة حساب يدوياً (بدون رابط)`}</summary>
        <div style={{ height: 12 }} />
        <div style={{ display: `flex`, gap: 6, marginBottom: 12 }}>
          {[
            [`teacher`, `👩‍🏫 معلمة`],
            [`manager`, `👑 مديرة`],
          ].map(([k, t]) => (
            <button key={k} type={`button`} style={{ ...chip(form.role === k), flex: 1 }} onClick={() => set(`role`, k)}>{t}</button>
          ))}
        </div>
        <div style={{ marginBottom: 10 }}>
          <label style={label}>{`الاسم`}</label>
          <Input value={form.name} onChange={(e) => set(`name`, e.target.value)} placeholder={`مثال: أ. مريم`} />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label style={label}>{`البريد الإلكتروني`}</label>
          <Input value={form.email} onChange={(e) => set(`email`, e.target.value)} type={`email`} dir={`ltr`} autoComplete={`off`} />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label style={label}>{`كلمة المرور`}</label>
          <Input value={form.password} onChange={(e) => set(`password`, e.target.value)} placeholder={`6 أحرف على الأقل`} dir={`ltr`} autoComplete={`new-password`} />
          <div style={{ fontSize: 11, color: THEME.textLight, marginTop: 4 }}>{`أرسليها للمعلمة، وتقدر تغيّرها لاحقاً من «نسيت كلمة المرور»`}</div>
        </div>
        {form.role === `teacher` && (
          <div style={{ marginBottom: 12 }}>
            <label style={label}>{`حلقات المعلمة`}</label>
            <GroupPicker groups={allGroups} value={form.groups} onChange={(v) => set(`groups`, v)} />
          </div>
        )}
        {err && <div style={{ color: THEME.danger, fontSize: 12.5, fontWeight: 600, marginBottom: 10 }}>{err}</div>}
        <Btn onClick={submit} disabled={busy} style={{ width: `100%`, justifyContent: `center` }}>
          {busy ? `جاري الإنشاء...` : `إنشاء الحساب`}
        </Btn>
      </details>
    </div>
  );
}

function LinkTab({ cid, info, isManager, toast }) {
  const slug = info?.slug;
  const url = slug ? boardUrl(slug) : ``;
  const [newSlug, setNewSlug] = React.useState(slug || ``);
  const [err, setErr] = React.useState(``);
  const [busy, setBusy] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast(`📋 تم نسخ الرابط`);
    } catch {
      toast(`انسخي الرابط يدوياً`, `error`);
    }
  };
  const save = async () => {
    const s = newSlug.trim().toLowerCase();
    setErr(``);
    if (!SLUG_RE.test(s)) return setErr(`استخدمي أحرفاً إنجليزية صغيرة وأرقاماً وشرطة (-) فقط، من 3 إلى 30 حرفاً`);
    if (s === slug) return;
    if (!(await confirmDialog(`تغيير الرابط سيوقف الرابط القديم، ويجب تحديثه في أي شاشة تعرض اللوحة. متابعة؟`, { okText: `تغيير`, danger: false })))
      return;
    setBusy(true);
    try {
      await changeSlug(cid, slug, s);
      toast(`✅ تم تغيير الرابط`);
    } catch (e) {
      setErr(e.message === `slug-taken` ? `هذا الرابط مستخدم — اختاري اسماً آخر` : errorText(e));
    }
    setBusy(false);
  };
  return (
    <div>
      <div style={{ fontSize: 12.5, color: THEME.textMid, marginBottom: 14, lineHeight: 1.8 }}>
        {`هذا رابط عرض لوحة النجوم — للقراءة فقط، بدون تسجيل دخول. اعرضيه على شاشة المركز أو أرسليه للأمهات.`}
      </div>
      <div style={{ ...box, direction: `ltr`, textAlign: `left`, fontSize: 13, fontWeight: 700, color: THEME.green, wordBreak: `break-all` }}>{url}</div>
      <div style={{ display: `flex`, gap: 8, marginBottom: 24 }}>
        <Btn onClick={copy} style={{ flex: 1, justifyContent: `center` }}>{`📋 نسخ الرابط`}</Btn>
        <Btn variant={`ghost`} onClick={() => window.open(url, `_blank`)} style={{ flex: 1, justifyContent: `center` }}>{`↗️ فتح اللوحة`}</Btn>
      </div>
      {isManager && (
        <div style={box}>
          <label style={label}>{`تغيير اسم الرابط`}</label>
          <Input value={newSlug} onChange={(e) => setNewSlug(e.target.value.toLowerCase())} dir={`ltr`} placeholder={`alnoor-center`} />
          {err && <div style={{ color: THEME.danger, fontSize: 12, fontWeight: 600, marginTop: 6 }}>{err}</div>}
          <Btn variant={`ghost`} onClick={save} disabled={busy} style={{ marginTop: 10 }}>{busy ? `...` : `حفظ الرابط`}</Btn>
        </div>
      )}
    </div>
  );
}

export function SubscriptionInfo({ info }) {
  const st = centerState(info);
  const statusText = info?.status === `suspended` ? `موقوف` : info?.status === `trial` ? `فترة تجريبية` : `مفعّل`;
  const wa = SUPPORT_WHATSAPP
    ? `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(`السلام عليكم، أرغب بتفعيل اشتراك لوحة النجوم لـ «${info?.name || ``}» (الرابط: ${info?.slug || ``})`)}`
    : null;
  return (
    <div>
      <div style={box}>
        {[
          [`المركز`, info?.name],
          [`الحالة`, st.ok ? statusText : info?.status === `suspended` ? `موقوف` : `منتهي`],
          [st.ok ? `ينتهي في` : `انتهى في`, fmtDate(info?.expiresAt)],
          st.ok && [`المتبقي`, `${st.daysLeft} يوم`],
        ]
          .filter(Boolean)
          .map(([k, v]) => (
            <div key={k} style={{ display: `flex`, justifyContent: `space-between`, padding: `6px 0`, fontSize: 13, borderBottom: `1px dashed ${THEME.borderCol}` }}>
              <span style={{ color: THEME.textLight }}>{k}</span>
              <span style={{ fontWeight: 800, color: THEME.textDark }}>{v}</span>
            </div>
          ))}
      </div>
      <div style={{ fontSize: 13, color: THEME.textMid, lineHeight: 1.9, marginBottom: 14 }}>{SUBSCRIPTION_NOTE}</div>
      {wa && (
        <Btn onClick={() => window.open(wa, `_blank`)} style={{ width: `100%`, justifyContent: `center` }}>{`💬 تواصل عبر واتساب`}</Btn>
      )}
    </div>
  );
}

const pwErr = (e) => (/invalid-credential|wrong-password/.test(e?.code || ``) ? `كلمة المرور الحالية غير صحيحة` : errorText(e));

// حسابي: الاسم، البريد، كلمة المرور (لكل مستخدم)
function AccountTab({ cid, info, user, member, toast }) {
  const isOwner = info?.ownerUid === user.uid;
  const [name, setName] = React.useState(member?.name || ``);
  const [nameBusy, setNameBusy] = React.useState(false);
  const [em, setEm] = React.useState({ email: ``, pw: ``, err: ``, sent: ``, busy: false });
  const [pw, setPw] = React.useState({ cur: ``, next: ``, next2: ``, err: ``, busy: false });

  const saveName = async () => {
    const n = name.trim();
    if (!n) return toast(`⚠️ اكتبي الاسم`, `error`);
    setNameBusy(true);
    try {
      await updateOwnName(cid, user.uid, n, isOwner);
      toast(`✅ تم تحديث الاسم`);
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
    setNameBusy(false);
  };
  const sendEmail = async () => {
    const e2 = em.email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(e2)) return setEm((s) => ({ ...s, err: `اكتبي بريداً صحيحاً`, sent: `` }));
    if (e2 === user.email) return setEm((s) => ({ ...s, err: `هذا هو بريدك الحالي`, sent: `` }));
    if (!em.pw) return setEm((s) => ({ ...s, err: `اكتبي كلمة المرور الحالية للتأكيد`, sent: `` }));
    setEm((s) => ({ ...s, busy: true, err: ``, sent: `` }));
    try {
      await changeEmail(em.pw, e2);
      setEm({ email: ``, pw: ``, err: ``, sent: e2, busy: false });
    } catch (e) {
      setEm((s) => ({ ...s, busy: false, err: pwErr(e) }));
    }
  };
  const savePw = async () => {
    if (!pw.cur || pw.next.length < 6) return setPw((s) => ({ ...s, err: `اكتبي كلمة المرور الحالية، وجديدة من 6 أحرف على الأقل` }));
    if (pw.next !== pw.next2) return setPw((s) => ({ ...s, err: `كلمتا المرور الجديدتان غير متطابقتين` }));
    setPw((s) => ({ ...s, busy: true, err: `` }));
    try {
      await changePassword(pw.cur, pw.next);
      setPw({ cur: ``, next: ``, next2: ``, err: ``, busy: false });
      toast(`🔒 تم تغيير كلمة المرور`);
    } catch (e) {
      setPw((s) => ({ ...s, busy: false, err: pwErr(e) }));
    }
  };
  const errBox = (t) => t && <div style={{ color: THEME.danger, fontSize: 12.5, fontWeight: 600, marginTop: 8 }}>{t}</div>;
  const title = (t) => <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12, color: `var(--ink)` }}>{t}</div>;
  return (
    <div>
      <div style={box}>
        {title(`👤 الاسم`)}
        <div style={{ display: `flex`, gap: 8 }}>
          <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
          <Btn onClick={saveName} disabled={nameBusy || name.trim() === (member?.name || ``)} style={{ whiteSpace: `nowrap` }}>{nameBusy ? `...` : `حفظ`}</Btn>
        </div>
        {isOwner && <div style={{ fontSize: 11.5, color: `var(--ink-3)`, marginTop: 6 }}>{`يظهر أيضاً كاسم المديرة في بيانات الاشتراك`}</div>}
      </div>

      <div style={box}>
        {title(`📧 البريد الإلكتروني`)}
        <div style={{ fontSize: 13, color: `var(--ink-2)`, marginBottom: 10 }}>
          {`الحالي: `}
          <span style={{ direction: `ltr`, display: `inline-block`, fontWeight: 700 }}>{user.email}</span>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label style={label}>{`البريد الجديد`}</label>
          <Input value={em.email} onChange={(e) => setEm((s) => ({ ...s, email: e.target.value, err: `` }))} type={`email`} dir={`ltr`} autoComplete={`off`} />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label style={label}>{`كلمة المرور الحالية`}</label>
          <Input value={em.pw} onChange={(e) => setEm((s) => ({ ...s, pw: e.target.value, err: `` }))} type={`password`} dir={`ltr`} autoComplete={`current-password`} />
        </div>
        <Btn variant={`ghost`} onClick={sendEmail} disabled={em.busy}>{em.busy ? `جاري الإرسال...` : `إرسال رابط التأكيد`}</Btn>
        {errBox(em.err)}
        {em.sent && (
          <div style={{ fontSize: 12.5, color: `#0F6B3E`, background: `var(--green-50)`, borderRadius: 10, padding: `9px 12px`, marginTop: 10, lineHeight: 1.8 }}>
            {`📨 أرسلنا رابط تأكيد إلى `}
            <span style={{ direction: `ltr`, display: `inline-block`, fontWeight: 700 }}>{em.sent}</span>
            {`. اضغطي عليه ليتغير بريدك، ثم سجّلي الدخول بالبريد الجديد. (تحققي من البريد غير المرغوب)`}
          </div>
        )}
      </div>

      <div style={{ ...box, marginBottom: 0 }}>
        {title(`🔒 كلمة المرور`)}
        {[
          [`cur`, `كلمة المرور الحالية`, `current-password`],
          [`next`, `كلمة المرور الجديدة`, `new-password`],
          [`next2`, `تأكيد كلمة المرور الجديدة`, `new-password`],
        ].map(([k, t, ac]) => (
          <div key={k} style={{ marginBottom: 8 }}>
            <label style={label}>{t}</label>
            <Input value={pw[k]} onChange={(e) => setPw((s) => ({ ...s, [k]: e.target.value, err: `` }))} type={`password`} dir={`ltr`} autoComplete={ac} />
          </div>
        ))}
        <Btn variant={`ghost`} onClick={savePw} disabled={pw.busy} style={{ marginTop: 4 }}>{pw.busy ? `...` : `تغيير كلمة المرور`}</Btn>
        {errBox(pw.err)}
      </div>
    </div>
  );
}

export function CenterAdminModal({ tab, onTab, onClose, cid, info, user, member, isManager, existingGroups, toast }) {
  const tabs = isManager
    ? [
        [`members`, `👩‍🏫 المعلمات`],
        [`link`, `🔗 رابط اللوحة`],
        [`subscription`, `💳 الاشتراك`],
        [`account`, `👤 حسابي`],
      ]
    : [
        [`link`, `🔗 رابط اللوحة`],
        [`account`, `👤 حسابي`],
      ];
  return (
    <Modal open={!!tab} onClose={onClose} title={`إدارة المركز`} wide>
      {tabs.length > 1 && (
        <div style={{ display: `flex`, gap: 5, marginBottom: 20, background: THEME.subtleBg, borderRadius: 11, padding: 4 }}>
          {tabs.map(([k, t]) => (
            <button
              key={k}
              onClick={() => onTab(k)}
              style={{
                flex: 1,
                padding: `8px 4px`,
                borderRadius: 8,
                border: `none`,
                cursor: `pointer`,
                fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                fontWeight: 700,
                fontSize: 12,
                background: tab === k ? THEME.cardBg : `transparent`,
                color: tab === k ? THEME.textDark : THEME.textLight,
                boxShadow: tab === k ? `0 1px 4px rgba(0,0,0,0.08)` : `none`,
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {tab === `members` && isManager && <MembersTab cid={cid} user={user} existingGroups={existingGroups} toast={toast} />}
      {tab === `link` && <LinkTab cid={cid} info={info} isManager={isManager} toast={toast} />}
      {tab === `subscription` && isManager && <SubscriptionInfo info={info} />}
      {tab === `account` && <AccountTab key={member?.name} cid={cid} info={info} user={user} member={member} toast={toast} />}
    </Modal>
  );
}
