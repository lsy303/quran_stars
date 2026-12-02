import * as React from "react";
import { THEME } from "./constants";
import { SectionTitle } from "./primitives";

export function LevelsView({ levels, categories }) {
  return (
    <div>
      <SectionTitle>{`🎖️ المستويات`}</SectionTitle>
      <div
        style={{
          display: `grid`,
          gridTemplateColumns: `repeat(auto-fill,minmax(165px,1fr))`,
          gap: 14,
          marginBottom: 22,
        }}
      >
        {levels.map((e) => (
          <div
            key={e.id}
            style={{
              background: THEME.cardBg,
              borderRadius: 20,
              padding: `22px 16px`,
              textAlign: `center`,
              boxShadow: `0 4px 16px ${e.color}15`,
              border: `2px solid ${e.color}25`,
            }}
          >
            <div
              style={{
                fontSize: 36,
                marginBottom: 10,
              }}
            >
              {e.icon}
            </div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 15,
                color: e.color,
                marginBottom: 5,
              }}
            >
              {e.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: THEME.textLight,
                fontWeight: 600,
              }}
            >
              {e.min}
              {`–`}
              {e.max >= 9999 ? `∞` : e.max}
              {` نجمة`}
            </div>
          </div>
        ))}
      </div>
      <SectionTitle>{`⭐ معايير النجوم`}</SectionTitle>
      <div
        style={{
          display: `grid`,
          gridTemplateColumns: `repeat(auto-fill,minmax(145px,1fr))`,
          gap: 11,
        }}
      >
        {categories.map((e) => (
          <div
            key={e.id}
            style={{
              background: THEME.cardBg,
              borderRadius: 11,
              padding: 15,
              textAlign: `center`,
              boxShadow: `0 1px 5px rgba(0,0,0,0.04)`,
              border: `1px solid ${THEME.borderCol}`,
            }}
          >
            <div
              style={{
                fontSize: 22,
                marginBottom: 6,
              }}
            >
              {e.icon}
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 13,
                color: THEME.green,
                marginBottom: 4,
              }}
            >
              {e.label}
            </div>
            <div
              style={{
                fontSize: 14,
                color: THEME.gold,
              }}
            >
              {`⭐`.repeat(Math.min(e.pts, 5))}
            </div>
            <div
              style={{
                fontSize: 11,
                color: THEME.textLight,
                marginTop: 3,
              }}
            >
              {e.min ? `${e.min}–${e.pts} نقطة` : `${e.pts} نقطة`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
