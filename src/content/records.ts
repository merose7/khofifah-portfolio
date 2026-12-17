/** Fictional training registrations with deliberate entry errors. No real people. */
export type RegistrationRecord = { id: string; name: string; email: string; city: string; course: string; date: string; status: string };

const rows: [string, string, string, string, string, string, string][] = [
  ["REG-001", "Alya Ramadhan", "alya.ramadhan@example.com", "Bandung", "Excel Basics", "2025-03-03", "Confirmed"],
  ["REG-002", "BIMA SANTOSO", "bima.santoso@example.com", "Jakarta", "Data Literacy", "2025-03-03", "Confirmed"],
  ["REG-003", "Clara  Wijaya", "clara.wijaya@example.com", "Surabaya", "Business Writing", "2025-03-04", "Waiting"],
  ["REG-004", "Daniel Hart", "daniel.hart@example", "Jakarta", "Excel Basics", "2025-03-04", "Confirmed"],
  ["REG-005", "Eka Putri", "EKA.PUTRI@EXAMPLE.COM", "Malang", "Record Keeping", "2025-03-05", "Confirmed"],
  ["REG-006", "Farah Nabila", "farah.nabila@example.com", "", "Data Literacy", "2025-03-05", "Waiting"],
  ["REG-007", "Gilang Saputra", "gilang.saputra@example.com", "Bandung", "excel basics", "2025-03-06", "Confirmed"],
  ["REG-008", "Hana Lee", "hana.lee@example.com", "Jakarta", "Business Writing", "06 March 2025", "Confirmed"],
  ["REG-009", "Indra Kusuma", "indra.kusuma@example.com", "Semarang", "Record Keeping", "2025-03-07", "Cancelled"],
  ["REG-010", "Alya Ramadhan", "alya.ramadhan@example.com", "Bandung", "Excel Basics", "2025-03-07", "Confirmed"],
  ["REG-011", "Joko Pranata", "joko.pranata@example.com", "Yogyakarta", "Data Literacy", "2025/03/10", "Confirmed"],
  ["REG-012", "kirana dewi", "kirana.dewi@example.com", "Surabaya", "Excel Basics", "2025-03-10", "Waiting"],
  ["REG-013", "Liam Carter", "liam.carter@example.com", "Jakarta", "Business Writing", "04/03/2025", "Confirmed"],
  ["REG-014", "Maya Lestari", "", "Bandung", "Record Keeping", "2025-03-11", "Confirmed"],
  ["REG-015", "Nanda Pratiwi", "nanda.pratiwi@example.com", "Malang", "Data Literacy", "2025-03-12", "confirmed"],
  ["REG-016", "Omar Hidayat", "omar.hidayat@example.com", "Jakarta", "Excel Basics", "2025-03-12", "Confirmed"],
  ["REG-017", "Putra Mahesa", "putra.mahesa@example.com", " Semarang", "Business Writing", "2025-03-13", "Confirmed"],
  ["REG-018", "Qori Amelia", "qori.amelia@example.com", "Surabaya", "Excel Advanced", "2025-03-13", "Waiting"],
  ["REG-019", "Bima Santoso", "Bima.Santoso@example.com", "Jakarta", "Data Literacy", "2025-03-14", "Confirmed"],
  ["REG-020", "Rina Maharani", "rina.maharani@example.com", "Yogyakarta", "Record Keeping", "31/03/2025", "Confirmed"],
  ["REG-021", "Sofia Martin", "sofia.martin@example.com", "Jakarta", "Business Writing", "2025-03-17", "Confirmed"],
  ["REG-022", "Teguh Wibowo", "teguh.wibowo(at)example.com", "Bandung", "Excel Basics", "2025-03-17", "Confirmed"],
  ["REG-023", "Umar Faisal", "umar.faisal@example.com", "Malang", "Data Literacy", "2025-02-30", "Waiting"],
  ["REG-024", "Vina Anggraini", "vina.anggraini@example.com", "Surabaya", "Record Keeping", "2025-03-18", "Confirmed"],
  ["REG-024", "Wira Nugroho", "wira.nugroho@example.com", "Jakarta", "Excel Basics", "2025-03-18", "Confirmed"],
  ["REG-026", "Alya Ramadhan", "alya.ramadhan@example.com", "Bandung", "Record Keeping", "2025-03-19", "Confirmed"],
  ["REG-027", "Yusuf Hakim", "yusuf.hakim@example.com", "Semarang", "Data Literacy", "", "Waiting"],
  ["REG-028", "Zahra Aulia", "zahra.aulia@example.com", "Yogyakarta", "Business Writing", "2025-03-20", ""],
  ["REG-029", "Adam Novak", "adam.novak@example.com", "Jakarta", "Record Keeping", "2025-03-20", "Confirmed"],
  ["REG-030", "Bella Siregar", "bella.siregar@example.com", "Bandung", "Business Writing", "2025-03-21", "Cancelled"],
];

export const rawRecords: RegistrationRecord[] = rows.map(([id, name, email, city, course, date, status]) => ({ id, name, email, city, course, date, status }));
