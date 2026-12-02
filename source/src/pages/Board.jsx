import * as React from "react";
import { usePublicBoard } from "../data";
import { Leaderboard } from "../ui/Leaderboard";
import { LevelsView } from "../ui/LevelsView";
import { CenterLogo } from "../ui/primitives";
import { THEME } from "../ui/constants";
import { LoadingScreen } from "./LoadingScreen";
import { AuthShell } from "./AuthShell";
import { APP_NAME } from "../config";
import { setGender } from "../theme";

// رابط عرض لوحة النجوم العام (قراءة فقط، بدون تسجيل دخول)
export function Board({ slug }) {
  const b = usePublicBoard(slug);
  const [tab, setTab] = React.useState(`leaderboard`);

  React.useEffect(() => {
    if (b.settings) setGender(b.settings.gender === `boys` ? `boys` : `girls`, { remember: false });
  }, [b.settings?.gender]);
  React.useEffect(() => {
    if (b.settings?.centerName) document.title = `${b.settings.centerName} — ${APP_NAME}`;
  }, [b.settings?.centerName]);

  if (b.loading) return <LoadingScreen />;
  if (b.notFound || b.unavailable)
    return (
      <AuthShell subtitle={``}>
        <div style={{ textAlign: `center`, fontSize: 14, color: THEME.textMid, lineHeight: 2 }}>
          {b.notFound ? `🔍 لم نجد لوحة بهذا الرابط` : `⏸️ لوحة النجوم غير متاحة حالياً`}
          <div style={{ fontSize: 12, color: THEME.textLight }}>
            {b.notFound ? `تأكدي من الرابط أو اطلبيه من إدارة المركز` : `يرجى التواصل مع إدارة المركز`}
          </div>
        </div>
      </AuthShell>
    );

  const s = b.settings;
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  };
  return (
    <div style={{ minHeight: `100vh`, background: `var(--page)`, fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`, direction: `rtl`, color: THEME.textDark, overflowX: `hidden` }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} body{background:var(--page)}`}</style>
      <header style={{ background: `#fff`, borderBottom: `1.5px solid var(--line)`, position: `sticky`, top: 0, zIndex: 50, boxShadow: `0 2px 12px rgba(var(--primary-rgb),0.08)` }}>
        <div style={{ display: `flex`, alignItems: `center`, justifyContent: `space-between`, padding: `12px 16px`, maxWidth: 1200, margin: `0 auto`, gap: 10, flexWrap: `wrap` }}>
          <div style={{ display: `flex`, alignItems: `center`, gap: 10, minWidth: 0 }}>
            <CenterLogo s={s} size={40} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: `Amiri,serif`, fontSize: 15, color: `var(--ink)`, fontWeight: 700, lineHeight: 1.3 }}>{s.centerName}</div>
              <div style={{ fontSize: 10, color: `var(--ink-3)` }}>{s.centerSubtitle}</div>
            </div>
          </div>
          <div style={{ display: `flex`, gap: 6, alignItems: `center`, marginRight: `auto` }}>
            {[
              [`leaderboard`, `🏆 لوحة الشرف`],
              [`levels`, `🎖️ المستويات`],
            ].map(([k, t]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                style={{
                  padding: `8px 12px`,
                  borderRadius: 10,
                  border: `1.5px solid ${tab === k ? THEME.green : `var(--line)`}`,
                  background: tab === k ? THEME.greenPale : `#fff`,
                  color: tab === k ? THEME.green : THEME.textLight,
                  fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: `pointer`,
                  whiteSpace: `nowrap`,
                }}
              >
                {t}
              </button>
            ))}
            <button
              onClick={fullscreen}
              title={`ملء الشاشة`}
              style={{ width: 36, height: 36, borderRadius: 10, border: `1.5px solid var(--line)`, background: `var(--page)`, cursor: `pointer`, fontSize: 16 }}
            >{`⛶`}</button>
          </div>
        </div>
      </header>
      <main style={{ maxWidth: 1200, margin: `0 auto`, padding: `22px 16px` }}>
        {tab === `leaderboard` && (
          <Leaderboard students={b.students} levels={s.levels} tickerMessages={s.tickerMessages} settings={s} achievements={b.achievements} />
        )}
        {tab === `levels` && <LevelsView levels={s.levels} categories={s.categories} />}
      </main>
    </div>
  );
}
