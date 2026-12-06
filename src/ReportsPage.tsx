import type { Candidate, Role } from "./types";
import { Icon, SectionHeading } from "./components";

const stageColors: Record<string, string> = { New: "#7f9cf5", Screening: "#8b75db", Interview: "#30a890", Offer: "#42a37b", "On hold": "#e0a544", Rejected: "#d87979" };

export function ReportsPage({ candidates, roles }: { candidates: Candidate[]; roles: Role[] }) {
  const stageOrder = ["New", "Screening", "Interview", "Offer", "On hold", "Rejected"] as const;
  const stages = stageOrder.map((stage) => ({ stage, count: candidates.filter((c) => c.status === stage).length }));
  const maxStage = Math.max(1, ...stages.map((x) => x.count));
  const sources = [...new Set(candidates.map((c) => c.source))].map((source) => {
    const scored = candidates.filter((c) => c.source === source && c.score !== null);
    const average = scored.length ? Math.round(scored.reduce((sum, c) => sum + (c.score ?? 0), 0) / scored.length) : null;
    return { source, average, n: scored.length, total: candidates.filter((c) => c.source === source).length };
  }).sort((a, b) => (b.average ?? -1) - (a.average ?? -1));
  const maxSource = Math.max(1, ...sources.map((x) => x.average ?? 0));

  return <div className="page-stack">
    <div className="page-title-row"><div><p className="eyebrow">MANAGEMENT INSIGHTS</p><h1>Reports & dashboards</h1><p className="page-subtitle">Descriptive summaries recalculated from local synthetic records.</p></div><span className="local-only-chip"><Icon name="activity" size={15} /> Browser-local data</span></div>
    <div className="notice-banner notice-compact notice-amber"><span className="notice-icon"><Icon name="shield" size={15} /></span><p>These illustrative counts and averages are not organisation results. Small synthetic samples cannot establish hiring quality, fairness or sourcing effectiveness.</p></div>
    <div className="reports-grid">
      <section className="panel report-card"><div className="report-card-title"><div className="report-icon report-blue"><Icon name="chart" size={18} /></div><div><p className="eyebrow">REPORT 01</p><h2>Candidate pipeline by stage</h2></div></div><p className="report-description">Shows the current distribution of demo candidate records across workflow stages.</p><div className="report-total"><strong>{candidates.length}</strong><span>synthetic records</span></div><div className="report-bars">{stages.map(({ stage, count }) => <div className="report-bar-row" key={stage}><span className="report-stage">{stage}</span><div className="report-bar-track"><span style={{ width: `${Math.max(count ? 5 : 0, count / maxStage * 100)}%`, backgroundColor: stageColors[stage] }} /></div><strong>{count}</strong></div>)}</div><div className="report-caption">Data: candidate status in this browser · Updated on view</div></section>
      <section className="panel report-card"><div className="report-card-title"><div className="report-icon report-violet"><Icon name="users" size={18} /></div><div><p className="eyebrow">REPORT 02</p><h2>Average match indicator by source</h2></div></div><p className="report-description">Describes mean saved keyword-overlap indicators by the synthetic source field.</p><div className="source-report-list">{sources.map(({ source, average, n, total }) => <div className="source-report-row" key={source}><div className="source-label"><strong>{source}</strong><span>{n} scored of {total} records</span></div><div className="source-barline"><span style={{ width: `${average === null ? 0 : average / maxSource * 100}%` }} /></div><strong className="source-value">{average === null ? "—" : `${average}%`}</strong></div>)}</div><div className="report-caption">Only records with a saved indicator are included; sample sizes (n) are shown.</div></section>
    </div>
    <section className="panel role-report-panel"><SectionHeading title="Role workload snapshot" detail="Candidate linkage is a design visibility aid, not a staffing recommendation." /><div className="table-scroll"><table className="data-table"><thead><tr><th>Requisition</th><th>Role</th><th>Status</th><th>Linked candidates</th><th>At interview stage</th></tr></thead><tbody>{roles.map((role) => { const linked = candidates.filter((c) => c.roleId === role.id); return <tr key={role.id}><td><strong className="cell-main">{role.id}</strong></td><td>{role.title}</td><td><span className={`status-badge status-${role.status.toLowerCase().replace(/ /g, "-")}`}><span className="status-dot" />{role.status}</span></td><td>{linked.length}</td><td>{linked.filter((c) => c.status === "Interview").length}</td></tr>; })}</tbody></table></div></section>
  </div>;
}
