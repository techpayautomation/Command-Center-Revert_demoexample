import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  ChevronLeft, ChevronRight, Plus, Calendar, List,
  Mail, Megaphone, Cake, Heart, Globe, X, Clock
} from "lucide-react";

/* ─────────────────────────────────────────────
   Types & Constants
───────────────────────────────────────────── */
type EventType = "festival" | "email" | "campaign" | "birthday" | "anniversary";

interface CalEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  type: EventType;
  brand?: string;
  time?: string;
  notes?: string;
}

const TYPE_CONFIG: Record<EventType, { label: string; color: string; bg: string; border: string; icon: React.FC<{ className?: string }> }> = {
  festival:    { label: "Festival",    color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200",  icon: Globe     },
  email:       { label: "Email",       color: "text-sky-700",     bg: "bg-sky-50",     border: "border-sky-200",    icon: Mail      },
  campaign:    { label: "Campaign",    color: "text-emerald-700",  bg: "bg-emerald-50",  border: "border-violet-200", icon: Megaphone },
  birthday:    { label: "Birthday",    color: "text-rose-700",    bg: "bg-rose-50",    border: "border-rose-200",   icon: Cake      },
  anniversary: { label: "Anniversary", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", icon: Heart    },
};

const DOT_COLOR: Record<EventType, string> = {
  festival:    "bg-amber-400",
  email:       "bg-sky-400",
  campaign:    "bg-emerald-600",
  birthday:    "bg-rose-400",
  anniversary: "bg-emerald-400",
};

/* ─────────────────────────────────────────────
   Seed Data (May–August 2026)
───────────────────────────────────────────── */
const SEED_EVENTS: CalEvent[] = [
  // ── Festivals / Public days ──
  { id:"f1",  date:"2026-05-25", title:"Africa Day",                    type:"festival", notes:"Post across all OEM socials" },
  { id:"f2",  date:"2026-06-01", title:"Global Parents Day",            type:"festival", notes:"Reddington brand post" },
  { id:"f3",  date:"2026-06-05", title:"World Environment Day",         type:"festival", notes:"Cisco / HPE green tech angle" },
  { id:"f4",  date:"2026-06-16", title:"Youth Day (SA Public Holiday)", type:"festival", notes:"Localised content for SA market" },
  { id:"f5",  date:"2026-06-21", title:"World Music Day",               type:"festival", notes:"Creative brand post" },
  { id:"f6",  date:"2026-07-04", title:"Independence Day (US)",         type:"festival", notes:"AWS / Cisco US-aligned post" },
  { id:"f7",  date:"2026-07-18", title:"Mandela Day",                   type:"festival", notes:"CSR / community post" },
  { id:"f8",  date:"2026-08-09", title:"National Women's Day (SA)",     type:"festival", notes:"Highlight women in tech" },
  { id:"f9",  date:"2026-08-31", title:"Africa Fintech Summit",         type:"festival", notes:"LinkedIn thought-leadership post" },

  // ── Campaign Emails ──
  { id:"e1",  date:"2026-05-26", title:"Cisco SD-WAN Nurture — Day 1",         type:"email", brand:"Cisco",      time:"09:00" },
  { id:"e2",  date:"2026-05-29", title:"Cisco SD-WAN Nurture — Day 4",         type:"email", brand:"Cisco",      time:"09:00" },
  { id:"e3",  date:"2026-06-02", title:"Cisco SD-WAN Nurture — Day 8",         type:"email", brand:"Cisco",      time:"09:00" },
  { id:"e4",  date:"2026-06-03", title:"AWS Cloud Adoption — Week 1",          type:"email", brand:"AWS",        time:"10:00" },
  { id:"e5",  date:"2026-06-10", title:"AWS Cloud Adoption — Week 2",          type:"email", brand:"AWS",        time:"10:00" },
  { id:"e6",  date:"2026-06-17", title:"AWS Cloud Adoption — Week 3",          type:"email", brand:"AWS",        time:"10:00" },
  { id:"e7",  date:"2026-06-08", title:"HPE GreenLake Proposal Send",          type:"email", brand:"HPE",        time:"08:30", notes:"NAB Banking Group target" },
  { id:"e8",  date:"2026-06-22", title:"HPE GreenLake Follow-up",              type:"email", brand:"HPE",        time:"08:30" },
  { id:"e9",  date:"2026-07-06", title:"Cisco Meraki Reactivation — Batch A",  type:"email", brand:"Cisco",      time:"09:00" },
  { id:"e10", date:"2026-07-13", title:"Cisco Meraki Reactivation — Batch B",  type:"email", brand:"Cisco",      time:"09:00" },
  { id:"e11", date:"2026-07-20", title:"Q3 Enterprise Nurture — Kick-off",     type:"email", brand:"Reddington", time:"10:00" },
  { id:"e12", date:"2026-08-03", title:"Q3 Enterprise Nurture — Mid",          type:"email", brand:"Reddington", time:"10:00" },
  { id:"e13", date:"2026-08-17", title:"Q3 Enterprise Nurture — Close",        type:"email", brand:"Reddington", time:"10:00" },

  // ── Campaign Launches ──
  { id:"c1",  date:"2026-05-27", title:"Glow Hearts Sakura — Launch",     type:"campaign", brand:"Reddington", notes:"Social + email launch" },
  { id:"c2",  date:"2026-06-01", title:"AWS Q2 Re-Engagement — Launch",   type:"campaign", brand:"AWS",        notes:"Digital + nurture" },
  { id:"c3",  date:"2026-06-15", title:"Cisco Live Recap Campaign",        type:"campaign", brand:"Cisco",      notes:"Post-event content push" },
  { id:"c4",  date:"2026-07-01", title:"HPE Storage Mid-Year Push",        type:"campaign", brand:"HPE",        notes:"Direct mail + email" },
  { id:"c5",  date:"2026-07-15", title:"Reddington Brand Awareness Q3",    type:"campaign", brand:"Reddington", notes:"LinkedIn + Display" },
  { id:"c6",  date:"2026-08-01", title:"Cisco Collaboration Suite Launch", type:"campaign", brand:"Cisco",      notes:"Teams + Webex focus" },
  { id:"c7",  date:"2026-08-18", title:"AWS Startup Program — EMEA",       type:"campaign", brand:"AWS",        notes:"Regional push" },

  // ── Client Birthdays ──
  { id:"b1",  date:"2026-05-28", title:"Michael Chen (NAB Banking)",       type:"birthday" },
  { id:"b2",  date:"2026-06-11", title:"Priya Nair (Telstra)",             type:"birthday" },
  { id:"b3",  date:"2026-06-25", title:"James Okonkwo (FNB)",             type:"birthday" },
  { id:"b4",  date:"2026-07-08", title:"Sarah Müller (Siemens)",          type:"birthday" },
  { id:"b5",  date:"2026-07-22", title:"David Park (Optus)",              type:"birthday" },
  { id:"b6",  date:"2026-08-05", title:"Amara Diallo (MTN)",              type:"birthday" },
  { id:"b7",  date:"2026-08-14", title:"Lerato Khumalo (Standard Bank)",  type:"birthday" },

  // ── Client Anniversaries ──
  { id:"a1",  date:"2026-06-07", title:"NAB Banking — 3yr Partnership",   type:"anniversary", notes:"Send thank-you gift" },
  { id:"a2",  date:"2026-06-20", title:"Telstra — 5yr Partnership",       type:"anniversary", notes:"Executive QBR + gift" },
  { id:"a3",  date:"2026-07-10", title:"Siemens — 2yr Partnership",       type:"anniversary", notes:"Case study + LinkedIn post" },
  { id:"a4",  date:"2026-08-12", title:"Optus — 1yr Partnership",         type:"anniversary", notes:"Renewal conversation" },
];

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function ymd(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function addDays(d: Date, n: number) {
  const r = new Date(d); r.setDate(r.getDate()+n); return r;
}

/* ─────────────────────────────────────────────
   Legend
───────────────────────────────────────────── */
function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(Object.entries(TYPE_CONFIG) as [EventType, typeof TYPE_CONFIG[EventType]][]).map(([type, cfg]) => {
        const Icon = cfg.icon;
        return (
          <div key={type} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${DOT_COLOR[type]}`} />
            <Icon className={`w-3 h-3 ${cfg.color}`} />
            <span className="text-[11px] font-semibold text-[#6B7280]">{cfg.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Event Pill (inside calendar cell)
───────────────────────────────────────────── */
function EventPill({ event, onClick }: { event: CalEvent; onClick: () => void }) {
  const cfg = TYPE_CONFIG[event.type];
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`w-full text-left text-[9px] font-semibold px-1.5 py-0.5 rounded-md truncate border ${cfg.bg} ${cfg.color} ${cfg.border} hover:opacity-80 transition-opacity`}
    >
      {event.time && <span className="opacity-60 mr-1">{event.time}</span>}
      {event.title}
    </button>
  );
}

/* ─────────────────────────────────────────────
   Day Detail Panel
───────────────────────────────────────────── */
function DayPanel({ date, events, onClose, onAdd }: { date: string; events: CalEvent[]; onClose: () => void; onAdd: () => void }) {
  const d = new Date(date + "T12:00:00");
  const today = ymd(new Date());
  return (
    <div className="w-72 flex-shrink-0 bg-white border-l border-[#E2E4EA] flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E4EA]">
        <div>
          <p className="text-xs font-bold text-[#111827]">
            {DAYS[d.getDay()]}, {MONTHS[d.getMonth()]} {d.getDate()}
          </p>
          {date === today && <span className="text-[10px] font-bold text-[#1A7340]">Today</span>}
        </div>
        <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#374151]" /></button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {events.length === 0 && (
          <div className="flex flex-col items-center py-10 gap-2">
            <Calendar className="w-8 h-8 text-[#E2E4EA]" />
            <p className="text-xs text-[#9CA3AF]">Nothing scheduled</p>
          </div>
        )}
        {events.map(ev => {
          const cfg = TYPE_CONFIG[ev.type];
          const Icon = cfg.icon;
          return (
            <div key={ev.id} className={`rounded-xl border p-3 space-y-1 ${cfg.bg} ${cfg.border}`}>
              <div className="flex items-start gap-2">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg} border ${cfg.border}`}>
                  <Icon className={`w-3 h-3 ${cfg.color}`} />
                </div>
                <div className="min-w-0">
                  <p className={`text-xs font-bold leading-tight ${cfg.color}`}>{ev.title}</p>
                  <p className="text-[10px] font-semibold text-[#9CA3AF] mt-0.5">{cfg.label}{ev.brand ? ` · ${ev.brand}` : ""}</p>
                </div>
              </div>
              {ev.time && (
                <div className="flex items-center gap-1 ml-8">
                  <Clock className="w-2.5 h-2.5 text-[#9CA3AF]" />
                  <span className="text-[10px] text-[#9CA3AF] font-semibold">{ev.time}</span>
                </div>
              )}
              {ev.notes && <p className="text-[10px] text-[#6B7280] ml-8 leading-relaxed">{ev.notes}</p>}
            </div>
          );
        })}
      </div>
      <div className="px-3 py-3 border-t border-[#E2E4EA]">
        <button onClick={onAdd}
          className="w-full flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 bg-[#1A7340] text-white rounded-xl hover:bg-[#155E35] transition-colors">
          <Plus className="w-3.5 h-3.5" /> Add Event
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Month View
───────────────────────────────────────────── */
function MonthView({ year, month, events, selectedDate, onSelectDate }: {
  year: number; month: number; events: CalEvent[];
  selectedDate: string | null; onSelectDate: (d: string) => void;
}) {
  const today    = ymd(new Date());
  const firstDay = new Date(year, month, 1);
  const lastDay  = new Date(year, month+1, 0);
  const startPad = firstDay.getDay();
  const totalCells = Math.ceil((startPad + lastDay.getDate()) / 7) * 7;

  const byDate: Record<string, CalEvent[]> = {};
  events.forEach(ev => {
    if (!byDate[ev.date]) byDate[ev.date] = [];
    byDate[ev.date].push(ev);
  });

  const cells: (Date | null)[] = [];
  for (let i = 0; i < totalCells; i++) {
    const dayOffset = i - startPad;
    if (dayOffset < 0 || dayOffset >= lastDay.getDate()) cells.push(null);
    else cells.push(new Date(year, month, dayOffset + 1));
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="grid grid-cols-7 border-b border-[#E2E4EA] bg-white sticky top-0 z-10">
        {DAYS.map(d => (
          <div key={d} className="py-2 text-center text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 flex-1">
        {cells.map((date, i) => {
          if (!date) return <div key={i} className="border-r border-b border-[#F0F1F5] bg-[#FAFAFA] min-h-[110px]" />;
          const key = ymd(date);
          const dayEvents = byDate[key] ?? [];
          const isToday   = key === today;
          const isSel     = key === selectedDate;
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;
          return (
            <div
              key={key}
              onClick={() => onSelectDate(key)}
              className={`border-r border-b border-[#E2E4EA] min-h-[110px] p-1.5 cursor-pointer transition-colors flex flex-col gap-1
                ${isSel ? "bg-[#F5F1FF]" : isWeekend ? "bg-[#FAFAFA]" : "bg-white hover:bg-[#F9F8FF]"}`}
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className={`text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0
                  ${isToday ? "bg-[#1A7340] text-white" : isSel ? "text-[#1A7340]" : isWeekend ? "text-[#C4C9D4]" : "text-[#374151]"}`}>
                  {date.getDate()}
                </span>
                {dayEvents.length > 0 && (
                  <div className="flex gap-0.5 flex-wrap justify-end max-w-[40px]">
                    {dayEvents.slice(0,4).map(ev => (
                      <span key={ev.id} className={`w-1.5 h-1.5 rounded-full ${DOT_COLOR[ev.type]}`} />
                    ))}
                  </div>
                )}
              </div>
              <div className="space-y-0.5">
                {dayEvents.slice(0, 3).map(ev => (
                  <EventPill key={ev.id} event={ev} onClick={() => onSelectDate(key)} />
                ))}
                {dayEvents.length > 3 && (
                  <p className="text-[9px] font-bold text-[#9CA3AF] px-1">+{dayEvents.length - 3} more</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Week View
───────────────────────────────────────────── */
function WeekView({ weekStart, events, selectedDate, onSelectDate }: {
  weekStart: Date; events: CalEvent[];
  selectedDate: string | null; onSelectDate: (d: string) => void;
}) {
  const today = ymd(new Date());
  const days  = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const byDate: Record<string, CalEvent[]> = {};
  events.forEach(ev => {
    if (!byDate[ev.date]) byDate[ev.date] = [];
    byDate[ev.date].push(ev);
  });

  return (
    <div className="flex-1 overflow-auto">
      <div className="grid grid-cols-7 border-b border-[#E2E4EA] bg-white sticky top-0 z-10">
        {days.map(d => {
          const key = ymd(d);
          const isToday = key === today;
          const isSel   = key === selectedDate;
          return (
            <div key={key} onClick={() => onSelectDate(key)}
              className={`py-3 text-center cursor-pointer transition-colors hover:bg-[#F9F8FF] ${isSel ? "bg-[#F5F1FF]" : ""}`}>
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">{DAYS[d.getDay()]}</p>
              <p className={`text-lg font-black mt-0.5 w-9 h-9 mx-auto flex items-center justify-center rounded-full
                ${isToday ? "bg-[#1A7340] text-white" : isSel ? "text-[#1A7340]" : "text-[#111827]"}`}>
                {d.getDate()}
              </p>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-7">
        {days.map(d => {
          const key = ymd(d);
          const dayEvents = byDate[key] ?? [];
          const isSel = key === selectedDate;
          return (
            <div key={key} onClick={() => onSelectDate(key)}
              className={`border-r border-[#E2E4EA] min-h-[400px] p-2 cursor-pointer transition-colors space-y-1.5
                ${isSel ? "bg-[#F5F1FF]" : "bg-white hover:bg-[#F9F8FF]"}`}>
              {dayEvents.map(ev => {
                const cfg  = TYPE_CONFIG[ev.type];
                const Icon = cfg.icon;
                return (
                  <div key={ev.id} className={`rounded-xl border p-2 space-y-0.5 ${cfg.bg} ${cfg.border}`}
                    onClick={e => { e.stopPropagation(); onSelectDate(key); }}>
                    <div className="flex items-center gap-1">
                      <Icon className={`w-2.5 h-2.5 flex-shrink-0 ${cfg.color}`} />
                      <p className={`text-[10px] font-bold leading-tight truncate ${cfg.color}`}>{ev.title}</p>
                    </div>
                    {ev.time && <p className="text-[9px] text-[#9CA3AF] font-semibold">{ev.time}</p>}
                  </div>
                );
              })}
              {dayEvents.length === 0 && (
                <div className="h-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Plus className="w-4 h-4 text-[#C4C9D4]" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Upcoming List
───────────────────────────────────────────── */
function UpcomingList({ events }: { events: CalEvent[] }) {
  const todayStr = ymd(new Date());
  const upcoming = events
    .filter(ev => ev.date >= todayStr)
    .sort((a,b) => a.date.localeCompare(b.date))
    .slice(0, 20);

  const grouped: Record<string, CalEvent[]> = {};
  upcoming.forEach(ev => {
    if (!grouped[ev.date]) grouped[ev.date] = [];
    grouped[ev.date].push(ev);
  });

  return (
    <div className="flex-1 overflow-auto p-4 space-y-4">
      {Object.entries(grouped).map(([date, evs]) => {
        const d = new Date(date + "T12:00:00");
        const isToday = date === todayStr;
        return (
          <div key={date}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`text-center flex-shrink-0 w-10 h-10 rounded-xl flex flex-col items-center justify-center
                ${isToday ? "bg-[#1A7340] text-white" : "bg-white border border-[#E2E4EA] text-[#374151]"}`}>
                <p className="text-[9px] font-bold uppercase leading-none">{MONTHS[d.getMonth()].slice(0,3)}</p>
                <p className="text-sm font-black leading-none">{d.getDate()}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#111827]">{DAYS[d.getDay()]}, {MONTHS[d.getMonth()]} {d.getDate()}</p>
                {isToday && <p className="text-[10px] font-bold text-[#1A7340]">Today</p>}
              </div>
            </div>
            <div className="ml-12 space-y-2">
              {evs.map(ev => {
                const cfg  = TYPE_CONFIG[ev.type];
                const Icon = cfg.icon;
                return (
                  <div key={ev.id} className={`rounded-xl border p-3 flex gap-3 items-start ${cfg.bg} ${cfg.border}`}>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border ${cfg.border}`}>
                      <Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`text-xs font-bold ${cfg.color}`}>{ev.title}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="text-[10px] font-semibold text-[#9CA3AF]">{cfg.label}</span>
                        {ev.brand && <span className="text-[10px] font-semibold text-[#9CA3AF]">· {ev.brand}</span>}
                        {ev.time  && <span className="text-[10px] font-semibold text-[#9CA3AF]">· {ev.time}</span>}
                      </div>
                      {ev.notes && <p className="text-[10px] text-[#6B7280] mt-1 leading-relaxed">{ev.notes}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
type ViewMode = "month" | "week" | "list";

export default function PlanPage() {
  const now = new Date();
  const [viewMode,     setViewMode]     = useState<ViewMode>("month");
  const [year,         setYear]         = useState(now.getFullYear());
  const [month,        setMonth]        = useState(now.getMonth());
  const [weekStart,    setWeekStart]    = useState<Date>(() => {
    const d = new Date(now);
    d.setDate(d.getDate() - d.getDay());
    return d;
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(ymd(now));
  const [events]                        = useState<CalEvent[]>(SEED_EVENTS);
  const [filterType,   setFilterType]   = useState<EventType | "all">("all");

  const filtered = filterType === "all" ? events : events.filter(e => e.type === filterType);

  const goTodayMonth = () => { setYear(now.getFullYear()); setMonth(now.getMonth()); setSelectedDate(ymd(now)); };
  const goTodayWeek  = () => {
    const d = new Date(now); d.setDate(d.getDate() - d.getDay());
    setWeekStart(d); setSelectedDate(ymd(now));
  };

  const prevMonth = () => { if (month === 0) { setYear(y => y-1); setMonth(11); } else setMonth(m => m-1); };
  const nextMonth = () => { if (month === 11){ setYear(y => y+1); setMonth(0);  } else setMonth(m => m+1); };
  const prevWeek  = () => setWeekStart(d => addDays(d, -7));
  const nextWeek  = () => setWeekStart(d => addDays(d, 7));

  const selectedEvents = selectedDate ? filtered.filter(e => e.date === selectedDate) : [];

  const navLabel = viewMode === "month"
    ? `${MONTHS[month]} ${year}`
    : viewMode === "week"
      ? `${MONTHS[weekStart.getMonth()]} ${weekStart.getDate()} – ${MONTHS[addDays(weekStart,6).getMonth()]} ${addDays(weekStart,6).getDate()}, ${addDays(weekStart,6).getFullYear()}`
      : "Upcoming";

  return (
    <DashboardLayout title="Plan — Calendar">
      <div className="flex h-full overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

          {/* Toolbar */}
          <div className="bg-white border-b border-[#E2E4EA] px-5 py-3 flex items-center gap-3 flex-wrap flex-shrink-0">
            {/* Nav */}
            {viewMode !== "list" && (
              <div className="flex items-center gap-1">
                <button onClick={viewMode === "week" ? prevWeek : prevMonth}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#F5F6FA] transition-colors">
                  <ChevronLeft className="w-4 h-4 text-[#374151]" />
                </button>
                <span className="text-sm font-bold text-[#111827] min-w-[200px] text-center">{navLabel}</span>
                <button onClick={viewMode === "week" ? nextWeek : nextMonth}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#F5F6FA] transition-colors">
                  <ChevronRight className="w-4 h-4 text-[#374151]" />
                </button>
              </div>
            )}

            {viewMode !== "list" && (
              <button onClick={viewMode === "week" ? goTodayWeek : goTodayMonth}
                className="text-xs font-bold px-3 py-1.5 border border-[#E2E4EA] rounded-lg hover:border-[#1A7340]/40 text-[#374151] transition-colors">
                Today
              </button>
            )}

            <div className="flex-1" />
            <Legend />

            {/* View toggle */}
            <div className="flex items-center bg-[#F5F6FA] rounded-xl p-0.5 gap-0.5">
              {([
                ["month", "Month", Calendar],
                ["week",  "Week",  Calendar],
                ["list",  "List",  List    ],
              ] as const).map(([mode, label, Icon]) => (
                <button key={mode} onClick={() => setViewMode(mode)}
                  className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all
                    ${viewMode === mode ? "bg-white text-[#1A7340] shadow-sm" : "text-[#9CA3AF] hover:text-[#374151]"}`}>
                  <Icon className="w-3 h-3" /> {label}
                </button>
              ))}
            </div>

            <select value={filterType} onChange={e => setFilterType(e.target.value as EventType | "all")}
              className="text-[11px] font-bold border border-[#E2E4EA] rounded-xl px-2.5 py-1.5 bg-white text-[#374151] focus:outline-none focus:border-[#1A7340]/50 cursor-pointer appearance-none pr-6">
              <option value="all">All Types</option>
              {(Object.entries(TYPE_CONFIG) as [EventType, typeof TYPE_CONFIG[EventType]][]).map(([t, c]) => (
                <option key={t} value={t}>{c.label}</option>
              ))}
            </select>

            <button className="flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-[#155E35] transition-colors">
              <Plus className="w-3.5 h-3.5" /> Add Event
            </button>
          </div>

          {/* Calendar body */}
          {viewMode === "month" && (
            <MonthView year={year} month={month} events={filtered} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          )}
          {viewMode === "week" && (
            <WeekView weekStart={weekStart} events={filtered} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          )}
          {viewMode === "list" && <UpcomingList events={filtered} />}
        </div>

        {/* Day Detail Panel (month + week only) */}
        {(viewMode === "month" || viewMode === "week") && selectedDate && (
          <DayPanel
            date={selectedDate}
            events={selectedEvents}
            onClose={() => setSelectedDate(null)}
            onAdd={() => {}}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
