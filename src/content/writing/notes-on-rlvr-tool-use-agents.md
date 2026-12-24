---
title: 'Designing Programmatic Rewards for Multi-Turn Tool-Use Agents'
description: 'Starter research note template — demonstrating Markdown, LaTeX math (KaTeX), and syntax-highlighted code for future posts on GRPO, RLVR, and privacy-preserving LLMs.'
pubDate: 2026-12-24
tags: ['RLVR', 'GRPO', 'Tool-Use Agents', 'Template']
readingTime: '3 min read'
draft: false
---

> **Starter post note:** Replace or edit this file in `src/content/writing/notes-on-rlvr-tool-use-agents.md` whenever you are ready to publish your first full essay (for example, your Verifiers email-retrieval write-up or notes on DP synthetic text evaluation).

Reinforcement Learning with Verifiable Rewards (**RLVR**) has become one of the highest-leverage post-training recipes for multi-turn tool-use agents. Unlike free-form preference modeling, verifiable environments let us score reasoning trajectories directly against deterministic task outcomes, schema validity, and tool-call efficiency.

## Group-Relative Advantage Estimation

With **GRPO**, given a prompt $q$ and a group of $G$ sampled trajectories $\{o_1, o_2, \dots, o_G\}$ with scalar programmatic rewards $\{r_1, r_2, \dots, r_G\}$, the group-normalized advantage removes the need for a separate critic model:

$$
\hat{A}_i = \frac{r_i - \operatorname{mean}(\{r_1, \dots, r_G\})}{\operatorname{std}(\{r_1, \dots, r_G\}) + \varepsilon}
$$

In multi-turn tool environments, keeping the reward surface well-shaped matters just as much as the optimization objective:

- **Task completion** — exact or verifiable match on the retrieved target or final state.
- **Tool formatting & schema validity** — zero-ambiguity JSON / function-call parsing so invalid tool calls are penalized cleanly.
- **Step efficiency** — mild trajectory-length pressure to discourage redundant search loops once sufficient evidence has been retrieved.

## Example Programmatic Reward Sketch

```python
def score_trajectory(trajectory: list[dict], expected_email_id: str) -> float:
    """Compute a verifiable reward for a multi-turn retrieval episode."""
    final_answer = trajectory[-1].get("answer", "")
    tool_errors = sum(1 for turn in trajectory if turn.get("tool_error"))
    num_calls = sum(1 for turn in trajectory if turn.get("tool_call"))

    correct = 1.0 if expected_email_id in final_answer else 0.0
    format_penalty = 0.15 * tool_errors
    step_penalty = 0.05 * max(0, num_calls - 3)

    return max(0.0, correct - format_penalty - step_penalty)
```

## Publishing New Posts

To add a new note to this site, create a `.md` file inside `src/content/writing/` with the frontmatter above and push to `main`. GitHub Actions will build the static site and publish it automatically to `srini-98.github.io`.
