import * as React from "react";
import { THEME, getLevel } from "./constants";
import { Btn, Input, LevelBadge, ProgressBar, SectionTitle } from "./primitives";

export function StudentsView({
  students,
  onAdd,
  onGrant,
  onBulkGrant,
  onDelete,
  onEdit,
  onHistory,
  levels,
  flashId,
}) {
  let [u, setU] = React.useState(``);
  let [f, setF] = React.useState(``);
  let m = [...new Set(students.map((e) => e.group))];
  let h = students
    .filter((e) => e.name.includes(u) || e.group.includes(u))
    .filter((e) => !f || e.group === f)
    .sort((e, t) => e.name.localeCompare(t.name, `ar`));
  return (
    <div>
      <div
        style={{
          display: `flex`,
          alignItems: `center`,
          justifyContent: `space-between`,
          flexWrap: `wrap`,
          gap: 9,
          marginBottom: 18,
        }}
      >
        <SectionTitle>
          {`الطالبات (`}
          {h.length}
          {`)`}
        </SectionTitle>
        <div
          style={{
            display: `flex`,
            gap: 7,
            flexWrap: `wrap`,
          }}
        >
          <Input
            value={u}
            onChange={(e) => setU(e.target.value)}
            placeholder={`🔍 بحث...`}
            style={{
              width: 155,
            }}
          />
          <select
            value={f}
            onChange={(e) => setF(e.target.value)}
            style={{
              padding: `9px 12px`,
              border: `1.5px solid ${THEME.borderCol}`,
              borderRadius: 10,
              fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
              fontSize: 13,
              color: THEME.textDark,
              background: THEME.subtleBg,
              outline: `none`,
            }}
          >
            <option value={``}>{`كل الحلقات`}</option>
            {m.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
          {f && (
            <Btn
              variant={`gold`}
              onClick={() => onBulkGrant(f)}
              style={{
                fontSize: 12,
                padding: `9px 14px`,
              }}
            >{`⭐ منح للحلقة`}</Btn>
          )}
          <Btn variant={`green`} onClick={onAdd}>{`➕ إضافة`}</Btn>
        </div>
      </div>
      {h.length ? (
        <div
          style={{
            display: `grid`,
            gridTemplateColumns: `repeat(auto-fill,minmax(265px,1fr))`,
            gap: 15,
          }}
        >
          {h.map((e) => {
            getLevel(e.stars, levels);
            let pct = e.hifzPct || 0;
            return (
              <div
                key={e.id}
                className={flashId === e.id ? `card-flash` : ``}
                style={{
                  background: THEME.cardBg,
                  borderRadius: 20,
                  padding: 18,
                  boxShadow: `0 4px 16px ${THEME.primary}10`,
                  border: `1.5px solid ${THEME.primaryLight}`,
                  transition: `border-color 0.3s, box-shadow 0.3s, background 0.3s`,
                }}
              >
                <div
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    marginBottom: 11,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: `linear-gradient(135deg,${THEME.primary},${THEME.pink})`,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                      fontSize: 22,
                      flexShrink: 0,
                      boxShadow: `0 4px 12px ${THEME.primary}30`,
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
                        fontSize: 14,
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
                <div
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    gap: 6,
                    marginBottom: 11,
                  }}
                >
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 900,
                      color: THEME.textDark,
                    }}
                  >
                    {e.stars}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: THEME.textLight,
                    }}
                  >{`نجمة`}</span>
                  <span
                    style={{
                      marginRight: `auto`,
                      fontSize: 14,
                    }}
                  >
                    {`⭐`.repeat(Math.min(5, e.stars))}
                    {`☆`.repeat(Math.max(0, 5 - e.stars))}
                  </span>
                </div>
                <div
                  style={{
                    marginBottom: 11,
                  }}
                >
                  <div
                    style={{
                      display: `flex`,
                      justifyContent: `space-between`,
                      fontSize: 11,
                      color: THEME.textLight,
                      marginBottom: 3,
                    }}
                  >
                    <span>{`الحفظ والمراجعة`}</span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: THEME.textDark,
                      }}
                    >
                      {pct}
                      {`%`}
                    </span>
                  </div>
                  <ProgressBar pct={pct} />
                </div>
                <div
                  style={{
                    display: `flex`,
                    gap: 7,
                    paddingTop: 10,
                    borderTop: `1px solid ${THEME.borderCol}`,
                  }}
                >
                  <Btn
                    variant={`green`}
                    onClick={() => onGrant(e)}
                    style={{
                      flex: 1,
                      justifyContent: `center`,
                      fontSize: 12,
                    }}
                  >{`⭐ منح`}</Btn>
                  <Btn
                    variant={`ghost`}
                    onClick={() => onHistory(e)}
                    style={{
                      fontSize: 12,
                      padding: `9px 12px`,
                    }}
                  >{`📋`}</Btn>
                  <Btn
                    variant={`ghost`}
                    onClick={() => onEdit(e)}
                    style={{
                      fontSize: 12,
                      padding: `9px 12px`,
                    }}
                  >{`✏️`}</Btn>
                  <Btn
                    variant={`danger`}
                    onClick={() => onDelete(e.id)}
                    style={{
                      fontSize: 12,
                    }}
                  >{`🗑️`}</Btn>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          style={{
            background: THEME.cardBg,
            borderRadius: 13,
            padding: 50,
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
          >{`👩‍🎓`}</div>
          <div
            style={{
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {u || f ? `لا نتائج` : `لم تُضف طالبات بعد`}
          </div>
        </div>
      )}
    </div>
  );
}
