# The Delegation Ladder

**A framework for designing customer-facing AI agents that earn trust progressively.**

> *Product-market fit for an AI agent is not "they use it." It is "they trust it with their decisions — and they were designed to."*

---

## The Core Insight

Most product managers design AI agents for **usage**. The ones who win design for **delegation**.

With traditional software, users make decisions and the product executes them. With AI agents, users delegate decisions entirely. That is a different psychological contract — and it requires a different design.

Delegation is not granted automatically. It is earned gradually, through accumulated evidence that the agent deserves it. It can be withdrawn in an instant. And once withdrawn under the wrong circumstances, it is very hard to earn back.

---

## The Framework

```
Level 5 ── AUTONOMOUS   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ User defines objectives. Agent executes.
Level 4 ── DELEGATE     ░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Level 3 ── TRUST        ░░░░░░░░░░░░░░░░░░░░  ← PMF lives here
Level 2 ── GUIDED       ░░░░░░░░░░░░░
Level 1 ── CONSULT      ░░░░░░░  ← Every user starts here
```

---

## The Five Levels

### Level 1 — Consult
The user asks. The agent responds. The user **verifies before acting.**

This is where almost every user begins. They are not trusting the agent — they are auditing it. Every interaction is an audition. One fabricated answer, one confidently wrong response, and they stop climbing.

**Design mandate:** Responses that clearly signal what the agent knows vs. what it is inferring. Explicit acknowledgment of scope. Easy paths to verify or escalate. Never overstate confidence.

---

### Level 2 — Guided
The user begins to follow recommendations — but with **conscious friction.** They read carefully, ask follow-up questions, and are building a mental model of where the agent is reliable.

This is a fragile stage. Errors here are disproportionately damaging because they happen before the user has enough positive evidence to absorb them.

**Design mandate:** Consistency above all. Users at this level are pattern-matching. Inconsistent behavior breaks the mental model faster than any individual error.

---

### Level 3 — Trust
The user accepts responses without verifying each one. They have formed a **working trust** — not blind faith, but a default assumption that the agent is reliable within its domain.

**This is where product-market fit lives.**

A user at Level 3 is not just using the agent. They are relying on it. The product has crossed from useful to valuable.

**Design mandate:** Error recovery flows that feel honest, not defensive. Proactive communication when the agent is uncertain. A well-handled error at Level 3 can deepen trust rather than break it — if handled with transparency and speed.

---

### Level 4 — Delegate
The user allows the agent to **take actions on their behalf.** They define the goal. The agent determines how to achieve it. The user reviews the outcome, not the process.

At this level, the gap between technical permissions and psychological permissions becomes critical. The agent may be authorized to act — but the user may not have internalized what that means until something goes wrong.

**Design mandate:** Explicit, user-visible scope boundaries. Confirmation flows for irreversible actions. A transparent audit trail. The ability to undo. At Level 4, these are not features — they are prerequisites.

---

### Level 5 — Autonomous
The user defines objectives. The agent determines the approach, executes multi-step workflows, and delivers results with **minimal user involvement.**

The risk at this level is not capability — it is speed of ascent. Users who reach Level 5 through enthusiasm rather than graduated trust have no foundation to absorb errors. When the agent fails (and it will), they go from full autonomy to zero trust in a single interaction.

**Design mandate:** User controls that make autonomy feel safe — the ability to set boundaries, pause the agent, and audit its decisions at any time. Paradoxically, the more control you give users over an autonomous agent, the more autonomy they are willing to grant.

---

## The Most Dangerous Place on the Ladder

Climbing too fast without intentional design can be as dangerous as not climbing at all.

The goal is not fast adoption. The goal is **durable adoption** — users who climb the ladder at a pace that builds genuine trust at each level, who have the mental model and controls to absorb errors without abandoning the system.

---

## Measuring What Actually Matters

Standard product metrics (DAU, session length, NPS) can actively mislead you for agentic products. High retention at Level 1 is not a success story — it means users are consulting the agent like a search engine, not delegating to it.

The metric that matters is **Delegation Score**: the distribution of your user base across the five levels.

| Delegation Score | What it signals |
|---|---|
| 80%+ at Level 1–2 | Usage without trust. The agent is not earning delegation. |
| 50%+ at Level 3 | PMF signal. Users are relying on the agent. |
| 20%+ at Level 4–5 | Strong PMF. The agent is acting on behalf of users. |
| Rapid jump to Level 4–5 | Watch carefully. Fast adoption without design is fragile. |

When 50% of your users are at Level 3 or above, you have product-market fit. Not because they use the agent. Because they trust it.

---

## Origin

The Delegation Ladder was developed from direct experience building customer-facing AI agents in regulated financial environments, including a transactional banking assistant serving **20M+ users** with 28K+ secure transactions per month.

---

## Related Frameworks

- [Enterprise Agentic Maturity Model (EAMM)](https://www.linkedin.com/in/aldojmacias) — organizational readiness for agentic AI
- [Agent Factory Framework](https://github.com/aldojmb/agent-factory-framework) — delivery framework for enterprise AI agents
- [LLM Selection Framework](https://github.com/aldojmb/llm-selection-framework) — when to use prompting, RAG, fine-tuning, or agents

---

## Author

**Aldo J. Macías** — Principal AI Product Leader

I've spent the last several years building agentic AI systems in regulated enterprise environments. I write about what actually happens when you ship agents at scale — not what the demos suggest.

- LinkedIn: [linkedin.com/in/aldojmacias](https://linkedin.com/in/aldojmacias)
- Portfolio: [aldojm.com](https://aldojm.com)

---

## Citation

If you use or reference this framework, please credit:

```
Macías, Aldo J. (2025). The Delegation Ladder: A framework for designing 
customer-facing AI agents that earn trust progressively.
https://github.com/aldojmb/delegation-ladder
```

---

## License

[MIT](LICENSE) — use freely, attribution appreciated.
