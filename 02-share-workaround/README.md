# One-Click Workaround Sharing

## What is the problem?
Many users can report the same issue. These incidents (tickets) are linked to one problem (the common cause). Copying a temporary fix into every ticket takes time.

## What does this do?
One button sends the workaround (temporary fix) to all linked active incidents.

## How does it work?
1. Open a problem that has linked incidents.
2. Type the **Workaround** and save.
3. The **Share Workaround** button appears.
4. Click the button.
5. Each active incident gets the workaround as a comment.
6. Closed incidents are not changed.
7. Clicking again does not add the same comment twice.

## How to Set It Up
1. Create a **UI Action** (a button) on the Problem table.
2. Check **Form button** and leave **Client** unchecked.
3. Set the condition to `!current.workaround.nil()`.
4. Add the code from `share-workaround-ui-action.js`.

## Good to know
If the workaround text changes, it is shared again as a new comment.
