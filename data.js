/* ============================================================
   Amen Christian School Library — static content
   Everything here ships with the app; no network is needed.
   ============================================================ */
window.AMEN = window.AMEN || {};

AMEN.APP_VERSION = "1.5.27";
AMEN.SCHOOL = "Amen Christian School";
AMEN.CATEGORIES = ["KG–P2", "P3–P5", "P6–P7", "Reference"];
AMEN.LOAN_DAYS = 14;

/* ---------- starter paper-book collection ---------- */
AMEN.SEED_BOOKS = [];

/* ---------- starter students (admission_no is the key) ---------- */
AMEN.SEED_STUDENTS = [
  { admission_no: "ACS-2026-001", name: "Aisha Nakato", grade: "P3" },
  { admission_no: "ACS-2026-002", name: "Daniel Okello", grade: "P6" },
  { admission_no: "ACS-2026-003", name: "Grace Achieng", grade: "KG" },
  { admission_no: "ACS-2026-004", name: "Joshua Mwanga", grade: "P4" },
  { admission_no: "ACS-2026-005", name: "Mercy Nabirye", grade: "P7" },
  { admission_no: "ACS-2026-006", name: "Peter Ssemakula", grade: "P1" }
];

AMEN.SEED_CHALLENGE = {
  badge: "⭐ Super Reader",
  goal: 5,
  title: "Read 5 books this month",
  note: "Finish 5 different books before the month ends."
};

/* ============================================================
   E-BOOKS — the sample books were removed; the 200 story books are added from books/storybooks.js.
   ============================================================ */
AMEN.EBOOKS = [];
