import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { candidateStatuses, type Candidate, type CandidateStatus, type Role } from "./types";
import { Avatar, Badge, EmptyState, Icon, Modal } from "./components";

interface Props {
  candidates: Candidate[];
  roles: Role[];
  query: string;
  onCreate: (candidate: Omit<Candidate, "id" | "updatedAt">) => void;
  onUpdate: (id: string, patch: Partial<Candidate>) => void;
}

export function CandidatesPage({ candidates, roles, query, onCreate, onUpdate }: Props) {
  const [filter, setFilter] = useState("All stages");
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("Bengaluru");
  const [source, setSource] = useState("Career site");
  const [roleId, setRoleId] = useState(roles[0]?.id ?? "");
  const [formError, setFormError] = useState("");
  const visible = useMemo(() => candidates.filter((candidate) => {
    const matchesQuery = `${candidate.name} ${candidate.email} ${candidate.id} ${candidate.location}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All stages" || candidate.status === filter);
  }), [candidates, filter, query]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim().toLowerCase().startsWith("demo candidate") && !name.trim().toLowerCase().startsWith("sample candidate")) {
      setFormError("Use a fictional name such as “Demo Candidate 21”."); return;
    }
    if (!email.trim().toLowerCase().endsWith("@example.test")) {
      setFormError("Use a reserved demo email ending in @example.test."); return;
    }
    onCreate({ name: name.trim(), email: email.trim().toLowerCase(), location, source, roleId, status: "New", score: null, skills: [], nextAction: "Review candidate profile" });
    setName(""); setEmail(""); setFormError(""); setShowNew(false);
  };

  return <div className="page-stack">
    <div className="page-title-row"><div><p className="eyebrow">RECORD MANAGEMENT</p><h1>Candidate records</h1><p className="page-subtitle">Search the fictional talent pool and keep each next step connected to a role.</p></div><button className="button button-primary" onClick={() => setShowNew(true)}><Icon name="plus" size={17} /> Add demo candidate</button></div>
    <div className="notice-banner notice-compact"><span className="notice-icon"><Icon name="shield" size={15} /></span><p>Use fictional names and <code>@example.test</code> email addresses only. Records stay in this browser.</p></div>
    <section className="panel table-panel">
      <div className="table-toolbar"><div className="toolbar-title"><strong>Talent pool</strong><span>{visible.length} of {candidates.length} records</span></div><div className="toolbar-controls"><label className="filter-select"><Icon name="filter" size={15} /><select aria-label="Filter by stage" value={filter} onChange={(e) => setFilter(e.target.value)}><option>All stages</option>{candidateStatuses.map((status) => <option key={status}>{status}</option>)}</select></label><label className="table-search"><Icon name="search" size={15} /><input aria-label="Search candidates" placeholder="Search name, email or ID" value={query} readOnly /></label></div></div>
      {visible.length ? <div className="table-scroll"><table className="data-table"><thead><tr><th>Candidate</th><th>Applied role</th><th>Source</th><th>Stage</th><th>Match note</th><th>Next action</th><th><span className="sr-only">Details</span></th></tr></thead><tbody>{visible.map((candidate) => { const role = roles.find((r) => r.id === candidate.roleId); return <tr key={candidate.id}><td><button className="person-cell" onClick={() => setSelected(candidate)}><Avatar name={candidate.name} size="sm" /><span><strong>{candidate.name}</strong><small>{candidate.id} · {candidate.location}</small></span></button></td><td><span className="cell-main">{role?.title ?? "Unassigned"}</span><small className="cell-sub">{role?.id ?? "Select a role"}</small></td><td>{candidate.source}</td><td><select aria-label={`Stage for ${candidate.name}`} className="inline-select" value={candidate.status} onChange={(e) => onUpdate(candidate.id, { status: e.target.value as CandidateStatus, updatedAt: new Date().toISOString().slice(0, 10) })}>{candidateStatuses.map((status) => <option key={status}>{status}</option>)}</select></td><td>{candidate.score === null ? <span className="no-score">Not screened</span> : <span className="match-note"><span className="match-line"><span style={{ width: `${candidate.score}%` }} /></span><strong>{candidate.score}%</strong></span>}</td><td><span className="next-action-cell">{candidate.nextAction}</span></td><td><button className="icon-button small-icon" aria-label={`View ${candidate.name}`} onClick={() => setSelected(candidate)}><Icon name="chevron" size={16} /></button></td></tr>; })}</tbody></table></div> : <EmptyState title="No matching records" detail="Try a different search term or stage filter." />}
      <div className="table-footer"><span><Icon name="shield" size={14} /> Synthetic demonstration records · local to this browser</span><span>Last updates are illustrative</span></div>
    </section>
    {showNew && <Modal title="Add a candidate" eyebrow="SYNTHETIC RECORD ONLY" onClose={() => { setShowNew(false); setFormError(""); }}>
      <form className="form-stack" onSubmit={submit}>
        <p className="modal-intro">Create a fictional record for this browser demo. Real applicant data is not permitted.</p>
        <label className="form-field"><span>Demo name</span><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Demo Candidate 21" /><small>Use “Demo Candidate” or “Sample Candidate” at the start.</small></label>
        <label className="form-field"><span>Demo email</span><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="candidate21@example.test" /></label>
        <div className="form-row"><label className="form-field"><span>Location</span><select value={location} onChange={(e) => setLocation(e.target.value)}>{["Bengaluru", "Gurugram", "Hyderabad", "Pune", "Remote"].map((x) => <option key={x}>{x}</option>)}</select></label><label className="form-field"><span>Source</span><select value={source} onChange={(e) => setSource(e.target.value)}>{["Referral", "Career site", "LinkedIn", "Campus", "Agency"].map((x) => <option key={x}>{x}</option>)}</select></label></div>
        <label className="form-field"><span>Link to role</span><select value={roleId} onChange={(e) => setRoleId(e.target.value)}>{roles.filter((role) => role.status === "Open").map((role) => <option key={role.id} value={role.id}>{role.title} · {role.id}</option>)}</select></label>
        {formError && <p className="form-error" role="alert">{formError}</p>}
        <div className="modal-actions"><button type="button" className="button button-ghost" onClick={() => setShowNew(false)}>Cancel</button><button type="submit" className="button button-primary">Create demo record</button></div>
      </form>
    </Modal>}
    {selected && <Modal title={selected.name} eyebrow={`${selected.id} · CANDIDATE PROFILE`} onClose={() => setSelected(null)} wide>
      <div className="profile-summary"><Avatar name={selected.name} size="lg" /><div><strong>{selected.email}</strong><span>{selected.location} · {selected.source}</span></div><Badge label={selected.status} /></div>
      <div className="profile-grid"><label className="form-field"><span>Assigned role</span><select value={selected.roleId} onChange={(e) => { onUpdate(selected.id, { roleId: e.target.value }); setSelected({ ...selected, roleId: e.target.value }); }}>{roles.map((r) => <option key={r.id} value={r.id}>{r.title} · {r.id}</option>)}</select></label><label className="form-field"><span>Candidate stage</span><select value={selected.status} onChange={(e) => { const status = e.target.value as CandidateStatus; onUpdate(selected.id, { status, updatedAt: new Date().toISOString().slice(0, 10) }); setSelected({ ...selected, status }); }}>{candidateStatuses.map((s) => <option key={s}>{s}</option>)}</select></label><div className="profile-detail"><span>Advisory match indicator</span><strong>{selected.score === null ? "Not calculated" : `${selected.score}% · keyword overlap only`}</strong></div><div className="profile-detail"><span>Next action</span><strong>{selected.nextAction}</strong></div></div>
      <p className="profile-footnote">Synthetic record for coursework demonstration. Stage changes are manual; no hiring decision is automated.</p>
    </Modal>}
  </div>;
}
