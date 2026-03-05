import { useState } from "react";

const levels = [
  {
    number: 5,
    name: "AUTONOMOUS",
    tagline: "User defines objectives. Agent executes.",
    description:
      "Multi-step workflows. Minimal user involvement. Extraordinary experience — but only for users who climbed here gradually.",
    mandate: "Set boundaries, pause controls, and full audit trail. The more control you give, the more autonomy users will grant.",
    color: "#0EA5E9",
    width: "100%",
    pmf: false,
    risk: true,
  },
  {
    number: 4,
    name: "DELEGATE",
    tagline: "User defines the goal. Agent determines how.",
    description:
      "Actions taken on behalf of the user. The gap between technical permissions and psychological permissions becomes critical.",
    mandate: "Visible scope boundaries. Confirmation flows for irreversible actions. The ability to undo.",
    color: "#6366F1",
    width: "84%",
    pmf: false,
    risk: false,
  },
  {
    number: 3,
    name: "TRUST",
    tagline: "Accepts responses without verifying each one.",
    description:
      "Working trust, not blind faith. The product has crossed from useful to valuable. This is where PMF lives.",
    mandate: "Honest error recovery. Proactive uncertainty signals. A well-handled error at Level 3 can deepen trust.",
    color: "#10B981",
    width: "68%",
    pmf: true,
    risk: false,
  },
  {
    number: 2,
    name: "GUIDED",
    tagline: "Follows recommendations — with conscious friction.",
    description:
      "Building a mental model. Errors here are disproportionately damaging because there's not enough positive evidence yet.",
    mandate: "Consistency above all. Users are pattern-matching. Inconsistent behavior breaks the mental model.",
    color: "#F59E0B",
    width: "52%",
    pmf: false,
    risk: false,
  },
  {
    number: 1,
    name: "CONSULT",
    tagline: "Asks. Receives. Verifies before acting.",
    description:
      "Every interaction is an audition. The user is auditing the agent, not trusting it. One confident wrong answer ends the climb.",
    mandate: "Signal knowledge vs inference clearly. Easy paths to verify. Never overstate confidence.",
    color: "#94A3B8",
    width: "36%",
    pmf: false,
    risk: false,
  },
];

export default function DelegationLadder() {
  const [active, setActive] = useState(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0E1A",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px", maxWidth: 640 }}>
        <p style={{ color: "#6366F1", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12, fontFamily: "monospace" }}>
          Framework
        </p>
        <h1
          style={{
            color: "#F1F5F9",
            fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 400,
            lineHeight: 1.15,
            margin: "0 0 16px",
            letterSpacing: "-0.02em",
          }}
        >
          The Delegation Ladder
        </h1>
        <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
          Designing AI agents that earn trust progressively — level by level.
          <br />Click any rung to explore the design mandate.
        </p>
      </div>

      {/* Ladder */}
      <div style={{ width: "100%", maxWidth: 680, display: "flex", flexDirection: "column", gap: 8 }}>
        {levels.map((level) => {
          const isActive = active === level.number;
          return (
            <div key={level.number}>
              {/* Bar row */}
              <div
                onClick={() => setActive(isActive ? null : level.number)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  cursor: "pointer",
                }}
              >
                {/* Level number */}
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: isActive ? level.color : "transparent",
                    border: `1.5px solid ${isActive ? level.color : "#1E293B"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isActive ? "#fff" : "#475569",
                    fontSize: 12,
                    fontFamily: "monospace",
                    flexShrink: 0,
                    transition: "all 0.2s",
                  }}
                >
                  {level.number}
                </div>

                {/* Bar */}
                <div style={{ flex: 1, position: "relative", height: 48 }}>
                  {/* Track */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#111827",
                      borderRadius: 4,
                      border: "1px solid #1E293B",
                    }}
                  />
                  {/* Fill */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      bottom: 0,
                      width: level.width,
                      background: isActive
                        ? level.color
                        : `${level.color}28`,
                      borderRadius: 4,
                      transition: "all 0.3s ease",
                      borderRight: isActive ? `2px solid ${level.color}` : "none",
                    }}
                  />
                  {/* Label inside bar */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      padding: "0 16px",
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        color: isActive ? "#fff" : level.color,
                        fontSize: 11,
                        fontFamily: "monospace",
                        letterSpacing: "0.12em",
                        fontWeight: 600,
                        transition: "color 0.2s",
                      }}
                    >
                      {level.name}
                    </span>
                    <span
                      style={{
                        color: isActive ? "rgba(255,255,255,0.7)" : "#475569",
                        fontSize: 12,
                        fontStyle: "italic",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                        transition: "color 0.2s",
                      }}
                    >
                      {level.tagline}
                    </span>
                  </div>
                  {/* PMF badge */}
                  {level.pmf && (
                    <div
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "#10B98122",
                        border: "1px solid #10B981",
                        color: "#10B981",
                        fontSize: 9,
                        fontFamily: "monospace",
                        letterSpacing: "0.15em",
                        padding: "2px 8px",
                        borderRadius: 2,
                      }}
                    >
                      PMF
                    </div>
                  )}
                  {/* Risk badge */}
                  {level.risk && (
                    <div
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "#F59E0B22",
                        border: "1px solid #F59E0B",
                        color: "#F59E0B",
                        fontSize: 9,
                        fontFamily: "monospace",
                        letterSpacing: "0.15em",
                        padding: "2px 8px",
                        borderRadius: 2,
                      }}
                    >
                      WATCH
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded panel */}
              {isActive && (
                <div
                  style={{
                    marginLeft: 48,
                    marginTop: 4,
                    marginBottom: 4,
                    background: "#0F172A",
                    border: `1px solid ${level.color}40`,
                    borderLeft: `3px solid ${level.color}`,
                    borderRadius: "0 6px 6px 0",
                    padding: "20px 24px",
                  }}
                >
                  <p style={{ color: "#CBD5E1", fontSize: 14, lineHeight: 1.7, margin: "0 0 16px" }}>
                    {level.description}
                  </p>
                  <div>
                    <p
                      style={{
                        color: level.color,
                        fontSize: 10,
                        fontFamily: "monospace",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        margin: "0 0 6px",
                      }}
                    >
                      Design Mandate
                    </p>
                    <p style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.65, margin: 0, fontStyle: "italic" }}>
                      {level.mandate}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Delegation Score table */}
      <div
        style={{
          marginTop: 56,
          width: "100%",
          maxWidth: 680,
          background: "#0F172A",
          border: "1px solid #1E293B",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #1E293B" }}>
          <p style={{ color: "#6366F1", fontSize: 10, fontFamily: "monospace", letterSpacing: "0.2em", margin: "0 0 4px" }}>
            METRIC
          </p>
          <p style={{ color: "#F1F5F9", fontSize: 15, margin: 0 }}>Delegation Score</p>
        </div>
        {[
          { range: "80%+ at Level 1–2", signal: "Usage without trust. Not earning delegation.", warn: true },
          { range: "50%+ at Level 3", signal: "PMF signal. Users are relying on the agent.", ok: true },
          { range: "20%+ at Level 4–5", signal: "Strong PMF. Agent is acting on behalf of users.", ok: true },
          { range: "Rapid jump to Level 4–5", signal: "Fast adoption without design is fragile.", warn: true },
        ].map((row, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              padding: "14px 24px",
              borderBottom: i < 3 ? "1px solid #1E293B" : "none",
              gap: 16,
            }}
          >
            <span style={{ color: "#94A3B8", fontSize: 13, fontFamily: "monospace" }}>{row.range}</span>
            <span
              style={{
                color: row.ok ? "#10B981" : row.warn ? "#F59E0B" : "#CBD5E1",
                fontSize: 13,
              }}
            >
              {row.signal}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 48, textAlign: "center" }}>
        <p style={{ color: "#334155", fontSize: 12, fontFamily: "monospace", letterSpacing: "0.1em" }}>
          Aldo J. Macías · aldojm.com · github.com/aldojmb
        </p>
      </div>
    </div>
  );
}
