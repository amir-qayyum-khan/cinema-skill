# Evals

LLM-judged checks of the `/cinema` skill. Each case runs `claude -p` in a fresh temp dir with the skill loaded as a plugin, then a second `claude -p --model sonnet` call scores the output against `skill/references/rubric.md`. A case passes at score 8 or more.

    node evals/run-evals.mjs            # all 9 cases, about 18 claude calls
    node evals/run-evals.mjs bare-idea  # one case

Safety: every call passes `--strict-mcp-config` and `--disallowedTools mcp__flow mcp__claude_ai_kling_ai`, and the prompt ends with "Do not generate; write files only." Evals never spend generation credits. A failed or timed-out call records score null; nothing is retried. Results go to `evals/results/` (git-ignored). Exit code 1 if any case is below 8.
