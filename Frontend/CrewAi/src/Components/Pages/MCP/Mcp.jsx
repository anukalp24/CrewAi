import React from "react";
import "./MCP.css";

const integrations = [
  {
    abbr: "GH",
    category: "DEVELOPMENT",
    title: "GitHub",
    text: "Let your agents read repositories and work with your code.",
  },
  {
    abbr: "FS",
    category: "FILE MANAGEMENT",
    title: "Filesystem",
    text: "Give your agents access to your project files and folders.",
  },
  {
    abbr: "DB",
    category: "DATA SYSTEMS",
    title: "Databases",
    text: "Let your agents look up records and answer from real data.",
  },
  {
    abbr: "+",
    category: "YOUR ECOSYSTEM",
    title: "Custom MCP Servers",
    text: "Connect your own MCP server and your crew can use it too.",
  },
];

const MCP = () => {
  return (
    <main className="mcp-page">
      {/* =========================
          HERO
      ========================= */}
      <section className="mcp-hero">
        <span className="mcp-eyebrow">THE CONNECTED ECOSYSTEM</span>

        <h1>
          Great work doesn't happen
          <br />
          <span>in isolation.</span>
        </h1>

        <p className="mcp-lead">
          Connect Phronesis to your repositories, files, and databases through
          MCP, so your agents can work where your work already lives.
        </p>

        <div className="mcp-actions">
          <a href="#mcp-integrations" className="mcp-btn mcp-btn-primary">
            Explore integrations
            <span aria-hidden="true">↓</span>
          </a>
          <a href="/signup" className="mcp-btn mcp-btn-secondary">
            Start building
          </a>
        </div>

        {/* Hub and spoke visual */}
        <div className="mcp-visual" aria-hidden="true">
          <svg
            className="mcp-lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line x1="14" y1="24" x2="50" y2="50" />
            <line x1="86" y1="24" x2="50" y2="50" />
            <line x1="14" y1="76" x2="50" y2="50" />
            <line x1="86" y1="76" x2="50" y2="50" />
          </svg>

          <div className="mcp-hub">
            <span className="mcp-hub-mark">✦</span>
            <strong>Phronesis</strong>
            <small>AGENT CREW</small>
          </div>

          <div className="mcp-node" style={{ left: "14%", top: "24%" }}>
            <b>GH</b> GitHub
          </div>
          <div className="mcp-node" style={{ left: "86%", top: "24%" }}>
            <b>FS</b> Files
          </div>
          <div className="mcp-node" style={{ left: "14%", top: "76%" }}>
            <b>DB</b> Data
          </div>
          <div className="mcp-node" style={{ left: "86%", top: "76%" }}>
            <b>+</b> More
          </div>
        </div>
      </section>

      {/* =========================
          INTEGRATIONS
      ========================= */}
      <section id="mcp-integrations" className="mcp-section">
        <div className="mcp-heading">
          <span className="mcp-eyebrow">A CONNECTED WORKSPACE</span>
          <h2>
            Everything connected.
            <br />
            <span>Nothing working in isolation.</span>
          </h2>
        </div>

        <div className="mcp-grid">
          {integrations.map((item) => (
            <article className="mcp-card" key={item.title}>
              <div className="mcp-card-icon">{item.abbr}</div>
              <span className="mcp-card-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* =========================
          FINAL CTA
      ========================= */}
      <section className="mcp-cta">
        <h2>
          Your tools are already powerful.
          <br />
          <span>Connect them.</span>
        </h2>

        <div className="mcp-actions">
          <a href="/signup" className="mcp-btn mcp-btn-primary">
            Start building
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
};

export default MCP;