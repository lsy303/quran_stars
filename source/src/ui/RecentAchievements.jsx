import * as React from "react";
import { THEME } from "./constants";

export function RecentAchievements({ achievements }) {
  let [t, setT] = React.useState(0);
  let [r, setR] = React.useState(true);
  let a = (achievements || []).filter((e) => e.stars > 0 && e.time >= Date.now() - 86400000);
  React.useEffect(() => {
    setT(0);
  }, [a.length]);
  React.useEffect(() => {
    if (a.length <= 1) {
      return;
    }
    let e = setInterval(() => {
      setR(false);
      setTimeout(() => {
        setT((e) => (e + 1) % a.length);
        setR(true);
      }, 500);
    }, 4500);
    return () => clearInterval(e);
  }, [a.length]);
  if (!a.length) {
    return null;
  }
  let o = a[t % a.length];
  return (
    <div
      style={{
        background: `linear-gradient(135deg,${THEME.green},${THEME.greenMid})`,
        borderRadius: 18,
        padding: `16px 22px`,
        marginBottom: 22,
        display: `flex`,
        alignItems: `center`,
        gap: 16,
        overflow: `hidden`,
        position: `relative`,
        minHeight: 74,
      }}
    >
      <div
        style={{
          position: `absolute`,
          left: -15,
          bottom: -15,
          fontSize: 80,
          opacity: 0.08,
        }}
      >{`🌟`}</div>
      <div
        style={{
          display: `flex`,
          gap: 5,
          flexShrink: 0,
          position: `absolute`,
          top: 10,
          left: `50%`,
          transform: `translateX(-50%)`,
        }}
      >
        {a.map((e, n) => (
          <div
            key={n}
            style={{
              width: n === t ? 16 : 5,
              height: 5,
              borderRadius: 10,
              background: n === t ? `#fff` : `rgba(255,255,255,0.35)`,
              transition: `all 0.4s ease`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          background: `rgba(255,255,255,0.18)`,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
          fontSize: 26,
          flexShrink: 0,
          opacity: +!!r,
          transition: `opacity 0.4s ease`,
        }}
      >
        {o.avatar}
      </div>
      <div
        style={{
          flex: 1,
          opacity: +!!r,
          transition: `opacity 0.4s ease`,
          textAlign: `center`,
        }}
      >
        <div
          style={{
            color: `#fff`,
            fontWeight: 800,
            fontSize: 15,
            marginBottom: 3,
          }}
        >
          {`🌸 `}
          {o.studentName}
        </div>
        <div
          style={{
            color: `rgba(255,255,255,0.85)`,
            fontSize: 12,
            fontFamily: `Amiri,serif`,
          }}
        >
          {o.note || `أحسنتِ صنعاً`}
          {` ⭐ `}
          {o.stars}
        </div>
      </div>
    </div>
  );
}
