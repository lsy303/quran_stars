import * as React from "react";
import { dbListen, dbUpdate, errorText } from "../backend";
import { centerState, readLegacy, legacyToUpdates } from "../data";
import { Btn, Input, Toast } from "../ui/primitives";
import { THEME } from "../ui/constants";
import { confirmDialog, alertDialog } from "../ui/dialogs";
import { boardUrl, fmtDate } from "./CenterAdminModal";
import { LoadingScreen } from "./LoadingScreen";
import { APP_NAME, DEFAULT_COUNTRY_CODE } from "../config";
import { setGender } from "../theme";

// تحويل رقم المركز لصيغة واتساب: 8 أرقام بحرينية تأخذ مفتاح 973
const waNumber = (p) => {
  let d = String(p || ``).replace(/\D/g, ``).replace(/^00/, ``);
  if (d.length === 8) d = DEFAULT_COUNTRY_CODE + d;
  return d;
};

const DAY = 86400000;
const card = {
  background: `#fff`,
  border: `1px solid ${THEME.borderCol}`,
  borderRadius: 14,
  padding: 16,
  marginBottom: 12,
  boxShadow: `0 2px 10px rgba(var(--primary-rgb),0.06)`,
};
const small = { fontSize: 12, padding: `6px 11px` };

function statusBadge(info) {
  const st = centerState(info);
  const [t, bg, c] = info.status === `suspended`
    ? [`موقوف`, `#FEF2F2`, THEME.danger]
    : !st.ok
      ? [info.status === `trial` ? `انتهت التجربة` : `منتهي`, `#F3F4F6`, `#6B7280`]
      : info.status === `trial`
        ? [`تجريبي · ${st.daysLeft} يوم`, `#FFFBEB`, `#B45309`]
        : [`مفعّل · ${st.daysLeft} يوم`, THEME.greenPale, THEME.green];
  return <span style={{ background: bg, color: c, borderRadius: 20, padding: `3px 10px`, fontSize: 11.5, fontWeight: 800 }}>{t}</span>;
}

// لوحة مالكة التطبيق: المراكز والاشتراكات وترحيل البيانات القديمة
export function Admin({ onSignOut }) {
  const [centers, setCenters] = React.useState(null);
  const [q, setQ] = React.useState(``);
  const [filter, setFilter] = React.useState(`all`);
  const [toast, setToast] = React.useState({ show: false, msg: ``, type: `success` });
  const [dates, setDates] = React.useState({});
  const [phoneEdit, setPhoneEdit] = React.useState({});

  const say = (msg, type = `success`) => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  React.useEffect(() => setGender(`girls`, { remember: false }), []);
  React.useEffect(
    () =>
      dbListen(
        `centersInfo`,
        (v) => setCenters(v || {}),
        (e) => setCenters({ __error: errorText(e) }),
      ),
    [],
  );

  if (!centers) return <LoadingScreen />;
  if (centers.__error)
    return <div style={{ padding: 40, fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`, direction: `rtl` }}>{`لا توجد صلاحية: ${centers.__error}`}</div>;

  const list = Object.entries(centers)
    .map(([cid, info]) => ({ cid, ...info }))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const counts = { all: list.length, active: 0, trial: 0, ended: 0 };
  for (const c of list) {
    const st = centerState(c);
    if (!st.ok) counts.ended++;
    else if (c.status === `trial`) counts.trial++;
    else counts.active++;
  }
  const shown = list.filter((c) => {
    const st = centerState(c);
    if (filter === `active` && !(st.ok && c.status === `active`)) return false;
    if (filter === `trial` && !(st.ok && c.status === `trial`)) return false;
    if (filter === `ended` && st.ok) return false;
    const s = `${c.name} ${c.slug} ${c.ownerName} ${c.ownerEmail} ${c.phone}`.toLowerCase();
    return !q || s.includes(q.toLowerCase());
  });

  const write = async (cid, patch, msg) => {
    const u = {};
    for (const [k, v] of Object.entries(patch)) u[`centersInfo/${cid}/${k}`] = v;
    try {
      await dbUpdate(u);
      say(msg);
    } catch (e) {
      say(`⚠️ ${errorText(e)}`, `error`);
    }
  };
  const extend = async (c, days, label) => {
    const from = Math.max(Date.now(), c.expiresAt || 0);
    const to = from + days * DAY;
    if (!(await confirmDialog(`تفعيل «${c.name}» ${label}؟\nينتهي في: ${fmtDate(to)}`, { okText: `تفعيل`, danger: false }))) return;
    write(c.cid, { status: `active`, expiresAt: to, activatedAt: Date.now() }, `✅ تم تفعيل ${c.name}`);
  };
  const setDate = async (c) => {
    const d = dates[c.cid];
    if (!d) return;
    const to = new Date(`${d}T23:59:59`).getTime();
    if (!(await confirmDialog(`تعيين انتهاء «${c.name}» إلى ${fmtDate(to)}؟`, { okText: `حفظ`, danger: false }))) return;
    write(c.cid, { status: c.status === `trial` ? `active` : c.status, expiresAt: to }, `✅ تم تحديث التاريخ`);
  };
  const toggleSuspend = async (c) => {
    const suspend = c.status !== `suspended`;
    if (!(await confirmDialog(suspend ? `إيقاف «${c.name}»؟ لن يتمكن المركز من الدخول وستتوقف لوحة العرض.` : `إعادة تفعيل «${c.name}»؟`, { okText: suspend ? `إيقاف` : `إعادة التفعيل`, danger: suspend })))
      return;
    write(c.cid, { status: suspend ? `suspended` : c.prevStatus || `active`, prevStatus: suspend ? c.status : null }, suspend ? `⏸️ تم الإيقاف` : `▶️ تمت إعادة التفعيل`);
  };

  return (
    <div data-keep-gender style={{ minHeight: `100vh`, background: `var(--page)`, fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`, direction: `rtl`, color: THEME.textDark }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}`}</style>
      <header style={{ background: `#fff`, borderBottom: `1.5px solid var(--line)`, padding: `14px 16px` }}>
        <div style={{ maxWidth: 1000, margin: `0 auto`, display: `flex`, justifyContent: `space-between`, alignItems: `center`, gap: 10 }}>
          <div style={{ fontWeight: 900, fontSize: 17 }}>{`👑 لوحة المالكة — ${APP_NAME}`}</div>
          <div style={{ display: `flex`, gap: 8 }}>
            <Btn variant={`ghost`} style={small} onClick={() => (location.hash = `#/`)}>{`↩️ مركزي`}</Btn>
            <Btn variant={`danger`} style={small} onClick={onSignOut}>{`خروج`}</Btn>
          </div>
        </div>
      </header>
      <main style={{ maxWidth: 1000, margin: `0 auto`, padding: `20px 16px` }}>
        <div style={{ display: `grid`, gridTemplateColumns: `repeat(auto-fit,minmax(140px,1fr))`, gap: 10, marginBottom: 16 }}>
          {[
            [`all`, `كل المراكز`, `🏫`],
            [`active`, `مفعّلة`, `✅`],
            [`trial`, `تجريبية`, `🎁`],
            [`ended`, `منتهية / موقوفة`, `⌛`],
          ].map(([k, t, i]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              style={{
                ...card,
                marginBottom: 0,
                cursor: `pointer`,
                textAlign: `right`,
                fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                border: `1.5px solid ${filter === k ? THEME.green : THEME.borderCol}`,
              }}
            >
              <div style={{ fontSize: 12, color: THEME.textLight }}>{`${i} ${t}`}</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: THEME.green }}>{counts[k]}</div>
            </button>
          ))}
        </div>
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`🔍 بحث بالاسم أو الجوال أو البريد...`} style={{ marginBottom: 14, background: `#fff` }} />
        {!shown.length && <div style={{ ...card, textAlign: `center`, color: THEME.textLight }}>{`لا توجد مراكز`}</div>}
        {shown.map((c) => (
          <div key={c.cid} style={card}>
            <div style={{ display: `flex`, justifyContent: `space-between`, gap: 10, flexWrap: `wrap`, marginBottom: 8 }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 15 }}>{c.name}</div>
                <a href={boardUrl(c.slug)} target={`_blank`} rel={`noreferrer`} style={{ fontSize: 12, color: THEME.green, direction: `ltr`, display: `inline-block` }}>
                  {`/b/${c.slug}`}
                </a>
              </div>
              <div>{statusBadge(c)}</div>
            </div>
            <div style={{ fontSize: 12.5, color: THEME.textMid, lineHeight: 1.9, marginBottom: 10 }}>
              <div>{`👤 ${c.ownerName || `—`} · `}<span style={{ direction: `ltr`, display: `inline-block` }}>{c.ownerEmail}</span></div>
              <div>
                {`📱 `}
                {phoneEdit[c.cid] !== undefined ? (
                  <span style={{ display: `inline-flex`, gap: 6, alignItems: `center` }}>
                    <input
                      value={phoneEdit[c.cid]}
                      onChange={(e) => setPhoneEdit((p) => ({ ...p, [c.cid]: e.target.value }))}
                      dir={`ltr`}
                      style={{ width: 130, padding: `4px 8px`, borderRadius: 8, border: `1.5px solid var(--line)`, fontSize: 12.5 }}
                    />
                    <Btn
                      style={small}
                      onClick={async () => {
                        await write(c.cid, { phone: phoneEdit[c.cid].trim() }, `✅ تم تحديث الجوال`);
                        setPhoneEdit((p) => {
                          const n = { ...p };
                          delete n[c.cid];
                          return n;
                        });
                      }}
                    >{`حفظ`}</Btn>
                  </span>
                ) : (
                  <>
                    {c.phone ? (
                      <a href={`https://wa.me/${waNumber(c.phone)}`} target={`_blank`} rel={`noreferrer`} style={{ color: THEME.green, direction: `ltr`, display: `inline-block` }}>
                        {c.phone}
                      </a>
                    ) : (
                      `—`
                    )}
                    <button
                      onClick={() => setPhoneEdit((p) => ({ ...p, [c.cid]: c.phone || `` }))}
                      title={`تعديل الجوال`}
                      style={{ border: `none`, background: `none`, cursor: `pointer`, fontSize: 13, marginRight: 4 }}
                    >{`✏️`}</button>
                  </>
                )}
              </div>
              <div>{`📅 التسجيل: ${fmtDate(c.createdAt)} · الانتهاء: ${fmtDate(c.expiresAt)}`}</div>
            </div>
            <div style={{ display: `flex`, gap: 6, flexWrap: `wrap`, alignItems: `center` }}>
              <Btn style={small} onClick={() => extend(c, 365, `لمدة سنة`)}>{`✓ تفعيل سنة`}</Btn>
              <input
                type={`date`}
                value={dates[c.cid] || ``}
                onChange={(e) => setDates((d) => ({ ...d, [c.cid]: e.target.value }))}
                style={{ padding: `5px 8px`, borderRadius: 8, border: `1.5px solid ${THEME.borderCol}`, fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`, fontSize: 12 }}
              />
              <Btn variant={`ghost`} style={small} disabled={!dates[c.cid]} onClick={() => setDate(c)}>{`تعيين التاريخ`}</Btn>
              <Btn variant={`danger`} style={small} onClick={() => toggleSuspend(c)}>{c.status === `suspended` ? `▶️ إعادة تفعيل` : `⏸️ إيقاف`}</Btn>
            </div>
          </div>
        ))}
        <LegacyMigration centers={list} say={say} />
      </main>
      <Toast msg={toast.msg} show={toast.show} type={toast.type} />
    </div>
  );
}

// نقل بيانات النسخة القديمة (مركز واحد) إلى مركز في النظام الجديد
function LegacyMigration({ centers, say }) {
  const [legacy, setLegacy] = React.useState(null);
  const [target, setTarget] = React.useState(``);
  const [busy, setBusy] = React.useState(false);
  const load = async () => {
    setBusy(true);
    try {
      setLegacy(await readLegacy());
    } catch (e) {
      say(`⚠️ ${errorText(e)}`, `error`);
    }
    setBusy(false);
  };
  const run = async () => {
    const c = centers.find((x) => x.cid === target);
    if (!c || !legacy) return;
    if (!(await confirmDialog(`نقل ${legacy.students.length} طالبة و${legacy.achievements.length} إنجازاً والإعدادات والأرشيف إلى «${c.name}»؟\nإعدادات المركز الحالية ستُستبدل.`, { okText: `نقل البيانات`, danger: false })))
      return;
    setBusy(true);
    try {
      await dbUpdate(legacyToUpdates(target, legacy));
      await alertDialog(`✅ تم نقل البيانات إلى «${c.name}».\nافتحي المركز وتأكدي منها، ثم احذفي النسخة القديمة من هنا.`, { title: `تم الترحيل` });
    } catch (e) {
      say(`⚠️ ${errorText(e)}`, `error`);
    }
    setBusy(false);
  };
  const wipe = async () => {
    if (!(await confirmDialog(`حذف بيانات النسخة القديمة (data / settings / seasons) نهائياً؟\nتأكدي أولاً أن الترحيل تم بنجاح.`, { okText: `حذف نهائي` }))) return;
    try {
      await dbUpdate({ data: null, settings: null, seasons: null });
      setLegacy(null);
      say(`🗑️ تم حذف النسخة القديمة`);
    } catch (e) {
      say(`⚠️ ${errorText(e)}`, `error`);
    }
  };
  const empty = legacy && !legacy.students.length && !legacy.settings;
  return (
    <div style={{ ...card, marginTop: 28, background: THEME.subtleBg }}>
      <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 6 }}>{`🗂️ ترحيل بيانات النسخة القديمة`}</div>
      <div style={{ fontSize: 12.5, color: THEME.textMid, lineHeight: 1.8, marginBottom: 12 }}>
        {`ينقل الطالبات والإنجازات والإعدادات والأرشيف من النسخة الأولى (مركز واحد) إلى مركز تختارينه.`}
      </div>
      {!legacy ? (
        <Btn variant={`ghost`} onClick={load} disabled={busy}>{busy ? `...` : `فحص البيانات القديمة`}</Btn>
      ) : empty ? (
        <div style={{ fontSize: 13, color: THEME.textLight }}>{`لا توجد بيانات قديمة.`}</div>
      ) : (
        <div>
          <div style={{ fontSize: 13, marginBottom: 10 }}>
            {`وُجدت: ${legacy.students.length} طالبة · ${legacy.achievements.length} إنجاز · ${Object.keys(legacy.seasons).length} دورة مؤرشفة${legacy.settings?.centerName ? ` · «${legacy.settings.centerName}»` : ``}`}
          </div>
          <div style={{ display: `flex`, gap: 8, flexWrap: `wrap`, alignItems: `center` }}>
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              style={{ padding: `8px 10px`, borderRadius: 10, border: `1.5px solid ${THEME.borderCol}`, fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`, fontSize: 13, minWidth: 200 }}
            >
              <option value={``}>{`— اختاري المركز —`}</option>
              {centers.map((c) => (
                <option key={c.cid} value={c.cid}>{c.name}</option>
              ))}
            </select>
            <Btn onClick={run} disabled={!target || busy}>{busy ? `جاري النقل...` : `نقل البيانات`}</Btn>
            <Btn variant={`danger`} onClick={wipe}>{`حذف النسخة القديمة`}</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
