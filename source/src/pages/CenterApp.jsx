import * as React from "react";
import {
  IconLayoutDashboard,
  IconUsers,
  IconCircles,
  IconTrophy,
  IconChartBar,
  IconMedal,
  IconUserPlus,
  IconFileImport,
  IconPrinter,
  IconLink,
  IconSchool,
  IconCreditCard,
  IconSettings,
  IconCrown,
  IconLogout,
  IconStar,
  IconDots,
  IconGift,
  IconUserCircle,
} from "@tabler/icons-react";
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
import { useCenterData, useLiveValue } from "../data";
import { setGender } from "../theme";
import { CenterAdminModal } from "./CenterAdminModal";
import { CertificateModal, StudentCertificates } from "./Certificate";
import { LoadingScreen } from "./LoadingScreen";

const TABS = [
  { id: `dashboard`, label: `الرئيسية`, Icon: IconLayoutDashboard, tone: `pink` },
  { id: `students`, label: `الطالبات`, Icon: IconUsers, tone: `blue` },
  { id: `groups`, label: `الحلقات`, Icon: IconCircles, tone: `green` },
  { id: `leaderboard`, label: `لوحة الشرف`, Icon: IconTrophy, tone: `yellow` },
  { id: `reports`, label: `التقارير`, Icon: IconChartBar, tone: `blue` },
  { id: `levels`, label: `المستويات`, Icon: IconMedal, tone: `pink` },
];
const TONES = {
  pink: [`var(--primary-pale)`, `var(--primary-600)`],
  blue: [`var(--second-pale)`, `var(--second-dark)`],
  green: [`#E6F9EF`, `#159A5E`],
  yellow: [`#FFF6D6`, `#C98A00`],
  gray: [`#F6F0F3`, `var(--ink-2)`],
  red: [`#FFECEC`, `#E5484D`],
};
function NavIcon({ Icon, tone }) {
  const [bg, fg] = TONES[tone] || TONES.gray;
  return (
    <span className={`ico`} style={{ background: bg, color: fg }}>
      <Icon size={18} stroke={1.9} />
    </span>
  );
}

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
  let [certFor, setCertFor] = React.useState(null);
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
  const requests = useLiveValue(isManager ? `centers/${cid}/requests` : null);
  const reqCount = Object.keys(requests || {}).length;
  const menuItems = [
    {
      label: `إضافة طالبة`,
      Icon: IconUserPlus,
      tone: `pink`,
      action: () => setH(true),
    },
    isManager && {
      label: `استيراد`,
      Icon: IconFileImport,
      tone: `blue`,
      action: () => setX(true),
    },
    {
      label: `طباعة لوحة الشرف`,
      Icon: IconPrinter,
      tone: `gray`,
      action: () => setS(true),
    },
    {
      label: `رابط لوحة النجوم`,
      Icon: IconLink,
      tone: `blue`,
      action: () => setAdminTab(`link`),
    },
    isManager && {
      label: `المعلمات`,
      badge: reqCount,
      Icon: IconSchool,
      tone: `green`,
      action: () => setAdminTab(`members`),
    },
    isManager && {
      label: `الاشتراك`,
      Icon: IconCreditCard,
      tone: `yellow`,
      action: () => setAdminTab(`subscription`),
    },
    isManager && {
      label: `الإعدادات`,
      Icon: IconSettings,
      tone: `gray`,
      action: () => setY(true),
    },
    {
      label: `حسابي`,
      Icon: IconUserCircle,
      tone: `blue`,
      action: () => setAdminTab(`account`),
    },
    isAdmin && {
      label: `لوحة المالكة`,
      Icon: IconCrown,
      tone: `yellow`,
      action: () => (location.hash = `#/admin`),
    },
    {
      label: `خروج`,
      danger: true,
      Icon: IconLogout,
      tone: `red`,
      action: onSignOut,
    },
  ].filter(Boolean);
  React.useEffect(() => {
    if (!d) setGender(o.gender === `boys` ? `boys` : `girls`);
  }, [d, o.gender]);
  const trialLeft =
    info?.status === `trial` ? Math.max(0, Math.ceil(((info.expiresAt || 0) - Date.now()) / 86400000)) : null;
  if (d) {
    return <LoadingScreen />;
  }
  const tab = TABS.find((t) => t.id === n) || TABS[0];
  const go = (id) => {
    setN(id);
    setDe(false);
    window.scrollTo({ top: 0 });
  };
  const tools = menuItems.filter((m) => !m.danger);
  const logoutItem = menuItems.find((m) => m.danger);
  const roleText = isManager
    ? `مديرة المركز`
    : `معلمة · ${Object.values(member?.groups || {}).join(`، `) || `بدون حلقات`}`;
  const openGrant = () => {
    setPreSelected(null);
    set_(true);
  };
  return (
    <div className={`shell`}>
      <style>{`
        @keyframes spin { to { transform:rotate(360deg) } }
        @keyframes flashPink {
          0%   { box-shadow:0 0 0 0 rgba(var(--primary-rgb),0); }
          30%  { box-shadow:0 0 0 7px rgba(var(--primary-rgb),0.3); background:var(--primary-50); }
          100% { box-shadow:0 4px 16px rgba(var(--primary-rgb),0.06); background:#FFFFFF; }
        }
        .card-flash { animation: flashPink 0.9s ease forwards; }
      `}</style>
      <aside className={`sidebar`}>
        <div className={`brand`}>
          <span className={`brand-mark`}>
            <IconStar size={20} stroke={2.2} />
          </span>
          {`لوحة النجوم`}
        </div>
        <div className={`center-card`}>
          <CenterLogo s={o} size={40} />
          <div className={`meta`}>
            <div className={`c-name`}>{o.centerName}</div>
            <div className={`c-role`}>{roleText}</div>
          </div>
        </div>
        {TABS.map((t) => (
          <button key={t.id} className={`nav-item${n === t.id ? ` active` : ``}`} onClick={() => go(t.id)}>
            <NavIcon Icon={t.Icon} tone={t.tone} />
            {t.label}
          </button>
        ))}
        <div className={`nav-label`}>{`الأدوات`}</div>
        {tools.map((m) => (
          <button key={m.label} className={`nav-item`} onClick={m.action}>
            <NavIcon Icon={m.Icon} tone={m.tone} />
            {m.label}
            {m.badge > 0 && <span className={`nav-badge`}>{m.badge}</span>}
          </button>
        ))}
        <div className={`sidebar-foot`}>
          <div
            style={{
              fontSize: 12,
              color: `var(--ink-3)`,
              padding: `0 10px 6px`,
              direction: `ltr`,
              textAlign: `right`,
            }}
          >
            {user?.email}
          </div>
          {logoutItem && (
            <button className={`nav-item danger`} onClick={logoutItem.action}>
              <NavIcon Icon={logoutItem.Icon} tone={`red`} />
              {logoutItem.label}
            </button>
          )}
        </div>
      </aside>
      <div className={`content`}>
        <header className={`topbar`}>
          <span className={`mobile-only`} style={{ alignItems: `center` }}>
            <CenterLogo s={o} size={34} />
          </span>
          <h1>
            <span className={`desktop-only`} style={{ display: `inline-flex` }}>
              <NavIcon Icon={tab.Icon} tone={tab.tone} />
            </span>
            {tab.label}
          </h1>
          <div className={`spacer`} />
          {trialLeft !== null && (
            <button
              className={`trial-chip`}
              onClick={() => isManager && setAdminTab(`subscription`)}
              title={`الفترة التجريبية`}
            >
              <IconGift size={15} />
              {trialLeft <= 1 ? `آخر يوم تجريبي` : `${trialLeft} أيام تجريبية`}
            </button>
          )}
          <button className={`grant-btn desktop-only`} onClick={openGrant} title={`Ctrl+G`}>
            <IconStar size={18} stroke={2.2} />
            {`منح نجوم`}
          </button>
        </header>
        <main className={`page`}>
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
      </div>
      <nav className={`bottom-nav`}>
        {[TABS[0], TABS[1]].map((t) => (
          <button key={t.id} className={n === t.id ? `active` : ``} onClick={() => go(t.id)}>
            <t.Icon size={22} stroke={1.8} />
            {t.label}
          </button>
        ))}
        <button onClick={openGrant} aria-label={`منح نجوم`}>
          <span className={`fab`}>
            <IconStar size={24} stroke={2.2} />
          </span>
        </button>
        <button className={n === `leaderboard` ? `active` : ``} onClick={() => go(`leaderboard`)}>
          <IconTrophy size={22} stroke={1.8} />
          {`الشرف`}
        </button>
        <button className={de ? `active` : ``} onClick={() => setDe(true)}>
          <span style={{ position: `relative`, display: `inline-flex` }}>
            <IconDots size={22} stroke={1.8} />
            {reqCount > 0 && (
              <span
                style={{
                  position: `absolute`,
                  top: -4,
                  left: -8,
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  background: `#FFB800`,
                }}
              />
            )}
          </span>
          {`المزيد`}
        </button>
      </nav>
      {de && (
        <>
          <div className={`sheet-backdrop`} onClick={() => setDe(false)} />
          <div className={`sheet`}>
            <div className={`sheet-grip`} />
            {TABS.slice(2)
              .filter((t) => t.id !== `leaderboard`)
              .map((t) => (
                <button
                  key={t.id}
                  className={`nav-item${n === t.id ? ` active` : ``}`}
                  onClick={() => go(t.id)}
                >
                  <NavIcon Icon={t.Icon} tone={t.tone} />
                  {t.label}
                </button>
              ))}
            <div className={`nav-label`}>{`الأدوات`}</div>
            {menuItems.map((m) => (
              <button
                key={m.label}
                className={`nav-item${m.danger ? ` danger` : ``}`}
                onClick={() => {
                  setDe(false);
                  m.action();
                }}
              >
                <NavIcon Icon={m.Icon} tone={m.danger ? `red` : m.tone} />
                {m.label}
                {m.badge > 0 && <span className={`nav-badge`}>{m.badge}</span>}
              </button>
            ))}
          </div>
        </>
      )}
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
        member={member}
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
        extra={
          se && (
            <StudentCertificates
              cid={cid}
              student={se}
              toast={O}
              onIssue={(prefill) => setCertFor({ student: se, prefill })}
            />
          )
        }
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
      <CertificateModal
        open={!!certFor}
        onClose={() => setCertFor(null)}
        cid={cid}
        student={certFor ? i.students.find((s) => s.id === certFor.student.id) || certFor.student : null}
        prefill={certFor?.prefill}
        settings={o}
        teacherName={member?.name}
        toast={O}
      />
    </div>
  );
}
