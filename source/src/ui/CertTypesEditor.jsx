import * as React from "react";
import { THEME, DEFAULT_CERT_TYPES } from "./constants";
import { Btn, Input } from "./primitives";
import { confirmDialog } from "./dialogs";

const ICONS = [`✨`, `🏆`, `📖`, `🎓`, `🌟`, `🥇`, `💎`, `🎖️`, `👑`, `🌸`, `🌙`, `📜`, `🤲`, `💚`];

// إدارة أنواع الشهادات (للمديرة): الاسم، الأيقونة، والسبب الافتراضي
export function CertTypesEditor({ settings, setSettings }) {
  const types = settings.certTypes?.length ? settings.certTypes : DEFAULT_CERT_TYPES;
  const update = (next) => setSettings((s) => ({ ...s, certTypes: next }));
  const patch = (i, p) => update(types.map((t, k) => (k === i ? { ...t, ...p } : t)));
  const label = { fontSize: 12, fontWeight: 700, color: THEME.textMid, display: `block`, marginBottom: 5 };
  return (
    <div>
      <div style={{ fontSize: 12.5, color: THEME.textMid, lineHeight: 1.8, marginBottom: 14 }}>
        {`الأنواع التي تظهر للمعلمات عند إصدار شهادة من صفحة الطالبة. السبب الافتراضي يُكتب تلقائياً وتقدر المعلمة تعديله.`}
      </div>
      {types.map((t, i) => (
        <div key={t.id} style={{ background: THEME.subtleBg, border: `1px solid ${THEME.borderCol}`, borderRadius: 12, padding: 12, marginBottom: 10 }}>
          <div style={{ display: `flex`, gap: 8, alignItems: `center`, marginBottom: 8 }}>
            <select
              value={t.icon || `🎖️`}
              onChange={(e) => patch(i, { icon: e.target.value })}
              style={{ fontSize: 20, padding: `4px 6px`, borderRadius: 10, border: `1.5px solid ${THEME.borderCol}`, background: `#fff` }}
              aria-label={`الأيقونة`}
            >
              {ICONS.map((x) => (
                <option key={x} value={x}>{x}</option>
              ))}
            </select>
            <Input value={t.title} onChange={(e) => patch(i, { title: e.target.value })} placeholder={`اسم الشهادة`} maxLength={40} />
            <button
              onClick={async () => {
                if (types.length <= 1) return;
                if (await confirmDialog(`حذف نوع «${t.title}»؟ الشهادات المُصدرة سابقاً تبقى في السجل.`, { okText: `حذف` }))
                  update(types.filter((_, k) => k !== i));
              }}
              title={types.length <= 1 ? `يجب أن يبقى نوع واحد على الأقل` : `حذف`}
              style={{ border: `none`, background: `none`, cursor: types.length <= 1 ? `not-allowed` : `pointer`, fontSize: 16, opacity: types.length <= 1 ? 0.3 : 1 }}
            >{`🗑️`}</button>
          </div>
          <label style={label}>{`السبب الافتراضي`}</label>
          <textarea
            value={t.reason || ``}
            onChange={(e) => patch(i, { reason: e.target.value })}
            rows={2}
            maxLength={220}
            style={{ width: `100%`, padding: `8px 10px`, borderRadius: 10, border: `1.5px solid ${THEME.borderCol}`, fontSize: 13.5, lineHeight: 1.7, resize: `vertical`, fontFamily: `inherit` }}
          />
        </div>
      ))}
      <Btn
        variant={`ghost`}
        onClick={() => update([...types, { id: `t${Date.now().toString(36)}`, icon: `🌟`, title: `شهادة تقدير`, reason: `` }])}
        style={{ marginBottom: 18 }}
      >{`+ إضافة نوع`}</Btn>
      <label style={{ ...label, fontSize: 13 }}>{`العبارة أسفل الشهادة`}</label>
      <Input value={settings.certFooter || ``} onChange={(e) => setSettings((s) => ({ ...s, certFooter: e.target.value }))} placeholder={`«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»`} maxLength={90} />
    </div>
  );
}
