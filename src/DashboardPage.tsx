import type { Candidate, Interview, PageKey, Role } from "./types";
import { Avatar, Badge, Icon, MetricCard, formatShortDate } from "./components";

export function DashboardPage({ candidates, roles, interviews, onNavigate }: { candidates: Candidate[]; roles: Role[]; interviews: Interview[]; onNavigate: (page: PageKey) => void }) {
  const active = candidates.filter((c) => c.status !== "Rejected");
  const openRoles = roles.filter((r) => r.status === "Open").length;
  const needsAttention = candidates.filter((c) => c.status === "New" || c.status === "On hold").slice(0, 4);
  const upcoming = [...interviews].filter((i) => i.status === "Scheduled" || i.status === "Needs feedback").sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)).slice(0, 4);
  const stageOrder = ["New", "Screening", "Interview", "Offer", "On hold", "Rejected"] as const;
  const stageColors: Record<string, string> = { New: "#7f9cf5", Screening: "#8b75db", Interview: "#30a890", Offer: "#42a37b", "On hold": "#e0a544", Rejected: "#d87979" };
  const counts = stageOrder.map((stage) => ({ stage, count: candidates.filter((c) => c.status === stage).length }));
  const maxCount = Math.max(1, ...counts.map((x) => x.count));
  const today = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  const byId = new Map(candidates.map((c) => [c.id, c]));
  const roleById = new Map(roles.map((r) => [r.id, r]));

  return <div className="page-stack">
    <div className="welcome-row"><div><p className="eyebrow">TALENTHUB OVERVIEW · {today.toUpperCase()}</p><h1>Good afternoon, <span>Recruitment team</span></h1><p className="page-subtitle">A clear view of candidate movement, upcoming conversations and next actions.</p></div><button className="button button-soft" onClick={() => onNavigate("candidates")}><Icon name="users" size={17} /> View candidates</button></div>
    <div className="notice-banner"><span className="notice-icon"><Icon name="shield" size={16} /></span><p><strong>Student demonstration only.</strong> All records are synthetic and saved in this browser. Do not enter real applicant information.</p><span className="notice-tag">LOCAL DEMO</span></div>
    <div className="metric-grid">
      <MetricCard label="Active candidates" value={active.length} helper="Across the current demo pipeline" icon="users" tone="blue" />
      <MetricCard label="In interview" value={candidates.filter((c) => c.status === "Interview").length} helper="Candidate stage marked Interview" icon="calendar" tone="teal" />
      <MetricCard label="Open requisitions" value={openRoles} helper={`${roles.reduce((sum, role) => sum + (role.status === "Open" ? role.openings : 0), 0)} synthetic openings`} icon="briefcase" tone="violet" />
      <MetricCard label="Needs attention" value={candidates.filter((c) => c.status === "New" || c.status === "On hold").length} helper="New or on-hold records" icon="activity" tone="amber" />
    </div>

    <div className="dashboard-grid">
      <section className="panel pipeline-panel">
        <div className="panel-heading"><div><p className="eyebrow">CANDIDATE JOURNEY</p><h2>Pipeline by stage</h2></div><button className="text-button" onClick={() => onNavigate("candidates")}>Full pipeline <Icon name="chevron" size={15} /></button></div>
        <div className="pipeline-total"><strong>{candidates.length}</strong><span>synthetic candidate records</span></div>
        <div className="stage-bars">{counts.map(({ stage, count }) => <div className="stage-row" key={stage}><div className="stage-name"><span className="stage-dot" style={{ backgroundColor: stageColors[stage] }} />{stage}<span className="stage-count">{count}</span></div><div className="stage-track"><span style={{ width: `${Math.max(count ? 4 : 0, (count / maxCount) * 100)}%`, backgroundColor: stageColors[stage] }} /></div></div>)}</div>
        <div className="panel-footnote">Counts reflect the records stored in this browser, not a live organisation pipeline.</div>
      </section>
      <section className="panel attention-panel">
        <div className="panel-heading"><div><p className="eyebrow">FOLLOW-UP QUEUE</p><h2>Next actions</h2></div><span className="tiny-count">{needsAttention.length} records</span></div>
        <div className="action-list">{needsAttention.map((candidate) => <button className="action-item" key={candidate.id} onClick={() => onNavigate("candidates")}><Avatar name={candidate.name} size="sm" /><span className="action-copy"><strong>{candidate.name}</strong><small>{candidate.nextAction}</small></span><Badge label={candidate.status} /><Icon name="chevron" size={15} /></button>)}</div>
        <button className="inline-link" onClick={() => onNavigate("candidates")}>Open candidate records <Icon name="arrow" size={14} /></button>
      </section>
    </div>

    <div className="dashboard-grid dashboard-grid-bottom">
      <section className="panel interviews-panel"><div className="panel-heading"><div><p className="eyebrow">ON THE CALENDAR</p><h2>Upcoming interviews</h2></div><button className="text-button" onClick={() => onNavigate("interviews")}>View schedule <Icon name="chevron" size={15} /></button></div>
        {upcoming.length ? <div className="upcoming-list">{upcoming.map((interview) => { const c = byId.get(interview.candidateId); const r = roleById.get(interview.roleId); return <div className="upcoming-item" key={interview.id}><div className="date-tile"><strong>{formatShortDate(interview.date).split(" ")[0]}</strong><span>{formatShortDate(interview.date).split(" ")[1]}</span></div><div className="upcoming-copy"><strong>{c?.name ?? "Demo candidate"}</strong><span>{r?.title ?? "Role"} · {interview.time}</span></div><span className="format-label">{interview.format}</span></div>; })}</div> : <p className="muted-copy">No upcoming interview records.</p>}
      </section>
      <section className="panel roles-panel"><div className="panel-heading"><div><p className="eyebrow">HIRING NEEDS</p><h2>Open requisitions</h2></div><button className="text-button" onClick={() => onNavigate("requisitions")}>All roles <Icon name="chevron" size={15} /></button></div>
        <div className="role-mini-list">{roles.filter((r) => r.status === "Open").slice(0, 4).map((role) => <div className="role-mini" key={role.id}><span className="role-mark"><Icon name="briefcase" size={15} /></span><span className="role-mini-copy"><strong>{role.title}</strong><small>{role.department} · {role.location}</small></span><span className="role-candidate-count">{candidates.filter((c) => c.roleId === role.id).length}<small>linked</small></span></div>)}</div>
      </section>
    </div>
  </div>;
}
