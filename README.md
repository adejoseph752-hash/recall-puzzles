# recall-puzzles

Weekly drafts for the Daily Escape in Recall: Morbid Trivia.

- `drafts/upcoming.json`: the coming week's puzzles, drafted by Claude every Sunday. Nothing here is live until AJ approves it on the review page (whatintheworldgames.com/pages/puzzle-review), which saves it to Supabase.
- `archive/used.json`: every puzzle used or drafted, so new ones don't repeat.
- `HOW-TO-DRAFT.md`: the instructions Claude follows when drafting. Edit it to change the style.

- `christmas/`: Recall: Christmas, the host-your-own quiz. Landing page at `/christmas/`, big screen at `/christmas/host/`, phones at `/christmas/play/?room=CODE`, remote at `/christmas/remote/`. Questions live in `christmas/questions.js` (each game draws a random 10 or 20). Database: the `xq_` tables and functions in Supabase (setup SQL kept out of the repo). Preview every question with no database at `/christmas/host/?preview=1`.
