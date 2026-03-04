import { useState } from "react";

// ── FONTS ──────────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Mulish:wght@400;600;700;800;900&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

// ── PALETTE ───────────────────────────────────────────────────────────────
const C = {
  bg:       "#06101e",
  surface:  "#0b1a30",
  card:     "#0e2040",
  border:   "#153060",
  accent:   "#1560d4",
  accentLt: "#2d7ff0",
  accentGl: "#1560d422",
  gold:     "#f0a500",
  text:     "#ddeeff",
  muted:    "#6888aa",
  white:    "#ffffff",
  green:    "#16a34a",
  red:      "#dc2626",
  yellow:   "#ca8a04",
};

// ── DATA ──────────────────────────────────────────────────────────────────
const trainings = [
  { id:1, group:"Основной состав", coach:"А. Морозов", date:"4 марта", day:"Среда", time:"10:00", place:"Стадион Беркут, поле 1" },
  { id:2, group:"U-17",            coach:"С. Лебедев", date:"4 марта", day:"Среда", time:"14:30", place:"Манеж, зал 2" },
  { id:3, group:"Основной состав", coach:"А. Морозов", date:"6 марта", day:"Пятница", time:"10:00", place:"Стадион Беркут, поле 1" },
  { id:4, group:"U-14",            coach:"Р. Орлов",   date:"7 марта", day:"Суббота", time:"13:00", place:"Поле 3 (грунт)" },
  { id:5, group:"Ветераны",        coach:"В. Соколов", date:"15 марта",day:"Воскресенье",time:"11:00",place:"Поле 2" },
];

const upcoming = [
  { id:1, home:"ФК Беркут", away:"Спартак-2",    date:"8 марта",  time:"16:00", place:"Стадион Беркут",    league:"Первенство города" },
  { id:2, home:"Лок. Юг",   away:"ФК Беркут",   date:"15 марта", time:"14:00", place:"Стадион Локомотив", league:"Первенство города" },
  { id:3, home:"ФК Беркут", away:"Энергия",      date:"22 марта", time:"17:00", place:"Стадион Беркут",    league:"Кубок района" },
];

const results = [
  { id:4, home:"ФК Беркут",  away:"Факел",     sH:2, sA:0, date:"22 фев", league:"Первенство города" },
  { id:5, home:"Сокол",      away:"ФК Беркут", sH:1, sA:1, date:"15 фев", league:"Первенство города" },
  { id:6, home:"ФК Беркут",  away:"Торпедо-М", sH:3, sA:1, date:"8 фев",  league:"Кубок района" },
  { id:7, home:"Рубин-2",    away:"ФК Беркут", sH:0, sA:2, date:"1 фев",  league:"Первенство города" },
];

const standings = [
  { pos:1, team:"Сокол",        p:18, w:13, d:2, l:3, gd:"+22", pts:41 },
  { pos:2, team:"ФК Беркут",    p:18, w:12, d:3, l:3, gd:"+18", pts:39, us:true },
  { pos:3, team:"Торпедо-М",    p:18, w:11, d:3, l:4, gd:"+14", pts:36 },
  { pos:4, team:"Факел",        p:18, w:10, d:2, l:6, gd:"+7",  pts:32 },
  { pos:5, team:"Спартак-2",    p:18, w:8,  d:4, l:6, gd:"+3",  pts:28 },
  { pos:6, team:"Локомотив Юг", p:18, w:7,  d:3, l:8, gd:"-2",  pts:24 },
  { pos:7, team:"Энергия",      p:18, w:5,  d:5, l:8, gd:"-8",  pts:20 },
  { pos:8, team:"Рубин-2",      p:18, w:4,  d:2, l:12,gd:"-18", pts:14 },
];

const players = [
  { num:1,  name:"Максим Макеев",   pos:"ВР", posEn:"Вратарь",       age:10, apps:18, goals:0 },
  { num:4,  name:"Роман Немцов",    pos:"ЗЩ", posEn:"Защитник",      age:25, apps:16, goals:1 },
  { num:5,  name:"Юрий Ладыгин",    pos:"ЗЩ", posEn:"Защитник",      age:27, apps:18, goals:2 },
  { num:6,  name:"Глеб Мартынюк",   pos:"ЗЩ", posEn:"Защитник",      age:24, apps:15, goals:0 },
  { num:8,  name:"Илья Катков",     pos:"ПЗ", posEn:"Полузащитник",  age:26, apps:17, goals:4 },
  { num:10, name:"Дмитрий Протопопов",pos:"ПЗ", posEn:"Полузащитник",age:23, apps:18, goals:8, captain:true },
  { num:11, name:"Александр Козлов",pos:"НП", posEn:"Нападающий",    age:22, apps:16, goals:11 },
  { num:14, name:"Тимофей Мартынов",pos:"ПЗ", posEn:"Полузащитник",  age:29, apps:14, goals:3 },
  { num:17, name:"Иван Лысковцев",  pos:"НП", posEn:"Нападающий",    age:21, apps:15, goals:6 },
  { num:21, name:"Иван Попов",      pos:"ВР", posEn:"Вратарь",       age:30, apps:18, goals:1 },
  { num:23, name:"Александр Маристов", pos:"НП", posEn:"Нападающий", age:24, apps:12, goals:5 },
  { num:77, name:"Артём Семков",    pos:"ВР", posEn:"Вратарь",       age:22, apps:2,  goals:0 },
];

const news = [
  { id:1, date:"1 марта 2026",   tag:"Матч",     title:"Победа 2:0 над Факелом — разбор игры", text:"Основной состав ФК Беркут уверенно победил Факел в домашнем матче первенства города. Оба мяча провёл Роман Соколов, доведя счёт голов в сезоне до 11. Тренерский штаб высоко оценил самоотдачу и тактическую дисциплину команды." },
  { id:2, date:"25 фев 2026",    tag:"Клуб",     title:"Предсезонный сбор в Сочи завершён", text:"Команда провела десятидневный сбор на юге. Проведено 8 тренировочных занятий, 2 контрольных матча и полное медицинское обследование состава. Все игроки в хорошей форме." },
  { id:3, date:"18 фев 2026",    tag:"Трансфер", title:"Роман Соколов подписал новый контракт", text:"ФК Беркут объявляет о подписании двухлетнего контракта с лучшим бомбардиром команды. Это второй сезон подряд, когда Роман становится лучшим в клубе по голам." },
  { id:4, date:"10 фев 2026",    tag:"Академия", title:"Открыт набор в группы U-8 и U-11", text:"Детско-юношеская академия ФК Беркут объявляет набор мальчиков 2015–2018 годов рождения. Тренировки три раза в неделю. Запись по телефону или лично в офисе клуба." },
];

const contacts = [
  { role:"Главный тренер",   name:"Дмитрий Куприянов",  phone:"+7 (912) 100-20-30", email:"morozov@fkberkut.ru",  icon:"🎽" },
  { role:"Администратор",    name:"Василий Куприянов",  phone:"+7 (912) 100-20-31", email:"admin@fkberkut.ru",    icon:"📋" },
  { role:"Врач команды",     name:"Ваканчия",           phone:"+7 (912) 100-20-32", email:"doctor@fkberkut.ru",   icon:"⚕️" },
  { role:"Пресс-служба",     name:"Вакансия",           phone:"+7 (912) 100-20-33", email:"press@fkberkut.ru",    icon:"📰" },
  { role:"Детская академия", name:"Игорь Логинов",      phone:"+7 (912) 100-20-34", email:"academy@fkberkut.ru",  icon:"⚽" },
];

// ── HELPERS ───────────────────────────────────────────────────────────────
const tagColor = { Матч: C.accentLt, Клуб: C.gold, Трансфер: C.green, Академия: "#9333ea" };

const resultOf = (m) => {
  const usHome = m.home === "ФК Беркут";
  const score = usHome ? [m.sH, m.sA] : [m.sA, m.sH];
  if (score[0] > score[1]) return { label:"Победа", color: C.green };
  if (score[0] < score[1]) return { label:"Поражение", color: C.red };
  return { label:"Ничья", color: C.yellow };
};

// ── SHARED UI ──────────────────────────────────────────────────────────────
const s = (obj) => obj;

const Badge = ({ label, color = C.accentLt }) => (
  <span style={{ background: color + "22", color, border: `1px solid ${color}44`,
    borderRadius: 4, padding: "3px 10px", fontSize: 12, fontWeight: 700, letterSpacing: .3 }}>
    {label}
  </span>
);

const SectionHead = ({ children, accent }) => (
  <div style={{ display:"flex", alignItems:"center", gap: 12, marginBottom: 28 }}>
    {accent && <div style={{ width: 4, height: 28, background: C.accent, borderRadius: 2 }} />}
    <h2 style={{ margin:0, fontFamily:"'Bebas Neue', sans-serif", fontSize: 28,
      letterSpacing: 2, color: C.text }}>{children}</h2>
  </div>
);

// ── NAVBAR ────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage }) => {
  const links = ["Главная","Расписание","Таблица","Состав","Новости","Контакты"];
  return (
    <nav style={{ background: C.surface, borderBottom: `1px solid ${C.border}`,
      position:"sticky", top:0, zIndex:100 }}>
      <div style={{ maxWidth: 1200, margin:"0 auto", padding:"0 32px",
        display:"flex", alignItems:"center", justifyContent:"space-between", height: 64 }}>
        {/* Logo */}
        <div onClick={() => setPage("Главная")}
          style={{ display:"flex", alignItems:"center", gap: 10, cursor:"pointer" }}>
          <div style={{ width:40, height:40, borderRadius:10, background: C.accent,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:22, boxShadow:`0 0 16px ${C.accent}55` }}>🦅</div>
          <div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20,
              letterSpacing:2, color: C.white, lineHeight:1 }}>ФК БЕРКУТ</div>
            <div style={{ fontSize:9, color: C.muted, letterSpacing:2 }}>ОСНОВАН В 2008</div>
          </div>
        </div>
        {/* Links */}
        <div style={{ display:"flex", gap: 4 }}>
          {links.map(l => (
            <button key={l} onClick={() => setPage(l)} style={{
              background:"none", border:"none", cursor:"pointer",
              padding:"8px 14px", borderRadius:8,
              color: page === l ? C.white : C.muted,
              fontWeight: page === l ? 800 : 600,
              fontSize: 13, fontFamily:"'Mulish',sans-serif",
              borderBottom: page === l ? `2px solid ${C.accent}` : "2px solid transparent",
              transition:"all .15s",
            }}>{l}</button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// ── PAGE: ГЛАВНАЯ ─────────────────────────────────────────────────────────
const PageHome = ({ setPage }) => (
  <div>
    {/* HERO */}
    <div style={{ background: `linear-gradient(135deg, #051428 0%, #0a2050 40%, #051428 100%)`,
      borderBottom:`1px solid ${C.border}`, padding:"80px 32px", position:"relative", overflow:"hidden" }}>
      {/* bg decoration */}
      <div style={{ position:"absolute", right:-100, top:-100, width:500, height:500,
        borderRadius:"50%", background: C.accent + "08", border:`1px solid ${C.accent}15` }} />
      <div style={{ position:"absolute", right:50, top:50, width:300, height:300,
        borderRadius:"50%", background: C.accent + "05", border:`1px solid ${C.accent}10` }} />
      <div style={{ maxWidth:1200, margin:"0 auto", position:"relative" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
          <Badge label="Сезон 2025/26" color={C.gold} />
          <Badge label="2-е место в таблице" color={C.green} />
        </div>
        <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:72, letterSpacing:4,
          color: C.white, margin:"0 0 16px", lineHeight:1 }}>
          ФУТБОЛЬНЫЙ КЛУБ<br />
          <span style={{ color: C.accentLt }}>БЕРКУТ</span>
        </h1>
        <p style={{ fontSize:17, color: C.muted, maxWidth:520, lineHeight:1.7, marginBottom:32 }}>
          Официальный сайт клуба. Расписание тренировок и матчей, турнирная таблица, состав команды и последние новости.
        </p>
        <div style={{ display:"flex", gap:12 }}>
          <button onClick={() => setPage("Расписание")} style={{
            background: C.accent, color: C.white, border:"none", borderRadius:10,
            padding:"13px 28px", fontSize:14, fontWeight:800, cursor:"pointer",
            fontFamily:"'Mulish',sans-serif", boxShadow:`0 4px 20px ${C.accent}55`,
          }}>Расписание →</button>
          <button onClick={() => setPage("Состав")} style={{
            background:"transparent", color: C.text, border:`1px solid ${C.border}`,
            borderRadius:10, padding:"13px 28px", fontSize:14, fontWeight:700,
            cursor:"pointer", fontFamily:"'Mulish',sans-serif",
          }}>Состав команды</button>
        </div>
      </div>
    </div>

    <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 32px" }}>
      {/* Next match banner */}
      <div style={{ background:`linear-gradient(135deg, ${C.card}, #112250)`,
        border:`1px solid ${C.border}`, borderRadius:16,
        padding:"28px 32px", marginBottom:40,
        display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:20 }}>
        <div>
          <div style={{ fontSize:11, fontWeight:800, color: C.muted, letterSpacing:2,
            textTransform:"uppercase", marginBottom:8 }}>Ближайший матч</div>
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32,
              letterSpacing:2, color: C.white }}>ФК Беркут</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22,
              color: C.muted, padding:"4px 16px", border:`1px solid ${C.border}`,
              borderRadius:8, background: C.surface }}>VS</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32,
              letterSpacing:2, color: C.muted }}>Спартак-2</div>
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:13, color: C.muted, marginBottom:4 }}>📅 8 марта 2026 · 16:00</div>
          <div style={{ fontSize:13, color: C.muted, marginBottom:16 }}>📍 Стадион Беркут</div>
          <Badge label="Первенство города" color={C.accentLt} />
        </div>
      </div>

      {/* 3-col grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:24, marginBottom:40 }}>
        {/* Last results */}
        <div style={{ background: C.card, borderRadius:16, border:`1px solid ${C.border}`, padding:24 }}>
          <SectionHead accent>Последние матчи</SectionHead>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {results.slice(0,3).map(m => {
              const r = resultOf(m);
              return (
                <div key={m.id} style={{ background: C.surface, borderRadius:10,
                  border:`1px solid ${C.border}`, padding:"12px 14px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:11, color: C.muted }}>{m.date}</span>
                    <Badge label={r.label} color={r.color} />
                  </div>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span style={{ fontSize:13, fontWeight: m.home==="ФК Беркут"?800:500,
                      color: m.home==="ФК Беркут"?C.text:C.muted }}>{m.home}</span>
                    <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22,
                      letterSpacing:3, color: C.text }}>{m.sH}:{m.sA}</span>
                    <span style={{ fontSize:13, fontWeight: m.away==="ФК Беркут"?800:500,
                      color: m.away==="ФК Беркут"?C.text:C.muted, textAlign:"right" }}>{m.away}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini table */}
        <div style={{ background: C.card, borderRadius:16, border:`1px solid ${C.border}`, padding:24 }}>
          <SectionHead accent>Таблица</SectionHead>
          <div style={{ display:"flex", flexDirection:"column", gap:1 }}>
            <div style={{ display:"grid", gridTemplateColumns:"24px 1fr 28px 36px",
              padding:"4px 8px", fontSize:10, fontWeight:800, color: C.muted,
              letterSpacing:1, textTransform:"uppercase" }}>
              {["#","Команда","И","О"].map((h,i) => <span key={i} style={{ textAlign:i>1?"center":"left" }}>{h}</span>)}
            </div>
            {standings.map((s,i) => (
              <div key={i} style={{ display:"grid", gridTemplateColumns:"24px 1fr 28px 36px",
                padding:"7px 8px", borderRadius:8,
                background: s.us ? C.accent+"18" : "transparent" }}>
                <span style={{ fontSize:13, fontWeight:700,
                  color: s.pos===1?C.gold:s.pos<=3?C.accentLt:C.muted }}>{s.pos}</span>
                <span style={{ fontSize:13, fontWeight:s.us?800:500,
                  color: s.us?C.text:C.text+"bb" }}>{s.us?"🦅 ":""}{s.team}</span>
                <span style={{ textAlign:"center", fontSize:12, color: C.muted }}>{s.p}</span>
                <span style={{ textAlign:"center", fontSize:14, fontWeight:800,
                  color: s.us?C.accentLt:C.text }}>{s.pts}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Latest news */}
        <div style={{ background: C.card, borderRadius:16, border:`1px solid ${C.border}`, padding:24 }}>
          <SectionHead accent>Новости</SectionHead>
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {news.map(n => (
              <div key={n.id} style={{ borderBottom:`1px solid ${C.border}`, paddingBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <Badge label={n.tag} color={tagColor[n.tag]||C.accentLt} />
                  <span style={{ fontSize:11, color: C.muted }}>{n.date}</span>
                </div>
                <div style={{ fontSize:13, fontWeight:700, color: C.text, lineHeight:1.4 }}>{n.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
        {[["🏆","2-е место","В таблице"],["⚽","38","Голов в сезоне"],["🛡️","20","Пропущено"],["👥","12","Игроков в заявке"]].map(([ic,v,l],i) => (
          <div key={i} style={{ background: C.card, borderRadius:14, border:`1px solid ${C.border}`,
            padding:"20px 24px", display:"flex", alignItems:"center", gap:16 }}>
            <span style={{ fontSize:32 }}>{ic}</span>
            <div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28,
                letterSpacing:1, color: C.accentLt }}>{v}</div>
              <div style={{ fontSize:12, color: C.muted }}>{l}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ── PAGE: РАСПИСАНИЕ ──────────────────────────────────────────────────────
const PageSchedule = () => {
  const [tab, setTab] = useState("trainings");
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 32px" }}>
      <SectionHead accent>Расписание</SectionHead>
      {/* Tabs */}
      <div style={{ display:"flex", background: C.surface, borderRadius:12,
        padding:5, gap:4, marginBottom:32, width:"fit-content", border:`1px solid ${C.border}` }}>
        {[["trainings","Тренировки"],["matches","Матчи"]].map(([id,label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            padding:"9px 28px", borderRadius:9, border:"none", cursor:"pointer",
            background: tab===id ? C.accent : "transparent",
            color: tab===id ? C.white : C.muted,
            fontWeight:700, fontSize:14, fontFamily:"'Mulish',sans-serif",
          }}>{label}</button>
        ))}
      </div>

      {tab === "trainings" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {trainings.map(t => (
            <div key={t.id} style={{ background: C.card, borderRadius:14,
              border:`1px solid ${C.border}`, padding:"20px 22px",
              borderLeft:`3px solid ${C.accent}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                <div style={{ fontWeight:800, fontSize:16, color: C.text }}>{t.group}</div>
                <div style={{ background: C.accent, color: C.white, borderRadius:8,
                  padding:"4px 12px", fontSize:14, fontWeight:800,
                  fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{t.time}</div>
              </div>
              <div style={{ fontSize:13, color: C.muted, marginBottom:6 }}>
                📅 {t.date}, {t.day}
              </div>
              <div style={{ fontSize:13, color: C.muted, marginBottom:6 }}>
                📍 {t.place}
              </div>
              <div style={{ fontSize:13, color: C.muted }}>
                🎽 Тренер: {t.coach}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "matches" && (
        <div>
          <h3 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:2,
            color: C.muted, marginBottom:16 }}>ПРЕДСТОЯЩИЕ МАТЧИ</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:36 }}>
            {upcoming.map(m => (
              <div key={m.id} style={{ background: C.card, borderRadius:14,
                border:`1px solid ${C.border}`, padding:"20px 22px" }}>
                <Badge label={m.league} color={C.accentLt} />
                <div style={{ display:"flex", alignItems:"center",
                  justifyContent:"space-between", margin:"16px 0" }}>
                  <span style={{ fontWeight:800, fontSize:16,
                    color: m.home==="ФК Беркут"?C.text:C.muted }}>{m.home}</span>
                  <div style={{ background: C.accent+"22", borderRadius:8,
                    padding:"6px 16px", textAlign:"center" }}>
                    <div style={{ fontSize:14, fontWeight:800, color: C.accentLt }}>{m.time}</div>
                  </div>
                  <span style={{ fontWeight:800, fontSize:16,
                    color: m.away==="ФК Беркут"?C.text:C.muted, textAlign:"right" }}>{m.away}</span>
                </div>
                <div style={{ fontSize:12, color: C.muted }}>📅 {m.date} &nbsp; 📍 {m.place}</div>
              </div>
            ))}
          </div>
          <h3 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:2,
            color: C.muted, marginBottom:16 }}>РЕЗУЛЬТАТЫ</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
            {results.map(m => {
              const r = resultOf(m);
              return (
                <div key={m.id} style={{ background: C.card, borderRadius:14,
                  border:`1px solid ${C.border}`, padding:"18px 22px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                    <Badge label={m.league} color={C.accentLt} />
                    <Badge label={r.label} color={r.color} />
                  </div>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span style={{ fontWeight: m.home==="ФК Беркут"?800:500, fontSize:16,
                      color: m.home==="ФК Беркут"?C.text:C.muted }}>{m.home}</span>
                    <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36,
                      letterSpacing:4, color: C.text, padding:"0 16px" }}>{m.sH} : {m.sA}</div>
                    <span style={{ fontWeight: m.away==="ФК Беркут"?800:500, fontSize:16,
                      color: m.away==="ФК Беркут"?C.text:C.muted, textAlign:"right" }}>{m.away}</span>
                  </div>
                  <div style={{ marginTop:10, fontSize:12, color: C.muted }}>📅 {m.date}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ── PAGE: ТАБЛИЦА ─────────────────────────────────────────────────────────
const PageStandings = () => (
  <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 32px" }}>
    <SectionHead accent>Турнирная таблица</SectionHead>
    <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:24 }}>
      {/* Table */}
      <div style={{ background: C.card, borderRadius:16, border:`1px solid ${C.border}`, overflow:"hidden" }}>
        <div style={{ padding:"16px 24px", borderBottom:`1px solid ${C.border}`,
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20,
            letterSpacing:2, color: C.text }}>ПЕРВЕНСТВО ГОРОДА 2025/26</div>
          <Badge label="Тур 18 из 28" color={C.muted} />
        </div>
        <div style={{ padding:"0 8px" }}>
          <div style={{ display:"grid",
            gridTemplateColumns:"36px 1fr 40px 40px 40px 40px 50px 50px",
            padding:"10px 16px", fontSize:11, fontWeight:800, color: C.muted,
            letterSpacing:1.5, textTransform:"uppercase", borderBottom:`1px solid ${C.border}` }}>
            {["#","Команда","И","В","Н","П","ГР","О"].map((h,i) => (
              <span key={i} style={{ textAlign:i>1?"center":"left" }}>{h}</span>
            ))}
          </div>
          {standings.map((s,i) => (
            <div key={i} style={{
              display:"grid", gridTemplateColumns:"36px 1fr 40px 40px 40px 40px 50px 50px",
              padding:"14px 16px", alignItems:"center",
              background: s.us ? C.accent+"15" : "transparent",
              borderBottom: i<standings.length-1 ? `1px solid ${C.border}` : "none",
              borderLeft: s.us ? `3px solid ${C.accent}` : "3px solid transparent",
            }}>
              <span style={{ fontSize:15, fontWeight:700,
                color: s.pos===1?C.gold:s.pos<=3?C.accentLt:C.muted }}>{s.pos}</span>
              <span style={{ fontSize:15, fontWeight:s.us?800:500,
                color: s.us?C.white:C.text+"cc" }}>
                {s.us ? "🦅 " : ""}{s.team}
              </span>
              {[s.p,s.w,s.d,s.l,s.gd].map((v,j) => (
                <span key={j} style={{ textAlign:"center", fontSize:14, color: C.muted }}>{v}</span>
              ))}
              <span style={{ textAlign:"center", fontSize:16, fontWeight:900,
                color: s.us?C.accentLt:C.text }}>{s.pts}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Stats sidebar */}
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        <div style={{ background: C.card, borderRadius:16, border:`1px solid ${C.border}`, padding:24 }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:2,
            color: C.text, marginBottom:20 }}>СТАТИСТИКА КЛУБА</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            {[["⚽","18","Матчей"],["🏆","12","Побед"],["🤝","3","Ничьих"],["❌","3","Поражений"],
              ["🎯","38","Голов"],["🛡️","20","Пропущено"]].map(([ic,v,l],i) => (
              <div key={i} style={{ background: C.surface, borderRadius:10,
                padding:"14px", textAlign:"center", border:`1px solid ${C.border}` }}>
                <div style={{ fontSize:20, marginBottom:4 }}>{ic}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26,
                  letterSpacing:1, color: C.accentLt }}>{v}</div>
                <div style={{ fontSize:11, color: C.muted }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: C.card, borderRadius:16, border:`1px solid ${C.border}`, padding:24 }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:2,
            color: C.text, marginBottom:16 }}>БОМБАРДИРЫ</div>
          {[["Р. Соколов","НП",11],["К. Птицын","ПЗ",8],["П. Беляев","НП",6]].map(([n,p,g],i) => (
            <div key={i} style={{ display:"flex", justifyContent:"space-between",
              alignItems:"center", padding:"10px 0",
              borderBottom: i<2 ? `1px solid ${C.border}` : "none" }}>
              <div>
                <div style={{ fontSize:14, fontWeight:700, color: C.text }}>{n}</div>
                <div style={{ fontSize:12, color: C.muted }}>{p}</div>
              </div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28,
                color: C.gold }}>{g} ⚽</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ── PAGE: СОСТАВ ──────────────────────────────────────────────────────────
const PagePlayers = () => {
  const [filter, setFilter] = useState("all");
  const groups = [
    { key:"all", label:"Все" },
    { key:"ВР", label:"Вратари" },
    { key:"ЗЩ", label:"Защитники" },
    { key:"ПЗ", label:"Полузащитники" },
    { key:"НП", label:"Нападающие" },
  ];
  const filtered = filter === "all" ? players : players.filter(p => p.pos === filter);
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 32px" }}>
      <SectionHead accent>Состав команды</SectionHead>
      {/* Filter */}
      <div style={{ display:"flex", gap:8, marginBottom:28 }}>
        {groups.map(g => (
          <button key={g.key} onClick={() => setFilter(g.key)} style={{
            padding:"8px 20px", borderRadius:20,
            border:`1px solid ${filter===g.key?C.accent:C.border}`,
            background: filter===g.key ? C.accent : "transparent",
            color: filter===g.key ? C.white : C.muted,
            fontWeight:700, fontSize:13, cursor:"pointer",
            fontFamily:"'Mulish',sans-serif",
          }}>{g.label}</button>
        ))}
      </div>
      {/* Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
        {filtered.map(p => (
          <div key={p.num} style={{ background: C.card, borderRadius:16,
            border:`1px solid ${C.border}`, padding:"24px 20px",
            display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center",
            transition:"border-color .2s" }}>
            {/* Avatar placeholder */}
            <div style={{ width:72, height:72, borderRadius:16,
              background:`linear-gradient(135deg, ${C.accent}33, ${C.surface})`,
              border:`2px solid ${C.accent}44`,
              display:"flex", alignItems:"center", justifyContent:"center",
              marginBottom:14, position:"relative" }}>
              <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28,
                letterSpacing:1, color: C.accentLt }}>{p.num}</span>
              {p.captain && (
                <div style={{ position:"absolute", top:-8, right:-8,
                  background: C.gold, borderRadius:"50%", width:20, height:20,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:11 }}>★</div>
              )}
            </div>
            <div style={{ fontSize:15, fontWeight:800, color: C.text, marginBottom:4 }}>{p.name}</div>
            <div style={{ fontSize:12, color: C.muted, marginBottom:14 }}>{p.posEn} · {p.age} лет</div>
            <div style={{ display:"flex", gap:16 }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:20, fontWeight:800, color: C.text }}>{p.apps}</div>
                <div style={{ fontSize:10, color: C.muted }}>Матчей</div>
              </div>
              <div style={{ width:1, background: C.border }} />
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:20, fontWeight:800,
                  color: p.goals>0 ? C.green : C.muted }}>{p.goals}</div>
                <div style={{ fontSize:10, color: C.muted }}>Голов</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── PAGE: НОВОСТИ ─────────────────────────────────────────────────────────
const PageNews = () => {
  const [open, setOpen] = useState(null);
  if (open !== null) {
    const n = news.find(x => x.id === open);
    return (
      <div style={{ maxWidth:800, margin:"0 auto", padding:"48px 32px" }}>
        <button onClick={() => setOpen(null)} style={{
          background:"none", border:`1px solid ${C.border}`, color: C.accentLt,
          cursor:"pointer", padding:"8px 18px", borderRadius:8, fontSize:13,
          fontWeight:700, marginBottom:28, fontFamily:"'Mulish',sans-serif" }}>
          ← Назад к новостям
        </button>
        <Badge label={n.tag} color={tagColor[n.tag]||C.accentLt} />
        <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:42, letterSpacing:2,
          color: C.white, margin:"16px 0 8px", lineHeight:1.1 }}>{n.title}</h1>
        <div style={{ fontSize:13, color: C.muted, marginBottom:28 }}>📅 {n.date}</div>
        <div style={{ height:1, background: C.border, marginBottom:28 }} />
        <p style={{ fontSize:16, color: C.text, lineHeight:1.8 }}>{n.text}</p>
      </div>
    );
  }
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 32px" }}>
      <SectionHead accent>Новости клуба</SectionHead>
      {/* Featured */}
      <div onClick={() => setOpen(news[0].id)} style={{ background:`linear-gradient(135deg, ${C.card}, #112250)`,
        borderRadius:16, border:`1px solid ${C.border}`, padding:"32px",
        marginBottom:24, cursor:"pointer", display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <Badge label={news[0].tag} color={tagColor[news[0].tag]||C.accentLt} />
          <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36, letterSpacing:2,
            color: C.white, margin:"14px 0 12px", lineHeight:1.1 }}>{news[0].title}</h2>
          <p style={{ fontSize:14, color: C.muted, lineHeight:1.7, marginBottom:16 }}>{news[0].text.slice(0,120)}...</p>
          <span style={{ fontSize:13, color: C.accentLt, fontWeight:700 }}>Читать полностью →</span>
        </div>
        <div style={{ background: C.surface, borderRadius:12, border:`1px solid ${C.border}`,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          <span style={{ fontSize:64 }}>🏆</span>
        </div>
      </div>
      {/* Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
        {news.slice(1).map(n => (
          <div key={n.id} onClick={() => setOpen(n.id)} style={{ background: C.card,
            borderRadius:14, border:`1px solid ${C.border}`, padding:"22px",
            cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <Badge label={n.tag} color={tagColor[n.tag]||C.accentLt} />
              <span style={{ fontSize:11, color: C.muted }}>{n.date}</span>
            </div>
            <div style={{ fontSize:15, fontWeight:700, color: C.text,
              lineHeight:1.4, marginBottom:10 }}>{n.title}</div>
            <div style={{ fontSize:13, color: C.muted, lineHeight:1.6 }}>
              {n.text.slice(0,90)}...
            </div>
            <div style={{ marginTop:14, fontSize:13, color: C.accentLt, fontWeight:700 }}>
              Читать →
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── PAGE: КОНТАКТЫ ────────────────────────────────────────────────────────
const PageContacts = () => {
  const [openInfo, setOpenInfo] = useState(null);
  const info = [
    { title:"О клубе",    icon:"🏆", body:"ФК Беркут основан в 2008 году. Клуб является одним из ведущих в городском первенстве. В составе более 80 спортсменов всех возрастных групп — от детской академии до ветеранов." },
    { title:"Стадион",    icon:"🏟️", body:"Стадион «Беркут» — домашняя арена клуба. Вместимость: 3 200 зрителей. Адрес: ул. Крылатская, 12. Два поля: с натуральным и искусственным покрытием." },
    { title:"Академия",   icon:"👦", body:"Детско-юношеская академия принимает игроков с 6 лет. Группы: U-8, U-10, U-12, U-14, U-17. Тренировки 3 раза в неделю. Набор открыт круглый год." },
    { title:"Абонементы", icon:"🎟️", body:"Сезонные абонементы от 2 500 ₽. Льготы для детей до 12 лет и пенсионеров. Оформить в кассе стадиона (пн–пт, 9:00–18:00) или на сайте." },
  ];
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 32px" }}>
      <SectionHead accent>Контакты</SectionHead>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, marginBottom:40 }}>
        {/* Contacts */}
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:2,
            color: C.muted, marginBottom:16 }}>ПЕРСОНАЛ КЛУБА</div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {contacts.map((c,i) => (
              <div key={i} style={{ background: C.card, borderRadius:14,
                border:`1px solid ${C.border}`, padding:"18px 20px",
                display:"flex", alignItems:"center", gap:16 }}>
                <div style={{ width:46, height:46, borderRadius:12, background: C.surface,
                  border:`1px solid ${C.border}`, display:"flex",
                  alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                  {c.icon}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:11, color: C.muted, marginBottom:2 }}>{c.role}</div>
                  <div style={{ fontSize:15, fontWeight:800, color: C.text, marginBottom:6 }}>{c.name}</div>
                  <div style={{ display:"flex", gap:16 }}>
                    <span style={{ fontSize:13, color: C.accentLt }}>📞 {c.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Info + Map placeholder */}
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:2,
            color: C.muted, marginBottom:16 }}>СПРАВОЧНИК</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
            {info.map((item,i) => (
              <div key={i} style={{ background: C.card, borderRadius:12,
                border:`1px solid ${C.border}`, overflow:"hidden" }}>
                <div onClick={() => setOpenInfo(openInfo===i?null:i)}
                  style={{ padding:"16px 20px", display:"flex",
                    justifyContent:"space-between", alignItems:"center", cursor:"pointer" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <span style={{ fontSize:20 }}>{item.icon}</span>
                    <span style={{ fontSize:15, fontWeight:700, color: C.text }}>{item.title}</span>
                  </div>
                  <span style={{ color: C.muted, fontSize:20, display:"inline-block",
                    transform: openInfo===i ? "rotate(90deg)":"none", transition:"transform .2s" }}>›</span>
                </div>
                {openInfo===i && (
                  <div style={{ padding:"0 20px 16px", fontSize:14, color: C.muted,
                    lineHeight:1.7, borderTop:`1px solid ${C.border}` }}>
                    <div style={{ paddingTop:12 }}>{item.body}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Map placeholder */}
          <div style={{ background: C.card, borderRadius:14, border:`1px solid ${C.border}`,
            height:180, display:"flex", flexDirection:"column",
            alignItems:"center", justifyContent:"center", gap:8 }}>
            <span style={{ fontSize:36 }}>🗺️</span>
            <div style={{ fontSize:14, fontWeight:700, color: C.text }}>Стадион «Беркут»</div>
            <div style={{ fontSize:13, color: C.muted }}>ул. Крылатская, 12</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── FOOTER ────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ background: C.surface, borderTop:`1px solid ${C.border}`,
    padding:"32px", marginTop:24 }}>
    <div style={{ maxWidth:1200, margin:"0 auto",
      display:"flex", justifyContent:"space-between", alignItems:"center" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ width:32, height:32, borderRadius:8, background: C.accent,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🦅</div>
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:16,
            letterSpacing:2, color: C.white }}>ФК БЕРКУТ</div>
          <div style={{ fontSize:10, color: C.muted }}>Основан в 2008 году</div>
        </div>
      </div>
      <div style={{ fontSize:13, color: C.muted }}>© 2026 ФК Беркут. Все права защищены.</div>
    </div>
  </footer>
);

// ── ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("Главная");
  return (
    <div style={{ background: C.bg, minHeight:"100vh", fontFamily:"'Mulish',sans-serif",
      color: C.text }}>
      <Navbar page={page} setPage={setPage} />
      {page === "Главная"    && <PageHome setPage={setPage} />}
      {page === "Расписание" && <PageSchedule />}
      {page === "Таблица"    && <PageStandings />}
      {page === "Состав"     && <PagePlayers />}
      {page === "Новости"    && <PageNews />}
      {page === "Контакты"   && <PageContacts />}
      <Footer />
    </div>
  );
}