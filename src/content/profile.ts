/** Facts about the candidate. Only add what can be confirmed. */
export type Job = { title: string; org: string; period: string; duties: string[] };

export const education = {
  degree: "Bachelor's Degree in Information Technology",
  school: "Telkom University, Indonesia",
  year: "Graduated in 2025",
};

export const jobs: Job[] = [
  {
    title: "Technical Writer, Manual QA and QA/QC",
    org: "PT Maxxima Innovative Engineering",
    period: "February 2026 to present",
    duties: [
      "Prepare technical documentation from project requirements, including user manuals, functional specifications and data dictionaries.",
      "Prepare meeting minutes, reports and project deliverables.",
      "Run manual functional tests and quality checks.",
      "Write test scenarios, test documentation and bug reports.",
      "Support documentation reviews and coordination between teams.",
      "Support UI/UX mockups, process flowcharts and system documentation when assigned.",
    ],
  },
  {
    title: "Data Entry Specialist, freelance",
    org: "PT Global Certification",
    period: "2025",
    duties: ["Entered and verified structured data in Microsoft Excel and Google Sheets.", "Checked spreadsheets for accuracy.", "Organised records and prepared reports."],
  },
  {
    title: "Data Entry and Records Support, project-based freelance",
    org: "Riset Prima Asia",
    period: "2025",
    duties: ["Organised structured information and records.", "Checked data for completeness and consistency.", "Supported administrative workflows and record maintenance."],
  },
  {
    title: "Teaching Assistant",
    org: "Telkom University",
    period: "2024 to 2025",
    duties: ["Prepared academic and administrative documents.", "Supported learning materials and class schedules.", "Coordinated academic activities and communication with students."],
  },
];

export const languages = ["Indonesian (native)", "English"];

export type Level = "Professional Experience" | "Practical Project Experience" | "Familiar With" | "Currently Developing";
export const levels: Record<Level, string> = {
  "Professional Experience": "Used in paid work.",
  "Practical Project Experience": "Shown in a sample or project on this site.",
  "Familiar With": "Understood and used at a basic level.",
  "Currently Developing": "Being learned through practice projects.",
};
export type Skill = { name: string; level: Level; evidence?: { href: string; label: string } };

const doc = (slug: string, label: string) => ({ href: `/technical-writing/${slug}`, label });
const qa = (slug: string, label: string) => ({ href: `/qa-testing/${slug}`, label });

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Technical writing and documentation",
    skills: [
      { name: "User manuals", level: "Professional Experience", evidence: doc("user-manual", "User manual") },
      { name: "Functional specifications", level: "Professional Experience", evidence: doc("functional-specification", "Functional specification") },
      { name: "Data dictionaries", level: "Professional Experience", evidence: doc("data-dictionary", "Data dictionary") },
      { name: "Meeting minutes", level: "Professional Experience", evidence: doc("meeting-minutes", "Meeting minutes") },
      { name: "Technical reports", level: "Professional Experience", evidence: doc("technical-report", "Technical report") },
      { name: "Process flowcharts", level: "Professional Experience", evidence: doc("process-flowcharts", "Flowcharts") },
      { name: "Documentation review and maintenance", level: "Professional Experience" },
      { name: "Software requirements specifications", level: "Practical Project Experience", evidence: doc("srs", "SRS") },
      { name: "Product requirements support", level: "Practical Project Experience", evidence: doc("prd", "PRD") },
      { name: "UML diagrams", level: "Practical Project Experience", evidence: doc("uml-diagrams", "UML diagrams") },
    ],
  },
  {
    title: "QA and software testing",
    skills: [
      { name: "Manual functional testing", level: "Professional Experience" },
      { name: "Test scenarios and test cases", level: "Professional Experience", evidence: qa("test-cases", "Test cases") },
      { name: "Bug reporting", level: "Professional Experience", evidence: qa("bug-reports", "Bug reports") },
      { name: "Test evidence and reporting", level: "Professional Experience", evidence: qa("execution-report", "Execution report") },
      { name: "Regression testing", level: "Practical Project Experience", evidence: qa("regression-checklist", "Regression checklist") },
      { name: "UI consistency checks", level: "Practical Project Experience" },
      { name: "UAT documentation", level: "Familiar With" },
      { name: "Playwright test automation", level: "Currently Developing", evidence: { href: "/projects/taskflow-playwright", label: "Playwright case study" } },
    ],
  },
  {
    title: "Data and administration",
    skills: [
      { name: "Data entry and verification", level: "Professional Experience", evidence: { href: "/data-administration", label: "Data checker" } },
      { name: "Microsoft Excel", level: "Professional Experience", evidence: { href: "/data-administration#workbook", label: "Excel workbook" } },
      { name: "Google Sheets", level: "Professional Experience" },
      { name: "Records management", level: "Professional Experience", evidence: { href: "/data-administration#register", label: "Document register" } },
      { name: "Administrative reporting", level: "Professional Experience" },
      { name: "Project coordination support", level: "Professional Experience" },
      { name: "Data cleaning and validation", level: "Practical Project Experience", evidence: { href: "/projects/registration-data-cleanup", label: "Data case study" } },
      { name: "Document control support", level: "Practical Project Experience", evidence: { href: "/data-administration#register", label: "Document register" } },
    ],
  },
  {
    title: "Tools and workflow",
    skills: [
      { name: "Microsoft Office", level: "Professional Experience" },
      { name: "Google Workspace", level: "Professional Experience" },
      { name: "AI-assisted productivity and coding tools", level: "Practical Project Experience", evidence: { href: "/ai-assisted-qa", label: "AI-assisted QA" } },
      { name: "Visual Studio Code", level: "Familiar With" },
      { name: "Git and GitHub", level: "Currently Developing" },
      { name: "Playwright", level: "Currently Developing", evidence: { href: "/projects/taskflow-playwright", label: "Playwright case study" } },
    ],
  },
];

export const roles = ["Technical Writer", "Manual QA Tester", "Junior QA Automation", "QA/QC and Documentation", "Data Entry", "Administrative Support", "Junior Business Analyst"] as const;
export type Role = (typeof roles)[number];

/** Each claim on the home page points to something a recruiter can open. */
export type Claim = { id: string; text: string; level: Level; roles: Role[]; evidence: { href: string; label: string }[] };
export const claims: Claim[] = [
  { id: "C-01", text: "Writes instructions that a first-time user can follow", level: "Professional Experience", roles: ["Technical Writer", "QA/QC and Documentation"], evidence: [doc("user-manual", "User manual with screenshots"), doc("sop-bug-reporting", "Procedure for reporting defects")] },
  { id: "C-02", text: "Documents what a system must do", level: "Professional Experience", roles: ["Technical Writer", "QA/QC and Documentation", "Junior Business Analyst"], evidence: [doc("srs", "Software requirements specification"), doc("functional-specification", "Functional specification"), doc("data-dictionary", "Data dictionary")] },
  { id: "C-03", text: "Designs test cases and reports defects clearly", level: "Professional Experience", roles: ["Manual QA Tester", "Junior QA Automation", "QA/QC and Documentation"], evidence: [qa("test-cases", "38 detailed test cases"), qa("bug-reports", "7 reproducible bug reports")] },
  { id: "C-04", text: "Connects requirements, tests and results", level: "Practical Project Experience", roles: ["Manual QA Tester", "QA/QC and Documentation", "Junior Business Analyst"], evidence: [qa("traceability-matrix", "Traceability matrix"), qa("test-summary", "Test summary for a release decision")] },
  { id: "C-05", text: "Automates browser tests with Playwright", level: "Currently Developing", roles: ["Junior QA Automation"], evidence: [{ href: "/projects/taskflow-playwright", label: "Playwright case study with code" }, qa("execution-report", "Results from real test runs")] },
  { id: "C-06", text: "Checks and corrects structured data without guessing", level: "Professional Experience", roles: ["Data Entry", "Administrative Support"], evidence: [{ href: "/data-administration", label: "Interactive data checker" }, { href: "/projects/registration-data-cleanup", label: "Data cleanup case study" }] },
  { id: "C-07", text: "Keeps registers and trackers that others can use", level: "Professional Experience", roles: ["Administrative Support", "Data Entry", "QA/QC and Documentation"], evidence: [{ href: "/data-administration#register", label: "Document register" }, { href: "/data-administration#tracker", label: "Action tracker" }] },
  { id: "C-08", text: "Records meetings so that decisions are easy to find", level: "Professional Experience", roles: ["Administrative Support", "Technical Writer", "Junior Business Analyst"], evidence: [doc("meeting-minutes", "Meeting minutes")] },
  { id: "C-09", text: "Turns a need into requirements and diagrams", level: "Practical Project Experience", roles: ["Junior Business Analyst", "Technical Writer"], evidence: [doc("prd", "Product requirements document"), doc("uml-diagrams", "UML diagrams"), doc("process-flowcharts", "Process flowcharts")] },
  { id: "C-10", text: "Uses AI tools and checks what they produce", level: "Practical Project Experience", roles: ["Manual QA Tester", "Junior QA Automation", "Technical Writer"], evidence: [{ href: "/ai-assisted-qa", label: "Worked example with rejected ideas" }] },
];

/**
 * Certificates and records. Add only what is on the certificate itself.
 * - `file`: a copy without ID numbers or private data, placed in public/files/.
 * - `url`: an online copy of the certificate (for example a shared Google Drive file
 *   that anyone with the link can view). Used when there is no `file`.
 * - `verifyUrl`: the issuer's own verification page, if there is one.
 * - `year`: the year printed on the certificate.
 * - `summary`: one sentence on what the certificate covers, taken from the certificate.
 * "View certificate" appears once `file` or `url` is set, "Verify" once `verifyUrl` is set.
 */
export type CertificateArea = "IT & Technical Skills" | "Software Development" | "Professional Development" | "Language Proficiency";
export type Credential = {
  title: string;
  issuer: string;
  category: "Education" | "Certifications" | "Training" | "English proficiency";
  /** Grouping on the Resume page. The degree has none, because it is shown under Education. */
  area?: CertificateArea;
  file: string | null;
  url?: string;
  verifyUrl?: string;
  year?: string;
  summary?: string;
  note?: string;
};
export const credentials: Credential[] = [
  { title: "Bachelor's Degree in Information Technology", issuer: "Telkom University", category: "Education", file: null, note: "Graduated in 2025.", url: "https://drive.google.com/file/d/1JydV1js4zvZed0NSfvCi26N_rmuGIY7H/view?usp=drive_link" },
  { title: "Google IT Support Professional Certificate", issuer: "Google", category: "Certifications", area: "IT & Technical Skills", file: null, url: "https://drive.google.com/drive/folders/1aw2UWd_XTr-csOQAOIizI_EE1EwROk7y?usp=drive_link"},
  { title: "Full-Stack Development, Independent Study", issuer: "Gamelab Indonesia", category: "Training", area: "Software Development", file: null, url: "https://drive.google.com/file/d/1Ua22YlDkB7p7FRb1CX_Ks5OnZVhCm45x/view?usp=drive_link" },
  { title: "Soft Skills Certificate", issuer: "Telkom University", category: "Training", area: "Professional Development", file: null, url: "https://drive.google.com/drive/folders/1zX0dcwP_o9VPKMCmb4kcaAIDPXifYBUf?usp=sharing" },
  { title: "English Proficiency Test (EPrT)", issuer: "Telkom University Language Center", category: "English proficiency", area: "Language Proficiency", file: null, url: "https://drive.google.com/file/d/1sXK4juAHAt7RkRA5TeZjU_ryZEV_2J48/view?usp=drive_link" },
];
