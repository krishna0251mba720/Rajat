import { useMemo, useState } from "react";
import type { Candidate, Role } from "./types";
import { Avatar, Icon } from "./components";

export function ScreeningPage({ candidates, roles, onScore }: { candidates: Candidate[]; roles: Role[]; onScore: (candidateId: string, score: number, skills: string[]) => void }) {
  const [candidateId, setCandidateId] = useState(candidates[0]?.id ?? "");
  const candidate = candidates.find((c) => c.id === candidateId) ?? candidates[0];
  const [roleId, setRoleId] = useState(candidate?.roleId ?? roles[0]?.id ?? "");
  const role = roles.find((r) => r.id === roleId) ?? roles[0];
  const sampleText = useMemo(() => candidate ? `${candidate.skills.join(" · ")} · ${candidate.location} · synthetic sample experience` : "", [candidate?.id]);
  const [resumeText, setResumeText] = useState(sampleText);
  const [result, setResult] = useState<{ score: number; matched: string[]; missing: string[] } | null>(null);

  const chooseCandidate = (id: string) => { setCandidateId(id); const next = candidates.find((c) => c.id === id); if (next) { setRoleId(next.roleId); setResumeText(`${next.skills.join(" · ")} · ${next.location} · synthetic sample experience`); setResult(null); } };
  const chooseRole = (id: string) => { setRoleId(id); setResult(null); };
  const analyze = () => {
    if (!candidate || !role) return;
    const haystack = resumeText.toLowerCase();
    const matched = role.requiredSkills.filter((skill) => haystack.includes(skill.toLowerCase()));
    const missing = role.requiredSkills.filter((skill) => !matched.includes(skill));
    const score = role.requiredSkills.length ? Math.round((matched.length / role.requiredSkills.length) * 100) : 0;
    setResult({ score, matched, missing });
    onScore(candidate.id, score, matched);
  };
  if (!candidate || !role) return <div className="page-stack"><h1>Screening demo</h1><p>No candidate or role data is available.</p></div>;

  return <div className="page-stack">
    <div className="page-title-row"><div><p className="eyebrow">LOCAL MATCH EXERCISE</p><h1>Resume screening</h1><p className="page-subtitle">Compare synthetic resume text with role criteria using a transparent keyword-overlap indicator.</p></div><span className="local-only-chip"><Icon name="shield" size={14} /> Runs in this browser</span></div>
    <div className="notice-banner notice-compact notice-amber"><span className="notice-icon"><Icon name="spark" size={15} /></span><p><strong>Advisory only.</strong> This simple match indicator is not an AI assessment, validated model, or hiring recommendation. It never accepts or rejects a candidate.</p></div>
    <div className="screening-layout">
      <section className="panel screening-input-panel"><div className="panel-heading"><div><p className="eyebrow">SCREENING WORKSPACE</p><h2>Set up a comparison</h2></div><span className="step-pill">01 · INPUT</span></div>
        <label className="form-field"><span>Demo candidate</span><select value={candidate.id} onChange={(e) => chooseCandidate(e.target.value)}>{candidates.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.id}</option>)}</select></label>
        <div className="selected-candidate"><Avatar name={candidate.name} size="sm" /><span><strong>{candidate.name}</strong><small>{candidate.id} · {candidate.source}</small></span><span className="synthetic-pill">SYNTHETIC</span></div>
        <label className="form-field"><span>Target role</span><select value={role.id} onChange={(e) => chooseRole(e.target.value)}>{roles.map((r) => <option key={r.id} value={r.id}>{r.title} · {r.id}</option>)}</select></label>
        <div className="criteria-preview"><div className="criteria-heading"><span>Role criteria</span><small>{role.requiredSkills.length} skills</small></div><div className="criteria-chips">{role.requiredSkills.map((skill) => <span className="criteria-chip" key={skill}>{skill}</span>)}</div></div>
        <label className="form-field"><span>Synthetic resume text</span><textarea value={resumeText} onChange={(e) => { setResumeText(e.target.value); setResult(null); }} rows={6} placeholder="Use fictional example text only." /><small>No resume file is uploaded and no text is sent to a server.</small></label>
        <button className="button button-primary button-full" onClick={analyze}><Icon name="spark" size={17} /> Run local comparison</button>
      </section>
      <section className="panel screening-result-panel"><div className="panel-heading"><div><p className="eyebrow">EXPLAINABLE INDICATOR</p><h2>Comparison summary</h2></div><span className="step-pill step-muted">02 · REVIEW</span></div>
        {result ? <><div className="score-showcase"><div className="score-ring" style={{ background: `conic-gradient(#278f80 ${result.score * 3.6}deg, #edf1f5 0deg)` }}><div><strong>{result.score}</strong><span>%</span></div></div><div className="score-copy"><span>Keyword overlap</span><strong>{result.matched.length} of {role.requiredSkills.length} criteria found</strong><p>Indicator saved to the local demo record for {candidate.name}.</p></div></div>
          <div className="match-groups"><div><h3><span className="match-dot match-found" /> Evidence terms found <small>{result.matched.length}</small></h3>{result.matched.length ? <div className="criteria-chips">{result.matched.map((skill) => <span className="criteria-chip found-chip" key={skill}><Icon name="check" size={12} />{skill}</span>)}</div> : <p className="muted-copy">No role terms matched this text.</p>}</div><div><h3><span className="match-dot match-missing" /> Not found in text <small>{result.missing.length}</small></h3>{result.missing.length ? <div className="criteria-chips">{result.missing.map((skill) => <span className="criteria-chip missing-chip" key={skill}>{skill}</span>)}</div> : <p className="muted-copy">All listed terms appear in the synthetic text.</p>}</div></div>
          <div className="method-note"><Icon name="file" size={16} /><p><strong>How this works:</strong> the browser checks whether each role phrase appears in the text. Context, proficiency, fairness and experience quality are not evaluated.</p></div>
        </> : <div className="screening-empty"><span className="screening-empty-icon"><Icon name="spark" size={21} /></span><h3>Ready for a local comparison</h3><p>Select the demo candidate and role, then review the matching terms. Nothing leaves this browser.</p><div className="empty-checklist"><span><Icon name="check" size={14} /> Criteria listed</span><span><Icon name="check" size={14} /> No external API</span><span><Icon name="check" size={14} /> Human review required</span></div></div>}
      </section>
    </div>
  </div>;
}
