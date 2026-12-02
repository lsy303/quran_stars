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
        background: `linear-gradient(160deg,#F0F7F0,#E8F4E8,#F5FAF5)`,
        direction: `rtl`,
      }}
    >
      <div style={{ fontSize: 52, animation: `spin 1.5s linear infinite` }}>{`⭐`}</div>
      <div style={{ fontFamily: `Cairo,sans-serif`, fontSize: 16, color: `#4A7A4A`, fontWeight: 700 }}>{text}</div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
