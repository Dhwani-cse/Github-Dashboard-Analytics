import React, { useState } from "react";

export default function CompareUsers() {
  const [user1, setUser1] = useState("");
  const [user2, setUser2] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const handleCompare = async () => {
    const u1 = user1.trim();
    const u2 = user2.trim();

    if (!u1 || !u2) {
      setError("Enter both usernames");
      return;
    }

    try {
      const res1 = await fetch(`https://api.github.com/users/${u1}`);
      const res2 = await fetch(`https://api.github.com/users/${u2}`);

      const d1 = await res1.json();
      const d2 = await res2.json();

      if (d1.message || d2.message) {
        setError("Invalid username");
        setData([]);
        return;
      }

      setData([d1, d2]);
      setError("");
    } catch {
      setError("Error fetching users");
    }
  };

  const winner =
    data.length === 2
      ? data[0].followers > data[1].followers
        ? 0
        : 1
      : null;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Compare Users</h2>

      <input onChange={(e) => setUser1(e.target.value)} placeholder="User 1" />
      <input onChange={(e) => setUser2(e.target.value)} placeholder="User 2" />

      <br /><br />

      <button onClick={handleCompare}>Compare</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", justifyContent: "center", gap: "30px" }}>
        {data.map((u, i) => (
          <div
            key={i}
            style={{
              border: winner === i ? "3px solid green" : "1px solid gray",
              padding: "20px",
              borderRadius: "10px"
            }}
          >
            <h3>{u.name || u.login}</h3>
            {winner === i && <p>🏆 Winner</p>}
            <img src={u.avatar_url} width="80" alt="" />
            <p>Followers: {u.followers}</p>
            <p>Repos: {u.public_repos}</p>
          </div>
        ))}
      </div>
    </div>
  );
}