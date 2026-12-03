import { confirmDialog } from "./dialogs";
import * as React from "react";
import { THEME } from "./constants";
import { Btn, EmptyState, Input, Modal } from "./primitives";

export function StudentHistoryModal({ open, onClose, student, achievements, onDeduct, onDeleteEntry, extra }) {
  let [o, setO] = React.useState(1);
  let [c, setC] = React.useState(``);
  let [d, setD] = React.useState(false);
  React.useEffect(() => {
    if (open) {
      setD(false);
      setO(1);
      setC(``);
    }
  }, [open, student?.id]);
  if (!student) {
    return null;
  }
  let p = achievements.filter((e) => e.studentId === student.id).sort((e, t) => t.time - e.time);
  let m = (time) => {
    let t = Date.now() - time;
    if (t < 3600000) {
      return `منذ دقائق`;
    }
    if (t < 86400000) {
      return `اليوم`;
    }
    if (t < 172800000) {
      return `أمس`;
    }
    return new Date(time).toLocaleDateString(`ar-SA`);
  };
  return (
    <Modal
      open={open}
      onClose={() => {
        setD(false);
        onClose();
      }}
      title={`📋 سجل ${student.name}`}
      wide
    >
      <div
        style={{
          display: `flex`,
          alignItems: `center`,
          gap: 14,
          padding: `14px 16px`,
          background: THEME.greenPale,
          borderRadius: 12,
          marginBottom: 16,
          border: `1.5px solid ${THEME.greenLight}`,
        }}
      >
        <div
          style={{
            fontSize: 30,
          }}
        >
          {student.avatar}
        </div>
        <div
          style={{
            flex: 1,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 15,
              color: THEME.textDark,
            }}
          >
            {student.name}
          </div>
          <div
            style={{
              fontSize: 12,
              color: THEME.textMid,
            }}
          >
            {student.group}
          </div>
        </div>
        <div
          style={{
            textAlign: `center`,
          }}
        >
          <div
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: THEME.green,
            }}
          >
            {`⭐ `}
            {student.stars}
          </div>
          <div
            style={{
              fontSize: 11,
              color: THEME.textLight,
            }}
          >
            {p.length}
            {` إنجاز`}
          </div>
        </div>
      </div>
      {extra}
      <div
        style={{
          marginBottom: 16,
        }}
      >
        <button
          onClick={() => setD(!d)}
          style={{
            width: `100%`,
            padding: `10px 14px`,
            borderRadius: 10,
            border: `1.5px solid ${THEME.danger}`,
            background: d ? `#FEF2F2` : THEME.cardBg,
            fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
            fontWeight: 700,
            fontSize: 13,
            color: THEME.danger,
            cursor: `pointer`,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `space-between`,
          }}
        >
          <span>{`↩️ سحب نجوم (تصحيح خطأ)`}</span>
          <span>{d ? `▲` : `▼`}</span>
        </button>
        {d && (
          <div
            style={{
              background: `#FEF2F2`,
              border: `1px solid #FECACA`,
              borderRadius: `0 0 10px 10px`,
              padding: `14px`,
              marginTop: -1,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: `#92400E`,
                background: `#FFFBEB`,
                border: `1px solid #FDE68A`,
                borderRadius: 8,
                padding: `8px 10px`,
                marginBottom: 10,
              }}
            >{`💡 سيُحذف الإنجاز المطابق من السجل نهائياً`}</div>
            <div
              style={{
                marginBottom: 10,
              }}
            >
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: THEME.textMid,
                  display: `block`,
                  marginBottom: 6,
                }}
              >{`عدد النجوم`}</label>
              <div
                style={{
                  display: `flex`,
                  gap: 6,
                }}
              >
                {[1, 2, 3, 5].map((e) => (
                  <button
                    key={e}
                    onClick={() => setO(e)}
                    style={{
                      flex: 1,
                      padding: `8px`,
                      borderRadius: 8,
                      border: `2px solid ${o === e ? THEME.danger : `#FECACA`}`,
                      background: o === e ? `#FEF2F2` : THEME.cardBg,
                      fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                      fontWeight: 700,
                      fontSize: 13,
                      color: o === e ? THEME.danger : THEME.textMid,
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
                marginBottom: 10,
              }}
            >
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: THEME.textMid,
                  display: `block`,
                  marginBottom: 6,
                }}
              >{`سبب السحب`}</label>
              <Input
                value={c}
                onChange={(e) => setC(e.target.value)}
                placeholder={`مثال: خطأ في المنح`}
              />
            </div>
            {o > student.stars && (
              <div
                style={{
                  fontSize: 12,
                  color: THEME.danger,
                  background: `#FEF2F2`,
                  border: `1px solid #FECACA`,
                  borderRadius: 8,
                  padding: `8px 10px`,
                  marginBottom: 10,
                }}
              >
                {`⚠️ رصيد الطالبة `}
                {student.stars}
                {` نجمة فقط — لا يمكن سحب `}
                {o}
              </div>
            )}
            <Btn
              variant={`danger`}
              onClick={async () => {
                if (await confirmDialog(`هل تريدين سحب ${o} نجمة من ${student.name}؟`, { okText: `سحب` })) {
                  onDeduct(student.id, o, c || `تصحيح خطأ`);
                  setO(1);
                  setC(``);
                  setD(false);
                }
              }}
              disabled={o > student.stars}
              style={{
                width: `100%`,
                justifyContent: `center`,
              }}
            >
              {`↩️ سحب `}
              {o}
              {` نجمة`}
            </Btn>
          </div>
        )}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: THEME.textDark,
          marginBottom: 10,
        }}
      >{`سجل الإنجازات`}</div>
      {p.length ? (
        <div
          style={{
            display: `flex`,
            flexDirection: `column`,
            gap: 8,
            maxHeight: 320,
            overflowY: `auto`,
          }}
        >
          {p.map((e, t) => (
            <div
              key={t}
              style={{
                display: `flex`,
                alignItems: `center`,
                gap: 12,
                padding: `11px 14px`,
                background: e.stars < 0 ? `#FEF2F2` : THEME.subtleBg,
                borderRadius: 11,
                border: `1px solid ${e.stars < 0 ? `#FECACA` : THEME.borderCol}`,
              }}
            >
              <div
                style={{
                  fontSize: 18,
                }}
              >
                {e.stars < 0 ? `↩️` : `⭐`}
              </div>
              <div
                style={{
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: 13,
                    color: THEME.textDark,
                  }}
                >
                  {e.note}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: THEME.textLight,
                    marginTop: 2,
                  }}
                >
                  {m(e.time)}
                </div>
              </div>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: 14,
                  color: e.stars < 0 ? THEME.danger : THEME.green,
                }}
              >
                {e.stars > 0 ? `+` : ``}
                {e.stars}
                {`⭐`}
              </div>
              <button
                onClick={async () => {
                  if (await confirmDialog(`هل تريدين حذف هذا الإنجاز نهائياً؟ سيُصحح رصيد الطالبة تلقائياً.`, { okText: `حذف` })) {
                    onDeleteEntry(e);
                  }
                }}
                title={`حذف هذا الإنجاز`}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  border: `1px solid ${THEME.borderCol}`,
                  background: THEME.cardBg,
                  color: THEME.danger,
                  cursor: `pointer`,
                  fontSize: 13,
                  flexShrink: 0,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                }}
              >{`🗑️`}</button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon={`📋`} text={`لا توجد إنجازات بعد`} />
      )}
      <div
        style={{
          marginTop: 16,
        }}
      >
        <Btn
          variant={`ghost`}
          onClick={onClose}
          style={{
            width: `100%`,
            justifyContent: `center`,
          }}
        >{`إغلاق`}</Btn>
      </div>
    </Modal>
  );
}
