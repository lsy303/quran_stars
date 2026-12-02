import * as React from "react";
import { THEME } from "./constants";
import { Btn, Input, Modal } from "./primitives";

export function CloseSeasonModal({ open, onClose, onConfirm, studentsCount }) {
  let [i, setI] = React.useState(``);
  React.useEffect(() => {
    if (open) {
      setI(``);
    }
  }, [open]);
  return (
    <Modal open={open} onClose={onClose} title={`🗃️ إغلاق الدورة الحالية`}>
      <div
        style={{
          background: `#FFFBEB`,
          border: `1px solid #FDE68A`,
          borderRadius: 10,
          padding: `12px 14px`,
          marginBottom: 18,
          fontSize: 12,
          color: `#92400E`,
        }}
      >
        {`✅ سيتم حفظ نسخة أرشيفية من نجوم `}
        <strong>{studentsCount}</strong>
        {` طالبة ثم تصفير جميع النجوم والإنجازات`}
      </div>
      <div
        style={{
          marginBottom: 16,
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
        >{`اسم الدورة`}</label>
        <Input
          value={i}
          onChange={(e) => setI(e.target.value)}
          placeholder={`مثال: رمضان 1446 / الفصل الأول / الأسبوع الأول`}
        />
        <div
          style={{
            fontSize: 11,
            color: THEME.textLight,
            marginTop: 5,
          }}
        >{`اختاري اسماً واضحاً يساعد على التعرف على الدورة لاحقاً`}</div>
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
            if (i.trim()) {
              onConfirm(i.trim());
              onClose();
            }
          }}
          disabled={!i.trim()}
          style={{
            flex: 2,
            justifyContent: `center`,
          }}
        >{`🗃️ تأكيد الإغلاق والأرشفة`}</Btn>
      </div>
    </Modal>
  );
}
