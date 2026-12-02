import * as React from "react";
import { THEME, getLevel } from "./constants";
import { IconX } from "@tabler/icons-react";

export function Toast({ msg, show, type = `success` }) {
  return (
    <div
      style={{
        position: `fixed`,
        bottom: 24,
        left: `50%`,
        transform: `translateX(-50%) translateY(${show ? 0 : 90}px)`,
        background:
          type === `error`
            ? `linear-gradient(135deg,#C62A4E,#E5484D)`
            : `linear-gradient(135deg,var(--ink),#4A3A47)`,
        color: `#fff`,
        padding: `13px 26px`,
        borderRadius: 16,
        fontSize: 14,
        fontWeight: 600,
        zIndex: 9999,
        transition: `transform 0.35s cubic-bezier(0.34,1.56,0.64,1)`,
        boxShadow: `0 12px 32px rgba(43,33,48,0.28)`,
        direction: `rtl`,
        whiteSpace: `nowrap`,
        pointerEvents: `none`,
      }}
    >
      {msg}
    </div>
  );
}
export function Modal({ open, onClose, title, children, wide }) {
  React.useEffect(() => {
    if (!open) {
      return;
    }
    let n = (e) => {
      if (e.key === `Escape`) {
        onClose();
      }
    };
    window.addEventListener(`keydown`, n);
    return () => window.removeEventListener(`keydown`, n);
  }, [open, onClose]);
  if (open) {
    return (
      <div
        style={{
          position: `fixed`,
          inset: 0,
          background: `rgba(43,33,48,0.42)`,
          direction: `rtl`,
          zIndex: 200,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
          backdropFilter: `blur(3px)`,
          padding: 16,
        }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div
          style={{
            background: THEME.cardBg,
            borderRadius: 24,
            padding: `24px 26px`,
            width: `100%`,
            maxWidth: wide ? 680 : 480,
            maxHeight: `92vh`,
            overflowY: `auto`,
            boxShadow: `0 30px 80px rgba(43,33,48,0.22)`,
            border: `1px solid ${THEME.borderCol}`,
          }}
        >
          <div
            style={{
              display: `flex`,
              alignItems: `center`,
              justifyContent: `space-between`,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: THEME.textDark,
              }}
            >
              {title}
            </div>
            <button
              onClick={onClose}
              aria-label={`إغلاق`}
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                border: `none`,
                background: THEME.subtleBg,
                cursor: `pointer`,
                color: THEME.textMid,
                display: `grid`,
                placeItems: `center`,
              }}
            >
              <IconX size={18} stroke={2} />
            </button>
          </div>
          {children}
        </div>
      </div>
    );
  }
  return null;
}
export function Btn({ children, onClick, variant = `primary`, style = {}, disabled, title, type = `button` }) {
  let a = {
    border: `none`,
    borderRadius: 12,
    fontFamily: `'IBM Plex Sans Arabic',Cairo,sans-serif`,
    fontWeight: 700,
    fontSize: 13,
    cursor: disabled ? `not-allowed` : `pointer`,
    padding: `10px 18px`,
    transition: `all 0.2s`,
    display: `inline-flex`,
    alignItems: `center`,
    gap: 6,
    opacity: disabled ? 0.4 : 1,
  };
  let o = {
    primary: {
      background: `linear-gradient(135deg,${THEME.primary},${THEME.primaryMid})`,
      color: `#fff`,
      boxShadow: `0 4px 12px ${THEME.primary}35`,
    },
    green: {
      background: `linear-gradient(135deg,${THEME.primary},${THEME.primaryMid})`,
      color: `#fff`,
      boxShadow: `0 4px 12px ${THEME.primary}35`,
    },
    pink: {
      background: `linear-gradient(135deg,${THEME.pink},var(--primary-mid))`,
      color: `#fff`,
      boxShadow: `0 4px 12px ${THEME.pink}35`,
    },
    gold: {
      background: `linear-gradient(135deg,#FFC93C,#FFB000)`,
      color: `#5A3D00`,
      boxShadow: `0 4px 12px ${THEME.gold}35`,
    },
    ghost: {
      background: THEME.subtleBg,
      color: THEME.primary,
      border: `1.5px solid ${THEME.primaryLight}`,
    },
    danger: {
      background: `#FEF2F2`,
      color: THEME.danger,
      border: `1px solid #FECACA`,
    },
  };
  return (
    <button
      style={{
        ...a,
        ...(o[variant] || o.primary),
        ...style,
      }}
      onClick={disabled ? undefined : onClick}
      title={title}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
export function Input({ value, onChange, placeholder, type = `text`, style = {}, ...rest }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      {...rest}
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
        boxSizing: `border-box`,
        ...style,
      }}
    />
  );
}
export function ProgressBar({ pct, color }) {
  return (
    <div
      style={{
        height: 7,
        background: THEME.primaryLight + `40`,
        borderRadius: 10,
        overflow: `hidden`,
      }}
    >
      <div
        style={{
          height: `100%`,
          width: `${Math.min(100, Math.max(0, pct))}%`,
          borderRadius: 10,
          background: color || `linear-gradient(90deg,${THEME.primary},${THEME.pink})`,
          transition: `width 0.6s ease`,
        }}
      />
    </div>
  );
}
export function LevelBadge({ stars, levels, small }) {
  let r = getLevel(stars, levels);
  return (
    <span
      style={{
        padding: small ? `3px 9px` : `4px 12px`,
        borderRadius: 20,
        fontSize: small ? 10 : 12,
        fontWeight: 700,
        background: r.bg || `#F3F4F6`,
        color: r.color || THEME.textDark,
        display: `inline-flex`,
        alignItems: `center`,
        gap: 4,
      }}
    >
      {r.icon}
      {` `}
      {r.name}
    </span>
  );
}
export function SectionTitle({ children }) {
  return (
    <div
      style={{
        display: `flex`,
        alignItems: `center`,
        gap: 9,
        marginBottom: 14,
      }}
    >
      <div
        style={{
          width: 4,
          height: 20,
          background: `linear-gradient(${THEME.primary},${THEME.yellow})`,
          borderRadius: 4,
        }}
      />
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          color: THEME.textDark,
        }}
      >
        {children}
      </div>
    </div>
  );
}
export function CenterLogo({ s, size = 48 }) {
  let n = s.accentColor || THEME.green;
  if (s.centerLogo) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.27,
          overflow: `hidden`,
          flexShrink: 0,
          boxShadow: `0 2px 10px ${n}40`,
        }}
      >
        <img
          src={s.centerLogo}
          alt={`logo`}
          style={{
            width: `100%`,
            height: `100%`,
            objectFit: `cover`,
          }}
        />
      </div>
    );
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.27,
        background: n,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        fontSize: size * 0.45,
        flexShrink: 0,
        boxShadow: `0 2px 10px ${n}40`,
      }}
    >
      {s.centerEmoji}
    </div>
  );
}
export function EmptyState({ icon, text }) {
  return (
    <div
      style={{
        padding: `38px 20px`,
        textAlign: `center`,
        color: THEME.textLight,
      }}
    >
      <div
        style={{
          fontSize: 34,
          marginBottom: 9,
          opacity: 0.4,
        }}
      >
        {icon}
      </div>
      <div
        style={{
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {text}
      </div>
    </div>
  );
}
export function ErrorBanner({ error, onRetry }) {
  if (error) {
    return (
      <div
        style={{
          background: `#FEF2F2`,
          border: `1px solid #FECACA`,
          borderRadius: 12,
          padding: `12px 18px`,
          marginBottom: 16,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `space-between`,
          gap: 12,
        }}
      >
        <div
          style={{
            display: `flex`,
            alignItems: `center`,
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 18,
            }}
          >{`⚠️`}</span>
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: THEME.danger,
              }}
            >{`تعذّر حفظ التغييرات`}</div>
            <div
              style={{
                fontSize: 11,
                color: `#7F1D1D`,
                marginTop: 2,
              }}
            >{error && error !== `فشل الحفظ` ? error : `تحققي من الاتصال بالإنترنت ثم أعيدي المحاولة`}</div>
          </div>
        </div>
        {onRetry && (
          <Btn
            variant={`danger`}
            onClick={onRetry}
            style={{
              fontSize: 12,
              flexShrink: 0,
            }}
          >{`🔄 إعادة المحاولة`}</Btn>
        )}
      </div>
    );
  }
  return null;
}
