import React, { useState } from "react";
import LanguageChart from "./LanguageChart";
import StarChart from "./StarChart";
import Heatmap from "./Heatmap";

export default function Dashboard() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const getUser = async () => {
    const clean = username.trim();

    if (!clean) {
      setError("Enter username");
      return;
    }

    try {
      const res1 = await fetch(`https://api.github.com/users/${clean}`);
      const userData = await res1.json();

      if (userData.message) {
        setError("User not found");
        setUser(null);
        setRepos([]);
        return;
      }

      const res2 = await fetch(`https://api.github.com/users/${clean}/repos`);
      const repoData = await res2.json();

      setUser(userData);
      setRepos(repoData);
      setError("");
    } catch {
      setError("Error fetching data");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      {/* SEARCH */}
      <input
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
          borderRadius: "6px",
          border: "none"
        }}
      />

      <button onClick={getUser}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* PROFILE */}
      {user && (
        <div style={{ marginTop: "20px" }}>
          <h2>{user.name || user.login}</h2>
          <img src={user.avatar_url} width="100" alt="" />
          <p>Followers: {user.followers}</p>
          <p>Repos: {user.public_repos}</p>
        </div>
      )}

      {/* CHARTS */}
      {repos.length > 0 && (
        <>
          <LanguageChart repos={repos} />
          <StarChart repos={repos} />
          <Heatmap username={username} />
        </>
      )}
    </div>
  );
}