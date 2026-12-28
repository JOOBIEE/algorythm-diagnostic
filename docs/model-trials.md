# Model Trials

## Trial 1: contradiction detection (25 December 2026)
Test: one paragraph with a planted contradiction (spreadsheet "tracks everything" vs "nobody has touched it in months"). Five runs per setup, clearer prompt version. "Flagged" means the contradiction appeared in the contradictions field.

| Setup | Flagged | Avg time | Notes |
|---|---|---|---|
| gemini-3.1-flash-lite | 5/5 | 1.1s | |
| gemini-3.5-flash-lite | 5/5 | 1.5s | |
| gemini-3.5-flash | 5/5 | 33s | two 503 errors |
| groq gpt-oss-120b medium | 4/5 | 1.2s | |
| groq qwen3.8-27b | 4/5 | 1.2s | output cap 1,000 tokens a minute |
| groq gpt-oss-120b low | 3/5 | 1.1s | |
| groq gpt-oss-20b medium | 2/5 | 1.4s | |
| groq gpt-oss-120b high | 1/5 | 2.4s | 3 of 5 calls failed (invalid JSON) |
| groq gpt-oss-20b high | 0/5 | - | all calls failed |

Earlier prompt (vaguer): Gemini Lite models found it in 1 of 6 runs. The clearer prompt made the biggest difference.

## Free-tier limits seen on our account
- Groq chat models: 10 requests/min, 100 requests/day, 8K tokens/min, 200K tokens/day. Qwen output cap 1,000 tokens/min.
- Gemini 3.1 and 3.5 Flash Lite: 15 requests/min, 250K tokens/min, 500 requests/day.
- Gemini 3.8 / 3.6 / 3 Flash: 5 requests/min, 20 requests/day.
- Gemma 4 31B: 30 requests/min, 14,400 requests/day, but returned invalid JSON and 503 errors.

## Lessons
- Requested max output tokens count against Groq's per-minute output limit.
- Use medium reasoning effort on gpt-oss; high caused failures.
- Test is easy; the next trial must use a full interview turn.

## Not yet tested
- Cloudflare Workers AI (needs account, Phase 2).
- Full interview turns, scoring and report writing.