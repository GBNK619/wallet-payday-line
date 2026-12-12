# Strategy

The brief asks for the wallet's own voice the day after payday, and the
judge weighs humour first, then specificity, then relatability. A generic
"I'm broke" line loses on all three, so the entry is built as a small
before-and-after inventory instead.

The first half sets up the payday fantasy: the wallet briefly believed it
was a plan for the future. The second half answers with what is physically
left inside it a day later, itemised. Naming the leftover contents rather
than the purchases does two jobs at once. It is specific in a way anyone
can picture, and it lets the reader fill in their own version of the
spending, which is where the relatability lives. The last item in the list
is the smallest and most humbling one, so the line lands on the bus fare
rather than on the spending itself.

Length is deliberate. At 104 characters the line reads in one breath,
which suits a head-to-head comparison: no setup to wade through, the turn
arrives early, and nothing after the punchline dilutes it. The gate allows
up to 200 characters, but padding toward the cap would only slow the joke.

The program itself is kept boring on purpose. It writes the authored line
to the output directory, validates it against the gate (UTF-8, 1 to 200
characters counted per code point, exactly one line, not only white
space), pins the exact authored length so the copy cannot drift silently,
and reads the file back to confirm what landed on disk. Paths resolve from
the module URL, with the output directory taken from the environment when
the grader provides one. Node-only APIs, no dependencies, no network.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 104 characters, one line, within the 1-200 gate.
