import { CertTypesEditor } from "./CertTypesEditor";
import { GenderPicker } from "../pages/GenderPicker";
import { ACCENT_DEFAULT } from "../theme";
import { alertDialog } from "./dialogs";
import * as React from "react";
import { LEVEL_ICONS, THEME } from "./constants";
import { Btn, CenterLogo, Input, Modal } from "./primitives";

export function SettingsModal({ open, onClose, settings, onSave, onClearData, onGetGroups }) {
  let [o, setO] = React.useState({
    ...settings,
  });
  let [c, setC] = React.useState(`general`);
  let dRef = React.useRef();
  React.useEffect(() => {
    if (open) {
      setO({
        ...settings,
        levels: [...settings.levels],
        categories: [...settings.categories],
      });
      setC(`general`);
    }
  }, [open, settings]);
  let f = [`#FF4F93`, `#1E7BE8`, `#1BA7E0`, `#1DB370`, `#8E5CF0`, `#FF8A3D`, `#FFB800`, `#E0357A`];
  let p = [`🕌`, `📖`, `⭐`, `🌙`, `🏆`, `🌿`, `✨`, `🎓`, `🌺`, `🕋`, `🌸`, `🏅`];
  let m = (e) => {
    let t = e.target.files[0];
    if (!t) {
      return;
    }
    if (t.size > 500 * 1024) {
      alertDialog(`حجم الصورة كبير جداً — الحد الأقصى 500 كيلوبايت`);
      return;
    }
    let fileReader = new FileReader();
    fileReader.onload = (e) =>
      setO((t) => ({
        ...t,
        centerLogo: e.target.result,
      }));
    fileReader.readAsDataURL(t);
  };
  let h = (e, t, n) =>
    setO((r) => ({
      ...r,
      levels: r.levels.map((r, i) => {
        if (i === e) {
          return {
            ...r,
            [t]: t === `min` || t === `max` ? parseInt(n) || 0 : n,
          };
        }
        return r;
      }),
    }));
  let g = () =>
    setO((e) => ({
      ...e,
      levels: [
        ...e.levels,
        {
          id: `l` + Date.now(),
          name: `مستوى جديد`,
          icon: `🏅`,
          min: 0,
          max: 9999,
          color: `#374151`,
          bg: `#F3F4F6`,
        },
      ],
    }));
  let _ = (e) =>
    setO((t) => ({
      ...t,
      levels: t.levels.filter((t, n) => n !== e),
    }));
  let v = (e, t, n) =>
    setO((r) => ({
      ...r,
      categories: r.categories.map((r, i) => {
        if (i === e) {
          return {
            ...r,
            [t]: t === `pts` || t === `min` ? parseInt(n) || 0 : n,
          };
        }
        return r;
      }),
    }));
  let y = () =>
    setO((e) => ({
      ...e,
      categories: [
        ...e.categories,
        {
          id: `c` + Date.now(),
          label: `معيار جديد`,
          icon: `⭐`,
          pts: 1,
        },
      ],
    }));
  let b = (e) =>
    setO((t) => ({
      ...t,
      categories: t.categories.filter((t, n) => n !== e),
    }));
  return (
    <Modal open={open} onClose={onClose} title={`⚙️ إعدادات المركز`} wide>
      <div
        style={{
          display: `flex`,
          gap: 5,
          marginBottom: 20,
          background: THEME.subtleBg,
          borderRadius: 11,
          padding: 4,
        }}
      >
        {[
          [`general`, `🏫 عام`],
          [`ticker`, `📜 الشريط`],
          [`levels`, `🎖️ المستويات`],
          [`categories`, `⭐ المعايير`],
          [`certs`, `🎓 الشهادات`],
          [`clear`, `🗑️ مسح`],
        ].map(([e, t]) => (
          <button
            key={e}
            onClick={() => setC(e)}
            style={{
              flex: 1,
              padding: `8px 4px`,
              borderRadius: 8,
              border: `none`,
              cursor: `pointer`,
              fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
              fontWeight: 700,
              fontSize: 11,
              background: c === e ? THEME.cardBg : `transparent`,
              color: c === e ? THEME.textDark : THEME.textLight,
              boxShadow: c === e ? `0 1px 4px rgba(0,0,0,0.08)` : `none`,
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {c === `general` && (
        <>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: THEME.textMid, display: `block`, marginBottom: 10 }}>{`نوع المركز`}</label>
            <GenderPicker
              value={o.gender === `boys` ? `boys` : `girls`}
              onChange={(g) =>
                setO((t) => ({
                  ...t,
                  gender: g,
                  accentColor: t.accentColor === ACCENT_DEFAULT[t.gender === `boys` ? `boys` : `girls`] ? ACCENT_DEFAULT[g] : t.accentColor,
                }))
              }
            />
            <div style={{ fontSize: 11.5, color: THEME.textLight, marginTop: 6 }}>{`يغيّر ألوان التطبيق ولوحة العرض وصيغة الكلام (طالبات/طلاب) بعد الحفظ`}</div>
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
                marginBottom: 10,
              }}
            >{`شعار المركز`}</label>
            <div
              style={{
                display: `flex`,
                alignItems: `center`,
                gap: 14,
              }}
            >
              <CenterLogo s={o} size={60} />
              <div
                style={{
                  flex: 1,
                }}
              >
                <input
                  ref={dRef}
                  type={`file`}
                  accept={`image/*`}
                  onChange={m}
                  style={{
                    display: `none`,
                  }}
                />
                <Btn
                  variant={`ghost`}
                  onClick={() => dRef.current.click()}
                  style={{
                    width: `100%`,
                    justifyContent: `center`,
                    marginBottom: 8,
                  }}
                >{`📸 رفع صورة الشعار`}</Btn>
                <div
                  style={{
                    fontSize: 11,
                    color: THEME.textLight,
                    textAlign: `center`,
                    marginBottom: 4,
                  }}
                >{`الحد الأقصى: 500 كيلوبايت`}</div>
                {o.centerLogo && (
                  <Btn
                    variant={`danger`}
                    onClick={() =>
                      setO((e) => ({
                        ...e,
                        centerLogo: null,
                      }))
                    }
                    style={{
                      width: `100%`,
                      justifyContent: `center`,
                      fontSize: 12,
                    }}
                  >{`🗑️ حذف`}</Btn>
                )}
              </div>
            </div>
            {!o.centerLogo && (
              <div
                style={{
                  marginTop: 10,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    color: THEME.textLight,
                    marginBottom: 7,
                  }}
                >{`أو اختر رمزاً:`}</div>
                <div
                  style={{
                    display: `flex`,
                    flexWrap: `wrap`,
                    gap: 6,
                  }}
                >
                  {p.map((e) => (
                    <button
                      key={e}
                      onClick={() =>
                        setO((t) => ({
                          ...t,
                          centerEmoji: e,
                        }))
                      }
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 9,
                        fontSize: 20,
                        cursor: `pointer`,
                        border: `2px solid ${o.centerEmoji === e ? THEME.gold : THEME.borderCol}`,
                        background: o.centerEmoji === e ? `#FFFBEB` : THEME.subtleBg,
                      }}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            )}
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
            >{`اسم المركز`}</label>
            <Input
              value={o.centerName}
              onChange={(e) =>
                setO((t) => ({
                  ...t,
                  centerName: e.target.value,
                }))
              }
              placeholder={`اسم المركز`}
            />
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
            >{`🏆 أفضل حلقة هذا الأسبوع`}</label>
            <select
              value={o.bestGroup || ``}
              onChange={(e) =>
                setO((t) => ({
                  ...t,
                  bestGroup: e.target.value,
                }))
              }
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
              <option value={``}>{`— لا توجد حلقة مختارة —`}</option>
              {onGetGroups &&
                onGetGroups().map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
            </select>
            <Input
              value={o.bestGroupWeek || ``}
              onChange={(e) =>
                setO((t) => ({
                  ...t,
                  bestGroupWeek: e.target.value,
                }))
              }
              placeholder={`مثال: الأسبوع الثالث - رمضان 1446`}
            />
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
            >{`عنوان لوحة الشرف`}</label>
            <Input
              value={o.leaderboardTitle || ``}
              onChange={(e) =>
                setO((t) => ({
                  ...t,
                  leaderboardTitle: e.target.value,
                }))
              }
              placeholder={`المتميزات في حفظ القرآن الكريم`}
            />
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
            >{`العنوان الفرعي`}</label>
            <Input
              value={o.centerSubtitle}
              onChange={(e) =>
                setO((t) => ({
                  ...t,
                  centerSubtitle: e.target.value,
                }))
              }
              placeholder={`لوحة النجوم`}
            />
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
                marginBottom: 8,
              }}
            >{`لون التمييز`}</label>
            <div
              style={{
                display: `flex`,
                gap: 7,
                flexWrap: `wrap`,
              }}
            >
              {f.map((e) => (
                <button
                  key={e}
                  onClick={() =>
                    setO((t) => ({
                      ...t,
                      accentColor: e,
                    }))
                  }
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: e,
                    border: `3px solid ${o.accentColor === e ? `#0F172A` : `transparent`}`,
                    cursor: `pointer`,
                  }}
                />
              ))}
            </div>
          </div>
          <div
            style={{
              background: o.accentColor,
              borderRadius: 11,
              padding: `13px 16px`,
              display: `flex`,
              alignItems: `center`,
              gap: 12,
            }}
          >
            <CenterLogo s={o} size={40} />
            <div>
              <div
                style={{
                  color: `#fff`,
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                {o.centerName || `اسم المركز`}
              </div>
              <div
                style={{
                  color: `rgba(255,255,255,0.7)`,
                  fontSize: 11,
                }}
              >
                {o.centerSubtitle}
              </div>
            </div>
          </div>
        </>
      )}
      {c === `certs` && <CertTypesEditor settings={o} setSettings={setO} />}
      {c === `ticker` && (
        <>
          <div
            style={{
              background: THEME.primaryPale,
              border: `1px solid ${THEME.primaryLight}`,
              borderRadius: 9,
              padding: `10px 13px`,
              fontSize: 12,
              color: THEME.primary,
              marginBottom: 16,
            }}
          >{`📜 العبارات تظهر في الشريط المتحرك بالرئيسية ولوحة الشرف — تنتقل كل 5 ثوانٍ`}</div>
          <div
            style={{
              display: `flex`,
              flexDirection: `column`,
              gap: 8,
              marginBottom: 14,
            }}
          >
            {(o.tickerMessages || []).map((value, t) => (
              <div
                key={t}
                style={{
                  display: `flex`,
                  gap: 8,
                  alignItems: `center`,
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    background: THEME.primaryPale,
                    color: THEME.primary,
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    fontSize: 12,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {t + 1}
                </div>
                <input
                  value={value}
                  onChange={(e) => {
                    let n = [...(o.tickerMessages || [])];
                    n[t] = e.target.value;
                    setO((e) => ({
                      ...e,
                      tickerMessages: n,
                    }));
                  }}
                  style={{
                    flex: 1,
                    padding: `10px 13px`,
                    border: `1.5px solid ${THEME.primaryLight}`,
                    borderRadius: 10,
                    fontFamily: `Amiri,Cairo,sans-serif`,
                    fontSize: 14,
                    color: THEME.textDark,
                    background: THEME.subtleBg,
                    outline: `none`,
                  }}
                />
                <Btn
                  variant={`danger`}
                  onClick={() => {
                    let e = (o.tickerMessages || []).filter((e, n) => n !== t);
                    setO((t) => ({
                      ...t,
                      tickerMessages: e,
                    }));
                  }}
                  style={{
                    padding: `8px 10px`,
                  }}
                >{`🗑️`}</Btn>
              </div>
            ))}
          </div>
          <Btn
            variant={`ghost`}
            onClick={() =>
              setO((e) => ({
                ...e,
                tickerMessages: [...(e.tickerMessages || []), ``],
              }))
            }
            style={{
              width: `100%`,
              justifyContent: `center`,
            }}
          >{`➕ إضافة عبارة`}</Btn>
          {(o.tickerMessages || []).length > 0 && (
            <div
              style={{
                marginTop: 16,
                background: THEME.primaryPale,
                border: `1.5px solid ${THEME.primaryLight}`,
                borderRadius: 14,
                padding: `14px 18px`,
                textAlign: `center`,
              }}
            >
              <div
                style={{
                  fontFamily: `Amiri,serif`,
                  fontSize: 16,
                  color: THEME.primary,
                  fontWeight: 700,
                }}
              >
                {`✨ `}
                {o.tickerMessages[0]}
                {` ✨`}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: THEME.textLight,
                  marginTop: 6,
                }}
              >{`معاينة العبارة الأولى`}</div>
            </div>
          )}
        </>
      )}
      {c === `levels` && (
        <>
          <div
            style={{
              background: `#FFFBEB`,
              border: `1px solid #FDE68A`,
              borderRadius: 9,
              padding: `9px 12px`,
              fontSize: 12,
              color: `#92400E`,
              marginBottom: 14,
            }}
          >{`💡 حددي نطاق النجوم لكل مستوى`}</div>
          <div
            style={{
              display: `flex`,
              flexDirection: `column`,
              gap: 10,
              marginBottom: 12,
            }}
          >
            {o.levels.map((e, t) => (
              <div
                key={e.id}
                style={{
                  background: THEME.subtleBg,
                  borderRadius: 11,
                  padding: `12px 13px`,
                  border: `1px solid ${THEME.borderCol}`,
                }}
              >
                <div
                  style={{
                    display: `flex`,
                    gap: 7,
                    alignItems: `center`,
                    marginBottom: 9,
                  }}
                >
                  <select
                    value={e.icon}
                    onChange={(e) => h(t, `icon`, e.target.value)}
                    style={{
                      width: 52,
                      height: 35,
                      borderRadius: 8,
                      border: `1px solid ${THEME.borderCol}`,
                      background: THEME.cardBg,
                      fontSize: 17,
                      cursor: `pointer`,
                      outline: `none`,
                    }}
                  >
                    {LEVEL_ICONS.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                  <Input
                    value={e.name}
                    onChange={(e) => h(t, `name`, e.target.value)}
                    placeholder={`اسم المستوى`}
                    style={{
                      flex: 1,
                    }}
                  />
                  <Btn
                    variant={`danger`}
                    onClick={() => _(t)}
                    style={{
                      padding: `7px 10px`,
                    }}
                  >{`🗑️`}</Btn>
                </div>
                <div
                  style={{
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr 1fr`,
                    gap: 8,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: THEME.textLight,
                        marginBottom: 4,
                      }}
                    >{`من نجمة`}</div>
                    <Input
                      type={`number`}
                      value={e.min}
                      onChange={(e) => h(t, `min`, e.target.value)}
                      placeholder={`0`}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: THEME.textLight,
                        marginBottom: 4,
                      }}
                    >{`إلى نجمة`}</div>
                    <Input
                      type={`number`}
                      value={e.max >= 9999 ? `` : e.max}
                      onChange={(e) => h(t, `max`, e.target.value || 9999)}
                      placeholder={`∞`}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: THEME.textLight,
                        marginBottom: 4,
                      }}
                    >{`لون`}</div>
                    <input
                      type={`color`}
                      value={e.color}
                      onChange={(e) => h(t, `color`, e.target.value)}
                      style={{
                        width: `100%`,
                        height: 37,
                        borderRadius: 8,
                        border: `1px solid ${THEME.borderCol}`,
                        cursor: `pointer`,
                        padding: 2,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Btn
            variant={`ghost`}
            onClick={g}
            style={{
              width: `100%`,
              justifyContent: `center`,
            }}
          >{`➕ إضافة مستوى`}</Btn>
        </>
      )}
      {c === `categories` && (
        <>
          <div
            style={{
              background: `#FFFBEB`,
              border: `1px solid #FDE68A`,
              borderRadius: 9,
              padding: `9px 12px`,
              fontSize: 12,
              color: `#92400E`,
              marginBottom: 14,
            }}
          >{`💡 حددي المعايير وعدد النجوم لكل إنجاز`}</div>
          <div
            style={{
              display: `flex`,
              flexDirection: `column`,
              gap: 8,
              marginBottom: 12,
            }}
          >
            {o.categories.map((e, t) => (
              <div
                key={e.id}
                style={{
                  display: `flex`,
                  flexDirection: `column`,
                  gap: 8,
                  background: THEME.subtleBg,
                  borderRadius: 10,
                  padding: `10px 12px`,
                  border: `1px solid ${THEME.borderCol}`,
                }}
              >
                <div
                  style={{
                    display: `flex`,
                    gap: 7,
                    alignItems: `center`,
                  }}
                >
                  <Input
                    value={e.icon}
                    onChange={(e) => v(t, `icon`, e.target.value)}
                    placeholder={`🌟`}
                    style={{
                      width: 46,
                      flexShrink: 0,
                      textAlign: `center`,
                      fontSize: 17,
                      padding: `7px 5px`,
                    }}
                  />
                  <Input
                    value={e.label}
                    onChange={(e) => v(t, `label`, e.target.value)}
                    placeholder={`اسم المعيار`}
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  />
                  <Btn
                    variant={`danger`}
                    onClick={() => b(t)}
                    style={{
                      padding: `7px 10px`,
                      flexShrink: 0,
                    }}
                  >{`🗑️`}</Btn>
                </div>
                <div
                  style={{
                    display: `flex`,
                    alignItems: `center`,
                    gap: 5,
                    justifyContent: `flex-end`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: THEME.textLight,
                      whiteSpace: `nowrap`,
                    }}
                  >{`من:`}</span>
                  <Input
                    type={`number`}
                    value={e.min || 0}
                    onChange={(e) => v(t, `min`, e.target.value)}
                    style={{
                      width: 62,
                      textAlign: `center`,
                      padding: `10px 4px`,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      color: THEME.textLight,
                      whiteSpace: `nowrap`,
                    }}
                  >{`إلى:`}</span>
                  <Input
                    type={`number`}
                    value={e.pts}
                    onChange={(e) => v(t, `pts`, e.target.value)}
                    style={{
                      width: 62,
                      textAlign: `center`,
                      padding: `10px 4px`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <Btn
            variant={`ghost`}
            onClick={y}
            style={{
              width: `100%`,
              justifyContent: `center`,
            }}
          >{`➕ إضافة معيار`}</Btn>
        </>
      )}
      {c === `clear` && (
        <>
          <div
            style={{
              background: `#FEF2F2`,
              border: `1px solid #FECACA`,
              borderRadius: 9,
              padding: `10px 13px`,
              fontSize: 12,
              color: THEME.danger,
              marginBottom: 18,
            }}
          >{`⚠️ تأكدي قبل المسح — العملية لا يمكن التراجع عنها`}</div>
          <div
            style={{
              display: `flex`,
              flexDirection: `column`,
              gap: 10,
            }}
          >
            {[
              {
                label: `🗑️ مسح جميع الطالبات`,
                desc: `يحذف كل بيانات الطالبات نهائياً`,
                key: `students`,
              },
              {
                label: `📋 مسح سجل الإنجازات`,
                desc: `يحذف آخر الإنجازات فقط مع إبقاء الطالبات`,
                key: `achievements`,
              },
              {
                label: `⭐ إعادة نجوم الجميع لصفر`,
                desc: `تصفير نقاط الطالبات مع إبقاء بياناتهن`,
                key: `resetStars`,
              },
              {
                label: `⚙️ إعادة ضبط الإعدادات`,
                desc: `يعيد الإعدادات للافتراضية (المستويات والمعايير)`,
                key: `resetSettings`,
              },
            ].map((e) => (
              <div
                key={e.key}
                style={{
                  background: THEME.subtleBg,
                  borderRadius: 12,
                  padding: `14px 16px`,
                  border: `1px solid ${THEME.borderCol}`,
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
                  >
                    {e.label}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: THEME.textLight,
                    }}
                  >
                    {e.desc}
                  </div>
                </div>
                <Btn
                  variant={`danger`}
                  onClick={() => onClearData(e.key)}
                  style={{
                    flexShrink: 0,
                    fontSize: 12,
                    padding: `8px 14px`,
                  }}
                >{`تنفيذ`}</Btn>
              </div>
            ))}
            <div
              style={{
                background: THEME.subtleBg,
                borderRadius: 12,
                padding: `14px 16px`,
                border: `1px solid ${THEME.borderCol}`,
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: THEME.textDark,
                  marginBottom: 3,
                }}
              >{`👥 حذف طالبات حلقة محددة`}</div>
              <div
                style={{
                  fontSize: 11,
                  color: THEME.textLight,
                  marginBottom: 10,
                }}
              >{`اختاري حلقة لحذف جميع طالباتها`}</div>
              <div
                style={{
                  display: `flex`,
                  gap: 8,
                }}
              >
                <ClearDataPanel onGetGroups={onGetGroups} onClearData={onClearData} />
              </div>
            </div>
          </div>
        </>
      )}
      <div
        style={{
          display: `flex`,
          gap: 10,
          marginTop: 20,
        }}
      >
        <Btn
          variant={`ghost`}
          onClick={onClose}
          style={{
            flex: 1,
          }}
        >{`إلغاء`}</Btn>
        {c !== `clear` && (
          <Btn
            variant={`green`}
            onClick={() => {
              onSave(o);
              onClose();
            }}
            style={{
              flex: 2,
              justifyContent: `center`,
            }}
          >{`💾 حفظ`}</Btn>
        )}
      </div>
    </Modal>
  );
}
export function ClearDataPanel({ onGetGroups, onClearData }) {
  let [n, setN] = React.useState(``);
  let i = onGetGroups ? onGetGroups() : [];
  return (
    <>
      <select
        value={n}
        onChange={(e) => setN(e.target.value)}
        style={{
          flex: 1,
          padding: `9px 12px`,
          border: `1.5px solid ${THEME.borderCol}`,
          borderRadius: 10,
          fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
          fontSize: 13,
          color: THEME.textDark,
          background: THEME.cardBg,
          outline: `none`,
        }}
      >
        <option value={``}>{`— اختر حلقة —`}</option>
        {i.map((e) => (
          <option key={e} value={e}>
            {e}
          </option>
        ))}
      </select>
      <Btn
        variant={`danger`}
        disabled={!n}
        onClick={() => {
          if (n) {
            onClearData(`group:` + n);
            setN(``);
          }
        }}
        style={{
          fontSize: 12,
          padding: `8px 14px`,
        }}
      >{`حذف`}</Btn>
    </>
  );
}
