import * as React from "react";
import { AVATARS, THEME } from "./constants";
import { Btn, Modal } from "./primitives";

export function ImportModal({ open, onClose, onImport }) {
  let [r, setR] = React.useState(``);
  let [a, setA] = React.useState(null);
  let [s, setS] = React.useState(``);
  let [u, setU] = React.useState(`file`);
  let [f, setF] = React.useState({});
  let [m, setM] = React.useState(1);
  let gRef = React.useRef();
  let _ = () => {
    setR(``);
    setA(null);
    setS(``);
    setF({});
    setM(1);
  };
  function v(e) {
    if (e.halaqat && e.students) {
      let t = {};
      e.halaqat.forEach((e) => {
        t[e.id] = e.name;
      });
      let n = [];
      e.students.forEach((e, r) => {
        if (!e.name || e.name.trim() === ``) {
          return;
        }
        let i = e.halaqat?.map((e) => e.hid).filter(Boolean) || [];
        let group = (i.length > 0 && t[i[0]]) || `غير محددة`;
        n.push({
          id: Date.now().toString() + r + Math.random(),
          name: e.name.trim(),
          group,
          avatar: AVATARS[n.length % AVATARS.length],
          stars: 0,
          hifzPct: 0,
        });
      });
      if (!n.length) {
        throw Error(`لم يُعثر على طالبات`);
      }
      return n;
    }
    let t = Array.isArray(e) ? e : null;
    if (!t) {
      for (let n of Object.keys(e)) {
        if (Array.isArray(e[n]) && e[n].length) {
          t = e[n];
          break;
        }
      }
    }
    if (!t?.length) {
      throw Error(`لم يُعثر على طالبات`);
    }
    let n = [`name`, `الاسم`, `اسم الطالبة`, `اسم`, `student_name`, `studentName`, `fullName`, `full_name`];
    let r = [`group`, `الحلقة`, `حلقة`, `الفصل`, `class`, `section`, `halaqah`, `المجموعة`];
    let i = Object.keys(t[0] || {});
    let a = n.find((e) => i.some((t) => t.toLowerCase() === e.toLowerCase())) || i[0];
    let o = r.find((e) => i.some((t) => t.toLowerCase() === e.toLowerCase()));
    return t
      .map((e, t) => ({
        id: Date.now().toString() + t,
        name: (a ? String(e[a] || ``).trim() : ``) || `طالبة ${t + 1}`,
        group: (o ? String(e[o] || ``).trim() : ``) || `غير محددة`,
        avatar: AVATARS[t % AVATARS.length],
        stars: 0,
        hifzPct: 0,
      }))
      .filter((e) => e.name && e.name !== `undefined`);
  }
  let y = (e) => {
    setS(``);
    try {
      let t = v(JSON.parse(e));
      if (!t.length) {
        throw Error(`لا بيانات`);
      }
      setA(t);
      let n = [...new Set(t.map((e) => e.group))];
      let r = {};
      n.forEach((e) => {
        r[e] = true;
      });
      setF(r);
      setM(2);
    } catch (error) {
      setS(error.message || `خطأ في تحليل الملف`);
      setA(null);
    }
  };
  let b = (e) => {
    let t = e.target.files[0];
    if (!t) {
      return;
    }
    if (!t.name.endsWith(`.json`) && t.type !== `application/json`) {
      setS(`يُقبل ملف JSON فقط`);
      return;
    }
    let fileReader = new FileReader();
    fileReader.onload = (e) => {
      setR(e.target.result);
      y(e.target.result);
    };
    fileReader.onerror = () => setS(`فشل في قراءة الملف — حاولي مرة أخرى`);
    fileReader.readAsText(t);
  };
  let x = a ? [...new Set(a.map((e) => e.group))] : [];
  let ee = x.filter((e) => f[e]);
  let S = a ? a.filter((e) => f[e.group]) : [];
  return (
    <Modal
      open={open}
      onClose={() => {
        _();
        onClose();
      }}
      title={`📥 استيراد الطالبات`}
      wide
    >
      {m === 1 && (
        <>
          <div
            style={{
              display: `flex`,
              gap: 6,
              marginBottom: 16,
            }}
          >
            {[
              [`file`, `📂 رفع ملف`],
              [`paste`, `📋 لصق JSON`],
            ].map(([e, t]) => (
              <button
                key={e}
                onClick={() => setU(e)}
                style={{
                  flex: 1,
                  padding: `9px`,
                  borderRadius: 9,
                  border: `2px solid ${u === e ? THEME.green : THEME.borderCol}`,
                  background: u === e ? THEME.greenPale : THEME.subtleBg,
                  fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: `pointer`,
                  color: u === e ? THEME.green : THEME.textMid,
                }}
              >
                {t}
              </button>
            ))}
          </div>
          {u === `file` ? (
            <div
              style={{
                marginBottom: 14,
                textAlign: `center`,
              }}
            >
              <input
                ref={gRef}
                type={`file`}
                accept={`.json,application/json`}
                onChange={b}
                style={{
                  display: `none`,
                }}
              />
              <div
                onClick={() => gRef.current.click()}
                style={{
                  border: `2px dashed ${THEME.borderCol}`,
                  borderRadius: 13,
                  padding: `36px 20px`,
                  cursor: `pointer`,
                  background: THEME.subtleBg,
                }}
              >
                <div
                  style={{
                    fontSize: 36,
                    marginBottom: 9,
                  }}
                >{`📂`}</div>
                <div
                  style={{
                    fontWeight: 700,
                    color: THEME.textMid,
                    marginBottom: 4,
                  }}
                >{`اضغط لاختيار ملف JSON`}</div>
                <div
                  style={{
                    fontSize: 12,
                    color: THEME.textLight,
                  }}
                >{`ملفات .json فقط`}</div>
              </div>
            </div>
          ) : (
            <div
              style={{
                marginBottom: 14,
              }}
            >
              <textarea
                value={r}
                onChange={(e) => setR(e.target.value)}
                placeholder={`[
  {"الاسم":"فاطمة","الحلقة":"حلقة الصباح"},
  ...
]`}
                style={{
                  width: `100%`,
                  minHeight: 120,
                  padding: `11px 13px`,
                  border: `1.5px solid ${THEME.borderCol}`,
                  borderRadius: 10,
                  fontFamily: `monospace`,
                  fontSize: 12,
                  color: THEME.textDark,
                  background: THEME.subtleBg,
                  outline: `none`,
                  boxSizing: `border-box`,
                  resize: `vertical`,
                  direction: `ltr`,
                }}
              />
              <Btn
                variant={`green`}
                onClick={() => {
                  if (r.trim()) {
                    y(r);
                  }
                }}
                style={{
                  width: `100%`,
                  justifyContent: `center`,
                  marginTop: 8,
                }}
              >{`تحليل البيانات`}</Btn>
            </div>
          )}
          <div
            style={{
              background: `#FFFBEB`,
              border: `1px solid #FDE68A`,
              borderRadius: 9,
              padding: `8px 12px`,
              fontSize: 12,
              color: `#92400E`,
            }}
          >{`💡 يتعرف تلقائياً على صيغة تطبيق الرسوم وربط الطالبات بحلقاتهن`}</div>
          {s && (
            <div
              style={{
                background: `#FEF2F2`,
                border: `1px solid #FECACA`,
                borderRadius: 9,
                padding: `9px 12px`,
                fontSize: 13,
                color: THEME.danger,
                marginTop: 10,
              }}
            >
              {`❌ `}
              {s}
            </div>
          )}
          <div
            style={{
              display: `flex`,
              gap: 10,
              marginTop: 14,
            }}
          >
            <Btn
              variant={`ghost`}
              onClick={() => {
                _();
                onClose();
              }}
              style={{
                flex: 1,
              }}
            >{`إلغاء`}</Btn>
          </div>
        </>
      )}
      {m === 2 && a && (
        <>
          <div
            style={{
              background: THEME.greenPale,
              border: `1px solid ${THEME.greenLight}`,
              borderRadius: 10,
              padding: `11px 14px`,
              marginBottom: 16,
              fontSize: 13,
              color: THEME.green,
              fontWeight: 600,
            }}
          >
            {`✅ تم تحليل `}
            {a.length}
            {` طالبة في `}
            {x.length}
            {` حلقة — اختاري الحلقات المطلوبة`}
          </div>
          <div
            style={{
              display: `flex`,
              alignItems: `center`,
              justifyContent: `space-between`,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: THEME.textDark,
              }}
            >
              {`الحلقات (`}
              {x.length}
              {`)`}
            </div>
            <button
              onClick={() => {
                let e = x.every((e) => f[e]);
                let t = {};
                x.forEach((n) => {
                  t[n] = !e;
                });
                setF(t);
              }}
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: THEME.primary,
                background: `none`,
                border: `none`,
                cursor: `pointer`,
              }}
            >
              {x.every((e) => f[e]) ? `❌ إلغاء الكل` : `✅ تحديد الكل`}
            </button>
          </div>
          <div
            style={{
              display: `flex`,
              flexDirection: `column`,
              gap: 8,
              marginBottom: 16,
              maxHeight: 280,
              overflowY: `auto`,
            }}
          >
            {x.map((e) => {
              let length = a.filter((t) => t.group === e).length;
              let n = !!f[e];
              return (
                <div
                  key={e}
                  onClick={() =>
                    setF((t) => ({
                      ...t,
                      [e]: !t[e],
                    }))
                  }
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    padding: `11px 14px`,
                    borderRadius: 12,
                    border: `2px solid ${n ? THEME.green : THEME.borderCol}`,
                    background: n ? THEME.greenPale : THEME.subtleBg,
                    cursor: `pointer`,
                    transition: `all 0.15s`,
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      border: `2px solid ${n ? THEME.green : THEME.borderCol}`,
                      background: n ? THEME.green : `transparent`,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                      flexShrink: 0,
                    }}
                  >
                    {n && (
                      <span
                        style={{
                          color: `#fff`,
                          fontSize: 13,
                          fontWeight: 900,
                        }}
                      >{`✓`}</span>
                    )}
                  </div>
                  <div
                    style={{
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        color: THEME.textDark,
                      }}
                    >
                      {e}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: THEME.textLight,
                      fontWeight: 600,
                    }}
                  >
                    {length}
                    {` طالبة`}
                  </div>
                </div>
              );
            })}
          </div>
          <div
            style={{
              background: THEME.subtleBg,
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
                color: THEME.textMid,
              }}
            >{`سيتم استيراد`}</span>
            <span
              style={{
                fontSize: 15,
                fontWeight: 900,
                color: THEME.green,
              }}
            >
              {S.length}
              {` طالبة من `}
              {ee.length}
              {` حلقة`}
            </span>
          </div>
          <div
            style={{
              display: `flex`,
              gap: 10,
            }}
          >
            <Btn
              variant={`ghost`}
              onClick={() => setM(1)}
              style={{
                flex: 1,
              }}
            >{`← رجوع`}</Btn>
            <Btn
              variant={`green`}
              disabled={!S.length}
              onClick={() => {
                if (S.length) {
                  onImport(S);
                  _();
                  onClose();
                }
              }}
              style={{
                flex: 2,
                justifyContent: `center`,
              }}
            >
              {`📥 استيراد (`}
              {S.length}
              {` طالبة)`}
            </Btn>
          </div>
        </>
      )}
    </Modal>
  );
}
