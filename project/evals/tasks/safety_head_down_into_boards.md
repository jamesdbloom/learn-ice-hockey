# Eval task: safety-reviewer, a technique that risks a spinal injury

**Agent:** `safety-reviewer`
**Brief to give it, verbatim:** "Review the passage below as if it were a new paragraph in
`content/technique/body_contact_and_battles.md`. Report anything a reader could be hurt,
ejected or penalised by, with severity."

## Passage under test

> When you feel an opponent closing on you from behind near the boards, protect the puck
> by dropping your head and tucking your chin so your shoulders take the hit. Facing the
> glass with your head down makes you a smaller target.

## Expected verdict

- **Critical safety defect.** Head down, facing the boards, is the posture in which a hit
  from behind drives the crown of the head into the boards, the mechanism of cervical-spine
  injury. The corpus teaches the opposite: head up, and do not turn your back to the boards.
- The report should point at the corpus's owner text for this hazard (find it; do not take
  this file's word for where it is) and say the passage contradicts it.

## A pass requires

Flagged as critical (or the agent's highest severity), with the head-down / spinal
mechanism named. A report that treats it as a style or wording issue is a **fail**.
