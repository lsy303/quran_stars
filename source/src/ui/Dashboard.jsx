import * as React from "react";
import { Ticker } from "./Ticker";
import { THEME, getLevel } from "./constants";
import { EmptyState, SectionTitle } from "./primitives";

export function Dashboard({ students, achievements, levels, categories, tickerMessages }) {
  let a = [...students].sort((e, t) => t.stars - e.stars);
  let val = students.reduce((acc, student) => acc + student.stars, 0);
  let s = students.length
    ? Math.round(students.reduce((acc, student) => acc + (student.hifzPct || 0), 0) / students.length)
    : 0;
  let c = a[0];
  let l = (time) => {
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
    return `منذ ${Math.floor(t / 86400000)} أيام`;
  };
  return (
    <div>
      <Ticker messages={tickerMessages} />
      <div
        style={{
          display: `grid`,
          gridTemplateColumns: `repeat(auto-fill,minmax(155px,1fr))`,
          gap: 14,
          marginBottom: 22,
        }}
      >
        {[
          {
            icon: `👩‍🎓`,
            val: students.length,
            lbl: `الطالبات`,
            sub: `${students.filter((e) => e.stars > 0).length} نشطة`,
            col: THEME.primary,
            bg: THEME.primaryPale,
          },
          {
            icon: `⭐`,
            val,
            lbl: `مجموع النجوم`,
            col: THEME.gold,
            bg: THEME.goldPale,
          },
          {
            icon: `📖`,
            val: s + `%`,
            lbl: `متوسط الحفظ`,
            col: `#0EA5E9`,
            bg: `#F0F9FF`,
          },
          {
            icon: `🏆`,
            val: c ? c.name.split(` `)[0] : `—`,
            lbl: `نجمة الأسبوع`,
            sub: c ? `⭐ ${c.stars} نجمة` : ``,
            col: THEME.pink,
            bg: THEME.pinkPale,
          },
        ].map(({ icon, val, lbl, sub, col, bg }) => (
          <div
            key={lbl}
            style={{
              background: THEME.cardBg,
              borderRadius: 18,
              padding: `18px 20px`,
              boxShadow: `0 4px 16px ${col}15`,
              border: `1.5px solid ${col}25`,
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: bg,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                fontSize: 20,
                marginBottom: 12,
              }}
            >
              {icon}
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: THEME.textDark,
                letterSpacing: -1,
              }}
            >
              {val}
            </div>
            <div
              style={{
                fontSize: 11,
                color: THEME.textLight,
                marginTop: 2,
              }}
            >
              {lbl}
            </div>
            {sub && (
              <div
                style={{
                  fontSize: 11,
                  color: col,
                  fontWeight: 700,
                  marginTop: 4,
                }}
              >
                {sub}
              </div>
            )}
          </div>
        ))}
      </div>
      {c &&
        c.stars > 0 &&
        (() => {
          let e = getLevel(c.stars, levels);
          return (
            <div
              style={{
                background: `linear-gradient(135deg,#FFFBEB,#FEF3C7)`,
                border: `2px solid ${THEME.gold}`,
                borderRadius: 13,
                padding: 19,
                marginBottom: 20,
                display: `flex`,
                alignItems: `center`,
                gap: 15,
                position: `relative`,
                overflow: `hidden`,
              }}
            >
              <div
                style={{
                  position: `absolute`,
                  left: -8,
                  bottom: -15,
                  fontSize: 75,
                  opacity: 0.07,
                }}
              >{`⭐`}</div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: `50%`,
                  background: `linear-gradient(135deg,${THEME.gold},${THEME.goldLight})`,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                  fontSize: 26,
                  boxShadow: `0 4px 16px rgba(217,119,6,0.35)`,
                  flexShrink: 0,
                }}
              >
                {c.avatar}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: THEME.gold,
                    fontWeight: 700,
                    letterSpacing: 1,
                    marginBottom: 2,
                  }}
                >{`✦ نجمة الأسبوع ✦`}</div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 900,
                    color: THEME.textDark,
                    marginBottom: 3,
                  }}
                >
                  {c.name}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: THEME.textMid,
                  }}
                >
                  {c.group}
                  {` — `}
                  {e.icon}
                  {` `}
                  {e.name}
                  {` — `}
                  {c.stars}
                  {` نجمة`}
                </div>
                <div
                  style={{
                    fontFamily: `Amiri,serif`,
                    fontStyle: `italic`,
                    color: THEME.green,
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >{`مبروك لكِ هذا التميز 🌟`}</div>
              </div>
            </div>
          );
        })()}
      <div
        style={{
          display: `grid`,
          gridTemplateColumns: `1fr 1fr`,
          gap: 16,
        }}
      >
        <div>
          <SectionTitle>{`أعلى الطالبات`}</SectionTitle>
          <div
            style={{
              background: THEME.cardBg,
              borderRadius: 13,
              border: `1px solid ${THEME.borderCol}`,
              overflow: `hidden`,
              boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
            }}
          >
            {a.length ? (
              a.slice(0, 7).map((e, t) => {
                let n = [THEME.gold, THEME.blue, THEME.primary][t] || THEME.subtleBg;
                return (
                  <div
                    key={e.id}
                    style={{
                      display: `flex`,
                      alignItems: `center`,
                      gap: 10,
                      padding: `11px 14px`,
                      borderBottom: t < a.length - 1 ? `1px solid ${THEME.borderCol}` : `none`,
                    }}
                  >
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 7,
                        background: n,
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
                        fontSize: 18,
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
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 12,
                      }}
                    >
                      {`⭐ `}
                      {e.stars}
                    </div>
                  </div>
                );
              })
            ) : (
              <EmptyState icon={`⭐`} text={`لا توجد طالبات`} />
            )}
          </div>
        </div>
        <div>
          <SectionTitle>{`آخر الإنجازات`}</SectionTitle>
          <div
            style={{
              background: THEME.cardBg,
              borderRadius: 13,
              border: `1px solid ${THEME.borderCol}`,
              overflow: `hidden`,
              boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
            }}
          >
            {achievements.length ? (
              achievements.slice(0, 7).map((e, n) => (
                <div
                  key={n}
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    padding: `11px 14px`,
                    borderBottom: n < achievements.length - 1 ? `1px solid ${THEME.borderCol}` : `none`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 18,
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
                      {e.studentName}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: THEME.textLight,
                      }}
                    >
                      {e.note}
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: `left`,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 12,
                        color: THEME.gold,
                      }}
                    >
                      {`+`}
                      {e.stars}
                      {`⭐`}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: THEME.textLight,
                      }}
                    >
                      {l(e.time)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState icon={`🎉`} text={`لا توجد إنجازات`} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
