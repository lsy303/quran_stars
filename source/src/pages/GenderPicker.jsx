import * as React from "react";

// اختيار نوع المركز: بنات / بنين
export const GENDER_OPTIONS = [
  { id: `girls`, icon: `🌸`, label: `مركز بنات`, color: `#FF4F93`, pale: `#FFEAF2` },
  { id: `boys`, icon: `🌙`, label: `مركز بنين`, color: `#1E7BE8`, pale: `#E7F1FE` },
];

export function GenderPicker({ value, onChange, compact = false }) {
  return (
    <div data-keep-gender style={{ display: `grid`, gridTemplateColumns: `1fr 1fr`, gap: 8 }}>
      {GENDER_OPTIONS.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type={`button`}
            onClick={() => onChange(o.id)}
            style={{
              display: `flex`,
              alignItems: `center`,
              justifyContent: `center`,
              gap: 8,
              padding: compact ? `8px 10px` : `11px 10px`,
              borderRadius: 12,
              border: `2px solid ${on ? o.color : `var(--line)`}`,
              background: on ? o.pale : `#fff`,
              color: on ? o.color : `var(--ink-2)`,
              fontWeight: 700,
              fontSize: compact ? 13 : 14,
              cursor: `pointer`,
              transition: `all .15s`,
            }}
          >
            <span style={{ fontSize: compact ? 16 : 19 }}>{o.icon}</span>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
