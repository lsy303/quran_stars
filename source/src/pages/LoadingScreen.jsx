import * as React from "react";

export function LoadingScreen({ text = `جاري التحميل...` }) {
  return (
    <div
      style={{
        minHeight: `100vh`,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        flexDirection: `column`,
        gap: 16,
        background: `linear-gradient(160deg,var(--page),var(--primary-pale),var(--subtle))`,
        direction: `rtl`,
      }}
    >
      <div style={{ fontSize: 52, animation: `spin 1.5s linear infinite` }}>{`⭐`}</div>
      <div style={{ fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`, fontSize: 16, color: `var(--primary)`, fontWeight: 700 }}>{text}</div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
