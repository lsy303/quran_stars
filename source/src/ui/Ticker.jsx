import * as React from "react";
import { AYAT } from "./constants";

export function Ticker({ messages }) {
  let [t, setT] = React.useState(0);
  let [r, setR] = React.useState(true);
  let a = messages?.length ? messages : AYAT;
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
    }, 5000);
    return () => clearInterval(e);
  }, [a.length]);
  return (
    <div
      style={{
        background: `linear-gradient(135deg,#FFF4CC,#FFEFB0)`,
        border: `1.5px solid #F5A800`,
        borderRadius: 16,
        padding: `14px 20px`,
        marginBottom: 22,
        display: `flex`,
        alignItems: `center`,
        gap: 14,
        overflow: `hidden`,
        position: `relative`,
      }}
    >
      <div
        style={{
          display: `flex`,
          gap: 5,
          flexShrink: 0,
        }}
      >
        {a.map((e, r) => (
          <div
            key={r}
            style={{
              width: r === t ? 20 : 6,
              height: 6,
              borderRadius: 10,
              background: r === t ? `#F5A800` : `#FFE08A`,
              transition: `all 0.4s ease`,
              cursor: `pointer`,
            }}
            onClick={() => {
              setT(r);
              setR(true);
            }}
          />
        ))}
      </div>
      <div
        style={{
          flex: 1,
          textAlign: `center`,
          opacity: +!!r,
          transition: `opacity 0.5s ease`,
          fontFamily: `Amiri,serif`,
          fontSize: 17,
          color: `#7A6020`,
          fontWeight: 700,
          lineHeight: 1.6,
        }}
      >
        {`✨ `}
        {a[t]}
        {` ✨`}
      </div>
    </div>
  );
}
