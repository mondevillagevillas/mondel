import React from "react";

type Language = {
  name: string;
  percent: number;
};

type Repo = {
  id: number;
  full_name: string;
  html_url: string;
  description?: string;
  languages?: Language[];
};

export default function RepoCard({ repo }: { repo: Repo }) {
  return (
    <div style={{
      border: "1px solid #e2e8f0",
      borderRadius: 8,
      padding: 16,
      marginBottom: 12,
      background: "#fff",
      boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
    }}>
      <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "#0f172a" }}>
        <h3 style={{ margin: 0 }}>{repo.full_name}</h3>
      </a>
      {repo.description && <p style={{ margin: "6px 0 12px", color: "#475569" }}>{repo.description}</p>}
      {repo.languages && (
        <div>
          <strong style={{ fontSize: 12 }}>Languages</strong>
          <div style={{ marginTop: 8 }}>
            {repo.languages.map((lang) => (
              <div key={lang.name} style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
                <div style={{ width: 120, fontSize: 12, color: "#0f172a" }}>{lang.name}</div>
                <div style={{
                  height: 10,
                  background: "#e6eef8",
                  borderRadius: 6,
                  flex: 1,
                  marginRight: 8,
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${lang.percent}%`,
                    height: "100%",
                    background: "#2563eb"
                  }} />
                </div>
                <div style={{ width: 40, fontSize: 12, color: "#475569", textAlign: "right" }}>{lang.percent}%</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}