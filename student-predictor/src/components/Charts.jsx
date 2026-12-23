import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SAMPLE_STUDENTS } from "../sampleData.js";
import { parseCSV } from "../parseCSV.js";

// Average of one column for a group of students
function average(rows, key) {
  if (rows.length === 0) return 0;
  const total = rows.reduce((sum, row) => sum + row[key], 0);
  return Number((total / rows.length).toFixed(1));
}

export default function Charts() {
  const [students, setStudents] = useState(SAMPLE_STUDENTS);
  const [source, setSource] = useState("SAMPLE DATA (made up, for layout only)");
  const [error, setError] = useState("");

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setStudents(parseCSV(await file.text()));
      setSource(`Your file: ${file.name}`);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  const passed = students.filter((s) => s.result === "Pass");
  const failed = students.filter((s) => s.result === "Fail");

  const counts = [{ name: "Students", Pass: passed.length, Fail: failed.length }];
  const averages = ["studytime", "absences", "G1", "G2"].map((key) => ({
    name: key,
    Pass: average(passed, key),
    Fail: average(failed, key),
  }));

  return (
    <section>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Student performance</h2>
          <p className="text-sm text-amber-700">{source}</p>
        </div>
        <label className="text-sm">
          Load your dataset (.csv){" "}
          <input type="file" accept=".csv" onChange={handleFile} className="block sm:inline" />
        </label>
      </div>
      {error && <p className="mb-2 text-sm text-rose-600">{error}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <Chart title="Pass vs Fail count" data={counts} />
        <Chart title="Average values by result" data={averages} />
      </div>
    </section>
  );
}

function Chart({ title, data }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow">
      <h3 className="mb-2 font-medium">{title}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Pass" fill="#10b981" />
          <Bar dataKey="Fail" fill="#f43f5e" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
