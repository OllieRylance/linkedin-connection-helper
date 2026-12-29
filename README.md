# linkedin-connection-helper

Tidies LinkedIn's "My Network" page so it only shows people I share a lot of connections with.

**Status:** finished with. I wrote it around 2023 and didn't rerun it when I tidied this up in December 2026.

## What it does

- Hides the menu, sidebar, pictures and job titles.
- Keeps only the "People you may know based on your recent activity" section.
- Removes anyone with 40 or fewer connections in common.
- Lays everyone out in a grid, eight across.
- Keeps doing this as more people load.

It doesn't send any invites. You choose who to connect with.

## How it's built

One JavaScript file, `linkedinConnectionHelper.js`, that runs in the browser. It finds parts of the page by LinkedIn's own class names.

## How to run it

1. Open LinkedIn's "My Network" page.
2. Press F12 and open the Console tab.
3. Paste in the whole file and press Enter.

Refresh the page to undo it. To change the limit, edit `MIN_MUTUAL_CONNECTIONS` at the top.

## Notes to self

- It has probably stopped working, because LinkedIn changes its class names often.
- It presses the "load more" and "see all" buttons itself. That may go against LinkedIn's rules, so it could get an account blocked.
