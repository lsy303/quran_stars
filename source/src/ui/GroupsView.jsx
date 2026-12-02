import * as React from "react";
import { THEME, getLevel } from "./constants";
import { LevelBadge, SectionTitle } from "./primitives";

export function GroupsView({ students, levels }) {
  let n = [...new Set(students.map((e) => e.group))];
  let r = [`#FFEAF2`, `#FFF8DB`, `#EAF7FE`, `#E6F9EF`, `#F3ECFF`, `#FFF1E6`, `#E8FBF8`, `#E7F1FE`];
  let i = [`#FF4F93`, `#E09A00`, `#1BA7E0`, `#1DB370`, `#8E5CF0`, `#FF8A3D`, `#14B8A6`, `#1E7BE8`];
  if (!n.length) {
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
        >{`👥`}</div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 14,
          }}
        >{`لا توجد حلقات بعد`}</div>
      </div>
    );
  }
  let a = n
    .map((t) => {
      let members = students.filter((e) => e.group === t);
      return {
        name: t,
        members,
        avg: members.length ? members.reduce((acc, member) => acc + member.stars, 0) / members.length : 0,
        total: members.reduce((acc, member) => acc + member.stars, 0),
      };
    })
    .sort((e, t) => t.avg - e.avg);
  let o = a[0];
  return (
    <div>
      {o && o.avg > 0 && (
        <div
          style={{
            background: `linear-gradient(135deg,#FEF3C7,#FDE68A)`,
            border: `2px solid ${THEME.gold}`,
            borderRadius: 16,
            padding: `18px 22px`,
            marginBottom: 24,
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
              boxShadow: `0 4px 14px rgba(217,119,6,0.35)`,
            }}
          >{`🏆`}</div>
          <div>
            <div
              style={{
                fontSize: 11,
                color: THEME.gold,
                fontWeight: 700,
                letterSpacing: 1,
                marginBottom: 3,
              }}
            >{`✦ أفضل حلقة هذا الأسبوع ✦`}</div>
            <div
              style={{
                fontSize: 19,
                fontWeight: 900,
                color: THEME.textDark,
                marginBottom: 3,
              }}
            >
              {o.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: THEME.textMid,
              }}
            >
              {o.members.length}
              {` طالبة — متوسط ⭐ `}
              {o.avg.toFixed(1)}
              {` — إجمالي ⭐ `}
              {o.total}
            </div>
          </div>
        </div>
      )}
      <SectionTitle>
        {`👥 الحلقات (`}
        {n.length}
        {`)`}
      </SectionTitle>
      <div
        style={{
          display: `grid`,
          gridTemplateColumns: `repeat(auto-fill,minmax(320px,1fr))`,
          gap: 20,
        }}
      >
        {a.map((e, n) => {
          let o = [...e.members].sort((e, t) => t.stars - e.stars);
          let s = r[n % r.length];
          let c = i[n % i.length];
          let l = n === 0 && e.avg > 0;
          return (
            <div
              key={e.name}
              style={{
                background: THEME.cardBg,
                borderRadius: 20,
                overflow: `hidden`,
                boxShadow: `0 4px 20px ${c}20`,
                border: `1.5px solid ${c}30`,
                position: `relative`,
              }}
            >
              {l && (
                <div
                  style={{
                    position: `absolute`,
                    top: 12,
                    left: 12,
                    background: THEME.gold,
                    color: `#fff`,
                    fontSize: 10,
                    fontWeight: 700,
                    padding: `3px 10px`,
                    borderRadius: 20,
                  }}
                >{`🏆 الأفضل`}</div>
              )}
              <div
                style={{
                  background: s,
                  padding: `18px 20px`,
                  borderBottom: `1px solid ${THEME.borderCol}`,
                }}
              >
                <div
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 16,
                        color: THEME.textDark,
                      }}
                    >
                      {e.name}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: THEME.textMid,
                        marginTop: 3,
                      }}
                    >
                      {e.members.length}
                      {` طالبة`}
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: `center`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 900,
                        color: c,
                      }}
                    >
                      {`⭐ `}
                      {e.total}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: THEME.textLight,
                      }}
                    >{`إجمالي النجوم`}</div>
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 12,
                  }}
                >
                  <div
                    style={{
                      display: `flex`,
                      justifyContent: `space-between`,
                      fontSize: 11,
                      color: THEME.textMid,
                      marginBottom: 4,
                    }}
                  >
                    <span>{`متوسط النجوم`}</span>
                    <span
                      style={{
                        fontWeight: 700,
                      }}
                    >
                      {`⭐ `}
                      {e.avg.toFixed(1)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 6,
                      background: `rgba(0,0,0,0.08)`,
                      borderRadius: 10,
                      overflow: `hidden`,
                    }}
                  >
                    <div
                      style={{
                        height: `100%`,
                        width: `${Math.min(100, (e.avg / (a[0].avg || 1)) * 100)}%`,
                        background: c,
                        borderRadius: 10,
                        transition: `width 0.6s ease`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <div>
                {o.slice(0, 5).map((e, n) => {
                  getLevel(e.stars, levels);
                  let r = [THEME.gold, THEME.blue, THEME.primary][n] || THEME.subtleBg;
                  return (
                    <div
                      key={e.id}
                      style={{
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        padding: `10px 16px`,
                        borderBottom: n < Math.min(4, o.length - 1) ? `1px solid ${THEME.borderCol}` : `none`,
                      }}
                    >
                      <div
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 7,
                          background: r,
                          color: n < 3 ? `#fff` : THEME.textMid,
                          display: `flex`,
                          alignItems: `center`,
                          justifyContent: `center`,
                          fontSize: 11,
                          fontWeight: 900,
                          flexShrink: 0,
                        }}
                      >
                        {n + 1}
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
                      </div>
                      <LevelBadge stars={e.stars} levels={levels} small />
                      <div
                        style={{
                          fontWeight: 800,
                          fontSize: 12,
                          color: c,
                        }}
                      >
                        {`⭐`}
                        {e.stars}
                      </div>
                    </div>
                  );
                })}
                {o.length > 5 && (
                  <div
                    style={{
                      padding: `10px 16px`,
                      fontSize: 12,
                      color: THEME.textLight,
                      textAlign: `center`,
                      fontWeight: 600,
                    }}
                  >
                    {`و `}
                    {o.length - 5}
                    {` طالبة أخرى...`}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
