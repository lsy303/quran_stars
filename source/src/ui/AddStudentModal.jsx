import * as React from "react";
import { AVATARS, THEME } from "./constants";
import { Btn, Input, Modal } from "./primitives";

export function AddStudentModal({ open, onClose, onSave, existingGroups, allowNewGroup = true }) {
  let [i, setI] = React.useState(``);
  let [o, setO] = React.useState(``);
  let [c, setC] = React.useState(AVATARS[0]);
  let [d, setD] = React.useState(`existing`);
  React.useEffect(() => {
    if (open) {
      setI(``);
      setO(``);
      setC(AVATARS[0]);
      setD(existingGroups.length > 0 || !allowNewGroup ? `existing` : `new`);
    }
  }, [open, existingGroups.length]);
  return (
    <Modal open={open} onClose={onClose} title={`🌸 إضافة طالبة جديدة`}>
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
        >{`اسم الطالبة`}</label>
        <Input value={i} onChange={(e) => setI(e.target.value)} placeholder={`الاسم الكامل`} />
      </div>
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
        >{`الحلقة`}</label>
        {allowNewGroup && existingGroups.length > 0 && (
          <div
            style={{
              display: `flex`,
              gap: 5,
              marginBottom: 7,
            }}
          >
            {[`existing`, `new`].map((e) => (
              <button
                key={e}
                onClick={() => {
                  setD(e);
                  setO(``);
                }}
                style={{
                  flex: 1,
                  padding: `7px`,
                  borderRadius: 8,
                  border: `1.5px solid ${d === e ? THEME.green : THEME.borderCol}`,
                  background: d === e ? THEME.greenPale : THEME.subtleBg,
                  fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                  fontWeight: 600,
                  fontSize: 12,
                  cursor: `pointer`,
                  color: d === e ? THEME.green : THEME.textMid,
                }}
              >
                {e === `existing` ? `موجودة` : `جديدة`}
              </button>
            ))}
          </div>
        )}
        {(d === `existing` && existingGroups.length > 0) || !allowNewGroup ? (
          <select
            value={o}
            onChange={(e) => setO(e.target.value)}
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
            <option value={``}>{`— اختر —`}</option>
            {existingGroups.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        ) : (
          <Input value={o} onChange={(e) => setO(e.target.value)} placeholder={`مثال: حلقة الصباح أ`} />
        )}
      </div>
      <div
        style={{
          marginBottom: 18,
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
        >{`الرمز`}</label>
        <div
          style={{
            display: `flex`,
            flexWrap: `wrap`,
            gap: 5,
          }}
        >
          {AVATARS.map((e) => (
            <button
              key={e}
              onClick={() => setC(e)}
              style={{
                width: 37,
                height: 37,
                borderRadius: 9,
                border: `2px solid ${e === c ? THEME.gold : THEME.borderCol}`,
                background: e === c ? `#FFFBEB` : THEME.subtleBg,
                fontSize: 17,
                cursor: `pointer`,
              }}
            >
              {e}
            </button>
          ))}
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
          variant={`green`}
          onClick={() => {
            if (!(!i.trim() || !o.trim())) {
              onSave({
                id: Date.now().toString(),
                name: i.trim(),
                group: o.trim(),
                avatar: c,
                stars: 0,
                hifzPct: 0,
              });
              onClose();
            }
          }}
          disabled={!i.trim() || !o.trim()}
          style={{
            flex: 2,
            justifyContent: `center`,
          }}
        >{`✅ إضافة`}</Btn>
      </div>
    </Modal>
  );
}
