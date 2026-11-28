# How to draft the weekly Daily Escape puzzles

These are the standing instructions for the Sunday drafting run. AJ can edit this file to change how puzzles are written.

## The game

Recall: Morbid Trivia, a free browser game on whatintheworldgames.com. The Daily Escape is a "find 4 groups of 4" puzzle: 16 shuffled tiles, 4 hidden groups, 4 mistakes allowed. Audience: morbidly curious adults and true-crime fans. Brand line: "For lovers of fun and (morbid) facts".

## What to produce

Draft one puzzle for each day Monday to Sunday of the coming week (the Monday after the run date, London time). Write them to `drafts/upcoming.json`, replacing the old file, in exactly this shape:

```json
{
  "game": "morbid",
  "week_of": "2026-11-30",
  "generated_at": "2026-11-29T06:00:00Z",
  "days": [
    {
      "day": "2026-11-30",
      "notes": "One line for AJ: anything to double-check, or the red herrings used.",
      "groups": [
        ["Green group name", ["Tile", "Tile", "Tile", "Tile"], "Fact shown when solved."],
        ["Gold group name",  ["Tile", "Tile", "Tile", "Tile"], "Fact."],
        ["Red group name",   ["Tile", "Tile", "Tile", "Tile"], "Fact."],
        ["Black group name", ["Tile", "Tile", "Tile", "Tile"], "Fact."]
      ]
    }
  ]
}
```

Also append the 7 new puzzles to `archive/used.json` (same shape as its existing entries, with `"source": "drafted <run date>"`), then commit both files to `main` with a message like `Drafts for week of 30 Nov`.

## Rules for each puzzle

- Groups are ordered by difficulty: green (easiest, broad knowledge), gold, red, black (hardest, usually wordplay such as "___stone", "Bloody ___", "Dead___").
- Exactly 16 different tiles. Tiles are short: 1 to 3 words, ideally under 16 characters, so they fit a phone grid.
- Build in red herrings: at least 2 tiles that look like they belong to another group, but each tile must have only one correct home. Check that no tile fits two groups for real.
- Theme: dark history, true crime, disasters, plagues, executions, folklore and monsters, horror films and books, haunted places, death customs around the world, medical history. Spread across regions: not only Britain and the US. At most one group per puzzle can be about something in the news in the last two weeks, and only if it suits the game and is not a recent death, tragedy or crime with living victims.
- Tone: grim facts are fine, mockery of real victims is not. Avoid recent real crimes (last 25 years) and anything that would read as making light of real people's deaths.
- Every group gets one fact (under 200 characters), shown when the group is solved. Facts must be true and surprising.
- Do not reuse any group theme or tile from `archive/used.json`.
- Vary the week: no two puzzles in a week share a theme for the same colour.

## Checking

Fact-check every group and fact with web searches before writing the file. If something can't be confirmed, change it rather than flag it. Use the `notes` line to tell AJ anything he should look at.

## After writing

Send AJ a short notification: "This week's Daily Escape drafts are ready to review" and the review page link: https://whatintheworldgames.com/pages/puzzle-review
