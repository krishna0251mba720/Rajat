import { useEffect, useMemo, useState } from "react";
import type { Candidate, CandidateStatus, DemoData, Interview, PageKey } from "./types";
import { makeSeedData } from "./data";
import { clearDemoData, loadDemoData, saveDemoData } from "./storage";
import { Avatar, Icon, type IconName } from "./components";
import { DashboardPage } from "./DashboardPage";
import { CandidatesPage } from "./CandidatesPage";
import { RequisitionsPage } from "./RequisitionsPage";
import { ScreeningPage } from "./ScreeningPage";
import { InterviewsPage } from "./InterviewsPage";
import { ReportsPage } from "./ReportsPage";

const navItems: { key: PageKey; label: string; icon: IconName; group: string }[] = [
  { key: "dashboard", label: "Overview", icon: "grid", group: "WORKSPACE" },
  { key: "candidates", label: "Candidates", icon: "users", group: "WORKSPACE" },
  { key: "requisitions", label: "Requisitions", icon: "briefcase", group: "WORKSPACE" },
  { key: "screening", label: "Resume screening", icon: "spark", group: "WORKSPACE" },
  { key: "interviews", label: "Interviews", icon: "calendar", group: "WORKSPACE" },
  { key: "reports", label: "Reports", icon: "chart", group: "INSIGHTS" },
];
const pageTitles: Record<PageKey, string> = { dashboard: "Overview", candidates: "Candidates", requisitions: "Requisitions", screening: "Resume screening", interviews: "Interviews", reports: "Reports & dashboards" };

export default function App() {
  const [data, setData] = useState<DemoData>(() => loadDemoData());
  const [page, setPage] = useState<PageKey>("dashboard");
  const [query, setQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => { saveDemoData(data); }, [data]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(""), 3000); return () => window.clearTimeout(timer); }, [toast]);

  const navigate = (destination: PageKey) => { setPage(destination); setMobileNavOpen(false); if (destination !== "candidates") setQuery(""); };
  const updateCandidate = (id: string, patch: Partial<Candidate>) => setData((current) => ({ ...current, candidates: current.candidates.map((candidate) => candidate.id === id ? { ...candidate, ...patch } : candidate) }));
  const createCandidate = (candidate: Omit<Candidate, "id" | "updatedAt">) => {
    const id = `CAN-${Date.now().toString().slice(-6)}`;
    setData((current) => ({ ...current, candidates: [{ ...candidate, id, updatedAt: new Date().toISOString().slice(0, 10) }, ...current.candidates] }));
    setToast("Synthetic candidate record added to this browser.");
  };
  const saveScore = (id: string, score: number, skills: string[]) => {
    updateCandidate(id, { score, skills, nextAction: "Review local match indicator", updatedAt: new Date().toISOString().slice(0, 10) });
    setToast("Advisory indicator saved locally. Human review is required.");
  };
  const createInterview = (interview: Omit<Interview, "id">) => {
    const id = `INT-${Date.now().toString().slice(-6)}`;
    setData((current) => ({ ...current, interviews: [{ ...interview, id }, ...current.interviews], candidates: current.candidates.map((candidate) => candidate.id === interview.candidateId ? { ...candidate, status: "Interview" as CandidateStatus, nextAction: "Attend scheduled interview", updatedAt: new Date().toISOString().slice(0, 10) } : candidate) }));
    setToast("Interview schedule saved in this browser. No invitation was sent.");
  };
  const updateInterview = (id: string, patch: Partial<Interview>) => setData((current) => ({ ...current, interviews: current.interviews.map((interview) => interview.id === id ? { ...interview, ...patch } : interview) }));
  const resetDemo = () => {
    if (!window.confirm("Reset this browser to the original synthetic demo records? Your local demo edits will be removed.")) return;
    clearDemoData(); setData(makeSeedData()); setPage("dashboard"); setQuery(""); setToast("Demo data restored in this browser.");
  };

  const currentGroup = useMemo(() => navItems.find((item) => item.key === page)?.group ?? "WORKSPACE", [page]);
  const runSearch = () => { setPage("candidates"); setMobileNavOpen(false); };

  return <div className="app-shell">
    {mobileNavOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}
    <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
      <button className="brand" onClick={() => navigate("dashboard")} aria-label="Orane TalentHub overview"><span className="brand-mark"><i /><i /><i /></span><span><strong>talent<span>hub</span></strong><small>RECRUITMENT WORKSPACE</small></span></button>
      <div className="sidebar-divider" />
      <div className="sidebar-label">{currentGroup}</div>
      <nav className="side-nav" aria-label="Main navigation">{navItems.map((item, index) => <div key={item.key}>{(index === 5) && <div className="sidebar-label sidebar-label-spaced">INSIGHTS</div>}<button className={`nav-link ${page === item.key ? "nav-active" : ""}`} onClick={() => navigate(item.key)}><span className="nav-icon"><Icon name={item.icon} size={18} /></span><span>{item.label}</span>{item.key === "candidates" && <span className="nav-count">{data.candidates.length}</span>}</button></div>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-demo-card"><div className="sidebar-demo-heading"><span className="live-dot" /> DEMO ENVIRONMENT</div><p>Fictional records<br />stored in this browser</p><button onClick={resetDemo}><Icon name="reset" size={14} /> Reset demo data</button></div><div className="sidebar-user"><Avatar name="Demo Recruiter" size="sm" /><span><strong>Demo Recruiter</strong><small>Student simulation</small></span><Icon name="more" size={17} /></div></div>
    </aside>
    <main className="main-shell">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Icon name="menu" /></button><div className="breadcrumbs"><span>Workspace</span><Icon name="chevron" size={13} /><strong>{pageTitles[page]}</strong></div></div><div className="topbar-actions"><label className="global-search"><Icon name="search" size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") runSearch(); }} placeholder="Search demo candidates" aria-label="Search demo candidates" /><kbd>↵</kbd></label><span className="topbar-divider" /><button className="profile-button" onClick={() => setToast("This is a public coursework demonstration; no sign-in is configured.")}><Avatar name="Demo Recruiter" size="sm" /><span><strong>Demo Recruiter</strong><small>Local session</small></span><Icon name="chevron" size={14} /></button></div></header>
      <div className="content-wrap">
        {page === "dashboard" && <DashboardPage candidates={data.candidates} roles={data.roles} interviews={data.interviews} onNavigate={navigate} />}
        {page === "candidates" && <CandidatesPage candidates={data.candidates} roles={data.roles} query={query} onCreate={createCandidate} onUpdate={updateCandidate} />}
        {page === "requisitions" && <RequisitionsPage candidates={data.candidates} roles={data.roles} />}
        {page === "screening" && <ScreeningPage candidates={data.candidates} roles={data.roles} onScore={saveScore} />}
        {page === "interviews" && <InterviewsPage interviews={data.interviews} candidates={data.candidates} roles={data.roles} onCreate={createInterview} onUpdate={updateInterview} />}
        {page === "reports" && <ReportsPage candidates={data.candidates} roles={data.roles} />}
        <footer className="app-footer"><span>Orane TalentHub · Independent student prototype</span><span><Icon name="shield" size={13} /> Synthetic records only · no server-side candidate data</span></footer>
      </div>
    </main>
    {toast && <div className="toast" role="status"><span className="toast-check"><Icon name="check" size={15} /></span>{toast}<button className="toast-close" aria-label="Dismiss message" onClick={() => setToast("")}><Icon name="close" size={14} /></button></div>}
  </div>;
}
