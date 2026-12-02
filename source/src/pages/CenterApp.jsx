import * as React from "react";
import { DEFAULT_SETTINGS, MAX_ACHIEVEMENTS, THEME, grantedToday } from "../ui/constants";
import { Btn, CenterLogo, ErrorBanner, Toast } from "../ui/primitives";
import { SettingsModal } from "../ui/SettingsModal";
import { ImportModal } from "../ui/ImportModal";
import { AddStudentModal } from "../ui/AddStudentModal";
import { GrantStarsModal } from "../ui/GrantStarsModal";
import { Dashboard } from "../ui/Dashboard";
import { Leaderboard } from "../ui/Leaderboard";
import { LevelsView } from "../ui/LevelsView";
import { BulkGrantModal } from "../ui/BulkGrantModal";
import { StudentsView } from "../ui/StudentsView";
import { ReportsView } from "../ui/ReportsView";
import { CloseSeasonModal } from "../ui/CloseSeasonModal";
import { GroupsView } from "../ui/GroupsView";
import { PrintBoardModal } from "../ui/PrintBoardModal";
import { EditStudentModal } from "../ui/EditStudentModal";
import { StudentHistoryModal } from "../ui/StudentHistoryModal";
import { confirmDialog } from "../ui/dialogs";
import { useCenterData } from "../data";
import { CenterAdminModal } from "./CenterAdminModal";
import { LoadingScreen } from "./LoadingScreen";

const TEACHER_TABS = [
  {
    id: `dashboard`,
    label: `الرئيسية`,
    icon: `🏠`,
  },
  {
    id: `students`,
    label: `الطالبات`,
    icon: `👩‍🎓`,
  },
  {
    id: `groups`,
    label: `الحلقات`,
    icon: `👥`,
  },
  {
    id: `leaderboard`,
    label: `لوحة الشرف`,
    icon: `🏆`,
  },
  {
    id: `reports`,
    label: `التقارير`,
    icon: `📊`,
  },
  {
    id: `levels`,
    label: `المستويات`,
    icon: `🎖️`,
  },
];

// التطبيق الرئيسي للمركز (المديرة والمعلمات)
export function CenterApp({ cid, member, info, user, isAdmin, onSignOut }) {
  const center = useCenterData(cid, member);
  const isManager = center.isManager;
  const i = center.data;
  const o = center.settings;
  const c = center.seasons;
  const d = center.loading;
  const error = center.error;
  const setError = center.setError;
  let [n, setN] = React.useState(`dashboard`);
  let [h, setH] = React.useState(false);
  let [_, set_] = React.useState(false);
  let [y, setY] = React.useState(false);
  let [x, setX] = React.useState(false);
  let [S, setS] = React.useState(false);
  let [te, setTe] = React.useState(false);
  let [re, setRe] = React.useState(null);
  let [ae, setAe] = React.useState(false);
  let [se, setSe] = React.useState(null);
  let [le, setLe] = React.useState(false);
  let [de, setDe] = React.useState(false);
  let [adminTab, setAdminTab] = React.useState(null);
  let [preSelected, setPreSelected] = React.useState(null);
  let [pe, setPe] = React.useState({
    show: false,
    msg: ``,
    type: `success`,
  });
  let [flashId, setFlashId] = React.useState(null);
  let [E, setE_1] = React.useState(false);
  let [ve, setVe] = React.useState(``);
  const D = true;
  React.useEffect(() => {
    let e = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === `g`) {
        e.preventDefault();
        setPreSelected(null);
        set_(true);
      }
    };
    window.addEventListener(`keydown`, e);
    return () => window.removeEventListener(`keydown`, e);
  }, []);
  let beRef = React.useRef(null);
  let O = (msg, type = `success`) => {
    setPe({
      show: true,
      msg,
      type,
    });
    setTimeout(
      () =>
        setPe((e) => ({
          ...e,
          show: false,
        })),
      3000,
    );
  };
  // حفظ البيانات (يكتب الفروقات فقط، في مسارات الحلقات)
  let xe = async (e) => {
    beRef.current = e;
    const r = await center.saveData(e);
    if (r.ok) {
      setError(null);
    } else {
      setError(`فشل الحفظ`);
      O(
        /permission/i.test(String(r.err?.code || r.err?.message))
          ? `⚠️ لا توجد صلاحية لهذه العملية`
          : `⚠️ فشل الحفظ — تحقق من الإنترنت`,
        `error`,
      );
    }
    return r;
  };
  let Se = async (e) => {
    if ((await center.saveSettings(e)).ok) {
      setError(null);
    } else {
      setError(`فشل حفظ الإعدادات`);
      O(`⚠️ فشل حفظ الإعدادات`, `error`);
    }
  };
  let Ce = (e) => {
    let t = {
      ...i,
      students: [...i.students, e],
    };
    xe(t);
    O(`✅ تم إضافة ${e.name}`);
  };
  let onImport = (e) => {
    let t = new Set(i.students.map((e) => `${e.name}|${e.group}`));
    let n = e.filter((e) => !t.has(`${e.name}|${e.group}`));
    if (!n.length) {
      O(`ℹ️ جميع الطالبات موجودات بالفعل`);
      return;
    }
    let r = {
      ...i,
      students: [...i.students, ...n],
    };
    xe(r);
    O(`📥 تم استيراد ${n.length} طالبة`);
  };
  let Te = ({ studentId, stars, category, note, avatar, studentName, time }) => {
    if (grantedToday(i.achievements, studentId, time)) {
      O(`⚠️ تم منح النجوم لـ ${studentName} اليوم بالفعل`, `error`);
      return;
    }
    let l = {
      students: i.students.map((r) => {
        if (r.id === studentId) {
          return {
            ...r,
            stars: (r.stars || 0) + stars,
            hifzPct: Math.min(100, (r.hifzPct || 0) + (category === `hifz` ? 12 : 4)),
          };
        }
        return r;
      }),
      achievements: [
        {
          studentId,
          studentName,
          avatar,
          stars,
          category,
          note,
          time,
        },
        ...i.achievements,
      ].slice(0, MAX_ACHIEVEMENTS),
    };
    xe(l);
    setFlashId(studentId);
    setTimeout(() => setFlashId(null), 1000);
    O(`⭐ تم منح ${stars} نجمة لـ ${studentName}!`);
  };
  let onDelete = async (e) => {
    if (!(await confirmDialog(`هل تريدين حذف هذه الطالبة؟`, { okText: `حذف` }))) {
      return;
    }
    let t = {
      students: i.students.filter((t) => t.id !== e),
      achievements: i.achievements.filter((t) => t.studentId !== e),
    };
    xe(t);
    O(`🗑️ تم حذف الطالبة`);
  };
  let De = (e) => {
    Se(e);
    O(`✅ تم حفظ إعدادات المركز`);
  };
  let Oe = (e) => {
    let t = {
      ...i,
      students: i.students.map((t) => {
        if (t.id === e.id) {
          return e;
        }
        return t;
      }),
    };
    xe(t);
    O(`✅ تم تعديل بيانات الطالبة`);
  };
  // إغلاق الدورة وأرشفتها (للمديرة فقط)
  let onConfirm = async (e) => {
    let t = `s_${Date.now()}`;
    let n = {
      name: e,
      closedAt: Date.now(),
      students: i.students.map((e) => ({
        id: e.id,
        name: e.name,
        group: e.group,
        avatar: e.avatar,
        stars: e.stars || 0,
      })),
      totalStars: i.students.reduce((acc, student) => acc + (student.stars || 0), 0),
      topStudent: [...i.students].sort((e, t) => (t.stars || 0) - (e.stars || 0))[0]?.name || ``,
    };
    let r = {
      ...c,
      [t]: n,
    };
    const sr = await center.saveSeasons(r);
    if (!sr.ok) {
      O(`⚠️ فشل حفظ الأرشيف — لم يتم تصفير النجوم`, `error`);
      return;
    }
    let o = {
      students: i.students.map((e) => ({
        ...e,
        stars: 0,
        hifzPct: 0,
      })),
      achievements: [],
    };
    await xe(o);
    O(`🗃️ تم أرشفة دورة "${e}" وتصفير النجوم`);
  };
  let onClearData = async (e) => {
    if (e.startsWith(`group:`)) {
      let t = e.replace(`group:`, ``);
      if (!(await confirmDialog(`هل تريدين حذف جميع طالبات حلقة "${t}"؟`, { okText: `حذف` }))) {
        return;
      }
      let n = new Set(i.students.filter((e) => e.group === t).map((e) => e.id));
      let r = {
        students: i.students.filter((e) => e.group !== t),
        achievements: i.achievements.filter((e) => !n.has(e.studentId)),
      };
      xe(r);
      O(`🗑️ تم حذف طالبات حلقة ${t}`);
      return;
    }
    if (
      await confirmDialog(
        {
          students: `هل تريدين مسح جميع الطالبات نهائياً؟`,
          achievements: `هل تريدين مسح سجل الإنجازات؟`,
          resetStars: `هل تريدين إعادة نجوم جميع الطالبات لصفر؟`,
          resetSettings: `هل تريدين إعادة الإعدادات للافتراضية؟`,
        }[e],
        { okText: `نعم، متابعة` },
      )
    ) {
      if (e === `students`) {
        xe({
          students: [],
          achievements: [],
        });
        O(`🗑️ تم مسح جميع الطالبات`);
      } else if (e === `achievements`) {
        xe({
          ...i,
          achievements: [],
        });
        O(`📋 تم مسح سجل الإنجازات`);
      } else if (e === `resetStars`) {
        let students = i.students.map((e) => ({
          ...e,
          stars: 0,
          hifzPct: 0,
        }));
        xe({
          ...i,
          students,
          achievements: [],
        });
        O(`⭐ تم تصفير النجوم`);
      } else if (e === `resetSettings`) {
        Se({
          ...DEFAULT_SETTINGS,
          centerName: o.centerName,
          centerLogo: o.centerLogo,
        });
        O(`⚙️ تم إعادة الإعدادات`);
      }
    }
  };
  let je = o.levels;
  let Me = o.categories;
  // المديرة ترى كل الحلقات، والمعلمة حلقاتها المسندة فقط
  let existingGroups = isManager
    ? [...new Set(i.students.map((e) => e.group).filter(Boolean))]
    : [...new Set([...Object.values(member?.groups || {}), ...i.students.map((e) => e.group)])];
  let Pe = TEACHER_TABS;
  const menuItems = [
    {
      label: `إضافة طالبة`,
      icon: `🌸`,
      action: () => setH(true),
    },
    isManager && {
      label: `استيراد`,
      icon: `📥`,
      action: () => setX(true),
    },
    {
      label: `طباعة لوحة الشرف`,
      icon: `🖨️`,
      action: () => setS(true),
    },
    {
      label: `رابط لوحة النجوم`,
      icon: `🔗`,
      action: () => setAdminTab(`link`),
    },
    isManager && {
      label: `المعلمات`,
      icon: `👩‍🏫`,
      action: () => setAdminTab(`members`),
    },
    isManager && {
      label: `الاشتراك`,
      icon: `💳`,
      action: () => setAdminTab(`subscription`),
    },
    isManager && {
      label: `الإعدادات`,
      icon: `⚙️`,
      action: () => setY(true),
    },
    isAdmin && {
      label: `لوحة المالكة`,
      icon: `👑`,
      action: () => (location.hash = `#/admin`),
    },
    {
      label: `خروج`,
      icon: `🚪`,
      action: onSignOut,
    },
  ].filter(Boolean);
  const trialLeft =
    info?.status === `trial` ? Math.max(0, Math.ceil(((info.expiresAt || 0) - Date.now()) / 86400000)) : null;
  if (d) {
    return <LoadingScreen />;
  }
  return (
    <div
      style={{
        minHeight: `100vh`,
        background: `#F0F7F0`,
        fontFamily: `Cairo,sans-serif`,
        direction: `rtl`,
        color: THEME.textDark,
        overflowX: `hidden`,
      }}
    >
      <style>{`
        @keyframes spin { to { transform:rotate(360deg) } }
        @keyframes flashGreen {
          0%   { box-shadow:0 0 0 0 rgba(74,122,74,0); border-color:#B8D5B8; }
          25%  { box-shadow:0 0 0 6px rgba(74,122,74,0.35); border-color:#4A7A4A; background:#E8F4E8; }
          60%  { box-shadow:0 0 0 10px rgba(74,122,74,0.1); border-color:#5A8A5A; background:#F5FAF5; }
          100% { box-shadow:0 4px 16px rgba(74,122,74,0.1); border-color:#B8D5B8; background:#FFFFFF; }
        }
        .card-flash { animation: flashGreen 0.9s ease forwards; }
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-thumb{background:#B8D5B8;border-radius:10px}
        body{background:#F0F7F0}
      `}</style>
      <header
        style={{
          background: `#fff`,
          borderBottom: `1.5px solid #D4E8D4`,
          position: `sticky`,
          top: 0,
          zIndex: 50,
          boxShadow: `0 2px 12px rgba(74,122,74,0.08)`,
        }}
      >
        <div
          style={{
            display: `flex`,
            alignItems: `center`,
            justifyContent: `space-between`,
            padding: `12px 16px`,
            maxWidth: 1200,
            margin: `0 auto`,
          }}
        >
          <div
            style={{
              display: `flex`,
              alignItems: `center`,
              gap: 10,
              flex: 1,
              minWidth: 0,
            }}
          >
            <CenterLogo s={o} size={40} />
            <div
              style={{
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontFamily: `Amiri,serif`,
                  fontSize: 15,
                  color: `#1A2E1A`,
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                {o.centerName}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: `#8AAA8A`,
                }}
              >
                {o.centerSubtitle}
              </div>
            </div>
          </div>
          <div
            style={{
              display: `flex`,
              alignItems: `center`,
              gap: 8,
              flexShrink: 0,
            }}
          >
            {D && (
              <>
                <Btn
                  variant={`gold`}
                  onClick={() => set_(true)}
                  style={{
                    fontSize: 13,
                    padding: `9px 16px`,
                    fontWeight: 800,
                  }}
                  title={`Ctrl+G`}
                >{`⭐ منح نجوم`}</Btn>
                <div
                  style={{
                    position: `relative`,
                  }}
                >
                  <button
                    onClick={() => setDe((e) => !e)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 11,
                      border: `1.5px solid #D4E8D4`,
                      background: `#F0F7F0`,
                      cursor: `pointer`,
                      color: `#4A7A4A`,
                      fontSize: 20,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                    }}
                  >{`☰`}</button>
                  {de && (
                    <div
                      style={{
                        position: `absolute`,
                        top: 48,
                        left: 0,
                        background: THEME.cardBg,
                        borderRadius: 14,
                        boxShadow: `0 8px 32px rgba(0,0,0,0.18)`,
                        border: `1px solid ${THEME.borderCol}`,
                        minWidth: 160,
                        zIndex: 300,
                        overflow: `hidden`,
                      }}
                    >
                      {menuItems.map((e) => (
                        <button
                          key={e.label}
                          onClick={() => {
                            setDe(false);
                            e.action();
                          }}
                          style={{
                            width: `100%`,
                            padding: `12px 16px`,
                            border: `none`,
                            background: `transparent`,
                            cursor: `pointer`,
                            fontFamily: `Cairo,sans-serif`,
                            fontSize: 13,
                            fontWeight: 600,
                            color: e.label === `خروج` ? THEME.danger : THEME.textDark,
                            textAlign: `right`,
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            borderBottom: `1px solid ${THEME.borderCol}`,
                          }}
                        >
                          <span>{e.icon}</span>
                          {` `}
                          {e.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
        {de && (
          <div
            style={{
              position: `fixed`,
              inset: 0,
              zIndex: 299,
            }}
            onClick={() => setDe(false)}
          />
        )}
        <div
          style={{
            borderTop: `1px solid #D4E8D4`,
            overflowX: `auto`,
          }}
        >
          <div
            style={{
              display: `flex`,
              maxWidth: 1200,
              margin: `0 auto`,
              padding: `0 12px`,
            }}
          >
            {Pe.map((e) => (
              <div
                key={e.id}
                onClick={() => setN(e.id)}
                style={{
                  padding: `10px 14px`,
                  cursor: `pointer`,
                  fontSize: 12,
                  fontWeight: 600,
                  whiteSpace: `nowrap`,
                  color: n === e.id ? `#4A7A4A` : `#8AAA8A`,
                  borderBottom: n === e.id ? `3px solid #4A7A4A` : `3px solid transparent`,
                  transition: `all 0.15s`,
                  display: `flex`,
                  alignItems: `center`,
                  gap: 5,
                }}
              >
                {e.icon}
                {` `}
                {e.label}
              </div>
            ))}
          </div>
        </div>
      </header>
      <main
        style={{
          maxWidth: 1200,
          margin: `0 auto`,
          padding: `22px 16px`,
        }}
      >
        {trialLeft !== null && (
          <div
            style={{
              background: `#FFFBEB`,
              border: `1px solid #FDE68A`,
              borderRadius: 12,
              padding: `10px 14px`,
              marginBottom: 16,
              fontSize: 13,
              color: `#92400E`,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `space-between`,
              gap: 10,
              flexWrap: `wrap`,
            }}
          >
            <span>
              {`🎁 الفترة التجريبية — `}
              {trialLeft <= 1 ? `آخر يوم` : `باقي ${trialLeft} أيام`}
            </span>
            {isManager && (
              <Btn
                variant={`gold`}
                onClick={() => setAdminTab(`subscription`)}
                style={{ fontSize: 12, padding: `7px 14px` }}
              >
                {`💳 تفعيل الاشتراك`}
              </Btn>
            )}
          </div>
        )}
        <ErrorBanner
          error={error}
          onRetry={() => {
            if (beRef.current) {
              xe(beRef.current);
            }
          }}
        />
        {n === `dashboard` && D && (
          <Dashboard
            students={i.students}
            achievements={i.achievements}
            levels={je}
            categories={Me}
            tickerMessages={o.tickerMessages}
          />
        )}
        {n === `leaderboard` && (
          <Leaderboard
            students={i.students}
            levels={je}
            tickerMessages={o.tickerMessages}
            settings={o}
            achievements={i.achievements}
          />
        )}
        {n === `groups` && D && <GroupsView students={i.students} levels={je} />}
        {n === `students` && D && (
          <StudentsView
            students={i.students}
            levels={je}
            flashId={flashId}
            onAdd={() => setH(true)}
            onGrant={(e) => {
              setPreSelected(e);
              set_(true);
            }}
            onBulkGrant={(e) => {
              setVe(e);
              setE_1(true);
            }}
            onDelete={onDelete}
            onEdit={(e) => {
              setRe(e);
              setTe(true);
            }}
            onHistory={(e) => {
              setSe(e);
              setAe(true);
            }}
          />
        )}
        {n === `reports` && D && (
          <ReportsView
            students={i.students}
            levels={je}
            achievements={i.achievements}
            settings={o}
            seasons={c}
            onCloseSeason={isManager ? () => setLe(true) : undefined}
          />
        )}
        {n === `levels` && <LevelsView levels={je} categories={Me} />}
      </main>
      <AddStudentModal
        open={h}
        onClose={() => setH(false)}
        onSave={Ce}
        existingGroups={existingGroups}
        allowNewGroup={isManager}
      />
      <GrantStarsModal
        open={_}
        onClose={() => {
          set_(false);
          setPreSelected(null);
        }}
        onSave={Te}
        students={i.students}
        preSelected={preSelected}
        categories={Me}
        achievements={i.achievements}
      />
      {isManager && (
        <SettingsModal
          open={y}
          onClose={() => setY(false)}
          onSave={De}
          settings={o}
          onClearData={onClearData}
          onGetGroups={() => existingGroups}
        />
      )}
      {isManager && <ImportModal open={x} onClose={() => setX(false)} onImport={onImport} />}
      <CenterAdminModal
        tab={adminTab}
        onTab={setAdminTab}
        onClose={() => setAdminTab(null)}
        cid={cid}
        info={info}
        user={user}
        isManager={isManager}
        existingGroups={existingGroups}
        toast={O}
      />
      <PrintBoardModal open={S} onClose={() => setS(false)} students={i.students} levels={je} settings={o} />
      <EditStudentModal
        open={te}
        onClose={() => {
          setTe(false);
          setRe(null);
        }}
        student={re}
        onSave={Oe}
        existingGroups={existingGroups}
      />
      <StudentHistoryModal
        open={ae}
        onClose={() => {
          setAe(false);
          setSe(null);
        }}
        student={se}
        achievements={i.achievements}
        onDeduct={(e, t) => {
          let n = i.achievements.findIndex((n) => n.studentId === e && n.stars === t);
          let r = n === -1 ? i.achievements : i.achievements.filter((e, t) => t !== n);
          let o = i.students.map((n) => {
            if (n.id === e) {
              return {
                ...n,
                stars: Math.max(0, n.stars - t),
                hifzPct: Math.max(0, (n.hifzPct || 0) - t * 4),
              };
            }
            return n;
          });
          let s = {
            students: o,
            achievements: r,
          };
          xe(s);
          setSe(o.find((t) => t.id === e) || null);
          O(n === -1 ? `↩️ تم سحب ${t} نجوم` : `↩️ تم حذف الإنجاز وتصحيح ${t} نجوم`);
        }}
        onDeleteEntry={(e) => {
          let t = i.achievements.filter((t) => t !== e);
          let n = i.students.map((t) => {
            if (t.id === e.studentId) {
              return {
                ...t,
                stars: Math.max(0, t.stars - e.stars),
                hifzPct: Math.max(0, (t.hifzPct || 0) - e.stars * 4),
              };
            }
            return t;
          });
          let r = {
            students: n,
            achievements: t,
          };
          xe(r);
          setSe(n.find((t) => t.id === e.studentId) || null);
          O(`🗑️ تم حذف الإنجاز وتصحيح رصيد ${e.studentName || ``}`);
        }}
      />
      <BulkGrantModal
        open={E}
        onClose={() => setE_1(false)}
        group={ve}
        students={i.students}
        categories={Me}
        achievements={i.achievements}
        onSave={(e) => {
          let t = new Set(
            [...new Set(e.map((e) => e.studentId))].filter((e) => !grantedToday(i.achievements, e)),
          );
          let n = e.filter((e) => t.has(e.studentId));
          if (!n.length) {
            O(`⚠️ جميع الطالبات المحددات أُعطين نجومهن اليوم بالفعل`, `error`);
            return;
          }
          let r = Date.now();
          let o = [...i.students];
          let s = [...i.achievements];
          n.forEach((e) => {
            o = o.map((t) => {
              if (t.id === e.studentId) {
                return {
                  ...t,
                  stars: t.stars + e.stars,
                  hifzPct: Math.min(100, (t.hifzPct || 0) + (e.category === `hifz` ? 12 : 4)),
                };
              }
              return t;
            });
            s = [
              {
                ...e,
                time: r,
              },
              ...s,
            ];
          });
          s = s.slice(0, MAX_ACHIEVEMENTS);
          let c = {
            students: o,
            achievements: s,
          };
          xe(c);
          let l = [...new Set(n.map((e) => e.studentId))];
          l.forEach((e, t) => {
            setTimeout(() => {
              setFlashId(e);
              setTimeout(
                () =>
                  setFlashId((t) => {
                    if (t === e) {
                      return null;
                    }
                    return t;
                  }),
                900,
              );
            }, t * 80);
          });
          let u = e.length ? new Set(e.map((e) => e.studentId)).size - l.length : 0;
          O(`⭐ تم منح النجوم لـ ${l.length} طالبة في ${ve}${u > 0 ? ` (استُبعدت ${u} أُعطين اليوم)` : ``}`);
        }}
      />
      <CloseSeasonModal
        open={le}
        onClose={() => setLe(false)}
        onConfirm={onConfirm}
        studentsCount={i.students.length}
      />
      <Toast msg={pe.msg} show={pe.show} type={pe.type} />
    </div>
  );
}
