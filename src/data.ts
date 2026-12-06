import type { Candidate, DemoData, Interview, Role } from "./types";

const dateOffset = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export const initialRoles: Role[] = [
  { id: "REQ-2401", title: "People Analytics Associate", department: "People & Culture", location: "Bengaluru", openings: 2, status: "Open", hiringManager: "Demo Manager A", recruiter: "Demo Recruiter", requiredSkills: ["Excel", "SQL", "Analytics", "Communication"] },
  { id: "REQ-2402", title: "Customer Success Specialist", department: "Customer Experience", location: "Gurugram", openings: 3, status: "Open", hiringManager: "Demo Manager B", recruiter: "Demo Recruiter", requiredSkills: ["Communication", "CRM", "Problem solving", "Presentation"] },
  { id: "REQ-2403", title: "Product Operations Analyst", department: "Product", location: "Hyderabad", openings: 1, status: "Open", hiringManager: "Demo Manager C", recruiter: "Demo Recruiter", requiredSkills: ["SQL", "Process design", "Excel", "Stakeholder management"] },
  { id: "REQ-2404", title: "Talent Operations Coordinator", department: "People & Culture", location: "Bengaluru", openings: 1, status: "Open", hiringManager: "Demo Manager A", recruiter: "Demo Recruiter", requiredSkills: ["Recruitment", "Coordination", "Communication", "Documentation"] },
  { id: "REQ-2405", title: "Business Intelligence Intern", department: "Strategy & Insights", location: "Pune", openings: 2, status: "On hold", hiringManager: "Demo Manager D", recruiter: "Demo Recruiter", requiredSkills: ["SQL", "Power BI", "Excel", "Data visualization"] },
  { id: "REQ-2406", title: "Associate Product Designer", department: "Product", location: "Remote", openings: 1, status: "Open", hiringManager: "Demo Manager E", recruiter: "Demo Recruiter", requiredSkills: ["Figma", "Research", "Prototyping", "Accessibility"] },
];

const skillSets = [
  ["Excel", "SQL", "Analytics"],
  ["Communication", "CRM", "Presentation"],
  ["SQL", "Process design", "Excel"],
  ["Recruitment", "Coordination", "Communication"],
  ["SQL", "Power BI", "Excel"],
  ["Figma", "Research", "Prototyping"],
  ["Communication", "Problem solving", "CRM"],
  ["Excel", "Stakeholder management", "Analytics"],
  ["Figma", "Accessibility", "Research"],
  ["Coordination", "Documentation", "Recruitment"],
];
const sources = ["Referral", "Career site", "LinkedIn", "Campus", "Agency"];
const locations = ["Bengaluru", "Gurugram", "Hyderabad", "Pune", "Remote"];
const statuses = ["New", "Screening", "Interview", "Offer", "On hold", "Rejected"] as const;
const nextActions = ["Review application", "Confirm screening notes", "Collect interviewer feedback", "Prepare offer review", "Follow up with hiring manager", "Close loop with candidate"];

export function makeSeedData(): DemoData {
  const candidates: Candidate[] = Array.from({ length: 20 }, (_, i) => {
    const role = initialRoles[i % initialRoles.length];
    const status = statuses[[0, 0, 1, 2, 1, 3, 0, 2, 4, 1, 0, 5, 2, 1, 3, 0, 4, 2, 1, 0][i]];
    return {
      id: `CAN-${String(5101 + i)}`,
      name: `Demo Candidate ${String(i + 1).padStart(2, "0")}`,
      email: `candidate${String(i + 1).padStart(2, "0")}@example.test`,
      location: locations[i % locations.length],
      source: sources[i % sources.length],
      roleId: role.id,
      status,
      score: i % 4 === 0 ? null : 58 + ((i * 11) % 39),
      skills: skillSets[i % skillSets.length],
      nextAction: nextActions[i % nextActions.length],
      updatedAt: dateOffset(-((i % 8) + 1)),
    };
  });
  const interviews: Interview[] = [
    { id: "INT-8101", candidateId: candidates[2].id, roleId: candidates[2].roleId, date: dateOffset(0), time: "10:30", format: "Video", interviewer: "Demo Panel A", status: "Scheduled", recommendation: "Not recorded", feedback: "" },
    { id: "INT-8102", candidateId: candidates[5].id, roleId: candidates[5].roleId, date: dateOffset(1), time: "14:00", format: "In person", interviewer: "Demo Panel B", status: "Scheduled", recommendation: "Not recorded", feedback: "" },
    { id: "INT-8103", candidateId: candidates[7].id, roleId: candidates[7].roleId, date: dateOffset(2), time: "11:00", format: "Video", interviewer: "Demo Panel C", status: "Needs feedback", recommendation: "Not recorded", feedback: "" },
    { id: "INT-8104", candidateId: candidates[12].id, roleId: candidates[12].roleId, date: dateOffset(-1), time: "15:30", format: "Phone", interviewer: "Demo Panel A", status: "Completed", recommendation: "Yes", feedback: "Synthetic example: clear communication and role-relevant examples." },
    { id: "INT-8105", candidateId: candidates[17].id, roleId: candidates[17].roleId, date: dateOffset(4), time: "09:30", format: "Video", interviewer: "Demo Panel D", status: "Scheduled", recommendation: "Not recorded", feedback: "" },
  ];
  return { candidates, roles: initialRoles.map((r) => ({ ...r, requiredSkills: [...r.requiredSkills] })), interviews, createdAt: new Date().toISOString() };
}
