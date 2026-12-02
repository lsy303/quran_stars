import { printHtml } from "../theme";
import { alertDialog } from "./dialogs";
import * as React from "react";
import { THEME, getLevel } from "./constants";
import { Btn, EmptyState, LevelBadge, ProgressBar, SectionTitle } from "./primitives";

export function ReportsView({ students, levels, achievements, settings, seasons, onCloseSeason }) {
  let [o, setO] = React.useState(`current`);
  let c = [...students].sort((e, t) => t.stars - e.stars);
  let u = c[0]?.stars || 1;
  let d = students.reduce((acc, student) => acc + student.stars, 0);
  let f = [`var(--primary)`, `#FFB800`, `var(--second)`, `#1DB370`, `var(--primary-mid)`, `#FFC93C`, `var(--second-light)`, `#3DCB86`];
  let [p, setP] = React.useState(``);
  let h = students.find((e) => e.id === p);
  let g = h ? achievements.filter((e) => e.studentId === p).sort((e, t) => t.time - e.time) : [];
  let _ = (time) =>
    new Date(time).toLocaleDateString(`ar-SA`, {
      year: `numeric`,
      month: `long`,
      day: `numeric`,
    });
  return (
    <div>
      <div
        style={{
          display: `flex`,
          gap: 6,
          marginBottom: 22,
          background: THEME.subtleBg,
          borderRadius: 12,
          padding: 4,
        }}
      >
        {[
          [`current`, `📊 الدورة الحالية`],
          [`archive`, `🗃️ الأرشيف`],
        ].map(([e, t]) => (
          <button
            key={e}
            onClick={() => setO(e)}
            style={{
              flex: 1,
              padding: `10px`,
              borderRadius: 9,
              border: `none`,
              cursor: `pointer`,
              fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
              fontWeight: 700,
              fontSize: 13,
              background: o === e ? THEME.cardBg : `transparent`,
              color: o === e ? THEME.textDark : THEME.textLight,
              boxShadow: o === e ? `0 1px 4px rgba(0,0,0,0.08)` : `none`,
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {o === `current` && onCloseSeason && (
        <div
          style={{
            background: `linear-gradient(135deg,#FFFBEB,#FEF3C7)`,
            border: `1.5px solid ${THEME.gold}`,
            borderRadius: 14,
            padding: `14px 18px`,
            marginBottom: 20,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `space-between`,
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 13,
                color: THEME.textDark,
                marginBottom: 3,
              }}
            >{`📅 إغلاق الدورة الحالية`}</div>
            <div
              style={{
                fontSize: 11,
                color: THEME.textMid,
              }}
            >{`يحفظ نسخة أرشيفية من النجوم ثم يصفرها — الطالبات والحلقات تبقى كما هي`}</div>
          </div>
          <Btn
            variant={`gold`}
            onClick={onCloseSeason}
            style={{
              flexShrink: 0,
              fontSize: 12,
            }}
          >{`🗃️ إغلاق الدورة`}</Btn>
        </div>
      )}
      {o === `current` && (
        <div>
          <div
            style={{
              background: THEME.cardBg,
              borderRadius: 13,
              padding: 20,
              boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
              border: `1px solid ${THEME.borderCol}`,
              marginBottom: 18,
            }}
          >
            <SectionTitle>{`📊 مقارنة النجوم`}</SectionTitle>
            {c.length ? (
              c.map((e, t) => {
                let n = Math.round((e.stars / u) * 100);
                return (
                  <div
                    key={e.id}
                    style={{
                      display: `flex`,
                      alignItems: `center`,
                      gap: 10,
                      marginBottom: 9,
                    }}
                  >
                    <div
                      style={{
                        width: 90,
                        fontSize: 12,
                        fontWeight: 600,
                        textAlign: `right`,
                        flexShrink: 0,
                        color: THEME.textMid,
                      }}
                    >
                      {e.avatar}
                      {` `}
                      {e.name.split(` `)[0]}
                    </div>
                    <div
                      style={{
                        flex: 1,
                        height: 23,
                        background: THEME.subtleBg,
                        borderRadius: 6,
                        overflow: `hidden`,
                      }}
                    >
                      <div
                        style={{
                          height: `100%`,
                          width: `${n}%`,
                          background: f[Math.min(t, 7)],
                          borderRadius: 6,
                          display: `flex`,
                          alignItems: `center`,
                          justifyContent: `flex-end`,
                          paddingLeft: 6,
                          transition: `width 0.8s ease`,
                        }}
                      >
                        {n > 20 && (
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: `#fff`,
                            }}
                          >
                            {`⭐`}
                            {e.stars}
                          </span>
                        )}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 50,
                        fontSize: 12,
                        fontWeight: 700,
                        color: THEME.textMid,
                        flexShrink: 0,
                      }}
                    >
                      {`⭐`}
                      {e.stars}
                    </div>
                  </div>
                );
              })
            ) : (
              <EmptyState icon={`📊`} text={`لا توجد بيانات`} />
            )}
          </div>
          <div
            style={{
              background: THEME.cardBg,
              borderRadius: 13,
              padding: 20,
              boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
              border: `1px solid ${THEME.borderCol}`,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                marginBottom: 16,
              }}
            >
              <SectionTitle>{`📋 تقرير طالبة`}</SectionTitle>
              {h && (
                <Btn
                  variant={`green`}
                  onClick={() => {
                    if (!h) {
                      return;
                    }
                    let e = getLevel(h.stars, levels);
                    let n = settings?.accentColor || `var(--primary)`;
                    let i = g
                      .map(
                        (e, t) => `
      <tr style="background:${t % 2 == 0 ? `#fff` : `#f9fafb`}">
        <td style="padding:14px 18px;font-size:18px;color:#374151">${_(e.time)}</td>
        <td style="padding:14px 18px;font-size:18px">${e.note}</td>
        <td style="padding:14px 18px;text-align:center;font-weight:900;font-size:19px;color:${e.stars < 0 ? `#DC2626` : `#1DB370`}">${e.stars > 0 ? `+` : ``}${e.stars}⭐</td>
      </tr>`,
                      )
                      .join(``);
                    let a = window.open(``, `_blank`);
                    if (!a) {
                      alertDialog(`يرجى السماح بالنوافذ المنبثقة لطباعة التقرير`);
                      return;
                    }
                    a.document.write(printHtml(`<!DOCTYPE html><html dir="rtl" lang="ar">
    <head><meta charset="UTF-8">
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cairo:wght@400;600;700;900&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
    <style>*{box-sizing:border-box;margin:0;padding:0} body{font-family:'IBM Plex Sans Arabic','Cairo',sans-serif;background:#fff;color:#1a1a1a;padding:40px;font-size:18px} @media print{body{padding:24px}}</style>
    </head><body>
      <div style="text-align:center;margin-bottom:32px;padding-bottom:24px;border-bottom:4px solid ${n}">
        <div style="font-size:17px;color:#6B7280;margin-bottom:6px">${settings?.centerName || `مركز تحفيظ القرآن الكريم`}</div>
        <div style="font-family:'Amiri',serif;font-size:38px;font-weight:700;color:${n}">تقرير أداء الطالبة</div>
        <div style="font-size:16px;color:#9CA3AF;margin-top:8px">${new Date().toLocaleDateString(`ar-SA`, {
          year: `numeric`,
          month: `long`,
          day: `numeric`,
        })}</div>
      </div>
      <div style="display:flex;align-items:center;gap:24px;background:#f9fafb;border-radius:18px;padding:24px 28px;margin-bottom:28px;border:1px solid #e5e7eb">
        <div style="width:90px;height:90px;border-radius:50%;background:${n};display:flex;align-items:center;justify-content:center;font-size:42px">${h.avatar}</div>
        <div style="flex:1">
          <div style="font-size:28px;font-weight:900;color:#1a1a1a;margin-bottom:6px">${h.name}</div>
          <div style="font-size:18px;color:#6B7280">${h.group}</div>
        </div>
        <div style="text-align:center">
          <div style="font-size:40px;font-weight:900;color:${n}">⭐ ${h.stars}</div>
          <div style="margin-top:8px"><span style="background:${e.bg};color:${e.color};padding:6px 18px;border-radius:20px;font-size:17px;font-weight:700">${e.icon} ${e.name}</span></div>
        </div>
      </div>
      <div style="font-size:21px;font-weight:800;color:#1a1a1a;margin-bottom:16px">سجل الإنجازات (${g.length} إنجاز)</div>
      ${
        g.length
          ? `
      <table style="width:100%;border-collapse:collapse;border-radius:14px;overflow:hidden;box-shadow:0 1px 8px rgba(0,0,0,0.08)">
        <thead><tr style="background:${n};color:#fff">
          <th style="padding:16px 18px;text-align:right;font-size:18px">التاريخ</th>
          <th style="padding:16px 18px;text-align:right;font-size:18px">الإنجاز</th>
          <th style="padding:16px 18px;text-align:center;font-size:18px">النجوم</th>
        </tr></thead>
        <tbody>${i}</tbody>
      </table>`
          : `<div style="text-align:center;padding:50px;color:#9CA3AF;font-size:19px">لا توجد إنجازات مسجلة</div>`
      }
      <div style="text-align:center;margin-top:32px;font-size:14px;color:#9CA3AF">تم الإنشاء بواسطة لوحة النجوم</div>
      <script>window.onload=()=>window.print()<\/script>
    </body></html>`));
                    a.document.close();
                  }}
                  style={{
                    fontSize: 12,
                  }}
                >{`🖨️ طباعة التقرير`}</Btn>
              )}
            </div>
            <select
              value={p}
              onChange={(e) => setP(e.target.value)}
              style={{
                width: `100%`,
                padding: `11px 14px`,
                border: `1.5px solid ${THEME.borderCol}`,
                borderRadius: 10,
                fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                fontSize: 13,
                color: THEME.textDark,
                background: THEME.subtleBg,
                outline: `none`,
                marginBottom: 16,
              }}
            >
              <option value={``}>{`— اختر طالبة —`}</option>
              {[...c]
                .sort((e, t) => e.name.localeCompare(t.name, `ar`))
                .map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.avatar}
                    {` `}
                    {e.name}
                    {` — `}
                    {e.group}
                    {` (⭐`}
                    {e.stars}
                    {`)`}
                  </option>
                ))}
            </select>
            {h &&
              (getLevel(h.stars, levels),
              (
                <div>
                  <div
                    style={{
                      display: `flex`,
                      alignItems: `center`,
                      gap: 14,
                      padding: `14px 16px`,
                      background: THEME.subtleBg,
                      borderRadius: 12,
                      marginBottom: 14,
                      border: `1.5px solid ${THEME.borderCol}`,
                    }}
                  >
                    <div
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: 14,
                        background: `linear-gradient(135deg,${THEME.green},${THEME.greenMid})`,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`,
                        fontSize: 24,
                      }}
                    >
                      {h.avatar}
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
                        {h.name}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: THEME.textMid,
                        }}
                      >
                        {h.group}
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: `center`,
                      }}
                    >
                      <LevelBadge stars={h.stars} levels={levels} />
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 900,
                          color: THEME.green,
                          marginTop: 6,
                        }}
                      >
                        {`⭐ `}
                        {h.stars}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: THEME.textDark,
                      marginBottom: 10,
                    }}
                  >
                    {`سجل الإنجازات (`}
                    {g.length}
                    {`)`}
                  </div>
                  {g.length ? (
                    <div
                      style={{
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 7,
                        maxHeight: 320,
                        overflowY: `auto`,
                      }}
                    >
                      {g.map((e, t) => (
                        <div
                          key={t}
                          style={{
                            display: `flex`,
                            alignItems: `center`,
                            gap: 12,
                            padding: `10px 13px`,
                            background: e.stars < 0 ? `#FEF2F2` : THEME.subtleBg,
                            borderRadius: 10,
                            border: `1px solid ${e.stars < 0 ? `#FECACA` : THEME.borderCol}`,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 16,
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
                              {_(e.time)}
                            </div>
                          </div>
                          <div
                            style={{
                              fontWeight: 900,
                              fontSize: 13,
                              color: e.stars < 0 ? THEME.danger : THEME.green,
                            }}
                          >
                            {e.stars > 0 ? `+` : ``}
                            {e.stars}
                            {`⭐`}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState icon={`📋`} text={`لا توجد إنجازات بعد`} />
                  )}
                </div>
              ))}
          </div>
          <div
            style={{
              display: `grid`,
              gridTemplateColumns: `1fr 1fr`,
              gap: 16,
            }}
          >
            <div
              style={{
                background: THEME.cardBg,
                borderRadius: 13,
                padding: 20,
                boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
                border: `1px solid ${THEME.borderCol}`,
              }}
            >
              <SectionTitle>{`🎖️ توزيع المستويات`}</SectionTitle>
              {[...levels].reverse().map((n) => {
                let length = students.filter((e) => getLevel(e.stars, levels).name === n.name).length;
                return (
                  <div
                    key={n.id}
                    style={{
                      marginBottom: 11,
                    }}
                  >
                    <div
                      style={{
                        display: `flex`,
                        justifyContent: `space-between`,
                        fontSize: 12,
                        fontWeight: 600,
                        marginBottom: 3,
                      }}
                    >
                      <span>
                        {n.icon}
                        {` `}
                        {n.name}
                      </span>
                      <span
                        style={{
                          color: THEME.textLight,
                        }}
                      >
                        {length}
                      </span>
                    </div>
                    <ProgressBar
                      pct={students.length ? (length / students.length) * 100 : 0}
                      color={n.color}
                    />
                  </div>
                );
              })}
            </div>
            <div
              style={{
                background: THEME.cardBg,
                borderRadius: 13,
                padding: 20,
                boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
                border: `1px solid ${THEME.borderCol}`,
              }}
            >
              <SectionTitle>{`📈 ملخص`}</SectionTitle>
              {[
                [`إجمالي النجوم`, `⭐ ${d}`],
                [`عدد الطالبات`, `👩‍🎓 ${students.length}`],
                [`متوسط النجوم`, `⭐ ${students.length ? (d / students.length).toFixed(1) : 0}`],
                [`الأعلى`, c[0] ? `${c[0].avatar} ${c[0].stars}⭐` : `—`],
              ].map(([e, t]) => (
                <div
                  key={e}
                  style={{
                    display: `flex`,
                    justifyContent: `space-between`,
                    alignItems: `center`,
                    padding: `10px 12px`,
                    background: THEME.subtleBg,
                    borderRadius: 8,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: THEME.textMid,
                    }}
                  >
                    {e}
                  </span>
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: 14,
                      color: THEME.green,
                    }}
                  >
                    {t}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {o === `archive` && <SeasonsArchive seasons={seasons} levels={levels} />}
    </div>
  );
}
export function SeasonsArchive({ seasons, levels }) {
  let [n, setN] = React.useState(null);
  let i = seasons
    ? Object.entries(seasons)
        .map(([id, t]) => ({
          id,
          ...t,
        }))
        .sort((e, t) => t.closedAt - e.closedAt)
    : [];
  if (!i.length) {
    return (
      <div
        style={{
          background: THEME.cardBg,
          borderRadius: 13,
          padding: 60,
          textAlign: `center`,
          color: THEME.textLight,
          boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
          border: `1px solid ${THEME.borderCol}`,
        }}
      >
        <div
          style={{
            fontSize: 42,
            marginBottom: 12,
            opacity: 0.4,
          }}
        >{`🗃️`}</div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 14,
          }}
        >{`لا توجد دورات مؤرشفة بعد`}</div>
        <div
          style={{
            fontSize: 12,
            color: THEME.textLight,
            marginTop: 8,
          }}
        >{`عند إغلاق الدورة الحالية ستظهر هنا`}</div>
      </div>
    );
  }
  let a = n ? i.find((e) => e.id === n) : i[0];
  return (
    <div>
      <div
        style={{
          display: `flex`,
          gap: 8,
          flexWrap: `wrap`,
          marginBottom: 20,
        }}
      >
        {i.map((e) => (
          <button
            key={e.id}
            onClick={() => setN(e.id)}
            style={{
              padding: `8px 16px`,
              borderRadius: 20,
              border: `2px solid ${(n || i[0]?.id) === e.id ? THEME.green : THEME.borderCol}`,
              background: (n || i[0]?.id) === e.id ? THEME.greenPale : THEME.subtleBg,
              fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
              fontWeight: 700,
              fontSize: 12,
              color: (n || i[0]?.id) === e.id ? THEME.green : THEME.textMid,
              cursor: `pointer`,
            }}
          >
            {e.name}
          </button>
        ))}
      </div>
      {a && (
        <div>
          <div
            style={{
              background: `linear-gradient(135deg,var(--primary-pale),var(--page))`,
              border: `1.5px solid ${THEME.greenLight}`,
              borderRadius: 16,
              padding: `18px 20px`,
              marginBottom: 20,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `space-between`,
              gap: 16,
              flexWrap: `wrap`,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  color: THEME.green,
                  fontWeight: 700,
                  letterSpacing: 1,
                  marginBottom: 4,
                }}
              >{`✦ دورة مؤرشفة ✦`}</div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 900,
                  color: THEME.textDark,
                }}
              >
                {a.name}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: THEME.textMid,
                  marginTop: 4,
                }}
              >
                {`أُغلقت في `}
                {new Date(a.closedAt).toLocaleDateString(`ar-SA`, {
                  year: `numeric`,
                  month: `long`,
                  day: `numeric`,
                })}
              </div>
            </div>
            <div
              style={{
                display: `flex`,
                gap: 16,
              }}
            >
              {[
                [`👩‍🎓`, a.students?.length || 0, `طالبة`],
                [`⭐`, (a.students || []).reduce((acc, item) => acc + (item.stars || 0), 0), `نجمة`],
                [
                  `🏆`,
                  (() => {
                    let e = [...(a.students || [])].sort((e, t) => t.stars - e.stars)[0];
                    if (e) {
                      return e.name.split(` `)[0];
                    }
                    return `—`;
                  })(),
                  `الأولى`,
                ],
              ].map(([e, t, n]) => (
                <div
                  key={n}
                  style={{
                    textAlign: `center`,
                    background: THEME.cardBg,
                    borderRadius: 12,
                    padding: `10px 16px`,
                    border: `1px solid ${THEME.borderCol}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 18,
                    }}
                  >
                    {e}
                  </div>
                  <div
                    style={{
                      fontWeight: 900,
                      fontSize: 16,
                      color: THEME.textDark,
                    }}
                  >
                    {t}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: THEME.textLight,
                    }}
                  >
                    {n}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <SectionTitle>
            {`🏆 ترتيب الدورة — `}
            {a.name}
          </SectionTitle>
          <div
            style={{
              background: THEME.cardBg,
              borderRadius: 13,
              border: `1px solid ${THEME.borderCol}`,
              overflow: `hidden`,
              boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
              marginBottom: 18,
            }}
          >
            {(a.students || []).filter((e) => e.stars > 0).length ? (
              [...(a.students || [])]
                .filter((e) => e.stars > 0)
                .sort((e, t) => t.stars - e.stars)
                .map((e, n) => {
                  let r = [THEME.gold, THEME.blue, THEME.primary][n] || THEME.subtleBg;
                  let i = n === 0 ? `🥇` : n === 1 ? `🥈` : n === 2 ? `🥉` : null;
                  return (
                    <div
                      key={e.id || n}
                      style={{
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        padding: `11px 16px`,
                        borderBottom: `1px solid ${THEME.borderCol}`,
                        background: n < 3 ? `${r}06` : `transparent`,
                      }}
                    >
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 9,
                          background: n < 3 ? r : THEME.subtleBg,
                          color: n < 3 ? `#fff` : THEME.textMid,
                          display: `flex`,
                          alignItems: `center`,
                          justifyContent: `center`,
                          fontSize: n < 3 ? 16 : 12,
                          fontWeight: 900,
                          flexShrink: 0,
                        }}
                      >
                        {i || n + 1}
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                        }}
                      >
                        {e.avatar}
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
                          }}
                        >
                          {e.name}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: THEME.textLight,
                          }}
                        >
                          {e.group}
                        </div>
                      </div>
                      <LevelBadge stars={e.stars} levels={levels} small />
                      <div
                        style={{
                          fontWeight: 900,
                          fontSize: 13,
                          color: n < 3 ? r : THEME.textDark,
                        }}
                      >
                        {`⭐ `}
                        {e.stars}
                      </div>
                    </div>
                  );
                })
            ) : (
              <EmptyState icon={`⭐`} text={`لا توجد نجوم في هذه الدورة`} />
            )}
          </div>
          {i.length > 1 && (
            <div
              style={{
                background: THEME.cardBg,
                borderRadius: 13,
                padding: 20,
                boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
                border: `1px solid ${THEME.borderCol}`,
              }}
            >
              <SectionTitle>{`📈 مقارنة الدورات`}</SectionTitle>
              <div
                style={{
                  display: `flex`,
                  flexDirection: `column`,
                  gap: 10,
                }}
              >
                {i.map((e) => {
                  let t = e.students || [];
                  let n = t.reduce((acc, item) => acc + (item.stars || 0), 0);
                  let r = t.length ? (n / t.length).toFixed(1) : 0;
                  let o = [...t].sort((e, t) => t.stars - e.stars)[0];
                  let s = Math.max(
                    ...i.map((e) => (e.students || []).reduce((acc, item) => acc + (item.stars || 0), 0)),
                    1,
                  );
                  return (
                    <div
                      key={e.id}
                      style={{
                        padding: `12px 14px`,
                        borderRadius: 11,
                        background: e.id === a.id ? THEME.greenPale : THEME.subtleBg,
                        border: `1.5px solid ${e.id === a.id ? THEME.greenLight : THEME.borderCol}`,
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
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 13,
                            color: THEME.textDark,
                          }}
                        >
                          {e.name}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: THEME.textMid,
                          }}
                        >
                          {`إجمالي: `}
                          <strong
                            style={{
                              color: THEME.green,
                            }}
                          >
                            {`⭐ `}
                            {n}
                          </strong>
                        </div>
                      </div>
                      <ProgressBar pct={Math.round((n / s) * 100)} />
                      <div
                        style={{
                          display: `flex`,
                          gap: 16,
                          marginTop: 8,
                          fontSize: 11,
                          color: THEME.textLight,
                        }}
                      >
                        <span>
                          {`متوسط: ⭐ `}
                          {r}
                        </span>
                        <span>
                          {`الأولى: `}
                          {o ? `${o.avatar} ${o.name.split(` `)[0]} (${o.stars}⭐)` : `—`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
