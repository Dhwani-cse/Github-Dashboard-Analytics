import { GitHubCalendar } from "react-github-calendar";

export default function Heatmap({ username }) {
  if (!username) return null;

  return <GitHubCalendar username={username} />;
}