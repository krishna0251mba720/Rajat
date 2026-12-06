import { useState } from "react";
import type { FormEvent } from "react";
import type { Candidate, Interview, InterviewStatus, Recommendation, Role } from "./types";
import { Avatar, Badge, EmptyState, Icon, Modal, SectionHeading, formatLongDate } from "./components";

interface Props {
  interviews: Interview[];
  candidates: Candidate[];
  roles: Role[];
  onCreate: (interview: Omit<Interview, "id">) => void;
  onUpdate: (id: string, patch: Partial<Interview>) => void;
}

export function InterviewsPage({ interviews, candidates, roles, onCreate, onUpdate }: Props) {
  const [showNew, setShowNew] = useState(false);
  const [editing, setEditing] = useState<Interview | null>(null);
  const [candidateId, setCandidateId] = useState(candidates[0]?.id ?? "");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("10:00");
  const [format, setFormat] = useState<Interview["format"]>("Video");
  const [interviewer, setInterviewer] = useState("Demo Panel A");
  const byCandidate = new Map(candidates.map((c) => [c.id, c]));
  const byRole = new Map(roles.map((r) => [r.id, r]));
  const sorted = [...interviews].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const today = new Date().toISOString().slice(0, 10);

  const submitNew = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const candidate = byCandidate.get(candidateId);
    if (!candidate) return;
    onCreate({ candidateId, roleId: candidate.roleId, date, time, format, interviewer: interviewer.trim() || "Demo Panel A", status: "Scheduled", recommendation: "Not recorded", feedback: "" });
    setShowNew(false);
  };
  const saveFeedback = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    onUpdate(editing.id, { status: values.get("status") as InterviewStatus, recommendation: values.get("recommendation") as Recommendation, feedback: String(values.get("feedback") ?? "").trim() });
    setEditing(null);
  };

  return <div className="page-stack">
    <div className="page-title-row"><div><p className="eyebrow">COORDINATION & FEEDBACK</p><h1>Interviews</h1><p className="page-subtitle">Schedule synthetic interviews and record human-entered feedback.</p></div><button className="button button-primary" onClick={() => setShowNew(true)} disabled={!candidates.length}><Icon name="plus" size={17} /> Schedule interview</button></div>
    <div className="notice-banner notice-compact"><span className="notice-icon"><Icon name="shield" size={15} /></span><p>All people and feedback shown here are fictional. Recommendations do not trigger or replace a hiring decision.</p></div>
    <div className="interview-summary-grid"><article className="panel interview-summary"><span className="summary-icon summary-blue"><Icon name="calendar" /></span><div><strong>{interviews.filter((i) => i.status === "Scheduled" && i.date >= today).length}</strong><span>Upcoming</span></div></article><article className="panel interview-summary"><span className="summary-icon summary-amber"><Icon name="clock" /></span><div><strong>{interviews.filter((i) => i.status === "Needs feedback").length}</strong><span>Feedback needed</span></div></article><article className="panel interview-summary"><span className="summary-icon summary-teal"><Icon name="check" /></span><div><strong>{interviews.filter((i) => i.status === "Completed").length}</strong><span>Completed</span></div></article></div>
    <section className="panel interview-list-panel"><SectionHeading title="Interview schedule" detail="Select a record to add feedback or update the meeting status." />
      {sorted.length ? <div className="interview-list">{sorted.map((interview) => { const candidate = byCandidate.get(interview.candidateId); const role = byRole.get(interview.roleId); return <article className="interview-row" key={interview.id}><div className="interview-date-block"><span>{formatLongDate(interview.date)}</span><strong>{interview.time}</strong></div><div className="interview-person"><Avatar name={candidate?.name ?? "Demo candidate"} size="md" /><div><strong>{candidate?.name ?? "Demo candidate"}</strong><small>{role?.title ?? "Role not available"} · {interview.id}</small></div></div><div className="interview-mode"><span className="mode-symbol"><Icon name={interview.format === "Video" ? "activity" : interview.format === "Phone" ? "bell" : "location"} size={16} /></span><span><strong>{interview.format}</strong><small>{interview.interviewer}</small></span></div><div className="interview-result"><Badge label={interview.status} /><span className="recommendation-copy">{interview.recommendation === "Not recorded" ? "Recommendation pending" : `Human recommendation: ${interview.recommendation}`}</span></div><button className="button button-outline button-small" onClick={() => setEditing(interview)}>{interview.status === "Scheduled" ? "Record feedback" : "Review record"}</button></article>; })}</div> : <EmptyState title="No interviews scheduled" detail="Create a synthetic interview record to begin." action={<button className="button button-primary" onClick={() => setShowNew(true)}>Schedule interview</button>} />}
    </section>
    {showNew && <Modal title="Schedule an interview" eyebrow="SYNTHETIC SCHEDULE" onClose={() => setShowNew(false)}><form className="form-stack" onSubmit={submitNew}><p className="modal-intro">Create a fictional schedule entry. Calendar invitations are not sent.</p><label className="form-field"><span>Candidate</span><select value={candidateId} onChange={(e) => setCandidateId(e.target.value)}>{candidates.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.id}</option>)}</select></label><div className="form-row"><label className="form-field"><span>Date</span><input type="date" min={today} required value={date} onChange={(e) => setDate(e.target.value)} /></label><label className="form-field"><span>Time</span><input type="time" required value={time} onChange={(e) => setTime(e.target.value)} /></label></div><div className="form-row"><label className="form-field"><span>Format</span><select value={format} onChange={(e) => setFormat(e.target.value as Interview["format"])}><option>Video</option><option>In person</option><option>Phone</option></select></label><label className="form-field"><span>Interviewer (demo)</span><input value={interviewer} onChange={(e) => setInterviewer(e.target.value)} /></label></div><div className="modal-actions"><button type="button" className="button button-ghost" onClick={() => setShowNew(false)}>Cancel</button><button type="submit" className="button button-primary">Save schedule</button></div></form></Modal>}
    {editing && <Modal title="Interview record" eyebrow={`${editing.id} · HUMAN REVIEW`} onClose={() => setEditing(null)}><form className="form-stack" onSubmit={saveFeedback}><div className="profile-summary compact-profile"><Avatar name={byCandidate.get(editing.candidateId)?.name ?? "Demo candidate"} size="md" /><div><strong>{byCandidate.get(editing.candidateId)?.name ?? "Demo candidate"}</strong><span>{byRole.get(editing.roleId)?.title ?? "Role"} · {formatLongDate(editing.date)} at {editing.time}</span></div></div><label className="form-field"><span>Meeting status</span><select name="status" defaultValue={editing.status}><option>Scheduled</option><option>Needs feedback</option><option>Completed</option><option>Cancelled</option></select></label><label className="form-field"><span>Human recommendation</span><select name="recommendation" defaultValue={editing.recommendation}><option>Not recorded</option><option>Strong yes</option><option>Yes</option><option>Hold</option><option>No</option></select></label><label className="form-field"><span>Job-related feedback (synthetic only)</span><textarea name="feedback" rows={4} defaultValue={editing.feedback} placeholder="Use fictional, job-related example notes only." /></label><p className="form-hint">Saving feedback records a human recommendation only. It does not change the candidate’s final hiring status.</p><div className="modal-actions"><button type="button" className="button button-ghost" onClick={() => setEditing(null)}>Cancel</button><button type="submit" className="button button-primary">Save feedback</button></div></form></Modal>}
  </div>;
}
