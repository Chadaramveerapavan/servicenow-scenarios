# Category-Based Assignment Group Filtering

## What is the problem?
When creating an incident (a ticket for an IT issue), all groups (support teams) are listed. It is easy to pick the wrong one.

## What does this do?
It shows only the teams related to the selected category. For example, **Database** shows only database teams.

## How does it work?
1. The user selects a **Category**.
2. The user opens the **Assignment group** list.
3. A **Reference Qualifier** (a filter on the field) calls a **Script Include** (reusable server code).
4. The script reads the team list for that category from a **System Property** (a saved setting).
5. Only those teams are shown.
6. If the category changes, a **Client Script** (code running in the browser) clears the old team.

## How to Set It Up
1. Create a System Property for each category, such as `demo.groups.database`.
2. In its value, enter the group sys_ids (unique record IDs), separated by commas.
3. Add the Script Include from `CategoryGroupFilter.js`.
4. Add the line from `reference-qualifier.txt` to the Assignment group field for the Incident table.
5. Create an onChange Client Script on Category using `onchange-category.js`.

## Good to know
If no category or property is found, all active groups are shown.

## Demo
[▶ Watch the demo video](https://chadaramveerapavan.github.io/servicenow-scenarios/01-assignment-group-filtering/Smart%20Assignment%20Group%20Filtering%20in%20ServiceNow.mp4)
