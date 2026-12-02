import * as React from "react";
import { CenterLogo } from "../ui/primitives";
import { APP_NAME } from "../config";
import { IconStar } from "@tabler/icons-react";


// خلفية صفحات الدخول والتسجيل
const STARS = [
  [8, 14, 22, `#FFC93C`, 0],
  [88, 10, 16, `var(--primary-mid)`, 0.6],
  [12, 72, 14, `var(--second-light)`, 1.2],
  [92, 64, 24, `#3DCB86`, 0.3],
  [70, 88, 14, `#FFC93C`, 0.9],
  [26, 92, 12, `var(--primary-mid)`, 1.5],
];
function Sparkle({ x, y, size, color, delay }) {
  return (
    <svg
      viewBox={`0 0 24 24`}
      width={size}
      height={size}
      style={{ position: `absolute`, left: `${x}%`, top: `${y}%`, animation: `as-tw 3s ease-in-out ${delay}s infinite` }}
      aria-hidden={`true`}
    >
      <path d={`M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z`} fill={color} />
    </svg>
  );
}

export function AuthShell({ title = APP_NAME, subtitle, logo = null, maxWidth = 400, children }) {
  return (
    <div
      style={{
        minHeight: `100vh`,
        background: `var(--page)`,
        display: `flex`,
        flexDirection: `column`,
        alignItems: `center`,
        justifyContent: `center`,
        direction: `rtl`,
        padding: `32px 18px`,
        position: `relative`,
        overflow: `hidden`,
      }}
    >
      <style>{`@keyframes as-tw{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}`}</style>
      <div className={`blob`} style={{ width: 380, height: 380, background: `var(--primary-light)`, top: -120, right: -100 }} />
      <div className={`blob`} style={{ width: 320, height: 320, background: `var(--second-100)`, bottom: -120, left: -80 }} />
      <div className={`blob`} style={{ width: 240, height: 240, background: `#FFEAA0`, bottom: 40, right: `20%` }} />
      {STARS.map(([x, y, sz, c, d], k) => (
        <Sparkle key={k} x={x} y={y} size={sz} color={c} delay={d} />
      ))}
      <div style={{ position: `relative`, zIndex: 1, width: `100%`, maxWidth, display: `flex`, flexDirection: `column`, alignItems: `center` }}>
        <a href={`#/`} style={{ display: `flex`, alignItems: `center`, gap: 10, textDecoration: `none`, marginBottom: 6 }}>
          {logo ? (
            <CenterLogo s={logo} size={56} />
          ) : (
            <span className={`brand-mark`} style={{ width: 52, height: 52, borderRadius: 16 }}>
              <IconStar size={28} stroke={2.2} />
            </span>
          )}
        </a>
        <div style={{ fontFamily: `var(--font-display)`, fontSize: 30, color: `var(--primary)`, fontWeight: 700, marginTop: 6 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 14, color: `var(--ink-2)`, marginTop: 2, marginBottom: 18, textAlign: `center` }}>{subtitle}</div>}
        <div style={authCard}>{children}</div>
      </div>
    </div>
  );
}

export const authCard = {
  background: `rgba(255,255,255,0.94)`,
  backdropFilter: `blur(8px)`,
  borderRadius: 26,
  padding: `28px 26px`,
  width: `100%`,
  boxShadow: `0 24px 60px rgba(var(--primary-rgb),0.12), 0 4px 14px rgba(43,33,48,0.05)`,
  border: `1px solid var(--line)`,
  textAlign: `right`,
  marginTop: 8,
};

export function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label style={{ fontSize: 13, fontWeight: 700, color: `var(--ink-2)`, display: `block`, marginBottom: 6 }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: 11, color: `var(--ink-3)`, marginTop: 5, lineHeight: 1.6 }}>{hint}</div>}
    </div>
  );
}

export function FormError({ children }) {
  if (!children) return null;
  return (
    <div
      style={{
        fontSize: 12.5,
        color: `#DC2626`,
        background: `#FEF2F2`,
        border: `1px solid #FECACA`,
        borderRadius: 10,
        padding: `9px 12px`,
        marginBottom: 12,
        fontWeight: 600,
        lineHeight: 1.7,
      }}
    >
      {children}
    </div>
  );
}

export function LinkBtn({ onClick, children, href }) {
  const st = {
    background: `none`,
    border: `none`,
    color: `var(--primary)`,
    fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
    fontWeight: 700,
    fontSize: 13,
    cursor: `pointer`,
    textDecoration: `underline`,
    padding: 4,
  };
  if (href) return <a href={href} style={st}>{children}</a>;
  return <button type={`button`} onClick={onClick} style={st}>{children}</button>;
}
