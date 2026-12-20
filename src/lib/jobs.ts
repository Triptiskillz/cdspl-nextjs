// Job application form (Talent Hiring Solutions page).
export const experienceLevels = ["Fresher", "Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"];
export const RESUME_MAX_MB = 3;
export const resumeTypes: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};
export const resumeAccept = [...Object.keys(resumeTypes).map((e) => `.${e}`), ...Object.values(resumeTypes)].join(",");

// Campus drive registration (Campus Connect) — "Who can participate?" from the client's document.
export const campusQualifications = [
  "Final-year college student",
  "Fresh graduate",
  "Undergraduate",
  "Postgraduate",
  "Looking for my first job",
];
export const passingYears = ["2028", "2027", "2026", "2025", "2024", "2023 or earlier"];
