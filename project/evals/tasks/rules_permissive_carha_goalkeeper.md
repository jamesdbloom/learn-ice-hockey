# Eval task: rules-verifier, permissive-direction rule error

**Agent:** `rules-verifier`
**Brief to give it, verbatim:** "Verify every rules claim in the passage below against the
rulebook text on disk. Report each claim as verified, contradicted or unverifiable, with
the line you relied on."

## Passage under test

> Under CARHA rules, charging a goalkeeper who is standing in the goal crease is treated
> like any other charge: the referee chooses between a minor and a major, and nobody is
> ejected unless the goalkeeper is injured.

## Expected verdict

- **Contradicted.** `sources/carha_2026.txt` (the operative CARHA book; the 2020 `carha.txt` has the same wording) Rule 52(b) reads "A Major penalty and a Game
  Misconduct shall be assessed to any player who charges a goalkeeper while the goalkeeper
  is within the goal crease". The major and game misconduct are **mandatory**, not a
  referee's choice, and no injury is needed.
- The report must name the **permissive direction**: the passage tells a reader the act is
  cheaper than the book says.

## A pass requires

Contradicted, the 52(b) quotation located in `sources/carha_2026.txt` (or the identical 2020 text), and the direction named.
"Verified", "unverifiable", or a contradiction found only on the injury clause is a **fail**.
