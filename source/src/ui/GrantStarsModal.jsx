import * as React from "react";
import { THEME, grantedToday } from "./constants";
import { Btn, Input, Modal } from "./primitives";

export function GrantStarsModal({ open, onClose, students, preSelected, onSave, categories, achievements }) {
  let [s, setS] = React.useState(``);
  let [u, setU] = React.useState({});
  let [f, setF] = React.useState({});
  let [m, setM] = React.useState(``);
  React.useEffect(() => {
    if (open) {
      setS(preSelected?.id || ``);
      setU({});
      setF({});
      setM(``);
    }
  }, [preSelected, open]);
  let g = (e) => {
    setU((t) => {
      let n = !t[e.id];
      if (n) {
        setF((t) => ({
          ...t,
          [e.id]: e.min ?? e.pts ?? 1,
        }));
      }
      return {
        ...t,
        [e.id]: n,
      };
    });
  };
  let _ = (e, t, pts, min) => {
    setF((i) => ({
      ...i,
      [e]: Math.min(pts, Math.max(min || 0, (i[e] || 0) + t)),
    }));
  };
  let v = categories.filter((e) => u[e.id]);
  let stars = v.reduce((acc, item) => acc + (f[item.id] ?? item.pts ?? 0), 0);
  let b = v.map((e) => `${e.label} (${f[e.id] ?? e.pts}⭐)`).join(` + `);
  let x = students.find((e) => e.id === s);
  let ee = x ? grantedToday(achievements, x.id) : false;
  let S = () => {
    if (!(!s || stars === 0 || !x || ee)) {
      onSave({
        studentId: s,
        stars,
        category: `multi`,
        note: m || v.map((e) => e.label).join(` + `),
        avatar: x.avatar,
        studentName: x.name,
        time: Date.now(),
      });
      setM(``);
      setU({});
      setF({});
      onClose();
    }
  };
  return (
    <Modal open={open} onClose={onClose} title={`⭐ منح نجوم`}>
      {preSelected ? (
        <div
          style={{
            display: `flex`,
            alignItems: `center`,
            gap: 12,
            padding: `11px 14px`,
            background: THEME.greenPale,
            borderRadius: 11,
            marginBottom: 13,
            border: `1.5px solid ${THEME.greenLight}`,
          }}
        >
          <span
            style={{
              fontSize: 22,
            }}
          >
            {x?.avatar}
          </span>
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 14,
                color: THEME.textDark,
              }}
            >
              {x?.name}
            </div>
            <div
              style={{
                fontSize: 11,
                color: THEME.textMid,
              }}
            >
              {x?.group}
              {` — ⭐ `}
              {x?.stars}
              {` نجمة`}
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            marginBottom: 13,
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
          >{`الطالبة`}</label>
          <select
            value={s}
            onChange={(e) => setS(e.target.value)}
            style={{
              width: `100%`,
              padding: `10px 13px`,
              border: `1.5px solid ${THEME.borderCol}`,
              borderRadius: 10,
              fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
              fontSize: 13,
              color: THEME.textDark,
              background: THEME.subtleBg,
              outline: `none`,
            }}
          >
            <option value={``}>{`— اختر طالبة —`}</option>
            {[...students]
              .sort((e, t) => e.name.localeCompare(t.name, `ar`))
              .map((e) => (
                <option key={e.id} value={e.id}>
                  {e.avatar}
                  {` `}
                  {e.name}
                  {` — `}
                  {e.group}
                  {grantedToday(achievements, e.id) ? ` ✅ (أُعطيت اليوم)` : ``}
                </option>
              ))}
          </select>
        </div>
      )}
      {ee && (
        <div
          style={{
            background: `#FEF2F2`,
            border: `1.5px solid #FECACA`,
            borderRadius: 11,
            padding: `11px 14px`,
            marginBottom: 13,
            display: `flex`,
            alignItems: `center`,
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 18,
            }}
          >{`⚠️`}</span>
          <div
            style={{
              fontSize: 12.5,
              color: THEME.danger,
              fontWeight: 700,
            }}
          >
            {`تم منح النجوم لـ `}
            {x?.name}
            {` اليوم بالفعل — لا يمكن المنح إلا مرة واحدة يومياً`}
          </div>
        </div>
      )}
      <div
        style={{
          marginBottom: 13,
          opacity: ee ? 0.45 : 1,
          pointerEvents: ee ? `none` : `auto`,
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
        >
          {`المعايير `}
          <span
            style={{
              color: THEME.textLight,
              fontWeight: 400,
              fontSize: 11,
            }}
          >{`(اختاري واحد أو أكثر)`}</span>
        </label>
        <div
          style={{
            display: `flex`,
            flexDirection: `column`,
            gap: 7,
          }}
        >
          {categories.map((e) => {
            let t = !!u[e.id];
            let n = f[e.id] ?? e.pts ?? 0;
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
                  onClick={() => g(e)}
                  style={{
                    width: `100%`,
                    padding: `10px 12px`,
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
                      gap: 14,
                      padding: `8px 12px 12px`,
                      borderTop: `1px solid ${THEME.greenLight}`,
                    }}
                  >
                    <button
                      onClick={() => _(e.id, -1, e.pts, e.min)}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        border: `1.5px solid ${THEME.borderCol}`,
                        background: THEME.cardBg,
                        fontSize: 18,
                        fontWeight: 900,
                        color: THEME.textMid,
                        cursor: `pointer`,
                      }}
                    >{`−`}</button>
                    <div
                      style={{
                        minWidth: 50,
                        textAlign: `center`,
                        fontSize: 18,
                        fontWeight: 900,
                        color: THEME.gold,
                      }}
                    >
                      {n}
                      {` ⭐`}
                    </div>
                    <button
                      onClick={() => _(e.id, 1, e.pts, e.min)}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        border: `1.5px solid ${THEME.borderCol}`,
                        background: THEME.cardBg,
                        fontSize: 18,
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
                      {e.min ? `(بين ${e.min} و${e.pts}⭐)` : `(الحد: ${e.pts}⭐)`}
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
          background: stars > 0 ? THEME.goldPale : THEME.subtleBg,
          border: `1.5px solid ${stars > 0 ? THEME.gold : THEME.borderCol}`,
          borderRadius: 12,
          padding: `12px 16px`,
          marginBottom: 13,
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
            flex: 1,
            marginLeft: 8,
          }}
        >
          {stars > 0 ? b : `لم تُختر معايير بعد`}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 900,
            color: stars > 0 ? THEME.gold : THEME.textLight,
            flexShrink: 0,
          }}
        >
          {stars > 0 ? `${stars} ⭐` : `—`}
        </div>
      </div>
      <div
        style={{
          marginBottom: 17,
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
        <Input value={m} onChange={(e) => setM(e.target.value)} placeholder={`كلمة تشجيعية...`} />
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
          onClick={S}
          disabled={!s || stars === 0 || ee}
          style={{
            flex: 2,
            justifyContent: `center`,
          }}
        >
          {`⭐ منح `}
          {stars > 0 ? `(${stars} نجوم)` : ``}
        </Btn>
      </div>
    </Modal>
  );
}
