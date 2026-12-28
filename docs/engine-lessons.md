# Engine Lessons (from the interview prototype, 28 December 2026)

## Principles that worked
- Code owns the checklist of required topics; the model only chooses how to ask. Each turn, code gives the model a GUIDANCE list of topics still to ask about.
- A fact is accepted only if its quote appears in the owner's answer and any numbers came from the owner.
- Fact types: stated, symptom, claim (opinions and guesses). Every claim also gets an "unverified" flag.
- Repair loop: if output is invalid or badly worded, tell the model exactly what was wrong and ask once more. After that, use a prepared question.
- Code detects when the interview is stuck (three questions on one area, owner unsure twice) and tells the model to change topic.
- Closing and fallback messages come from code, not the model.
- Interview turns cost about 3,000 tokens each (about 28,000 for 10 turns).

## Gaps to fix in the real engine
1. Track "mentioned but not explored" items (tools, processes, people). Require one follow-up on each before finishing.
2. Remember which topics were already asked and never return to them, except for one follow-up.
3. Reject facts that only say the owner was unsure ("hasn't thought about", "not sure"), matching "hasn't" as well as "haven't". A topic asked about with no answer becomes "Not enough information".
4. Make coverage rules stricter. One loose question must not count as covering a whole area.
5. Persona owner must not invent excuses. Reveal staged details only after a follow-up on that same topic.
6. Test checks must be specific, and should be rerun many times because results vary.

## Model and cost notes
- Interviewer model that worked: Groq gpt-oss-120b, medium effort, about 1 second per turn.
- Output format must be strictly validated. Reasoning effort "high" caused invalid JSON.
- Free Groq tokens are about 200K a day per model, so roughly 6 interviews a day.
- Prompt wording had a bigger effect than model choice.

## Not yet tested
- Report writing (structured findings, rubric levels, priorities, action plan).
- Cloudflare Workers AI.
- Prompt-injection attempts and hostile owner input.
- A second persona (a different kind of business).

## Lessons from the report test (28 December 2026)
- Let the model rate only indicators it has evidence for. Code adds "Not enough information" for all the rest.
- When checking for invented numbers, ignore fact ids such as F10.
- Evidence thresholds are needed: "likely" needs at least two supporting facts, otherwise "possible".
- Aim for at least two strengths, or state that none were found.
- Report writer for now: gemini-3.1-flash-lite (3.7 seconds, about 3,300 tokens). gemini-3.5-flash is slow and returned 503 errors twice.
- Reports for UK, EU and Swiss visitors must not use free Gemini.