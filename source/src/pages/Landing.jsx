import * as React from "react";
import {
  IconStar,
  IconTrophy,
  IconLink,
  IconSchool,
  IconMedal,
  IconChartBar,
  IconBrandWhatsapp,
  IconBrandInstagram,
  IconCheck,
  IconChevronDown,
  IconDeviceTv,
  IconSparkles,
  IconUserPlus,
  IconCrown,
  IconHeart,
  IconArrowLeft,
} from "@tabler/icons-react";
import { APP_NAME, TRIAL_DAYS, SUPPORT_WHATSAPP, SUPPORT_WHATSAPP_DISPLAY, MAKER_NAME, MAKER_HANDLE, MAKER_URL } from "../config";

const WA = `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(`السلام عليكم، أرغب بمعرفة المزيد عن تطبيق لوحة النجوم`)}`;

const C = {
  pink: [`#FFEAF2`, `#E0357A`],
  yellow: [`#FFF6D6`, `#C98A00`],
  blue: [`#EAF7FE`, `#1494CF`],
  green: [`#E6F9EF`, `#159A5E`],
};

const FEATURES = [
  {
    Icon: IconStar,
    tone: `yellow`,
    title: `نجوم بمعايير واضحة`,
    text: `امنحي النجوم على الحفظ والتسميع والحضور والسلوك واجتياز الاختبارات، بمعايير ونقاط تحددينها أنتِ.`,
  },
  {
    Icon: IconTrophy,
    tone: `pink`,
    title: `لوحة شرف تُبهج الطالبات`,
    text: `منصة تتويج للأوائل، وشريط آيات متحرك، وإنجازات اليوم، مصممة لتُعرض على شاشة المركز.`,
  },
  {
    Icon: IconLink,
    tone: `blue`,
    title: `رابط خاص للأمهات`,
    text: `رابط للعرض فقط بدون تسجيل دخول، تتابع منه الأم نجوم ابنتها وترتيبها في أي وقت.`,
  },
  {
    Icon: IconSchool,
    tone: `green`,
    title: `حساب لكل معلمة`,
    text: `كل معلمة ترى حلقاتها فقط وتمنح طالباتها النجوم، والمديرة ترى المركز كاملاً.`,
  },
  {
    Icon: IconMedal,
    tone: `pink`,
    title: `مستويات وأوسمة`,
    text: `برونزي وفضي وذهبي وماسي، أو مستويات بأسمائك وألوانك، تنتقل إليها الطالبة تلقائياً.`,
  },
  {
    Icon: IconChartBar,
    tone: `blue`,
    title: `تقارير وأرشيف للدورات`,
    text: `تقارير للطالبة والحلقة جاهزة للطباعة، وأرشفة كل دورة بترتيبها قبل بدء دورة جديدة.`,
  },
];

const STEPS = [
  { tone: `pink`, title: `سجّلي مركزك`, text: `أنشئي حسابك في دقيقة واحدة، واحصلي على ${TRIAL_DAYS} أيام مجاناً بكل المزايا.` },
  { tone: `yellow`, title: `أضيفي الطالبات والمعلمات`, text: `أضيفيهن يدوياً أو استوردي القائمة من ملف، ووزّعي الحلقات على المعلمات.` },
  { tone: `green`, title: `ابدئي منح النجوم`, text: `اعرضي لوحة الشرف على شاشة المركز، وأرسلي رابطها للأمهات.` },
];

const ROLES = [
  {
    Icon: IconCrown,
    tone: `pink`,
    title: `للمديرة`,
    items: [`متابعة كل الحلقات والطالبات من مكان واحد`, `إضافة المعلمات وتوزيع الحلقات عليهن`, `تقارير وأرشيف لكل دورة`, `تخصيص الاسم والشعار والمستويات`],
  },
  {
    Icon: IconSchool,
    tone: `blue`,
    title: `للمعلمة`,
    items: [`منح النجوم لطالبات حلقتها في ثوانٍ`, `منح جماعي للحلقة كاملة`, `سجل إنجازات كل طالبة`, `تعمل من جوالها داخل الحلقة`],
  },
  {
    Icon: IconHeart,
    tone: `green`,
    title: `للطالبة والأم`,
    items: [`ترى نجومها ومستواها يرتفعان`, `منافسة جميلة على لوحة الشرف`, `رابط تتابع منه الأم من البيت`, `كلمات تشجيعية مع كل إنجاز`],
  },
];

const FAQ = [
  [`هل أحتاج تثبيت برنامج؟`, `لا. التطبيق يعمل من المتصفح على الجوال والكمبيوتر وشاشات العرض الذكية، ويمكن إضافته للشاشة الرئيسية في الجوال.`],
  [`كم حلقة وطالبة أقدر أضيف؟`, `بلا حدود. أضيفي ما تحتاجينه من الحلقات والطالبات والمعلمات.`],
  [
    `هل بيانات الطالبات آمنة؟`,
    `كل مركز في حساب مستقل محمي بكلمة مرور، والمعلمة لا تستطيع الاطلاع إلا على حلقاتها. ورابط الأمهات يعرض الأسماء والنجوم والمستويات فقط.`,
  ],
  [`ماذا يحدث بعد انتهاء الفترة التجريبية؟`, `تبقى بياناتك محفوظة كما هي. تواصلي معنا لتفعيل الاشتراك، وتعودين للعمل فوراً من حيث توقفتِ.`],
  [`هل أستطيع تخصيص اللوحة لمركزي؟`, `نعم: اسم المركز وشعاره، والعبارات المتحركة، والمستويات، ومعايير النجوم ونقاط كل معيار.`],
  [`كيف أشترك أو أسأل عن الأسعار؟`, `تواصلي معنا عبر الواتساب وسنرد عليك في أقرب وقت.`],
];

function Tone({ tone, size = 52, children, radius = 15 }) {
  const [bg, fg] = C[tone];
  return <span style={{ width: size, height: size, borderRadius: radius, display: `grid`, placeItems: `center`, background: bg, color: fg, flexShrink: 0 }}>{children}</span>;
}

// معاينة مصغرة للوحة الشرف في الواجهة
function HeroMock() {
  const top = [
    { n: `مريم`, s: 74, a: `🦋`, h: 92, bg: `linear-gradient(180deg,#6FD0FA,#1BA7E0)`, c: `#fff` },
    { n: `فاطمة`, s: 86, a: `🌸`, h: 124, bg: `linear-gradient(180deg,#FFD54A,#FFB000)`, c: `#5A3D00`, crown: true },
    { n: `نورة`, s: 61, a: `🌼`, h: 74, bg: `linear-gradient(180deg,#FF8DBA,#FF4F93)`, c: `#fff` },
  ];
  const rows = [
    [`حصة`, `حلقة الفجر`, 58, `🌙`, `#EAF7FE`, `#1494CF`],
    [`جود`, `حلقة العصر`, 52, `🌿`, `#E6F9EF`, `#159A5E`],
  ];
  return (
    <div style={{ position: `relative` }}>
      <div className={`blob`} style={{ width: 300, height: 300, background: `#FFC2DA`, top: -40, left: 20 }} />
      <div className={`blob`} style={{ width: 260, height: 260, background: `#CDEEFD`, bottom: -40, right: 0 }} />
      <div className={`mock`}>
        <div style={{ display: `flex`, alignItems: `center`, justifyContent: `space-between`, marginBottom: 16 }}>
          <div style={{ display: `flex`, alignItems: `center`, gap: 10 }}>
            <span style={{ width: 38, height: 38, borderRadius: 12, background: `#FF4F93`, display: `grid`, placeItems: `center`, fontSize: 20 }}>🕌</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{`مركز النور`}</div>
              <div style={{ fontSize: 11.5, color: `#A8979F` }}>{`لوحة الشرف`}</div>
            </div>
          </div>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: `#159A5E`, background: `#E6F9EF`, borderRadius: 20, padding: `4px 10px` }}>{`● مباشر`}</span>
        </div>
        <div style={{ background: `linear-gradient(90deg,#FFF6D6,#FFEAF2)`, borderRadius: 12, padding: `9px 12px`, textAlign: `center`, fontFamily: `var(--font-display)`, fontSize: 15, color: `#8A5D00`, marginBottom: 14 }}>
          {`✨ خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ ✨`}
        </div>
        <div style={{ display: `flex`, justifyContent: `center`, alignItems: `flex-end`, gap: 10, padding: `8px 0 0` }}>
          {top.map((t) => (
            <div key={t.n} style={{ width: `30%`, maxWidth: 120, textAlign: `center` }}>
              {t.crown && <div style={{ fontSize: 20, marginBottom: -2 }}>👑</div>}
              <div style={{ width: 46, height: 46, margin: `0 auto 6px`, borderRadius: `50%`, background: `#fff`, border: `3px solid #FFE08A`, display: `grid`, placeItems: `center`, fontSize: 22 }}>{t.a}</div>
              <div style={{ height: t.h, borderRadius: `14px 14px 4px 4px`, background: t.bg, color: t.c, padding: `10px 4px`, fontWeight: 700, fontSize: 13 }}>
                {t.n}
                <div style={{ marginTop: 6, fontSize: 12, background: `rgba(255,255,255,.35)`, borderRadius: 20, display: `inline-block`, padding: `2px 9px` }}>{`★ ${t.s}`}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: `flex`, flexDirection: `column`, gap: 8, marginTop: 14 }}>
          {rows.map(([n, g, s, a, bg, fg], k) => (
            <div key={n} style={{ display: `flex`, alignItems: `center`, gap: 10, border: `1px solid #F5E1EA`, borderRadius: 12, padding: `8px 12px`, fontSize: 13 }}>
              <span style={{ width: 24, color: `#A8979F`, fontWeight: 700 }}>{k + 4}</span>
              <span style={{ fontSize: 18 }}>{a}</span>
              <span style={{ fontWeight: 600 }}>{n}</span>
              <span style={{ background: bg, color: fg, borderRadius: 20, padding: `2px 9px`, fontSize: 11 }}>{g}</span>
              <span style={{ marginRight: `auto`, fontWeight: 700, color: `#E09A00` }}>{`★ ${s}`}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`float`} style={{ top: 70, right: -26 }}>
        <Tone tone={`yellow`} size={34} radius={10}>
          <IconStar size={18} />
        </Tone>
        <div>
          {`+3 نجوم لفاطمة`}
          <div style={{ fontSize: 11, color: `#A8979F`, fontWeight: 500 }}>{`إنجاز الحفظ · الآن`}</div>
        </div>
      </div>
      <div className={`float`} style={{ bottom: -22, left: -28, animationDelay: `1.2s` }}>
        <Tone tone={`pink`} size={34} radius={10}>
          <IconMedal size={18} />
        </Tone>
        {`مريم وصلت المستوى الذهبي 🥇`}
      </div>
    </div>
  );
}

export function Landing() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f();
    window.addEventListener(`scroll`, f, { passive: true });
    return () => window.removeEventListener(`scroll`, f);
  }, []);
  React.useEffect(() => {
    document.title = `${APP_NAME} — حفّزي طالبات حلقات القرآن`;
  }, []);
  const jump = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: `smooth`, block: `start` });
  };

  return (
    <div className={`lp`}>
      <nav className={`lp-nav${scrolled ? ` scrolled` : ``}`}>
        <div className={`lp-wrap`}>
          <a href={`#/`} className={`brand`} style={{ padding: 0 }}>
            <span className={`brand-mark`}>
              <IconStar size={20} stroke={2.2} />
            </span>
            {APP_NAME}
          </a>
          <div className={`lp-links`}>
            <a href={`#features`} onClick={jump(`features`)}>{`المميزات`}</a>
            <a href={`#how`} onClick={jump(`how`)}>{`كيف يعمل`}</a>
            <a href={`#roles`} onClick={jump(`roles`)}>{`لمن التطبيق`}</a>
            <a href={`#faq`} onClick={jump(`faq`)}>{`الأسئلة الشائعة`}</a>
          </div>
          <div style={{ marginRight: `auto`, display: `flex`, gap: 8 }}>
            <a href={`#/login`} className={`btn btn-ghost btn-sm`}>{`تسجيل الدخول`}</a>
            <a href={`#/signup`} className={`btn btn-pink btn-sm hide-sm`}>{`ابدئي مجاناً`}</a>
          </div>
        </div>
      </nav>

      <header className={`hero`}>
        <div className={`lp-wrap hero-grid`}>
          <div style={{ position: `relative`, zIndex: 1 }}>
            <span className={`eyebrow`}>
              <IconSparkles size={16} />
              {`لمراكز وحلقات تحفيظ القرآن الكريم`}
            </span>
            <h1>
              {`اجعلي كل آية تحفظها طالبتك `}
              <span className={`hl-pink`}>{`نجمةً`}</span> <span className={`hl-under`}>{`تلمع`}</span>
            </h1>
            <p className={`lead`}>
              {`لوحة النجوم تحوّل الحفظ والمراجعة والانضباط إلى نجوم ومستويات ولوحة شرف تُعرض في المركز. تتحمس الطالبات، وتتابع الأمهات، وتدير المعلمات حلقاتهن في دقائق.`}
            </p>
            <div className={`hero-ctas`}>
              <a href={`#/signup`} className={`btn btn-pink`}>
                {`ابدئي التجربة المجانية`}
                <IconArrowLeft size={18} />
              </a>
              <a href={WA} target={`_blank`} rel={`noreferrer`} className={`btn btn-ghost`}>
                <IconBrandWhatsapp size={20} color={`#1DB370`} />
                {`تواصلي معنا`}
              </a>
            </div>
            <div className={`hero-notes`}>
              {[`${TRIAL_DAYS} أيام مجاناً`, `بدون تثبيت`, `حلقات وطالبات بلا حدود`].map((t) => (
                <span key={t}>
                  <IconCheck size={16} color={`#1DB370`} stroke={2.6} />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <HeroMock />
        </div>
      </header>

      <section className={`section`} id={`features`} style={{ background: `#fff` }}>
        <div className={`lp-wrap`}>
          <div className={`section-head`}>
            <div className={`kicker`}>{`المميزات`}</div>
            <h2>{`كل ما تحتاجينه لتحفيز حلقاتك`}</h2>
            <p>{`أدوات بسيطة تفهمها المعلمة من أول استخدام، ونتائج تراها في حماس الطالبات من أول أسبوع.`}</p>
          </div>
          <div className={`features`}>
            {FEATURES.map((f) => (
              <div key={f.title} className={`feature`}>
                <div className={`ficon`} style={{ background: C[f.tone][0], color: C[f.tone][1] }}>
                  <f.Icon size={26} stroke={1.8} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section`}>
        <div className={`lp-wrap`} style={{ display: `grid`, gridTemplateColumns: `repeat(auto-fit,minmax(280px,1fr))`, gap: 40, alignItems: `center` }}>
          <div>
            <div className={`section-head`} style={{ textAlign: `right`, margin: 0 }}>
              <div className={`kicker`}>{`شاشة المركز`}</div>
              <h2>{`لوحة شرف تليق بطالباتك`}</h2>
              <p>{`افتحي رابط اللوحة على شاشة المركز بملء الشاشة، وستتحدث مباشرة مع كل نجمة تمنحها المعلمات. نفس الرابط ترسلينه للأمهات ليتابعن من البيت.`}</p>
            </div>
            <div style={{ display: `flex`, flexDirection: `column`, gap: 12, marginTop: 22 }}>
              {[
                [IconDeviceTv, `blue`, `وضع ملء الشاشة للعرض في المركز`],
                [IconSparkles, `yellow`, `تحديث فوري بدون إعادة تحميل`],
                [IconLink, `pink`, `رابط باسم مركزك، مثل: /b/alnoor`],
              ].map(([I, t, x]) => (
                <div key={x} style={{ display: `flex`, alignItems: `center`, gap: 12, fontSize: 15.5, fontWeight: 600 }}>
                  <Tone tone={t} size={40} radius={12}>
                    <I size={20} />
                  </Tone>
                  {x}
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: 26, background: `linear-gradient(140deg,#FFEAF2,#EAF7FE)`, padding: 22 }}>
            <div style={{ background: `#2B2130`, borderRadius: 18, padding: 10, boxShadow: `0 24px 60px rgba(43,33,48,.25)` }}>
              <div style={{ background: `#FFFBF7`, borderRadius: 10, padding: `18px 16px`, textAlign: `center` }}>
                <div style={{ fontFamily: `var(--font-display)`, fontSize: 20, color: `#FF4F93`, marginBottom: 12 }}>{`المتميزات في حفظ القرآن الكريم`}</div>
                <div style={{ display: `grid`, gridTemplateColumns: `repeat(4,1fr)`, gap: 8 }}>
                  {[
                    [`🥇`, `ذهبي`, `#FFF6D6`, `#C98A00`, 12],
                    [`🥈`, `فضي`, `#EAF7FE`, `#1494CF`, 18],
                    [`🥉`, `برونزي`, `#FFEAF2`, `#E0357A`, 15],
                    [`💎`, `ماسي`, `#E6F9EF`, `#159A5E`, 3],
                  ].map(([e, n, bg, fg, k]) => (
                    <div key={n} style={{ background: bg, color: fg, borderRadius: 12, padding: `10px 4px`, fontWeight: 700, fontSize: 12.5 }}>
                      <div style={{ fontSize: 22 }}>{e}</div>
                      {n}
                      <div style={{ fontSize: 18 }}>{k}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ width: 90, height: 10, background: `#2B2130`, borderRadius: `0 0 10px 10px`, margin: `0 auto` }} />
          </div>
        </div>
      </section>

      <section className={`section`} id={`how`} style={{ background: `#fff` }}>
        <div className={`lp-wrap`}>
          <div className={`section-head`}>
            <div className={`kicker`}>{`كيف يعمل`}</div>
            <h2>{`ثلاث خطوات وتبدأ النجوم بالظهور`}</h2>
          </div>
          <div className={`steps`}>
            {STEPS.map((s, k) => (
              <div key={s.title} className={`step`}>
                <div className={`num`} style={{ background: C[s.tone][0], color: C[s.tone][1] }}>{k + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section`} id={`roles`}>
        <div className={`lp-wrap`}>
          <div className={`section-head`}>
            <div className={`kicker`}>{`لمن التطبيق`}</div>
            <h2>{`مصمم لكل من في الحلقة`}</h2>
          </div>
          <div className={`roles`}>
            {ROLES.map((r) => (
              <div key={r.title} className={`role`} style={{ background: C[r.tone][0] }}>
                <Tone tone={r.tone} size={48} radius={14}>
                  <span style={{ background: `#fff`, width: `100%`, height: `100%`, borderRadius: 14, display: `grid`, placeItems: `center` }}>
                    <r.Icon size={24} />
                  </span>
                </Tone>
                <h3 style={{ color: C[r.tone][1] }}>{r.title}</h3>
                <ul>
                  {r.items.map((x) => (
                    <li key={x}>
                      <IconCheck size={18} color={C[r.tone][1]} stroke={2.6} style={{ flexShrink: 0, marginTop: 3 }} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section`} id={`faq`} style={{ background: `#fff` }}>
        <div className={`lp-wrap`}>
          <div className={`section-head`}>
            <div className={`kicker`}>{`الأسئلة الشائعة`}</div>
            <h2>{`عندك سؤال؟`}</h2>
          </div>
          <div className={`faq`}>
            {FAQ.map(([q, a], k) => (
              <details key={q} open={k === 0}>
                <summary>
                  {q}
                  <IconChevronDown size={20} className={`chev`} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 84 }}>
        <div className={`lp-wrap`}>
          <div className={`cta-band`}>
            <div className={`blob`} style={{ width: 260, height: 260, background: `#FFE08A`, top: -80, left: -60, opacity: 0.5 }} />
            <div style={{ position: `relative` }}>
              <h2>{`جاهزة تُضيئين حلقاتك بالنجوم؟`}</h2>
              <p>{`ابدئي تجربتك المجانية الآن، وخلال دقائق تكون لوحة الشرف جاهزة على شاشة مركزك.`}</p>
              <div style={{ display: `flex`, gap: 12, justifyContent: `center`, flexWrap: `wrap` }}>
                <a href={`#/signup`} className={`btn btn-white`}>
                  <IconUserPlus size={19} />
                  {`سجّلي مركزك مجاناً`}
                </a>
                <a href={WA} target={`_blank`} rel={`noreferrer`} className={`btn btn-outline-white`}>
                  <IconBrandWhatsapp size={20} />
                  <span style={{ direction: `ltr` }}>{SUPPORT_WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={`lp-footer`}>
        <div className={`lp-wrap`}>
          <div style={{ display: `flex`, alignItems: `center`, gap: 10 }}>
            <span className={`brand-mark`} style={{ width: 30, height: 30, borderRadius: 9 }}>
              <IconStar size={16} stroke={2.2} />
            </span>
            <span style={{ fontWeight: 700, color: `#2B2130` }}>{APP_NAME}</span>
            <span>{`© ${new Date().getFullYear()}`}</span>
          </div>
          <div style={{ display: `flex`, gap: 22, flexWrap: `wrap`, alignItems: `center` }}>
            <a href={WA} target={`_blank`} rel={`noreferrer`}>
              <IconBrandWhatsapp size={18} color={`#1DB370`} />
              <span style={{ direction: `ltr` }}>{SUPPORT_WHATSAPP_DISPLAY}</span>
            </a>
            <a href={MAKER_URL} target={`_blank`} rel={`noreferrer`}>
              <IconBrandInstagram size={18} color={`#E0357A`} />
              {`من تطوير ${MAKER_NAME}`}
              <span style={{ direction: `ltr`, color: `#A8979F`, fontWeight: 500 }}>{MAKER_HANDLE}</span>
            </a>
          </div>
        </div>
      </footer>

      <a href={WA} target={`_blank`} rel={`noreferrer`} className={`wa-float`} aria-label={`واتساب`}>
        <IconBrandWhatsapp size={30} />
      </a>
    </div>
  );
}
