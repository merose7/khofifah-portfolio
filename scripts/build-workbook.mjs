// Builds the Excel sample from the same data and rules as the web page.
import ExcelJS from "exceljs";
import { rawRecords } from "../src/content/records.ts";
import { cleanRecords, COURSES, FIELDS, RECORD_STATUSES, validate } from "../src/lib/records.ts";
import { withServer } from "./lib.mjs";

const { records, changes } = cleanRecords(rawRecords);
const open = validate(records);
const last = records.length + 1;
const label = (key) => FIELDS.find((f) => f.key === key).label;
const fill = (argb) => ({ type: "pattern", pattern: "solid", fgColor: { argb } });
const formula = (text, result) => ({ formula: text, result });
const BLUE = "FF0B5CB8";
const YELLOW = "FFFFE8A3";

const wb = new ExcelJS.Workbook();
wb.creator = "Khofifah Dharmasari";
wb.title = "Registration data sample";

function headerStyle(row) {
  row.font = { bold: true, color: { argb: "FFFFFFFF" } };
  row.eachCell((c) => (c.fill = fill(BLUE)));
}

function sheet(name, columns, rows) {
  const ws = wb.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1 }], pageSetup: { orientation: "landscape", fitToPage: true, fitToHeight: 0 } });
  ws.columns = columns.map(([header, width], i) => ({ header, width, key: String(i) }));
  ws.addRows(rows);
  headerStyle(ws.getRow(1));
  ws.eachRow((r) => (r.alignment = { vertical: "top", wrapText: true }));
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: columns.length } };
  return ws;
}

/** A real Excel date when the value is a valid ISO date, otherwise the original text. */
function asDate(value) {
  const d = new Date(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(+d) && d.toISOString().startsWith(value) ? d : value || null;
}
const isRepeated = (r) => !!r.email && records.filter((x) => x.email === r.email && x.course === r.course).length > 1;

const summary = wb.addWorksheet("Summary");
const widths = { id: 12, name: 22, email: 32, city: 14, course: 19, date: 16, status: 13 };
const columns = FIELDS.map((f) => [f.label, widths[f.key]]);

const original = sheet("Original", columns, rawRecords.map((r) => FIELDS.map((f) => r[f.key] || null)));
for (const i of validate(rawRecords)) original.getCell(i.row + 1, FIELDS.findIndex((f) => f.key === i.field) + 1).fill = fill(YELLOW);

const cleaned = sheet("Cleaned", [...columns, ["Duplicate check", 18]], records.map((r) => FIELDS.map((f) => (f.key === "date" ? asDate(r.date) : r[f.key] || null))));
records.forEach((r, i) => {
  const n = i + 2;
  const list = (values, error) => ({ type: "list", allowBlank: false, formulae: ['"' + values.join(",") + '"'], showErrorMessage: true, error });
  cleaned.getCell(`H${n}`).value = formula(`IF(AND(C${n}<>"",COUNTIFS($C$2:$C$${last},C${n},$E$2:$E$${last},E${n})>1),"Check","OK")`, isRepeated(r) ? "Check" : "OK");
  cleaned.getCell(`F${n}`).numFmt = "yyyy-mm-dd";
  cleaned.getCell(`E${n}`).dataValidation = list(COURSES, "Choose a course from the list.");
  cleaned.getCell(`G${n}`).dataValidation = list(RECORD_STATUSES, "Choose a status from the list.");
});
cleaned.addConditionalFormatting({
  ref: `H2:H${last}`,
  rules: [{ type: "containsText", operator: "containsText", text: "Check", priority: 1, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: YELLOW } } } }],
});

sheet("Open issues", [["Record ID", 12], ["Field", 14], ["Issue", 24], ["Detail", 48], ["Decision", 30]], open.map((i) => [i.recordId, label(i.field), i.type, i.detail, null]));
sheet("Correction log", [["Record ID", 12], ["Field", 14], ["Before", 32], ["After", 32], ["Rule", 36]], changes.map((c) => [c.recordId, label(c.field), c.from, c.to, c.rule]));

// The register is read from the built page, so it always matches the site.
const register = await withServer(async (page, url) => {
  await page.goto(`${url}/data-administration`);
  return page.locator("#register tbody tr").evaluateAll((rows) => rows.map((r) => [...r.cells].map((c) => c.textContent.trim())));
});
sheet("Document register", [["Document no.", 16], ["Title", 50], ["Type", 36], ["Version", 10], ["Date", 20], ["Review", 12]], register);

const emptyCells = records.flatMap((r) => FIELDS.filter((f) => !r[f.key])).length;
summary.columns = [{ width: 40 }, { width: 16 }];
summary.addRows([
  ["Registration data sample"],
  ["All people and records are fictional."],
  [],
  ["Measure", "Value"],
  ["Records", formula(`COUNTA(Cleaned!A2:A${last})`, records.length)],
  ["Empty cells", formula(`COUNTBLANK(Cleaned!A2:G${last})`, emptyCells)],
  ["Rows in a possible duplicate", formula(`COUNTIF(Cleaned!H2:H${last},"Check")`, records.filter(isRepeated).length)],
  ["Corrections made", formula(`COUNTA('Correction log'!A2:A${changes.length + 1})`, changes.length)],
  ["Issues that need a decision", formula(`COUNTA('Open issues'!A2:A${open.length + 1})`, open.length)],
  [],
  ["Registrations by course", "Records"],
  ...COURSES.map((c) => [c, formula(`COUNTIF(Cleaned!E2:E${last},"${c}")`, records.filter((r) => r.course === c).length)]),
  [],
  ["Registrations by status", "Records"],
  ...RECORD_STATUSES.map((s) => [s, formula(`COUNTIF(Cleaned!G2:G${last},"${s}")`, records.filter((r) => r.status === s).length)]),
]);
summary.getRow(1).font = { bold: true, size: 16 };
for (const n of [4, 11, 17]) headerStyle(summary.getRow(n));

await wb.xlsx.writeFile("public/files/registration-data-workbook.xlsx");
console.log(`Workbook: ${records.length} records, ${changes.length} corrections, ${open.length} open issues, ${register.length} documents`);
