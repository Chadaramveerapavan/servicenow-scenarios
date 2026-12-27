// Turn rich text into plain text
var plain = (current.getValue('workaround') || '')
    .replace(/<\/p>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

var message = 'Workaround: ' + plain;
var updated = 0;
var skipped = 0;

if (plain) {
    var grInc = new GlideRecord('incident');
    grInc.addQuery('problem_id', current.getUniqueValue());
    grInc.addQuery('active', true);
    grInc.query();

    while (grInc.next()) {
        // Was this same workaround already added?
        var history = new GlideRecord('sys_journal_field');
        history.addQuery('element_id', grInc.getUniqueValue());
        history.addQuery('element', 'comments');
        history.addQuery('value', message);
        history.setLimit(1);
        history.query();

        if (history.hasNext()) {
            skipped++;
            continue;
        }

        grInc.comments = message;
        if (grInc.update()) {
            updated++;
        }
    }
}

if (updated > 0) {
    gs.addInfoMessage('Workaround shared with ' + updated + ' incident(s).');
}
if (skipped > 0) {
    gs.addInfoMessage(skipped + ' incident(s) already had this workaround.');
}
if (updated == 0 && skipped == 0) {
    gs.addInfoMessage('No active incidents were updated.');
}

action.setRedirectURL(current);
