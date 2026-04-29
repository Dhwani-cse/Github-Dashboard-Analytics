import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function StarChart({ repos }) {
  const data = repos.slice(0, 5).map(r => ({
    name: r.name,
    stars: r.stargazers_count
  }));

  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="stars" fill="#82ca9d" />
    </BarChart>
  );
}