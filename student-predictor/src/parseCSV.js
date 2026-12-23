// Simple CSV reader. Works with "," or ";" (no commas inside values).
export function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const separator = lines[0].includes(";") ? ";" : ",";
  const clean = (line) => line.split(separator).map((v) => v.replaceAll('"', "").trim());

  const headers = clean(lines[0]);
  const needed = ["studytime", "absences", "G1", "G2", "result"];
  const missing = needed.filter((name) => !headers.includes(name));
  if (missing.length > 0) throw new Error(`Missing columns: ${missing.join(", ")}`);

  return lines.slice(1).map((line, i) => {
    const values = clean(line);
    const row = {};
    needed.forEach((name) => (row[name] = values[headers.indexOf(name)]));
    ["studytime", "absences", "G1", "G2"].forEach((name) => {
      if (!row[name] || Number.isNaN(Number(row[name]))) {
        throw new Error(`Row ${i + 2}: ${name} is not a number`);
      }
      row[name] = Number(row[name]);
    });
    if (row.result !== "Pass" && row.result !== "Fail") {
      throw new Error(`Row ${i + 2}: result must be Pass or Fail`);
    }
    return row;
  });
}
