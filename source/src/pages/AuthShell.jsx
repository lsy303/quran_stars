import * as React from "react";
import { CenterLogo } from "../ui/primitives";
import { APP_NAME } from "../config";

const APP_LOGO = { centerEmoji: `⭐`, centerLogo: null, accentColor: `#4A7A4A` };

// خلفية صفحات الدخول والتسجيل (مأخوذة من تصميم شاشة الدخول الأصلية)
export function AuthShell({ title = APP_NAME, subtitle, logo = APP_LOGO, maxWidth = 380, children }) {
  return (
    <div
      style={{
        minHeight: `100vh`,
        background: `linear-gradient(160deg,#F0F7F0 0%,#E8F4E8 40%,#F5FAF5 100%)`,
        display: `flex`,
        flexDirection: `column`,
        alignItems: `center`,
        justifyContent: `center`,
        fontFamily: `Cairo,sans-serif`,
        direction: `rtl`,
        padding: 20,
        position: `relative`,
        overflow: `hidden`,
      }}
    >
      <style>{`
        @keyframes lg-tw1{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:1;transform:scale(1.5)}}
        @keyframes lg-tw2{0%,100%{opacity:.1;transform:scale(.8)}50%{opacity:.9;transform:scale(1.4)}}
        @keyframes lg-tw3{0%,100%{opacity:.2;transform:scale(.75) rotate(0deg)}50%{opacity:.85;transform:scale(1.45) rotate(20deg)}}
        @keyframes lg-tw4{0%,100%{opacity:.12;transform:scale(.6)}50%{opacity:.95;transform:scale(1.6)}}
        @keyframes lg-tw5{0%,100%{opacity:.18;transform:scale(.8) rotate(0deg)}50%{opacity:.8;transform:scale(1.3) rotate(-15deg)}}
        .lg-tw1{animation:lg-tw1 2.2s ease-in-out infinite}
        .lg-tw2{animation:lg-tw2 3s ease-in-out infinite .7s}
        .lg-tw3{animation:lg-tw3 2.6s ease-in-out infinite 1.2s}
        .lg-tw4{animation:lg-tw4 1.8s ease-in-out infinite .4s}
        .lg-tw5{animation:lg-tw5 3.4s ease-in-out infinite .9s}
        @keyframes lg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .lg-card{animation:lg-float 4s ease-in-out infinite}
      `}</style>
      <svg
        style={{
          position: `absolute`,
          top: 0,
          left: 0,
          width: `100%`,
          height: `100%`,
          pointerEvents: `none`,
        }}
        viewBox={`0 0 400 800`}
        preserveAspectRatio={`xMidYMid slice`}
      >
        <g className={`lg-tw1`} fill={`#4A7A4A`}>
          <path d={`M32,60 L35,50 L38,60 L48,63 L38,66 L35,76 L32,66 L22,63Z`} />
        </g>
        <g className={`lg-tw2`} fill={`#C9A84C`}>
          <path d={`M368,80 L371,70 L374,80 L384,83 L374,86 L371,96 L368,86 L358,83Z`} />
        </g>
        <g className={`lg-tw3`} fill={`#4A7A4A`}>
          <path d={`M18,280 L21,271 L24,280 L33,283 L24,286 L21,295 L18,286 L9,283Z`} />
        </g>
        <g className={`lg-tw4`} fill={`#C9A84C`}>
          <path d={`M382,300 L385,291 L388,300 L397,303 L388,306 L385,315 L382,306 L373,303Z`} />
        </g>
        <g className={`lg-tw5`} fill={`#4A7A4A`}>
          <path d={`M25,500 L28,491 L31,500 L40,503 L31,506 L28,515 L25,506 L16,503Z`} />
        </g>
        <g className={`lg-tw1`} fill={`#C9A84C`}>
          <path d={`M375,520 L378,511 L381,520 L390,523 L381,526 L378,535 L375,526 L366,523Z`} />
        </g>
        <g className={`lg-tw2`} fill={`#4A7A4A`}>
          <path d={`M20,700 L23,692 L26,700 L34,703 L26,706 L23,714 L20,706 L12,703Z`} />
        </g>
        <g className={`lg-tw3`} fill={`#C9A84C`}>
          <path d={`M374,720 L377,712 L380,720 L388,723 L380,726 L377,734 L374,726 L366,723Z`} />
        </g>
        <g className={`lg-tw4`} fill={`#4A7A4A`}>
          <path d={`M100,30 L102,24 L104,30 L110,32 L104,34 L102,40 L100,34 L94,32Z`} />
        </g>
        <g className={`lg-tw5`} fill={`#C9A84C`}>
          <path d={`M300,25 L302,19 L304,25 L310,27 L304,29 L302,35 L300,29 L294,27Z`} />
        </g>
        <g className={`lg-tw1`} fill={`#C9A84C`}>
          <path d={`M75,160 L77,154 L79,160 L85,162 L79,164 L77,170 L75,164 L69,162Z`} />
        </g>
        <g className={`lg-tw2`} fill={`#4A7A4A`}>
          <path d={`M325,155 L327,149 L329,155 L335,157 L329,159 L327,165 L325,159 L319,157Z`} />
        </g>
        <g className={`lg-tw3`} fill={`#C9A84C`}>
          <path d={`M80,400 L82,394 L84,400 L90,402 L84,404 L82,410 L80,404 L74,402Z`} />
        </g>
        <g className={`lg-tw4`} fill={`#4A7A4A`}>
          <path d={`M320,395 L322,389 L324,395 L330,397 L324,399 L322,405 L320,399 L314,397Z`} />
        </g>
        <g className={`lg-tw5`} fill={`#C9A84C`}>
          <path d={`M85,600 L87,594 L89,600 L95,602 L89,604 L87,610 L85,604 L79,602Z`} />
        </g>
        <g className={`lg-tw1`} fill={`#4A7A4A`}>
          <path d={`M315,595 L317,589 L319,595 L325,597 L319,599 L317,605 L315,599 L309,597Z`} />
        </g>
        <g className={`lg-tw2`} fill={`#4A7A4A`}>
          <path d={`M180,15 L181,12 L182,15 L185,16 L182,17 L181,20 L180,17 L177,16Z`} />
        </g>
        <g className={`lg-tw3`} fill={`#C9A84C`}>
          <path d={`M220,22 L221,19 L222,22 L225,23 L222,24 L221,27 L220,24 L217,23Z`} />
        </g>
        <g className={`lg-tw4`} fill={`#4A7A4A`}>
          <path d={`M145,95 L146,92 L147,95 L150,96 L147,97 L146,100 L145,97 L142,96Z`} />
        </g>
        <g className={`lg-tw5`} fill={`#C9A84C`}>
          <path d={`M255,90 L256,87 L257,90 L260,91 L257,92 L256,95 L255,92 L252,91Z`} />
        </g>
        <g className={`lg-tw1`} fill={`#C9A84C`}>
          <path d={`M50,240 L51,237 L52,240 L55,241 L52,242 L51,245 L50,242 L47,241Z`} />
        </g>
        <g className={`lg-tw2`} fill={`#4A7A4A`}>
          <path d={`M350,235 L351,232 L352,235 L355,236 L352,237 L351,240 L350,237 L347,236Z`} />
        </g>
        <g className={`lg-tw3`} fill={`#4A7A4A`}>
          <path d={`M160,460 L161,457 L162,460 L165,461 L162,462 L161,465 L160,462 L157,461Z`} />
        </g>
        <g className={`lg-tw4`} fill={`#C9A84C`}>
          <path d={`M240,455 L241,452 L242,455 L245,456 L242,457 L241,460 L240,457 L237,456Z`} />
        </g>
        <g className={`lg-tw5`} fill={`#C9A84C`}>
          <path d={`M110,650 L111,647 L112,650 L115,651 L112,652 L111,655 L110,652 L107,651Z`} />
        </g>
        <g className={`lg-tw1`} fill={`#4A7A4A`}>
          <path d={`M290,645 L291,642 L292,645 L295,646 L292,647 L291,650 L290,647 L287,646Z`} />
        </g>
        <circle cx={`200`} cy={`10`} r={`3`} fill={`#C9A84C`} className={`lg-tw2`} />
        <circle cx={`10`} cy={`140`} r={`2.5`} fill={`#4A7A4A`} className={`lg-tw4`} />
        <circle cx={`390`} cy={`145`} r={`2.5`} fill={`#C9A84C`} className={`lg-tw1`} />
        <circle cx={`10`} cy={`450`} r={`3`} fill={`#C9A84C`} className={`lg-tw3`} />
        <circle cx={`390`} cy={`445`} r={`2.5`} fill={`#4A7A4A`} className={`lg-tw5`} />
        <circle cx={`10`} cy={`760`} r={`2.5`} fill={`#4A7A4A`} className={`lg-tw2`} />
        <circle cx={`390`} cy={`755`} r={`3`} fill={`#C9A84C`} className={`lg-tw4`} />
        <circle cx={`200`} cy={`790`} r={`2.5`} fill={`#4A7A4A`} className={`lg-tw1`} />
        <line x1={`0`} y1={`200`} x2={`400`} y2={`200`} stroke={`rgba(74,122,74,0.05)`} strokeWidth={`0.5`} />
        <line
          x1={`0`}
          y1={`600`}
          x2={`400`}
          y2={`600`}
          stroke={`rgba(201,168,76,0.05)`}
          strokeWidth={`0.5`}
        />
      </svg>
      <div
        style={{
          position: `relative`,
          zIndex: 1,
          textAlign: `center`,
          width: `100%`,
          maxWidth,
          display: `flex`,
          flexDirection: `column`,
          alignItems: `center`,
        }}
      >
        <div className={`lg-card`}>
          <CenterLogo s={logo} size={80} />
        </div>
        <div style={{ fontFamily: `Amiri,serif`, fontSize: 24, color: `#1A2E1A`, fontWeight: 700, marginTop: 16, marginBottom: 4 }}>
          {title}
        </div>
        {subtitle && <div style={{ fontSize: 12, color: `#8AAA8A`, letterSpacing: 1, marginBottom: 24 }}>{subtitle}</div>}
        <div style={authCard}>{children}</div>
      </div>
    </div>
  );
}

export const authCard = {
  background: `rgba(255,255,255,0.92)`,
  backdropFilter: `blur(8px)`,
  borderRadius: 24,
  padding: `26px 22px`,
  width: `100%`,
  boxShadow: `0 8px 40px rgba(74,122,74,0.12), 0 1px 0 rgba(255,255,255,0.9) inset`,
  border: `1px solid rgba(74,122,74,0.15)`,
  textAlign: `right`,
  marginTop: 8,
};

export function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label style={{ fontSize: 13, fontWeight: 700, color: `#4A6B4A`, display: `block`, marginBottom: 6 }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: 11, color: `#8AAA8A`, marginTop: 5, lineHeight: 1.6 }}>{hint}</div>}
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
    color: `#4A7A4A`,
    fontFamily: `Cairo,sans-serif`,
    fontWeight: 700,
    fontSize: 13,
    cursor: `pointer`,
    textDecoration: `underline`,
    padding: 4,
  };
  if (href) return <a href={href} style={st}>{children}</a>;
  return <button type={`button`} onClick={onClick} style={st}>{children}</button>;
}
