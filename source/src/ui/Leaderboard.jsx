import * as React from "react";
import { RecentAchievements } from "./RecentAchievements";
import { Ticker } from "./Ticker";
import { THEME } from "./constants";
import { EmptyState, LevelBadge, SectionTitle } from "./primitives";

export const LEADERBOARD_CSS = `
@keyframes lb-tw{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1.5)}}
@keyframes lb-twS{0%,100%{opacity:.15;transform:scale(.7) rotate(0deg)}50%{opacity:.9;transform:scale(1.4) rotate(18deg)}}
@keyframes lb-crownF{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}
@keyframes lb-gG{0%,100%{box-shadow:0 0 16px rgba(255,190,26,.4)}50%{box-shadow:0 0 32px rgba(255,190,26,.7)}}
@keyframes lb-gS{0%,100%{box-shadow:0 0 12px rgba(120,160,220,.3)}50%{box-shadow:0 0 24px rgba(120,160,220,.6)}}
@keyframes lb-gB{0%,100%{box-shadow:0 0 10px rgba(180,100,40,.25)}50%{box-shadow:0 0 20px rgba(180,100,40,.5)}}
@keyframes lb-dr{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes lb-cf{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.lb-a1{animation:lb-tw 1.7s ease-in-out infinite}
.lb-a2{animation:lb-tw 2.3s ease-in-out infinite .6s}
.lb-a3{animation:lb-twS 2.8s ease-in-out infinite 1s}
.lb-a4{animation:lb-tw 1.5s ease-in-out infinite .3s}
.lb-a5{animation:lb-twS 3.1s ease-in-out infinite .8s}
.lb-a6{animation:lb-tw 2.6s ease-in-out infinite 1.4s}
.lb-a7{animation:lb-twS 2s ease-in-out infinite .5s}
.lb-a8{animation:lb-tw 3.3s ease-in-out infinite 1.1s}
.lb-a9{animation:lb-twS 1.9s ease-in-out infinite 1.7s}
.lb-a10{animation:lb-tw 2.1s ease-in-out infinite .2s}
.lb-a11{animation:lb-twS 2.5s ease-in-out infinite 1.3s}
.lb-a12{animation:lb-tw 1.8s ease-in-out infinite .9s}
.lb-crown{animation:lb-crownF 2.6s ease-in-out infinite;display:inline-block}
.lb-av1{animation:lb-gG 2.2s ease-in-out infinite;border-radius:50%}
.lb-av2{animation:lb-gS 2.8s ease-in-out infinite;border-radius:50%}
.lb-av3{animation:lb-gB 3s ease-in-out infinite;border-radius:50%}
.lb-p1c{animation:lb-dr 3.4s ease-in-out infinite}
.lb-cw{animation:lb-cf 3.8s ease-in-out infinite}
`;
export function Leaderboard({ students, levels, tickerMessages, settings, achievements }) {
  let a = [...students.filter((e) => e.stars > 0)].sort((e, t) => t.stars - e.stars);
  let o = a[0]?.stars || 1;
  let s = [];
  a.forEach((e) => {
    let t = s[s.length - 1];
    if (t && t.stars === e.stars) {
      t.students.push(e);
    } else {
      s.push({
        stars: e.stars,
        students: [e],
      });
    }
  });
  let c = s.slice(0, 3);
  let l = [
    {
      bg: `linear-gradient(180deg,var(--second-light),var(--second),var(--second-dark))`,
      border: `rgba(var(--second-rgb),.4)`,
      avBorder: `var(--second-light)`,
      avBg: `linear-gradient(135deg,var(--second-pale),var(--second-100))`,
      badgeBg: `linear-gradient(135deg,var(--second-light),var(--second))`,
      avClass: `lb-av2`,
      minH: 105,
    },
    {
      bg: `linear-gradient(180deg,#FFD54A,#FFBE1A,#F5A000)`,
      border: `rgba(255,201,60,.6)`,
      avBorder: `#F5A800`,
      avBg: `linear-gradient(135deg,#FFFBE6,#FFEAA0)`,
      badgeBg: `linear-gradient(135deg,#FFD700,#F5A800)`,
      avClass: `lb-av1`,
      minH: 140,
    },
    {
      bg: `linear-gradient(180deg,var(--primary-mid),var(--primary),var(--primary-600))`,
      border: `rgba(var(--primary-rgb),.4)`,
      avBorder: `var(--primary)`,
      avBg: `linear-gradient(135deg,var(--primary-50),var(--primary-light))`,
      badgeBg: `linear-gradient(135deg,var(--primary-mid),var(--primary))`,
      avClass: `lb-av3`,
      minH: 85,
    },
  ];
  let u = [`🥇`, `🥈`, `🥉`];
  let d = [c[1], c[0], c[2]];
  // الترتيب على المنصة: الثانية يميناً، الأولى في الوسط، الثالثة يساراً
  let f = [l[0], l[1], l[2]];
  let p = [2, 1, 3];
  let m = (e) => {
    switch (e) {
      case 1:
        return {
          bg: `linear-gradient(135deg,rgba(255,201,60,.16),rgba(255,201,60,.04))`,
          border: `rgba(255,190,26,.45)`,
          iconBg: `linear-gradient(135deg,#FFD54A,#F5A800)`,
          barColor: `linear-gradient(90deg,#F5A800,#FFD700)`,
          numColor: `#B07800`,
          badgeBg: `rgba(255,201,60,.2)`,
          badgeColor: `#8A5D00`,
        };
      case 2:
        return {
          bg: `linear-gradient(135deg,rgba(var(--second-rgb),.14),rgba(var(--second-rgb),.03))`,
          border: `rgba(var(--second-rgb),.22)`,
          iconBg: `linear-gradient(135deg,var(--second-light),var(--second))`,
          barColor: `linear-gradient(90deg,var(--second),var(--second-light))`,
          numColor: `var(--second)`,
          badgeBg: `rgba(var(--second-rgb),.1)`,
          badgeColor: `var(--second-deep)`,
        };
      case 3:
        return {
          bg: `linear-gradient(135deg,rgba(var(--primary-rgb),.1),rgba(var(--primary-rgb),.02))`,
          border: `rgba(var(--primary-rgb),.25)`,
          iconBg: `linear-gradient(135deg,var(--primary-mid),var(--primary))`,
          barColor: `linear-gradient(90deg,var(--primary),var(--primary-mid))`,
          numColor: `var(--primary-600)`,
          badgeBg: `rgba(var(--primary-rgb),.1)`,
          badgeColor: `var(--primary-600)`,
        };
      default:
        return {
          bg: THEME.cardBg,
          border: THEME.borderCol,
          iconBg: THEME.subtleBg,
          barColor: `linear-gradient(90deg,${THEME.primary},${THEME.primaryMid})`,
          numColor: THEME.textDark,
          badgeBg: THEME.primaryPale,
          badgeColor: THEME.primary,
        };
    }
  };
  return (
    <div>
      <style
        dangerouslySetInnerHTML={{
          __html: LEADERBOARD_CSS,
        }}
      />
      <Ticker messages={tickerMessages} />
      <RecentAchievements achievements={achievements} />
      {settings?.bestGroup && (
        <div
          style={{
            background: `linear-gradient(135deg,#FFF4CC,#FFEFB0)`,
            border: `2px solid ${THEME.gold}`,
            borderRadius: 16,
            padding: `18px 20px`,
            marginBottom: 20,
            display: `flex`,
            alignItems: `center`,
            gap: 16,
            position: `relative`,
            overflow: `hidden`,
          }}
        >
          <div
            style={{
              position: `absolute`,
              left: -10,
              bottom: -15,
              fontSize: 80,
              opacity: 0.08,
            }}
          >{`🏆`}</div>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: `linear-gradient(135deg,${THEME.gold},${THEME.goldLight})`,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `center`,
              fontSize: 26,
              flexShrink: 0,
              boxShadow: `0 4px 14px rgba(255,190,26,0.4)`,
            }}
          >{`🏆`}</div>
          <div>
            <div
              style={{
                fontSize: 11,
                color: `#92400E`,
                fontWeight: 700,
                letterSpacing: 1,
                marginBottom: 4,
              }}
            >
              {`✦ أفضل حلقة `}
              {settings.bestGroupWeek ? `— ${settings.bestGroupWeek}` : `هذا الأسبوع`}
              {` ✦`}
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: THEME.textDark,
              }}
            >
              {settings.bestGroup}
            </div>
            <div
              style={{
                fontSize: 12,
                color: THEME.textMid,
                marginTop: 3,
              }}
            >{`مبروك لهذه الحلقة المتميزة 🌟`}</div>
          </div>
        </div>
      )}
      <div
        style={{
          background: `#fff`,
          borderRadius: 20,
          padding: `22px 14px 0`,
          marginBottom: 22,
          position: `relative`,
          overflow: `hidden`,
          border: `1px solid ${THEME.borderCol}`,
          boxShadow: `0 2px 12px rgba(0,0,0,0.04)`,
        }}
      >
        <svg
          style={{
            position: `absolute`,
            top: 0,
            left: 0,
            width: `100%`,
            height: `100%`,
            pointerEvents: `none`,
          }}
          viewBox={`0 0 360 400`}
          preserveAspectRatio={`xMidYMid slice`}
        >
          <g className={`lb-a1`} fill={`#F5A800`}>
            <path d={`M25,32 L27,25 L29,32 L36,34 L29,36 L27,43 L25,36 L18,34Z`} />
          </g>
          <g className={`lb-a2`} fill={`#F5A800`}>
            <path d={`M328,42 L330,36 L332,42 L338,44 L332,46 L330,52 L328,46 L322,44Z`} />
          </g>
          <g className={`lb-a3`} fill={`#FFC93C`}>
            <path d={`M15,180 L17,174 L19,180 L25,182 L19,184 L17,190 L15,184 L9,182Z`} />
          </g>
          <g className={`lb-a4`} fill={`#F5A800`}>
            <path d={`M337,188 L339,182 L341,188 L347,190 L341,192 L339,198 L337,192 L331,190Z`} />
          </g>
          <g className={`lb-a5`} fill={`#FFC93C`}>
            <path d={`M22,300 L24,294 L26,300 L32,302 L26,304 L24,310 L22,304 L16,302Z`} />
          </g>
          <g className={`lb-a6`} fill={`#F5A800`}>
            <path d={`M332,295 L334,290 L336,295 L341,297 L336,299 L334,304 L332,299 L327,297Z`} />
          </g>
          <g className={`lb-a7`} fill={`#FFC93C`}>
            <path d={`M68,22 L69,19 L70,22 L73,23 L70,24 L69,27 L68,24 L65,23Z`} />
          </g>
          <g className={`lb-a8`} fill={`#F5A800`}>
            <path d={`M288,18 L289,15 L290,18 L293,19 L290,20 L289,23 L288,20 L285,19Z`} />
          </g>
          <g className={`lb-a9`} fill={`#FFC93C`}>
            <path d={`M52,108 L53,105 L54,108 L57,109 L54,110 L53,113 L52,110 L49,109Z`} />
          </g>
          <g className={`lb-a10`} fill={`#F5A800`}>
            <path d={`M303,112 L304,109 L305,112 L308,113 L305,114 L304,117 L303,114 L300,113Z`} />
          </g>
          <g className={`lb-a11`} fill={`#FFC93C`}>
            <path d={`M120,58 L121,56 L122,58 L124,59 L122,60 L121,62 L120,60 L118,59Z`} />
          </g>
          <g className={`lb-a12`} fill={`#F5A800`}>
            <path d={`M238,54 L239,52 L240,54 L242,55 L240,56 L239,58 L238,56 L236,55Z`} />
          </g>
          <g className={`lb-a3`} fill={`#FFC93C`}>
            <path d={`M88,148 L89,146 L90,148 L92,149 L90,150 L89,152 L88,150 L86,149Z`} />
          </g>
          <g className={`lb-a6`} fill={`#F5A800`}>
            <path d={`M268,143 L269,141 L270,143 L272,144 L270,145 L269,147 L268,145 L266,144Z`} />
          </g>
          <g className={`lb-a2`} fill={`#FFC93C`}>
            <path d={`M138,345 L139,343 L140,345 L142,346 L140,347 L139,349 L138,347 L136,346Z`} />
          </g>
          <g className={`lb-a9`} fill={`#F5A800`}>
            <path d={`M222,340 L223,338 L224,340 L226,341 L224,342 L223,344 L222,342 L220,341Z`} />
          </g>
          <g className={`lb-a5`} fill={`#FFC93C`}>
            <path d={`M178,8 L179,6 L180,8 L182,9 L180,10 L179,12 L178,10 L176,9Z`} />
          </g>
          <g className={`lb-a1`} fill={`#F5A800`}>
            <path d={`M40,232 L41,230 L42,232 L44,233 L42,234 L41,236 L40,234 L38,233Z`} />
          </g>
          <g className={`lb-a4`} fill={`#FFC93C`}>
            <path d={`M318,228 L319,226 L320,228 L322,229 L320,230 L319,232 L318,230 L316,229Z`} />
          </g>
          <circle cx={`178`} cy={`7`} r={`2.5`} fill={`#F5A800`} className={`lb-a3`} />
          <circle cx={`8`} cy={`82`} r={`2`} fill={`#FFC93C`} className={`lb-a6`} />
          <circle cx={`352`} cy={`86`} r={`2`} fill={`#F5A800`} className={`lb-a9`} />
          <circle cx={`8`} cy={`335`} r={`2.5`} fill={`#FFC93C`} className={`lb-a2`} />
          <circle cx={`352`} cy={`328`} r={`2`} fill={`#F5A800`} className={`lb-a7`} />
          <circle cx={`108`} cy={`7`} r={`1.5`} fill={`#F5A800`} className={`lb-a11`} />
          <circle cx={`252`} cy={`9`} r={`1.5`} fill={`#FFC93C`} className={`lb-a1`} />
          <line
            x1={`0`}
            y1={`90`}
            x2={`360`}
            y2={`90`}
            stroke={`rgba(255,190,26,0.06)`}
            strokeWidth={`0.5`}
          />
        </svg>
        <div
          className={`lb-cw`}
          style={{
            display: `flex`,
            justifyContent: `center`,
            marginBottom: 24,
            position: `relative`,
          }}
        >
          <div
            style={{
              position: `relative`,
              width: 300,
              height: 95,
            }}
          >
            <svg
              viewBox={`0 0 300 95`}
              width={`300`}
              height={`95`}
              style={{
                position: `absolute`,
                top: 0,
                left: 0,
                filter: `drop-shadow(0 5px 16px rgba(var(--second-rgb),0.2))`,
              }}
            >
              <ellipse cx={`150`} cy={`92`} rx={`118`} ry={`5`} fill={`rgba(var(--second-rgb),0.07)`} />
              <path
                d={`M30,75 Q10,75 10,58 Q10,44 24,42 Q22,20 45,16 Q58,5 80,12 Q90,4 108,8 Q120,0 140,6 Q155,0 172,8 Q188,2 205,10 Q222,4 238,14 Q258,8 272,22 Q290,22 290,40 Q298,44 297,58 Q296,76 275,76 Z`}
                fill={`#FFFFFF`}
                stroke={`#4A7ABF`}
                strokeWidth={`2`}
              />
              <path
                d={`M60,30 Q90,18 130,20 Q165,18 200,28 Q175,16 140,14 Q105,12 70,24 Z`}
                fill={`rgba(var(--second-rgb),0.05)`}
              />
              <text x={`32`} y={`55`} fontSize={`11`} fill={`rgba(var(--second-rgb),0.28)`}>{`✦`}</text>
              <text x={`258`} y={`52`} fontSize={`10`} fill={`rgba(var(--second-rgb),0.22)`}>{`✦`}</text>
            </svg>
            <div
              style={{
                position: `absolute`,
                top: 0,
                left: 0,
                right: 0,
                bottom: 10,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                justifyContent: `center`,
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: `rgba(var(--second-rgb),0.6)`,
                  letterSpacing: 3,
                  marginBottom: 5,
                }}
              >{`✦ لوحة الشرف ✦`}</div>
              <div
                style={{
                  fontFamily: `Amiri,serif`,
                  fontSize: 16,
                  color: `#2A4A8A`,
                  fontWeight: 700,
                  textAlign: `center`,
                  lineHeight: 1.4,
                }}
              >
                {settings?.leaderboardTitle || `المتميزات في حفظ القرآن الكريم`}
              </div>
            </div>
          </div>
        </div>
        {a.length ? (
          <div
            style={{
              display: `flex`,
              alignItems: `flex-end`,
              justifyContent: `center`,
              gap: 8,
              padding: `0 4px`,
            }}
          >
            {d.map((e, t) => {
              if (!e) {
                return (
                  <div
                    key={t}
                    style={{
                      flex: 1,
                    }}
                  />
                );
              }
              let n = f[t];
              let r = t === 1;
              let i = r ? 74 : t === 0 ? 62 : 58;
              let a = r ? 36 : t === 0 ? 30 : 28;
              let o = r ? 28 : t === 0 ? 24 : 22;
              let s = r ? 14 : t === 0 ? 12 : 11;
              let c = p[t];
              return (
                <div
                  key={t}
                  className={r ? `lb-p1c` : ``}
                  style={{
                    flex: 1,
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    maxWidth: r ? 128 : 112,
                  }}
                >
                  {r && (
                    <div
                      className={`lb-crown`}
                      style={{
                        fontSize: 30,
                        marginBottom: 4,
                        filter: `drop-shadow(0 2px 10px rgba(255,190,26,.6))`,
                      }}
                    >{`👑`}</div>
                  )}
                  <div
                    className={n.avClass}
                    style={{
                      width: i,
                      height: i,
                      borderRadius: `50%`,
                      border: `${r ? 3 : 2.5}px solid ${n.avBorder}`,
                      background: n.avBg,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                      fontSize: a,
                      marginBottom: r ? 8 : 7,
                      position: `relative`,
                    }}
                  >
                    {e.students[0]?.avatar || `⭐`}
                    <div
                      style={{
                        position: `absolute`,
                        bottom: -5,
                        right: -5,
                        width: o,
                        height: o,
                        borderRadius: `50%`,
                        background: n.badgeBg,
                        border: `2px solid #fff`,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`,
                        fontSize: s,
                        boxShadow: `0 2px 8px rgba(0,0,0,0.2)`,
                      }}
                    >
                      {u[c - 1]}
                    </div>
                  </div>
                  <div
                    style={{
                      width: `100%`,
                      background: n.bg,
                      borderRadius: r ? `16px 16px 0 0` : t === 0 ? `14px 14px 0 0` : `12px 12px 0 0`,
                      padding: r ? `18px 10px` : t === 0 ? `14px 8px` : `11px 6px`,
                      minHeight: n.minH,
                      display: `flex`,
                      flexDirection: `column`,
                      alignItems: `center`,
                      justifyContent: `center`,
                      position: `relative`,
                      overflow: `hidden`,
                      border: `${r ? 1.5 : 1}px solid ${n.border}`,
                      borderBottom: `none`,
                    }}
                  >
                    <div
                      style={{
                        position: `absolute`,
                        top: 0,
                        left: 0,
                        right: 0,
                        height: `40%`,
                        background: `linear-gradient(180deg,rgba(255,255,255,.18),transparent)`,
                        borderRadius: r ? `16px 16px 0 0` : `14px 14px 0 0`,
                        pointerEvents: `none`,
                      }}
                    />
                    <div
                      style={{
                        position: `absolute`,
                        bottom: 5,
                        left: `50%`,
                        transform: `translateX(-50%)`,
                        fontSize: r ? 28 : 22,
                        fontWeight: 900,
                        color: `rgba(255,255,255,.08)`,
                      }}
                    >
                      {c}
                    </div>
                    {e.students.map((e, n) => (
                      <div key={e.id}>
                        {n > 0 && (
                          <div
                            style={{
                              borderTop: `1px solid rgba(255,255,255,.2)`,
                              margin: `5px 0`,
                            }}
                          />
                        )}
                        <div
                          style={{
                            textAlign: `center`,
                          }}
                        >
                          <div
                            style={{
                              color: `#fff`,
                              fontWeight: 900,
                              fontSize: r ? 13 : t === 0 ? 11.5 : 10.5,
                              lineHeight: 1.5,
                              textShadow: `0 1px 4px rgba(0,0,0,.3)`,
                            }}
                          >
                            {e.name.split(` `).slice(0, 3).join(` `)}
                          </div>
                          <div
                            style={{
                              fontSize: 9,
                              color: `rgba(255,255,255,.6)`,
                              marginTop: 2,
                            }}
                          >
                            {e.group}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div
                      style={{
                        background: `rgba(255,255,255,.2)`,
                        border: `1px solid rgba(255,255,255,.35)`,
                        borderRadius: 20,
                        padding: r ? `5px 16px` : `4px 12px`,
                        marginTop: r ? 11 : 9,
                      }}
                    >
                      <span
                        style={{
                          color: `#fff`,
                          fontSize: r ? 16 : 13,
                          fontWeight: 900,
                          textShadow: `0 1px 4px rgba(0,0,0,.2)`,
                        }}
                      >
                        {e.stars}
                        {` ⭐`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            style={{
              textAlign: `center`,
              color: THEME.textLight,
              padding: `20px 0 30px`,
              fontFamily: `Amiri,serif`,
              fontSize: 16,
            }}
          >{`لم تُمنح نجوم بعد ⭐`}</div>
        )}
      </div>
      <SectionTitle>{`ترتيب جميع الطالبات`}</SectionTitle>
      <div
        style={{
          background: THEME.cardBg,
          borderRadius: 13,
          border: `1px solid ${THEME.borderCol}`,
          overflow: `hidden`,
          boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
        }}
      >
        {s.length ? (
          s.map((e, n) => {
            let r = n + 1;
            let i = m(r);
            let a = Math.round((e.stars / o) * 100);
            let c = r === 1 ? `🥇` : r === 2 ? `🥈` : r === 3 ? `🥉` : null;
            return (
              <div
                key={n}
                style={{
                  borderBottom: n < s.length - 1 ? `1px solid ${THEME.borderCol}` : `none`,
                }}
              >
                <div
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    padding: `10px 16px 6px`,
                    background: r <= 3 ? i.bg : THEME.subtleBg,
                    borderBottom: `0.5px solid ${r <= 3 ? i.border : THEME.borderCol}`,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 9,
                      background: r <= 3 ? i.iconBg : THEME.subtleBg,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                      fontSize: r <= 3 ? 15 : 13,
                      fontWeight: 900,
                      flexShrink: 0,
                      boxShadow: r <= 3 ? `0 2px 8px rgba(0,0,0,0.15)` : `none`,
                      color: r <= 3 ? `#fff` : THEME.textMid,
                    }}
                  >
                    {c || r}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 5,
                      background: r <= 3 ? `${i.border}30` : THEME.primaryPale,
                      borderRadius: 10,
                      overflow: `hidden`,
                    }}
                  >
                    <div
                      style={{
                        height: `100%`,
                        width: `${a}%`,
                        background: i.barColor,
                        borderRadius: 10,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontWeight: 900,
                      fontSize: 13,
                      color: i.numColor,
                      flexShrink: 0,
                    }}
                  >
                    {`⭐ `}
                    {e.stars}
                    {e.students.length > 1 && (
                      <span
                        style={{
                          fontSize: 11,
                          color: THEME.textLight,
                          marginRight: 4,
                        }}
                      >
                        {`(`}
                        {e.students.length}
                        {`)`}
                      </span>
                    )}
                  </div>
                </div>
                {e.students.map((e, n) => (
                  <div
                    key={e.id}
                    style={{
                      display: `flex`,
                      alignItems: `center`,
                      gap: 10,
                      padding: `8px 14px 8px 14px`,
                      borderTop: n > 0 ? `1px dashed ${THEME.borderCol}` : `none`,
                      background: r <= 3 ? i.bg : `transparent`,
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                      }}
                    />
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
                          color: THEME.textDark,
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
                  </div>
                ))}
              </div>
            );
          })
        ) : (
          <EmptyState icon={`🏆`} text={`لا توجد بيانات`} />
        )}
      </div>
    </div>
  );
}
