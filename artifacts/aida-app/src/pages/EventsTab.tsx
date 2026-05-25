import { useState, useEffect, useRef } from "react";
import {
  Plus, X, Calendar, MapPin, FileText, Users, CheckSquare, Square,
  ChevronLeft, ChevronDown, ChevronUp, Mail, Linkedin, MessageCircle,
  Database, Sparkles, CheckCircle2, Clock, Send, BarChart3,
  Zap, AlertCircle, Search, Filter, UserCheck, UserX, HelpCircle,
  Loader2, Building2, Phone, Globe, TrendingUp, ExternalLink,
  ClipboardList, ListChecks, Bell, PartyPopper, Star,
} from "lucide-react";

/* ═══════════════════════════ Types ═══════════════════════════ */
interface AppEvent {
  id: string;
  name: string;
  date: string;
  venue: string;
  brief: string;
  status: "upcoming" | "completed";
  createdAt: string;
}

type RSVP = "pending" | "accepted" | "declined" | "maybe";
type PostAction = "none" | "email" | "crm" | "whatsapp";

interface Attendee {
  id: string;
  company: string;
  contact: string;
  title: string;
  email: string;
  oem: "Cisco" | "AWS" | "HPE" | "Multi";
  industry: string;
  rsvp: RSVP;
  attended: boolean;
  postNotes: string;
  postAction: PostAction;
  postSent: boolean;
}

interface PreChecklist {
  id: string;
  label: string;
  done: boolean;
  category: "logistics" | "comms" | "content";
}

interface EngageEmail {
  id: string;
  label: string;
  daysFromNow: number;
  sent: boolean;
  sending: boolean;
}

/* ═══════════════════════════ Constants ═══════════════════════ */
const CONTACT_POOL: Omit<Attendee, "rsvp" | "attended" | "postNotes" | "postAction" | "postSent">[] = [
  { id:"c1",  company:"Nedbank",          contact:"Terence Ngubane",  title:"Group CTO",            email:"t.ngubane@nedbank.co.za",       oem:"Cisco", industry:"Financial Services"   },
  { id:"c2",  company:"Nedbank",          contact:"Priya Reddy",      title:"VP Infrastructure",    email:"p.reddy@nedbank.co.za",         oem:"Cisco", industry:"Financial Services"   },
  { id:"c3",  company:"Standard Bank",    contact:"Lerato Khumalo",   title:"CTO",                  email:"l.khumalo@standardbank.com",    oem:"AWS",   industry:"Financial Services"   },
  { id:"c4",  company:"Capitec",          contact:"Anthea Baker",     title:"CTO",                  email:"a.baker@capitecbank.co.za",     oem:"Cisco", industry:"Financial Services"   },
  { id:"c5",  company:"FNB",              contact:"James Okonkwo",    title:"CISO",                 email:"j.okonkwo@fnb.co.za",           oem:"Cisco", industry:"Financial Services"   },
  { id:"c6",  company:"Vodacom",          contact:"Jorge Graça",      title:"CTO",                  email:"j.graca@vodacom.com",           oem:"AWS",   industry:"Telecommunications"   },
  { id:"c7",  company:"Vodacom",          contact:"Sitho Mdlalose",   title:"CEO",                  email:"s.mdlalose@vodacom.com",        oem:"AWS",   industry:"Telecommunications"   },
  { id:"c8",  company:"Safaricom",        contact:"Peter Ndegwa",     title:"CEO",                  email:"p.ndegwa@safaricom.co.ke",      oem:"Cisco", industry:"Telecommunications"   },
  { id:"c9",  company:"MTN Group",        contact:"Amara Diallo",     title:"VP IT",                email:"a.diallo@mtn.com",              oem:"AWS",   industry:"Telecommunications"   },
  { id:"c10", company:"MTN Nigeria",      contact:"Karl Toriola",     title:"CEO",                  email:"k.toriola@mtnonline.com",       oem:"Cisco", industry:"Telecommunications"   },
  { id:"c11", company:"Optus",            contact:"David Park",       title:"Network Architect",    email:"d.park@optus.com.au",           oem:"Cisco", industry:"Telecommunications"   },
  { id:"c12", company:"NAB Banking Group",contact:"Michael Chen",     title:"CTO",                  email:"m.chen@nab.com.au",             oem:"Cisco", industry:"Financial Services"   },
  { id:"c13", company:"Telstra",          contact:"Priya Nair",       title:"IT Director",          email:"p.nair@team.telstra.com",       oem:"AWS",   industry:"Telecommunications"   },
  { id:"c14", company:"Siemens SA",       contact:"Sarah Müller",     title:"Infrastructure Lead",  email:"s.muller@siemens.com",          oem:"HPE",   industry:"Manufacturing"        },
  { id:"c15", company:"Anglo American",   contact:"Thabo Molekoa",    title:"CTO",                  email:"t.molekoa@angloamerican.com",   oem:"Cisco", industry:"Mining"               },
  { id:"c16", company:"Equity Bank",      contact:"Grace Wachira",    title:"CTO",                  email:"g.wachira@equitybank.co.ke",    oem:"AWS",   industry:"Financial Services"   },
  { id:"c17", company:"Safaricom",        contact:"Dilnoza Yusupova", title:"CTO",                  email:"d.yusupova@safaricom.co.ke",    oem:"Cisco", industry:"Telecommunications"   },
  { id:"c18", company:"Anglo American",   contact:"Duncan Wanblad",   title:"CEO",                  email:"d.wanblad@angloamerican.com",   oem:"HPE",   industry:"Mining"               },
  { id:"c19", company:"Capitec",          contact:"Gerrie Fourie",    title:"CEO",                  email:"g.fourie@capitecbank.co.za",    oem:"Cisco", industry:"Financial Services"   },
  { id:"c20", company:"MTN Group",        contact:"Ralph Mupita",     title:"President & CEO",      email:"r.mupita@mtn.com",              oem:"AWS",   industry:"Telecommunications"   },
];

const OEM_COLOR: Record<string, string> = {
  Cisco: "text-sky-700 bg-sky-50 border-sky-200",
  AWS:   "text-amber-700 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-700 bg-emerald-50 border-emerald-200",
  Multi: "text-violet-700 bg-violet-50 border-violet-200",
};

const RSVP_META: Record<RSVP, { label: string; icon: typeof CheckCircle2; color: string; bg: string; border: string }> = {
  accepted: { label:"Accepted",    icon:CheckCircle2, color:"text-emerald-700", bg:"bg-emerald-50", border:"border-emerald-200" },
  declined: { label:"Declined",    icon:UserX,        color:"text-rose-700",    bg:"bg-rose-50",    border:"border-rose-200"    },
  maybe:    { label:"Maybe",       icon:HelpCircle,   color:"text-amber-700",   bg:"bg-amber-50",   border:"border-amber-200"   },
  pending:  { label:"No response", icon:Clock,        color:"text-slate-500",   bg:"bg-slate-50",   border:"border-slate-200"   },
};

const POST_ACTION_META: Record<PostAction, { label: string; icon: typeof Mail; color: string; bg: string }> = {
  none:      { label:"Skip",         icon:X,              color:"text-slate-500",   bg:"bg-slate-100"    },
  email:     { label:"Send Email",   icon:Mail,           color:"text-sky-700",     bg:"bg-sky-50"       },
  crm:       { label:"Push to CRM",  icon:Database,       color:"text-violet-700",  bg:"bg-violet-50"    },
  whatsapp:  { label:"WhatsApp",     icon:MessageCircle,  color:"text-emerald-700", bg:"bg-emerald-50"   },
};

function makeChecklist(): PreChecklist[] {
  return [
    { id:"ch1",  label:"Confirm venue booking and AV setup",              done:false, category:"logistics" },
    { id:"ch2",  label:"Finalise event agenda and speaker lineup",        done:false, category:"content"   },
    { id:"ch3",  label:"Prepare event brief for internal stakeholders",   done:false, category:"content"   },
    { id:"ch4",  label:"Create event landing page / registration link",   done:false, category:"comms"     },
    { id:"ch5",  label:"Send invite email campaign to selected contacts", done:false, category:"comms"     },
    { id:"ch6",  label:"Prepare attendee welcome packs and materials",    done:false, category:"logistics" },
    { id:"ch7",  label:"Send 1-week reminder to confirmed attendees",     done:false, category:"comms"     },
    { id:"ch8",  label:"Brief Reddington sales team on attendee profiles",done:false, category:"content"   },
    { id:"ch9",  label:"Send day-before reminder with logistics details", done:false, category:"comms"     },
    { id:"ch10", label:"Prepare name badges and on-site check-in list",   done:false, category:"logistics" },
  ];
}

function makeEngagementEmails(eventDate: string): EngageEmail[] {
  const d = new Date(eventDate);
  const now = new Date();
  const daysDiff = Math.ceil((d.getTime() - now.getTime()) / 86400000);
  const emails: EngageEmail[] = [];
  if (daysDiff >= 7)  emails.push({ id:"e1", label:"Save the Date / Invite",      daysFromNow:0,               sent:false, sending:false });
  if (daysDiff >= 5)  emails.push({ id:"e2", label:"Agenda Preview",              daysFromNow:Math.max(1,daysDiff-7), sent:false, sending:false });
  if (daysDiff >= 3)  emails.push({ id:"e3", label:"Last spots available nudge",  daysFromNow:Math.max(2,daysDiff-3), sent:false, sending:false });
  emails.push(        { id:"e4", label:"Day-before logistics",          daysFromNow:daysDiff-1,              sent:false, sending:false });
  emails.push(        { id:"e5", label:"Morning of event — see you there!",daysFromNow:daysDiff,            sent:false, sending:false });
  return emails;
}

function simulateRSVP(attendees: Attendee[]): Attendee[] {
  return attendees.map(a => {
    const r = Math.random();
    const rsvp: RSVP = r < 0.52 ? "accepted" : r < 0.65 ? "declined" : r < 0.78 ? "maybe" : "pending";
    return { ...a, rsvp, attended: rsvp === "accepted" && Math.random() > 0.15 };
  });
}

/* ═══════════════════════ Sub-components ═══════════════════════ */

function EventCard({ event, onClick }: { event: AppEvent; onClick: () => void }) {
  const d = new Date(event.date);
  const isPast = d < new Date();
  return (
    <button onClick={onClick} className="w-full text-left bg-white border border-[#E2E4EA] rounded-2xl p-5 hover:border-[#6B4EFF]/40 hover:shadow-[0_4px_16px_rgba(107,78,255,0.1)] transition-all group">
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center justify-center bg-[#EEE9FF] rounded-xl px-3 py-2 min-w-[52px] flex-shrink-0">
          <span className="text-[10px] font-bold text-[#6B4EFF] uppercase">{d.toLocaleDateString("en-GB",{month:"short"})}</span>
          <span className="text-xl font-black text-[#6B4EFF] leading-none">{d.getDate()}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <p className="text-sm font-bold text-[#111827] group-hover:text-[#6B4EFF] transition-colors">{event.name}</p>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${isPast || event.status==="completed" ? "text-emerald-700 bg-emerald-50 border-emerald-200" : "text-amber-700 bg-amber-50 border-amber-200"}`}>
              {isPast || event.status==="completed" ? "Completed" : "Upcoming"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#9CA3AF]">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/>{event.venue}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/>{d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}</span>
          </div>
          <p className="text-[11px] text-[#6B7280] mt-1 line-clamp-1">{event.brief}</p>
        </div>
        <ChevronDown className="w-4 h-4 text-[#C4C9D4] group-hover:text-[#6B4EFF] -rotate-90 flex-shrink-0 mt-1"/>
      </div>
    </button>
  );
}

function ChecklistSection({ items, onToggle }: { items: PreChecklist[]; onToggle: (id: string) => void }) {
  const cats: { id: PreChecklist["category"]; label: string; icon: typeof ListChecks; color: string }[] = [
    { id:"logistics", label:"Logistics",      icon:MapPin,      color:"text-violet-600" },
    { id:"comms",     label:"Communications", icon:Mail,        color:"text-sky-600"    },
    { id:"content",   label:"Content & Prep", icon:FileText,    color:"text-amber-600"  },
  ];
  const done = items.filter(i=>i.done).length;
  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-black text-[#111827] flex items-center gap-2"><ListChecks className="w-4 h-4 text-[#6B4EFF]"/>Pre-Event Checklist</h3>
          <p className="text-[11px] text-[#9CA3AF] mt-0.5">{done} of {items.length} tasks completed</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-32 h-2 bg-[#F0F1F5] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#6B4EFF] to-emerald-500 rounded-full transition-all duration-500" style={{width:`${(done/items.length)*100}%`}}/>
          </div>
          <span className="text-xs font-black text-[#6B4EFF]">{Math.round((done/items.length)*100)}%</span>
        </div>
      </div>
      <div className="space-y-4">
        {cats.map(cat => {
          const catItems = items.filter(i=>i.category===cat.id);
          const CIcon = cat.icon;
          return (
            <div key={cat.id}>
              <p className={`text-[10px] font-bold uppercase mb-2 flex items-center gap-1.5 ${cat.color}`}>
                <CIcon className="w-3 h-3"/>{cat.label}
              </p>
              <div className="space-y-1.5">
                {catItems.map(item => (
                  <button key={item.id} onClick={()=>onToggle(item.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F5F6FA] transition-colors text-left">
                    {item.done
                      ? <CheckSquare className="w-4 h-4 text-[#6B4EFF] flex-shrink-0"/>
                      : <Square className="w-4 h-4 text-[#C4C9D4] flex-shrink-0"/>}
                    <span className={`text-xs ${item.done?"line-through text-[#C4C9D4]":"text-[#374151]"} font-medium`}>{item.label}</span>
                    {item.done && <CheckCircle2 className="w-3 h-3 text-emerald-500 ml-auto flex-shrink-0"/>}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContactSelector({
  selected, onToggle, onClose,
}: { selected: Set<string>; onToggle: (id: string) => void; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [filterOem, setFilterOem] = useState("");
  const [filterIndustry, setFilterIndustry] = useState("");
  const filtered = CONTACT_POOL.filter(c => {
    const q = query.toLowerCase();
    return (!q || c.company.toLowerCase().includes(q) || c.contact.toLowerCase().includes(q) || c.title.toLowerCase().includes(q))
      && (!filterOem || c.oem === filterOem)
      && (!filterIndustry || c.industry === filterIndustry);
  });
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4" style={{background:"rgba(17,24,39,0.4)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg h-[calc(100vh-32px)] flex flex-col" onClick={e=>e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0">
            <UserCheck className="w-4 h-4 text-[#6B4EFF]"/>
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-[#111827]">Add Contacts to Event</p>
            <p className="text-[10px] text-[#9CA3AF]">{selected.size} selected</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-xl bg-[#F5F6FA] flex items-center justify-center hover:bg-rose-50">
            <X className="w-3.5 h-3.5 text-[#9CA3AF]"/>
          </button>
        </div>

        <div className="px-4 py-3 border-b border-[#F0F1F5] space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]"/>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search contacts…"
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl outline-none focus:border-[#6B4EFF]/50"/>
          </div>
          <div className="flex gap-2">
            <select value={filterOem} onChange={e=>setFilterOem(e.target.value)}
              className="flex-1 text-[10px] font-semibold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg px-2 py-1.5 outline-none focus:border-[#6B4EFF]/50 cursor-pointer">
              <option value="">All OEMs</option>
              {["Cisco","AWS","HPE"].map(o=><option key={o} value={o}>{o}</option>)}
            </select>
            <select value={filterIndustry} onChange={e=>setFilterIndustry(e.target.value)}
              className="flex-1 text-[10px] font-semibold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg px-2 py-1.5 outline-none focus:border-[#6B4EFF]/50 cursor-pointer">
              <option value="">All Industries</option>
              {["Financial Services","Telecommunications","Manufacturing","Mining"].map(i=><option key={i} value={i}>{i}</option>)}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2">
          {filtered.map(c => {
            const isSelected = selected.has(c.id);
            return (
              <button key={c.id} onClick={()=>onToggle(c.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-left transition-colors ${isSelected?"bg-[#EEE9FF] border border-[#6B4EFF]/20":"hover:bg-[#F5F6FA]"}`}>
                <div className="w-8 h-8 bg-[#6B4EFF] rounded-xl flex items-center justify-center flex-shrink-0 text-[10px] font-black text-white">
                  {c.contact.split(" ").map(n=>n[0]).join("").slice(0,2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-[#111827] truncate">{c.contact}</p>
                  <p className="text-[10px] text-[#9CA3AF] truncate">{c.title} · {c.company}</p>
                </div>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${OEM_COLOR[c.oem]}`}>{c.oem}</span>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-[#6B4EFF] flex-shrink-0"/>}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-10 flex flex-col items-center gap-2">
              <Users className="w-6 h-6 text-[#C4C9D4]"/>
              <p className="text-xs text-[#9CA3AF]">No contacts match</p>
            </div>
          )}
        </div>

        <div className="px-4 py-4 border-t border-[#E2E4EA] flex gap-2">
          <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-bold text-[#374151] py-2.5 rounded-xl hover:border-[#6B4EFF]/40">Cancel</button>
          <button onClick={onClose} disabled={selected.size===0}
            className="flex-1 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] disabled:opacity-40 disabled:cursor-not-allowed">
            Add {selected.size > 0 ? `${selected.size} Contacts` : "Contacts"}
          </button>
        </div>
      </div>
    </div>
  );
}

function RSVPBar({ attendees }: { attendees: Attendee[] }) {
  const counts: Record<RSVP, number> = { accepted:0, declined:0, maybe:0, pending:0 };
  attendees.forEach(a => counts[a.rsvp]++);
  const total = attendees.length;
  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-[#6B4EFF]"/>
        <h3 className="text-sm font-black text-[#111827]">RSVP Status</h3>
        <span className="text-[10px] text-[#9CA3AF] ml-auto">{total} invited</span>
      </div>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {(["accepted","declined","maybe","pending"] as RSVP[]).map(r => {
          const meta = RSVP_META[r];
          const Icon = meta.icon;
          const count = counts[r];
          const pct = total ? Math.round(count/total*100) : 0;
          return (
            <div key={r} className={`rounded-xl p-3 border ${meta.bg} ${meta.border}`}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Icon className={`w-3.5 h-3.5 ${meta.color}`}/>
                <p className={`text-[10px] font-bold uppercase ${meta.color}`}>{meta.label}</p>
              </div>
              <p className={`text-2xl font-black ${meta.color}`}>{count}</p>
              <p className="text-[10px] text-[#9CA3AF] font-semibold">{pct}%</p>
            </div>
          );
        })}
      </div>
      {total > 0 && (
        <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
          {(["accepted","declined","maybe","pending"] as RSVP[]).map(r => {
            const meta = RSVP_META[r];
            const pct = total ? (counts[r]/total)*100 : 0;
            if (!pct) return null;
            const barColor = r==="accepted"?"bg-emerald-500":r==="declined"?"bg-rose-500":r==="maybe"?"bg-amber-400":"bg-slate-200";
            return <div key={r} className={`${barColor} rounded-full transition-all duration-700`} style={{width:`${pct}%`}}/>;
          })}
        </div>
      )}
    </div>
  );
}

function AttendeesTable({ attendees, inviteSent }: { attendees: Attendee[]; inviteSent: boolean }) {
  const [open, setOpen] = useState(false);
  if (!inviteSent) return null;
  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden">
      <button onClick={()=>setOpen(v=>!v)} className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-[#FAFAFA] transition-colors">
        <Users className="w-4 h-4 text-[#9CA3AF]"/>
        <span className="text-sm font-bold text-[#111827] flex-1 text-left">Attendee List ({attendees.length})</span>
        {open ? <ChevronUp className="w-4 h-4 text-[#9CA3AF]"/> : <ChevronDown className="w-4 h-4 text-[#9CA3AF]"/>}
      </button>
      {open && (
        <div className="border-t border-[#F0F1F5]">
          <div className="divide-y divide-[#F5F6FA]">
            {attendees.map(a => {
              const meta = RSVP_META[a.rsvp];
              const Icon = meta.icon;
              return (
                <div key={a.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-8 h-8 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0 text-[10px] font-black text-[#6B4EFF]">
                    {a.contact.split(" ").map(n=>n[0]).join("").slice(0,2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#111827] truncate">{a.contact}</p>
                    <p className="text-[10px] text-[#9CA3AF] truncate">{a.title} · {a.company}</p>
                  </div>
                  <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.bg} ${meta.color} ${meta.border}`}>
                    <Icon className="w-3 h-3"/>{meta.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function EngagementSequence({ emails, onSend }: { emails: EngageEmail[]; onSend: (id: string) => void }) {
  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Bell className="w-4 h-4 text-amber-500"/>
        <h3 className="text-sm font-black text-[#111827]">Pre-Event Engagement Sequence</h3>
        <span className="text-[10px] text-[#9CA3AF] ml-auto">Keep attendees engaged until the event</span>
      </div>
      <div className="space-y-2">
        {emails.map((e, i) => (
          <div key={e.id} className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${e.sent ? "bg-emerald-50 border-emerald-200" : "bg-[#FAFAFA] border-[#E2E4EA]"}`}>
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-black ${e.sent ? "bg-emerald-500 text-white" : "bg-[#EEE9FF] text-[#6B4EFF]"}`}>{i+1}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#111827]">{e.label}</p>
              <p className="text-[10px] text-[#9CA3AF]">{e.daysFromNow===0?"Day of event":`T-${e.daysFromNow} day${e.daysFromNow>1?"s":""}`}</p>
            </div>
            {e.sent ? (
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-white border border-emerald-200 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3"/>Sent
              </span>
            ) : e.sending ? (
              <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600"><Loader2 className="w-3 h-3 animate-spin"/>Sending…</span>
            ) : (
              <button onClick={()=>onSend(e.id)}
                className="flex items-center gap-1 text-[10px] font-bold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2.5 py-1 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all">
                <Send className="w-3 h-3"/>Send Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PostEventRow({
  attendee, onNotesChange, onActionChange, onSend,
}: { attendee: Attendee; onNotesChange: (id:string,n:string)=>void; onActionChange:(id:string,a:PostAction)=>void; onSend:(id:string)=>void }) {
  const [expanded, setExpanded] = useState(false);
  const actions: PostAction[] = ["email","crm","whatsapp","none"];
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all ${attendee.postSent ? "border-emerald-200 bg-emerald-50/40" : "border-[#E2E4EA] bg-white"}`}>
      <button onClick={()=>setExpanded(v=>!v)} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAFAFA] transition-colors text-left">
        <div className="w-9 h-9 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-black text-[#6B4EFF]">
          {attendee.contact.split(" ").map(n=>n[0]).join("").slice(0,2)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold text-[#111827]">{attendee.contact}</p>
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${OEM_COLOR[attendee.oem]}`}>{attendee.oem}</span>
          </div>
          <p className="text-[10px] text-[#9CA3AF] truncate">{attendee.title} · {attendee.company}</p>
        </div>
        <div className="flex items-center gap-2 mr-2">
          {attendee.postNotes ? (
            <span className="text-[9px] font-bold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2 py-0.5 rounded-full">Notes added</span>
          ) : (
            <span className="text-[9px] font-bold text-[#C4C9D4] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded-full">No notes yet</span>
          )}
          {attendee.postSent && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0"/>}
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-[#9CA3AF] flex-shrink-0"/> : <ChevronDown className="w-4 h-4 text-[#9CA3AF] flex-shrink-0"/>}
      </button>
      {expanded && (
        <div className="border-t border-[#F0F1F5] bg-[#FAFAFA] p-4 space-y-3">
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Conversation Notes</label>
            <textarea
              value={attendee.postNotes}
              onChange={e=>onNotesChange(attendee.id, e.target.value)}
              placeholder={`What did you discuss with ${attendee.contact.split(" ")[0]}? Key interests, objections, next steps…`}
              rows={4}
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#374151] bg-white resize-none leading-relaxed"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 block">Follow-up Action</label>
            <div className="flex flex-wrap gap-2">
              {actions.map(a => {
                const meta = POST_ACTION_META[a];
                const Icon = meta.icon;
                const isSelected = attendee.postAction === a;
                return (
                  <button key={a} onClick={()=>onActionChange(attendee.id, a)}
                    className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-all ${isSelected ? "bg-[#6B4EFF] text-white border-[#6B4EFF] shadow-md" : "bg-white text-[#374151] border-[#E2E4EA] hover:border-[#6B4EFF]/40"}`}>
                    <Icon className="w-3 h-3"/>{meta.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end">
            <button onClick={()=>onSend(attendee.id)} disabled={!attendee.postNotes && attendee.postAction==="none" || attendee.postSent}
              className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all">
              {attendee.postSent ? <><CheckCircle2 className="w-3.5 h-3.5"/>Done</> : <><Send className="w-3.5 h-3.5"/>Save & {attendee.postAction==="none"?"Mark Done":POST_ACTION_META[attendee.postAction].label}</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CreateEventModal({ onClose, onCreate }: { onClose: () => void; onCreate: (e: Omit<AppEvent,"id"|"createdAt"|"status">) => void }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [brief, setBrief] = useState("");
  const [generating, setGenerating] = useState(false);

  const generateBrief = () => {
    if (!name) return;
    setGenerating(true);
    setTimeout(() => {
      setBrief(`${name} is a Reddington-hosted enterprise technology summit bringing together CIOs, CTOs, and IT decision-makers from leading organisations across Africa and APAC. The event will showcase Cisco, AWS, and HPE innovations in cloud, networking, and cybersecurity — with live demos, expert panels, and exclusive networking opportunities. Attendees will gain actionable insights on modernising infrastructure and accelerating digital transformation with Reddington as their trusted partner.`);
      setGenerating(false);
    }, 1600);
  };

  const canCreate = name && date && venue && brief;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(17,24,39,0.5)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e=>e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center gap-3">
          <div className="w-9 h-9 bg-[#EEE9FF] rounded-xl flex items-center justify-center">
            <Calendar className="w-4.5 h-4.5 text-[#6B4EFF]"/>
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-[#111827]">Create New Event</p>
            <p className="text-[10px] text-[#9CA3AF]">Set up your event to start managing invites and follow-ups</p>
          </div>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF]"/></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Event Name *</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. AIDA Enterprise Summit 2026"
              className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#111827]"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Event Date *</label>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)}
                className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#374151]"/>
            </div>
            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Venue *</label>
              <input value={venue} onChange={e=>setVenue(e.target.value)} placeholder="e.g. Sandton Convention Centre"
                className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#374151]"/>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase">Event Brief *</label>
              <button onClick={generateBrief} disabled={!name || generating}
                className="flex items-center gap-1 text-[10px] font-bold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2.5 py-1 rounded-lg hover:bg-[#6B4EFF] hover:text-white transition-all disabled:opacity-40">
                {generating ? <Loader2 className="w-2.5 h-2.5 animate-spin"/> : <Sparkles className="w-2.5 h-2.5"/>}
                {generating ? "Generating…" : "Generate with AI"}
              </button>
            </div>
            <textarea value={brief} onChange={e=>setBrief(e.target.value)}
              placeholder="Describe the event purpose, target audience, and key themes…"
              rows={5}
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#374151] resize-none leading-relaxed"/>
          </div>
        </div>
        <div className="px-5 pb-5 flex gap-2">
          <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-bold text-[#374151] py-2.5 rounded-xl hover:border-[#6B4EFF]/40">Cancel</button>
          <button onClick={()=>{if(canCreate){onCreate({name,date,venue,brief});onClose();}}} disabled={!canCreate}
            className="flex-1 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] disabled:opacity-40 disabled:cursor-not-allowed shadow-md">
            Create Event
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ EventDetail ═══════════════════════ */
function EventDetail({
  event, onBack, onComplete,
}: { event: AppEvent; onBack: () => void; onComplete: (id: string) => void }) {
  const [subTab, setSubTab] = useState<"pre"|"post">("pre");
  const [checklist, setChecklist] = useState<PreChecklist[]>(() => makeChecklist());
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showSelector, setShowSelector] = useState(false);
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [inviteSending, setInviteSending] = useState(false);
  const [inviteSent, setInviteSent] = useState(false);
  const [engEmails, setEngEmails] = useState<EngageEmail[]>(() => makeEngagementEmails(event.date));

  const isCompleted = event.status === "completed" || new Date(event.date) < new Date();
  const acceptedAttendees = attendees.filter(a => a.attended);

  const toggleCheck = (id: string) =>
    setChecklist(prev => prev.map(c => c.id===id ? {...c,done:!c.done} : c));

  const toggleContact = (id: string) =>
    setSelectedIds(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const buildAttendees = (): Attendee[] =>
    [...selectedIds].map(id => {
      const c = CONTACT_POOL.find(p=>p.id===id)!;
      return { ...c, rsvp:"pending", attended:false, postNotes:"", postAction:"none", postSent:false };
    });

  const sendInvites = () => {
    if (inviteSending || inviteSent) return;
    const built = buildAttendees();
    setAttendees(built);
    setInviteSending(true);
    setTimeout(() => {
      setAttendees(simulateRSVP(built));
      setInviteSending(false);
      setInviteSent(true);
      setChecklist(prev => prev.map(c => c.id==="ch5" ? {...c,done:true} : c));
    }, 2200);
  };

  const sendEngEmail = (eid: string) => {
    setEngEmails(prev => prev.map(e => e.id===eid ? {...e,sending:true} : e));
    setTimeout(() => {
      setEngEmails(prev => prev.map(e => e.id===eid ? {...e,sending:false,sent:true} : e));
    }, 1400);
  };

  const updateNotes = (id: string, notes: string) =>
    setAttendees(prev => prev.map(a => a.id===id ? {...a,postNotes:notes} : a));

  const updateAction = (id: string, action: PostAction) =>
    setAttendees(prev => prev.map(a => a.id===id ? {...a,postAction:action} : a));

  const sendPost = (id: string) =>
    setAttendees(prev => prev.map(a => a.id===id ? {...a,postSent:true} : a));

  const d = new Date(event.date);

  return (
    <>
      {showSelector && (
        <ContactSelector selected={selectedIds} onToggle={toggleContact} onClose={()=>setShowSelector(false)}/>
      )}

      {/* Header */}
      <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5">
        <div className="flex items-start gap-4">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF] hover:text-[#6B4EFF] transition-colors flex-shrink-0 mt-0.5">
            <ChevronLeft className="w-3.5 h-3.5"/>Back
          </button>
          <div className="flex flex-col items-center justify-center bg-[#EEE9FF] rounded-xl px-3 py-2 min-w-[52px] flex-shrink-0">
            <span className="text-[9px] font-bold text-[#6B4EFF] uppercase">{d.toLocaleDateString("en-GB",{month:"short"})}</span>
            <span className="text-xl font-black text-[#6B4EFF] leading-none">{d.getDate()}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className="text-lg font-black text-[#111827]">{event.name}</h2>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${isCompleted ? "text-emerald-700 bg-emerald-50 border-emerald-200" : "text-amber-700 bg-amber-50 border-amber-200"}`}>
                {isCompleted ? "Completed" : "Upcoming"}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-[#9CA3AF] flex-wrap">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/>{event.venue}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/>{d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}</span>
              {attendees.length > 0 && <span className="flex items-center gap-1"><Users className="w-3 h-3"/>{attendees.length} invited</span>}
            </div>
          </div>
          {!isCompleted && (
            <button onClick={()=>onComplete(event.id)}
              className="flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF] border border-[#E2E4EA] px-3 py-2 rounded-xl hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50 transition-all flex-shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5"/>Mark Complete
            </button>
          )}
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex items-center gap-2">
        <button onClick={()=>setSubTab("pre")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${subTab==="pre" ? "bg-[#6B4EFF] text-white border-[#6B4EFF] shadow-md" : "bg-white text-[#374151] border-[#E2E4EA] hover:border-[#6B4EFF]/40"}`}>
          <ClipboardList className="w-3.5 h-3.5"/>Pre-Event
        </button>
        <button onClick={()=>{ if(isCompleted||attendees.some(a=>a.attended)) setSubTab("post"); }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all relative
            ${subTab==="post" ? "bg-[#6B4EFF] text-white border-[#6B4EFF] shadow-md"
              : (isCompleted||attendees.some(a=>a.attended)) ? "bg-white text-[#374151] border-[#E2E4EA] hover:border-[#6B4EFF]/40"
              : "bg-[#F5F6FA] text-[#C4C9D4] border-[#F0F1F5] cursor-default"}`}>
          <PartyPopper className="w-3.5 h-3.5"/>Post-Event
          {!(isCompleted||attendees.some(a=>a.attended)) && (
            <span className="text-[9px] font-bold bg-[#E2E4EA] text-[#9CA3AF] px-1.5 py-0.5 rounded-full ml-0.5">Locked</span>
          )}
        </button>
        {/* Brief pill */}
        <div className="ml-auto flex items-center gap-1.5 text-[10px] text-[#9CA3AF] bg-white border border-[#E2E4EA] px-3 py-1.5 rounded-xl max-w-xs truncate">
          <FileText className="w-3 h-3 flex-shrink-0"/>
          <span className="truncate">{event.brief.slice(0,80)}{event.brief.length>80?"…":""}</span>
        </div>
      </div>

      {/* PRE-EVENT */}
      {subTab==="pre" && (
        <div className="space-y-4">
          {/* Checklist */}
          <ChecklistSection items={checklist} onToggle={toggleCheck}/>

          {/* Contact selection + invite */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="w-4 h-4 text-[#6B4EFF]"/>
              <h3 className="text-sm font-black text-[#111827]">Event Contacts</h3>
              <span className="ml-auto text-[10px] text-[#9CA3AF]">{selectedIds.size} contacts selected</span>
            </div>

            {selectedIds.size === 0 ? (
              <div className="flex flex-col items-center py-8 gap-3">
                <div className="w-12 h-12 bg-[#F5F6FA] rounded-2xl border border-[#E2E4EA] flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#C4C9D4]"/>
                </div>
                <p className="text-sm font-semibold text-[#9CA3AF]">No contacts added yet</p>
                <button onClick={()=>setShowSelector(true)}
                  className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#5a3de8] shadow-md transition-all">
                  <Plus className="w-3.5 h-3.5"/>Add Contacts from ICP
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-2 mb-4">
                  {[...selectedIds].map(id => {
                    const c = CONTACT_POOL.find(p=>p.id===id);
                    if (!c) return null;
                    return (
                      <div key={id} className={`flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${OEM_COLOR[c.oem]}`}>
                        <span className="w-4 h-4 bg-[#6B4EFF] rounded-full flex items-center justify-center text-[7px] font-black text-white flex-shrink-0">{c.company[0]}</span>
                        {c.contact}
                        {!inviteSent && (
                          <button onClick={()=>toggleContact(id)} className="ml-0.5 hover:text-rose-500 transition-colors">
                            <X className="w-2.5 h-2.5"/>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  {!inviteSent && (
                    <button onClick={()=>setShowSelector(true)}
                      className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-2 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                      <Plus className="w-3.5 h-3.5"/>Add More
                    </button>
                  )}
                  <button onClick={sendInvites} disabled={inviteSending || inviteSent || selectedIds.size===0}
                    className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#5a3de8] disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all">
                    {inviteSending ? <><Loader2 className="w-3.5 h-3.5 animate-spin"/>Sending invites…</> :
                     inviteSent   ? <><CheckCircle2 className="w-3.5 h-3.5"/>Invites Sent</> :
                                    <><Send className="w-3.5 h-3.5"/>Send Invite Campaign</>}
                  </button>
                  {inviteSent && (
                    <span className="text-[10px] text-[#9CA3AF] flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500"/>Campaign sent · RSVP tracking active
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          {/* RSVP stats */}
          {inviteSent && <RSVPBar attendees={attendees}/>}
          {inviteSent && <AttendeesTable attendees={attendees} inviteSent={inviteSent}/>}

          {/* Engagement sequence */}
          {inviteSent && <EngagementSequence emails={engEmails} onSend={sendEngEmail}/>}
        </div>
      )}

      {/* POST-EVENT */}
      {subTab==="post" && (
        <div className="space-y-4">
          <div className="bg-[#EEE9FF] border border-[#6B4EFF]/20 rounded-2xl px-4 py-3 flex items-center gap-3">
            <PartyPopper className="w-4 h-4 text-[#6B4EFF] flex-shrink-0"/>
            <p className="text-xs font-semibold text-[#6B4EFF]">
              Event complete — add your notes for each attendee and choose how to follow up.
              {acceptedAttendees.length > 0 ? ` ${acceptedAttendees.length} attendees joined.` : ""}
            </p>
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label:"Invited",   value:attendees.length,                            color:"text-[#6B4EFF]",   bg:"bg-[#EEE9FF]" },
              { label:"Attended",  value:acceptedAttendees.length,                    color:"text-emerald-600", bg:"bg-emerald-50" },
              { label:"Notes Added",value:attendees.filter(a=>a.postNotes).length,   color:"text-sky-600",     bg:"bg-sky-50"     },
              { label:"Actions Sent",value:attendees.filter(a=>a.postSent).length,   color:"text-amber-600",   bg:"bg-amber-50"   },
            ].map(k => (
              <div key={k.label} className={`${k.bg} border border-[#E2E4EA] rounded-2xl p-4`}>
                <p className={`text-2xl font-black ${k.color}`}>{k.value}</p>
                <p className="text-[10px] font-semibold text-[#9CA3AF] mt-0.5">{k.label}</p>
              </div>
            ))}
          </div>

          {acceptedAttendees.length === 0 ? (
            <div className="bg-white border border-[#E2E4EA] rounded-2xl py-16 flex flex-col items-center gap-3">
              <Users className="w-7 h-7 text-[#C4C9D4]"/>
              <p className="text-sm font-semibold text-[#9CA3AF]">No attendees marked as attended yet</p>
              <p className="text-xs text-[#C4C9D4]">Go to Pre-Event → send invites and wait for RSVPs first</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#9CA3AF] uppercase px-1">Attendees — add notes & follow-up actions</p>
              {acceptedAttendees.map(a => (
                <PostEventRow
                  key={a.id}
                  attendee={a}
                  onNotesChange={updateNotes}
                  onActionChange={updateAction}
                  onSend={sendPost}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

/* ═════════════════════ Main EventsTab ═════════════════════ */
export default function EventsTab() {
  const [events, setEvents] = useState<AppEvent[]>(() => {
    try {
      const raw = localStorage.getItem("aida-events");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  const [selected, setSelected] = useState<AppEvent | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    try { localStorage.setItem("aida-events", JSON.stringify(events)); } catch {}
  }, [events]);

  const createEvent = (data: Omit<AppEvent,"id"|"createdAt"|"status">) => {
    const ev: AppEvent = { ...data, id: `ev-${Date.now()}`, status:"upcoming", createdAt:new Date().toISOString() };
    setEvents(prev => [ev, ...prev]);
    setSelected(ev);
  };

  const markComplete = (id: string) => {
    setEvents(prev => prev.map(e => e.id===id ? {...e, status:"completed"} : e));
    setSelected(prev => prev?.id===id ? {...prev, status:"completed"} : prev);
  };

  return (
    <div className="space-y-4">
      {showCreate && <CreateEventModal onClose={()=>setShowCreate(false)} onCreate={createEvent}/>}

      {selected ? (
        <EventDetail event={selected} onBack={()=>setSelected(null)} onComplete={markComplete}/>
      ) : (
        <>
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-black text-[#111827]">Events</h2>
              <p className="text-xs text-[#9CA3AF]">Create and manage enterprise events — invites, RSVP tracking, and post-event follow-ups</p>
            </div>
            <button onClick={()=>setShowCreate(true)}
              className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] shadow-md hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] transition-all">
              <Plus className="w-3.5 h-3.5"/>Create Event
            </button>
          </div>

          {/* Events list */}
          {events.length === 0 ? (
            <div className="bg-white border border-[#E2E4EA] rounded-2xl py-20 flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-[#EEE9FF] rounded-2xl flex items-center justify-center">
                <Calendar className="w-8 h-8 text-[#6B4EFF]"/>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-[#374151]">No events yet</p>
                <p className="text-xs text-[#9CA3AF] mt-1">Create your first event to start managing invites, RSVPs, and follow-ups</p>
              </div>
              <button onClick={()=>setShowCreate(true)}
                className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#5a3de8] shadow-md transition-all">
                <Plus className="w-3.5 h-3.5"/>Create Your First Event
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {events.map(ev => (
                <EventCard key={ev.id} event={ev} onClick={()=>setSelected(ev)}/>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
