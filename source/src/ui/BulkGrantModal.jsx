import * as React from "react";
import { THEME, grantedToday } from "./constants";
import { Btn, Input, Modal } from "./primitives";

export function BulkGrantModal({ open, onClose, group, students, categories, onSave, achievements }) {
  let [s, setS] = React.useState({});
  let [u, setU] = React.useState({});
  let [f, setF] = React.useState(``);
  let [m, setM] = React.useState(new Set());
  let g = students.filter((e) => e.group === group);
  React.useEffect(() => {
    if (open) {
      setS({});
      setU({});
      setF(``);
      setM(new Set(g.filter((e) => !grantedToday(achievements, e.id)).map((e) => e.id)));
    }
  }, [open, group]);
  let _ = (e) => {
    setS((t) => {
      let n = !t[e.id];
      if (n) {
        setU((t) => ({
          ...t,
          [e.id]: e.min ?? e.pts,
        }));
      }
      return {
        ...t,
        [e.id]: n,
      };
    });
  };
  let v = (e, t, pts, min) => {
    setU((i) => ({
      ...i,
      [e]: Math.min(pts, Math.max(min || 0, (i[e] || 0) + t)),
    }));
  };
  let y = (e) => {
    if (!grantedToday(achievements, e)) {
      setM((t) => {
        let n = new Set(t);
        if (n.has(e)) {
          n.delete(e);
        } else {
          n.add(e);
        }
        return n;
      });
    }
  };
  let b = g.filter((e) => !grantedToday(achievements, e.id));
  let x = () => {
    setM(m.size === b.length ? new Set() : new Set(b.map((e) => e.id)));
  };
  let ee = categories.filter((e) => s[e.id]);
  let S = ee.reduce((acc, item) => acc + (u[item.id] ?? item.pts ?? 0), 0);
  let note = f || ee.map((e) => e.label).join(` + `);
  if (open) {
    return (
      <Modal open={open} onClose={onClose} title={`⭐ منح جماعي — ${group}`} wide>
        <div
          style={{
            background: THEME.greenPale,
            border: `1px solid ${THEME.greenLight}`,
            borderRadius: 10,
            padding: `10px 14px`,
            marginBottom: 16,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `space-between`,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: THEME.green,
            }}
          >
            {`👥 `}
            {group}
          </span>
          <span
            style={{
              fontSize: 12,
              color: THEME.textMid,
            }}
          >
            {g.length}
            {` طالبة`}
          </span>
        </div>
        <div
          style={{
            marginBottom: 16,
          }}
        >
          <div
            style={{
              display: `flex`,
              alignItems: `center`,
              justifyContent: `space-between`,
              marginBottom: 8,
            }}
          >
            <label
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: THEME.textMid,
              }}
            >
              {`الطالبات `}
              <span
                style={{
                  color: THEME.textLight,
                  fontWeight: 400,
                }}
              >
                {`(`}
                {m.size}
                {` مختارة)`}
              </span>
            </label>
            <button
              onClick={x}
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: THEME.primary,
                background: `none`,
                border: `none`,
                cursor: `pointer`,
              }}
            >
              {m.size === b.length ? `❌ إلغاء الكل` : `✅ تحديد الكل`}
            </button>
          </div>
          <div
            style={{
              display: `flex`,
              flexWrap: `wrap`,
              gap: 6,
              maxHeight: 130,
              overflowY: `auto`,
              padding: 8,
              background: THEME.subtleBg,
              borderRadius: 10,
              border: `1px solid ${THEME.borderCol}`,
            }}
          >
            {g.map((e) => {
              let t = m.has(e.id);
              let disabled = grantedToday(achievements, e.id);
              return (
                <button
                  key={e.id}
                  onClick={() => y(e.id)}
                  disabled={disabled}
                  style={{
                    padding: `5px 11px`,
                    borderRadius: 20,
                    border: `2px solid ${disabled ? THEME.borderCol : t ? THEME.green : THEME.borderCol}`,
                    background: disabled ? `var(--subtle)` : t ? THEME.greenPale : THEME.cardBg,
                    fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                    fontSize: 12,
                    fontWeight: 600,
                    color: disabled ? THEME.textLight : t ? THEME.green : THEME.textMid,
                    cursor: disabled ? `not-allowed` : `pointer`,
                    opacity: disabled ? 0.6 : 1,
                    display: `flex`,
                    alignItems: `center`,
                    gap: 5,
                    transition: `all 0.15s`,
                  }}
                >
                  <span>{e.avatar}</span>
                  <span>{e.name.split(` `)[0]}</span>
                  {disabled ? (
                    <span
                      style={{
                        fontSize: 10,
                      }}
                    >{`✅ اليوم`}</span>
                  ) : (
                    t && (
                      <span
                        style={{
                          fontSize: 10,
                        }}
                      >{`✓`}</span>
                    )
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <div
          style={{
            marginBottom: 14,
          }}
        >
          <label
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: THEME.textMid,
              display: `block`,
              marginBottom: 8,
            }}
          >{`المعايير`}</label>
          <div
            style={{
              display: `flex`,
              flexDirection: `column`,
              gap: 7,
            }}
          >
            {categories.map((e) => {
              let t = !!s[e.id];
              let n = u[e.id] ?? e.pts ?? 0;
              return (
                <div
                  key={e.id}
                  style={{
                    borderRadius: 10,
                    border: `2px solid ${t ? THEME.green : THEME.borderCol}`,
                    background: t ? THEME.greenPale : THEME.subtleBg,
                    overflow: `hidden`,
                    transition: `all 0.15s`,
                  }}
                >
                  <button
                    onClick={() => _(e)}
                    style={{
                      width: `100%`,
                      padding: `9px 12px`,
                      border: `none`,
                      background: `transparent`,
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: `pointer`,
                      color: t ? THEME.green : THEME.textMid,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `space-between`,
                      fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                    }}
                  >
                    <span>
                      {e.icon}
                      {` `}
                      {e.label}
                    </span>
                    <span
                      style={{
                        background: t ? THEME.green : THEME.borderCol,
                        color: t ? `#fff` : THEME.textLight,
                        borderRadius: 20,
                        padding: `2px 9px`,
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {t ? `${n}⭐` : e.min ? `${e.min}–${e.pts}⭐` : `حتى ${e.pts}⭐`}
                    </span>
                  </button>
                  {t && (
                    <div
                      style={{
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`,
                        gap: 12,
                        padding: `6px 12px 10px`,
                        borderTop: `1px solid ${THEME.greenLight}`,
                      }}
                    >
                      <button
                        onClick={() => v(e.id, -1, e.pts, e.min)}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          border: `1px solid ${THEME.borderCol}`,
                          background: THEME.cardBg,
                          fontSize: 16,
                          fontWeight: 900,
                          color: THEME.textMid,
                          cursor: `pointer`,
                        }}
                      >{`−`}</button>
                      <span
                        style={{
                          minWidth: 44,
                          textAlign: `center`,
                          fontSize: 17,
                          fontWeight: 900,
                          color: THEME.gold,
                        }}
                      >
                        {n}
                        {`⭐`}
                      </span>
                      <button
                        onClick={() => v(e.id, 1, e.pts, e.min)}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          border: `1px solid ${THEME.borderCol}`,
                          background: THEME.cardBg,
                          fontSize: 16,
                          fontWeight: 900,
                          color: THEME.textMid,
                          cursor: `pointer`,
                        }}
                      >{`+`}</button>
                      <span
                        style={{
                          fontSize: 11,
                          color: THEME.textLight,
                        }}
                      >
                        {e.min ? `(بين ${e.min} و${e.pts}⭐)` : `(حد ${e.pts}⭐)`}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div
          style={{
            marginBottom: 14,
          }}
        >
          <label
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: THEME.textMid,
              display: `block`,
              marginBottom: 7,
            }}
          >{`ملاحظة (اختياري)`}</label>
          <Input
            value={f}
            onChange={(e) => setF(e.target.value)}
            placeholder={`كلمة تشجيعية للحلقة...`}
          />
        </div>
        <div
          style={{
            background: S > 0 && m.size > 0 ? THEME.goldPale : THEME.subtleBg,
            border: `1.5px solid ${S > 0 && m.size > 0 ? THEME.gold : THEME.borderCol}`,
            borderRadius: 12,
            padding: `11px 16px`,
            marginBottom: 16,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `space-between`,
            transition: `all 0.2s`,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: THEME.textMid,
            }}
          >
            {S > 0 && m.size > 0
              ? `${m.size} طالبة × ${S} نجمة = ${m.size * S} نجمة إجمالاً`
              : `اختاري معياراً وطالبات`}
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              color: S > 0 && m.size > 0 ? THEME.gold : THEME.textLight,
            }}
          >
            {S > 0 && m.size > 0 ? `${m.size * S} ⭐` : `—`}
          </div>
        </div>
        <div
          style={{
            display: `flex`,
            gap: 10,
          }}
        >
          <Btn
            variant={`ghost`}
            onClick={onClose}
            style={{
              flex: 1,
            }}
          >{`إلغاء`}</Btn>
          <Btn
            variant={`gold`}
            onClick={() => {
              let e = [...m].filter((e) => !grantedToday(achievements, e));
              if (!e.length || S === 0) {
                return;
              }
              let n = Date.now();
              let r = [];
              e.forEach((studentId) => {
                let t = g.find((t) => t.id === studentId);
                if (t) {
                  ee.forEach((i) => {
                    r.push({
                      studentId,
                      studentName: t.name,
                      avatar: t.avatar,
                      stars: u[i.id] ?? i.pts,
                      category: i.id,
                      note,
                      time: n,
                    });
                  });
                }
              });
              onSave(r);
              onClose();
            }}
            disabled={!m.size || S === 0}
            style={{
              flex: 2,
              justifyContent: `center`,
            }}
          >
            {`⭐ منح للحلقة (`}
            {m.size}
            {` طالبة)`}
          </Btn>
        </div>
      </Modal>
    );
  }
  return null;
}
