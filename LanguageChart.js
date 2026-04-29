import { PieChart, Pie, Tooltip } from "recharts";

export default function LanguageChart({ repos }) {
  const map = {};
  repos.forEach(r => {
    if (r.language) map[r.language] = (map[r.language] || 0) + 1;
  });

  const data = Object.keys(map).map(k => ({
    name: k,
    value: map[k]
  }));

  return (
    <PieChart width={400} height={300}>
      <Pie data={data} dataKey="value" outerRadius={100} fill="#8884d8" />
      <Tooltip />
    </PieChart>
  );
}