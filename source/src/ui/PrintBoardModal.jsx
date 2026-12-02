import { printHtml } from "../theme";
import { alertDialog } from "./dialogs";
import * as React from "react";
import { THEME, getLevel } from "./constants";
import { Btn, Input, Modal } from "./primitives";

export function PrintBoardModal({ open, onClose, students, levels, settings }) {
  let [a, setA] = React.useState(`10`);
  let [s, setS] = React.useState(`all`);
  let [u, setU] = React.useState(``);
  let [f, setF] = React.useState(`لوحة الشرف`);
  let [m, setM] = React.useState(`هذا الأسبوع`);
  let g = [...new Set(students.map((e) => e.group))];
  let _ = [...(s === `group` && u ? students.filter((e) => e.group === u) : students)]
    .sort((e, t) => t.stars - e.stars)
    .slice(0, parseInt(a) || 10);
  let color = settings.accentColor || THEME.green;
  return (
    <Modal open={open} onClose={onClose} title={`🖨️ طباعة لوحة الشرف`} wide>
      <div
        style={{
          display: `grid`,
          gridTemplateColumns: `1fr 1fr`,
          gap: 14,
          marginBottom: 16,
        }}
      >
        <div>
          <label
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: THEME.textMid,
              display: `block`,
              marginBottom: 7,
            }}
          >{`عنوان اللوحة`}</label>
          <Input value={f} onChange={(e) => setF(e.target.value)} placeholder={`لوحة الشرف`} />
        </div>
        <div>
          <label
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: THEME.textMid,
              display: `block`,
              marginBottom: 7,
            }}
          >{`الفترة الزمنية`}</label>
          <Input value={m} onChange={(e) => setM(e.target.value)} placeholder={`هذا الأسبوع`} />
        </div>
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
        >{`النطاق`}</label>
        <div
          style={{
            display: `flex`,
            gap: 8,
          }}
        >
          {[
            [`all`, `🌟 جميع الطالبات`],
            [`group`, `👥 حلقة محددة`],
          ].map(([e, t]) => (
            <button
              key={e}
              onClick={() => setS(e)}
              style={{
                flex: 1,
                padding: `10px`,
                borderRadius: 10,
                border: `2px solid ${s === e ? color : THEME.borderCol}`,
                background: s === e ? `${color}10` : THEME.subtleBg,
                fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                fontWeight: 700,
                fontSize: 13,
                cursor: `pointer`,
                color: s === e ? color : THEME.textMid,
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {s === `group` && (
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
          >{`اختر الحلقة`}</label>
          <select
            value={u}
            onChange={(e) => setU(e.target.value)}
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
            <option value={``}>{`— اختر حلقة —`}</option>
            {g.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>
      )}
      <div
        style={{
          marginBottom: 20,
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
        >{`عدد المتميزات`}</label>
        <div
          style={{
            display: `flex`,
            gap: 8,
            flexWrap: `wrap`,
          }}
        >
          {[`3`, `5`, `10`, `15`, `20`].map((e) => (
            <button
              key={e}
              onClick={() => setA(e)}
              style={{
                padding: `9px 16px`,
                borderRadius: 9,
                border: `2px solid ${a === e ? color : THEME.borderCol}`,
                background: a === e ? `${color}10` : THEME.subtleBg,
                fontWeight: 700,
                fontSize: 13,
                cursor: `pointer`,
                color: a === e ? color : THEME.textDark,
                fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
              }}
            >
              {`أعلى `}
              {e}
            </button>
          ))}
          <Input
            type={`number`}
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder={`عدد`}
            style={{
              width: 80,
            }}
          />
        </div>
      </div>
      <div
        style={{
          background: THEME.subtleBg,
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
          border: `1px solid ${THEME.borderCol}`,
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: THEME.textMid,
            marginBottom: 10,
          }}
        >
          {`معاينة (`}
          {_.length}
          {` طالبة)`}
        </div>
        <div
          style={{
            display: `flex`,
            flexDirection: `column`,
            gap: 6,
          }}
        >
          {_.slice(0, 5).map((e, t) => (
            <div
              key={e.id}
              style={{
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                padding: `8px 12px`,
                background: THEME.cardBg,
                borderRadius: 9,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  background: [THEME.gold, THEME.blue, THEME.primary][t] || THEME.subtleBg,
                  color: t < 3 ? `#fff` : THEME.textMid,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                  fontSize: 11,
                  fontWeight: 900,
                }}
              >
                {t + 1}
              </div>
              <div
                style={{
                  fontSize: 16,
                }}
              >
                {e.avatar}
              </div>
              <div
                style={{
                  flex: 1,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {e.name}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: THEME.textLight,
                }}
              >
                {e.group}
              </div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12,
                  color,
                }}
              >
                {`⭐`}
                {e.stars}
              </div>
            </div>
          ))}
          {_.length > 5 && (
            <div
              style={{
                fontSize: 12,
                color: THEME.textLight,
                textAlign: `center`,
                padding: `4px`,
              }}
            >
              {`و `}
              {_.length - 5}
              {` أخريات...`}
            </div>
          )}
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
            let e = window.open(``, `_blank`);
            if (!e) {
              alertDialog(`يرجى السماح بالنوافذ المنبثقة للطباعة`);
              return;
            }
            let t = [`🥇`, `🥈`, `🥉`];
            let n = _.map((e, n) => {
              let i = getLevel(e.stars, levels);
              return `
        <tr style="background:${n % 2 == 0 ? `#fff` : `#f9fafb`}">
          <td style="padding:18px 20px;text-align:center;font-size:28px;font-weight:900;color:${n === 0 ? `#D97706` : n === 1 ? `#6B7280` : n === 2 ? `#92400E` : `#374151`}">${n < 3 ? t[n] : n + 1}</td>
          <td style="padding:18px 20px;font-size:24px">${e.avatar}</td>
          <td style="padding:18px 20px;font-weight:700;font-size:20px">${e.name}</td>
          <td style="padding:18px 20px;font-size:18px;color:#6B7280">${e.group}</td>
          <td style="padding:18px 20px;text-align:center"><span style="background:${i.bg};color:${i.color};padding:6px 16px;border-radius:20px;font-size:17px;font-weight:700">${i.icon} ${i.name}</span></td>
          <td style="padding:18px 20px;text-align:center;font-weight:900;font-size:22px;color:${color}">⭐ ${e.stars}</td>
        </tr>`;
            }).join(``);
            e.document.write(printHtml(`<!DOCTYPE html><html dir="rtl" lang="ar">
    <head><meta charset="UTF-8">
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cairo:wght@400;600;700;900&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
    <style>*{box-sizing:border-box;margin:0;padding:0} body{font-family:'IBM Plex Sans Arabic','Cairo',sans-serif;background:#fff;color:#0F172A;padding:40px;font-size:18px} @media print{body{padding:24px}}</style>
    </head><body>
      <div style="text-align:center;margin-bottom:36px;border-bottom:4px solid ${color};padding-bottom:28px">
        <div style="font-size:52px;margin-bottom:10px">🏆</div>
        <div style="font-family:'Amiri',serif;font-size:42px;font-weight:700;color:${color};margin-bottom:8px">${f}</div>
        <div style="font-size:19px;color:#6B7280">${settings.centerName} — ${m}</div>
        ${s === `group` && u ? `<div style="margin-top:10px;font-size:18px;color:#374151;font-weight:700">حلقة: ${u}</div>` : ``}
      </div>
      <table style="width:100%;border-collapse:collapse;border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
        <thead>
          <tr style="background:${color};color:#fff">
            <th style="padding:18px 20px;text-align:center;font-size:18px">الترتيب</th>
            <th style="padding:18px 20px;font-size:18px"></th>
            <th style="padding:18px 20px;text-align:right;font-size:18px">اسم الطالبة</th>
            <th style="padding:18px 20px;text-align:right;font-size:18px">الحلقة</th>
            <th style="padding:18px 20px;text-align:center;font-size:18px">المستوى</th>
            <th style="padding:18px 20px;text-align:center;font-size:18px">النجوم</th>
          </tr>
        </thead>
        <tbody>${n}</tbody>
      </table>
      <div style="text-align:center;margin-top:32px;font-size:15px;color:#9CA3AF">
        تم الإنشاء بواسطة لوحة النجوم — ${new Date().toLocaleDateString(`ar-SA`)}
      </div>
      <script>window.onload=()=>window.print()<\/script>
    </body></html>`));
            e.document.close();
          }}
          style={{
            flex: 2,
            justifyContent: `center`,
            fontSize: 14,
          }}
        >{`🖨️ طباعة`}</Btn>
      </div>
    </Modal>
  );
}
