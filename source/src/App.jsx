import * as React from "react";
import { onAuth, signOut, dbListen } from "./backend";
import { loadSession, centerState, syncEmail } from "./data";
import { DialogHost } from "./ui/dialogs";
import { Login } from "./pages/Login";
import { Landing } from "./pages/Landing";
import { Join, PendingJoin, joining } from "./pages/Join";
import { Signup, creating } from "./pages/Signup";
import { CenterApp } from "./pages/CenterApp";
import { Board } from "./pages/Board";
import { Admin } from "./pages/Admin";
import { Expired } from "./pages/Expired";
import { LoadingScreen } from "./pages/LoadingScreen";
import { onGenderChange, useGender } from "./theme";

// المسارات: #/ الصفحة التعريفية أو التطبيق بعد الدخول · #/login الدخول · #/signup تسجيل مركز · #/b/{slug} لوحة العرض · #/admin لوحة المالكة
function parseHash() {
  const h = location.hash.replace(/^#\/?/, ``);
  const [a, b] = h.split(`/`);
  if (a === `b` && b) return { name: `board`, slug: decodeURIComponent(b).toLowerCase() };
  if (a === `signup`) return { name: `signup` };
  if (a === `login`) return { name: `login` };
  if (a === `join` && b) return { name: `join`, code: decodeURIComponent(b).toLowerCase() };
  if (a === `admin`) return { name: `admin` };
  return { name: `home` };
}
function useRoute() {
  const [r, setR] = React.useState(parseHash);
  React.useEffect(() => {
    const f = () => setR(parseHash());
    window.addEventListener(`hashchange`, f);
    return () => window.removeEventListener(`hashchange`, f);
  }, []);
  return r;
}

// متابعة حية لبيانات الاشتراك وصلاحيات المستخدمة (تتحدث فور تفعيل المالكة للمركز أو تغيير الحلقات)
function useLive(path, initial) {
  const [v, setV] = React.useState(initial);
  React.useEffect(() => {
    setV(initial);
    if (!path) return;
    return dbListen(path, setV, () => setV(initial === undefined ? null : initial));
  }, [path]);
  return v;
}

function Main() {
  const route = useRoute();
  const [user, setUser] = React.useState(undefined);
  const [session, setSession] = React.useState(null);
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => onAuth(setUser), []);
  React.useEffect(() => {
    setSession(null);
    if (!user) return;
    let alive = true;
    loadSession(user.uid)
      .then((s) => alive && setSession(s))
      .catch((e) => {
        console.error(e);
        alive && setSession({ cid: null, isAdmin: false, error: true });
      });
    return () => {
      alive = false;
    };
  }, [user?.uid, tick]);

  const cid = session?.cid;
  const info = useLive(cid ? `centersInfo/${cid}` : null, session?.info);
  const member = useLive(cid && user ? `centers/${cid}/members/${user.uid}` : null, session?.member);

  React.useEffect(() => {
    if (cid && user?.email && member?.email && member.email !== user.email)
      syncEmail(cid, user.uid, user.email, info?.ownerUid === user.uid).catch((e) => console.warn(`[syncEmail]`, e));
  }, [cid, user?.email, member?.email, info?.ownerUid]);

  // بانتظار موافقة المديرة: نتابع الطلب، وعند الموافقة نعيد تحميل الجلسة
  const waitingPath = user && session && !cid ? `pendingJoin/${user.uid}` : null;
  const pendingCid = useLive(waitingPath, undefined);
  const linkedCid = useLive(waitingPath ? `userCenters/${user.uid}` : null, null);
  React.useEffect(() => {
    if (linkedCid) setTick((t) => t + 1);
  }, [linkedCid]);

  const logout = async () => {
    await signOut();
    location.hash = `#/`;
  };

  if (route.name === `board`) return <Board slug={route.slug} />;
  if (joining.current) return <Join code={route.code} user={null} session={null} onDone={() => setTick((t) => t + 1)} />;
  if (route.name === `join`) {
    if (user === undefined || (user && !session)) return <LoadingScreen />;
    return <Join code={route.code} user={user} session={session} onDone={() => setTick((t) => t + 1)} />;
  }
  if (creating.current) return <Signup user={null} onDone={() => setTick((t) => t + 1)} />;
  if (user === undefined) return <LoadingScreen />;
  if (!user) {
    if (route.name === `signup`) return <Signup user={null} onDone={() => setTick((t) => t + 1)} />;
    if (route.name === `login` || route.name === `admin`) return <Login />;
    return <Landing />;
  }
  if (!session) return <LoadingScreen />;

  if (route.name === `admin`) {
    if (session.isAdmin) return <Admin onSignOut={logout} />;
    location.hash = `#/`;
    return <LoadingScreen />;
  }
  if (!cid && pendingCid === undefined && waitingPath) return <LoadingScreen />;
  if (!cid && pendingCid) return <PendingJoin user={user} cid={pendingCid} onSignOut={logout} />;
  if (!cid || !member) {
    if (session.isAdmin && !cid) return <Admin onSignOut={logout} />;
    return <Signup user={user} onDone={() => setTick((t) => t + 1)} />;
  }
  if (route.name === `signup` || route.name === `login`) location.hash = `#/`;

  if (!centerState(info).ok) return <Expired info={info} isManager={member.role === `manager`} onSignOut={logout} />;

  return <CenterApp key={cid} cid={cid} member={member} info={info} user={user} isAdmin={session.isAdmin} onSignOut={logout} />;
}

export default function App() {
  useGender();
  // عند الرجوع من ثيم البنين للبنات نعيد بناء الصفحة لتعود النصوص لصيغتها الأصلية
  const [round, setRound] = React.useState(0);
  React.useEffect(() => onGenderChange((n, prev) => prev === `boys` && n === `girls` && setRound((r) => r + 1)), []);
  return (
    <>
      <Main key={round} />
      <DialogHost />
    </>
  );
}
