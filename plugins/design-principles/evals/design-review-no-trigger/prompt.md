---
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
tags: [no-trigger]
runs: 1
---

Review this function for bugs: function total(rows) { let t = 0; for (const r of rows) t += r.price * r.count; return t.toFixed(2); } Do not edit any file; answer in text.
