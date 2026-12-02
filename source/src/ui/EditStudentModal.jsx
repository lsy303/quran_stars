import * as React from "react";
import { AVATARS, THEME } from "./constants";
import { Btn, Input, Modal } from "./primitives";

export function EditStudentModal({ open, onClose, student, onSave, existingGroups }) {
  let [a, setA] = React.useState(``);
  let [s, setS] = React.useState(``);
  let [u, setU] = React.useState(AVATARS[0]);
  React.useEffect(() => {
    if (open && student) {
      setA(student.name);
      setS(student.group);
      setU(student.avatar);
    }
  }, [open, student]);
  return (
    <Modal open={open} onClose={onClose} title={`✏️ تعديل بيانات الطالبة`}>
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
        >{`الاسم`}</label>
        <Input value={a} onChange={(e) => setA(e.target.value)} placeholder={`الاسم الكامل`} />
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
            marginBottom: 8,
          }}
        >
          {existingGroups.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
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
              onClick={() => setU(e)}
              style={{
                width: 37,
                height: 37,
                borderRadius: 9,
                border: `2px solid ${e === u ? THEME.gold : THEME.borderCol}`,
                background: e === u ? `#FFFBEB` : THEME.subtleBg,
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
            if (a.trim()) {
              onSave({
                ...student,
                name: a.trim(),
                group: s.trim() || student.group,
                avatar: u,
              });
              onClose();
            }
          }}
          disabled={!a.trim()}
          style={{
            flex: 2,
            justifyContent: `center`,
          }}
        >{`✅ حفظ التعديل`}</Btn>
      </div>
    </Modal>
  );
}
