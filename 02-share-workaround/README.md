# One-Click Workaround Sharing

## What is the problem?
Many users can report the same issue. These incidents (tickets) are linked to one Problem (the common cause). Copying a temporary fix into every ticket takes time.

## What does this do?
One button sends the workaround (temporary fix) to all linked active incidents.

## Conditions
- **Button condition:** `!current.workaround.nil()`
  The button appears only when the Workaround field is not empty.
- **Which incidents are updated:** only those linked to this problem **and** still active.
- **Duplicate check:** an incident that already has the same workaround is skipped.

## How does it work?
1. Open a Problem that has linked incidents.
2. Type the **Workaround** and save.
3. The **Share Workaround** button appears.
4. Click the button.
5. Each active incident gets the workaround as a comment.
6. A message shows the result.

## How to set it up
1. Create a **UI Action** (a button) named **Share Workaround** on the Problem table.
2. Set **Action name** to `share_workaround`.
3. Check **Active** and **Form button**, and leave **Client** unchecked.
4. Enter the button condition shown above.
5. Add the code from `share-workaround-ui-action.js`.

## Good to know
If the workaround text changes, it is shared again as a new comment.

## Demo
[▶ Watch the demo video](https://chadaramveerapavan.github.io/servicenow-scenarios/02-share-workaround/videos/one-click-workaround-sharing.mp4)
