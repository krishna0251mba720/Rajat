import type { Candidate, Role } from "./types";
import { Avatar, Badge, Icon, SectionHeading } from "./components";

export function RequisitionsPage({ roles, candidates }: { roles: Role[]; candidates: Candidate[] }) {
  const open = roles.filter((r) => r.status === "Open").length;
  return <div className="page-stack">
    <div className="page-title-row"><div><p className="eyebrow">HIRING NEEDS</p><h1>Requisitions & roles</h1><p className="page-subtitle">A synthetic vacancy list connected to candidate activity.</p></div><span className="demo-stamp"><Icon name="briefcase" size={16} /> {open} open roles</span></div>
    <div className="notice-banner notice-compact"><span className="notice-icon"><Icon name="shield" size={15} /></span><p>Illustrative requisitions only. Approval rules and permissions are not configured in this student demo.</p></div>
    <section className="role-grid">{roles.map((role, index) => { const linked = candidates.filter((c) => c.roleId === role.id); const interviewing = linked.filter((c) => c.status === "Interview").length; return <article className="panel role-card" key={role.id}>
      <div className="role-card-top"><span className={`role-symbol role-symbol-${index % 4}`}><Icon name="briefcase" size={18} /></span><Badge label={role.status} /><button className="icon-button small-icon" aria-label="More role information"><Icon name="more" size={18} /></button></div>
      <p className="role-id">{role.id} · {role.department}</p><h2>{role.title}</h2><div className="role-location"><Icon name="location" size={14} />{role.location}<span>·</span>{role.openings} {role.openings === 1 ? "opening" : "openings"}</div>
      <div className="role-progress-head"><span>Candidate pipeline</span><strong>{linked.length} linked</strong></div><div className="role-progress"><span style={{ width: `${Math.min(100, linked.length * 12)}%` }} /></div>
      <div className="role-card-stats"><div><strong>{linked.length}</strong><span>candidates</span></div><div><strong>{interviewing}</strong><span>interview stage</span></div><div><strong>{role.openings}</strong><span>openings</span></div></div>
      <div className="role-skills"><span>Role criteria</span><div>{role.requiredSkills.slice(0, 4).map((skill) => <small key={skill}>{skill}</small>)}</div></div>
      <div className="role-owner"><Avatar name={role.hiringManager} size="sm" /><span><strong>{role.hiringManager}</strong><small>Hiring manager · demo</small></span></div>
    </article>; })}</section>
    <section className="panel role-table-panel"><SectionHeading title="Vacancy snapshot" detail="Linked candidate counts are calculated from local demo records." /><div className="table-scroll"><table className="data-table"><thead><tr><th>Requisition</th><th>Role</th><th>Recruiter</th><th>Hiring manager</th><th>Linked records</th><th>Status</th></tr></thead><tbody>{roles.map((role) => <tr key={role.id}><td><strong className="cell-main">{role.id}</strong></td><td>{role.title}</td><td>{role.recruiter}</td><td>{role.hiringManager}</td><td>{candidates.filter((c) => c.roleId === role.id).length}</td><td><Badge label={role.status} /></td></tr>)}</tbody></table></div></section>
  </div>;
}
