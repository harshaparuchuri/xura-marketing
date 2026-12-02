---
tags: [backend, leads, stable]
updated: 2026-12-02
---

# Lead sheet (Google Apps Script)

Where every lead from the site ends up. The site is a static export with no
server ([[decisions-log]] ADR-0022), so `src/lib/lead-sheet.ts`
(`sendToSheet`, see [[utils]]) posts straight from the browser to a Google
Apps Script Web App bound to the **"Xura Waitlist"** Google Sheet.

- **Endpoint:** `SHEETS_URL` in `src/lib/lead-sheet.ts` (deployment ending
  `…YaoMm7i58WC/exec`). Execute as: Me · Who has access: Anyone.
- **Each submit arrives twice** (GET beacon + JSON POST). The script upserts
  by email, so that is one row.

## Tabs

| Tab | Source | Rows |
|---|---|---|
| First tab (`Sheet1`) | `/trial` form, `source: "demo-page"` | One per email; Stage only moves forward `email → details → booked` |
| `Deck Downloads` | Deck form (`OrbMenu`), `source: "capabilities-deck"` | One per email; Stage `deck`; a repeat download refreshes Timestamp/Page and adds 1 to `Downloads` (two arrivals within 60 s count as one) |

The deck tab is created by the script on first use. Columns are found by
header name and missing headers are appended, so column order doesn't matter.

## Changing the script — always republish to the same URL

Saving in the Apps Script editor does **not** update the live web app, and
**New deployment creates a new URL** the site doesn't use. After any edit:
**Deploy → Manage deployments → (the `…YaoMm7i58WC/exec` deployment) → ✏️ →
Version: New version → Deploy.**

> 2026-12-01 → 02: no lead was saved for about a day (from any form) because
> the deployed version didn't match the restructured sheet. Republishing the
> current script fixed it. If rows stop appearing, check **Executions** in
> the Apps Script editor first.

**Test** by opening in a browser (expect `{"data":{"ok":true}}`, then delete
the rows):

```
<SHEETS_URL>?email=test-trial@example.com&source=demo-page&stage=email
<SHEETS_URL>?email=test-deck@example.com&source=capabilities-deck&page=/test
```

## Script (deployed 2026-12-02)

Kept here for version control; the live copy is in the sheet under
Extensions → Apps Script.

```js
/**
 * Xura Waitlist Script — bound to the "Xura Waitlist" sheet.
 * Receives leads from the site as GET params (doGet) and the JSON POST
 * (doPost). Both arrive for each submit; the upsert makes that one row.
 *
 * - /trial form (source "demo-page") → first tab. One row per email;
 *   Stage only moves forward (email → details → booked).
 * - Capabilities deck (source "capabilities-deck") → "Deck Downloads" tab
 *   (created on first use). One row per email; a repeat download refreshes
 *   the Timestamp and Page and adds 1 to Downloads.
 *
 * Columns are found by header name and any missing header is added at the
 * end, so column order doesn't matter.
 */

// Payload key → sheet header.
var FIELDS = {
  ts: 'Timestamp',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  jobTitle: 'Job Title',
  company: 'Company',
  useCase: 'Use Case',
  source: 'Source',
  stage: 'Stage',
  calendlyEvent: 'Calendly Event',
  page: 'Page',
};
var FIRST_SEEN = 'First Seen';
var DOWNLOADS = 'Downloads';
var STAGES = ['email', 'details', 'booked'];
var DECK_SOURCE = 'capabilities-deck';
var DECK_TAB = 'Deck Downloads';
var DATE_FORMAT = 'dd mmm yyyy, h:mm am/pm "IST"';
// The GET beacon and the POST arrive together; count them as one download.
var REPEAT_WINDOW_MS = 60 * 1000;

function doGet(e) {
  return handle_(e && e.parameter ? e.parameter : {});
}

function doPost(e) {
  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = e && e.parameter ? e.parameter : {};
  }
  return handle_(data);
}

function handle_(data) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var email = String(data.email || '').trim().toLowerCase();
    if (!email) return json_({ error: 'email required' });

    // Old payloads (firstName/lastName) still produce a Name.
    if (!data.name && (data.firstName || data.lastName)) {
      data.name = [data.firstName, data.lastName].join(' ').trim();
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var isDeck = data.source === DECK_SOURCE;
    var sheet = isDeck
      ? ss.getSheetByName(DECK_TAB) || ss.insertSheet(DECK_TAB, ss.getNumSheets())
      : ss.getSheets()[0];
    var col = ensureHeaders_(sheet, isDeck);
    var now = new Date();

    var emails = sheet.getLastRow() > 1
      ? sheet.getRange(2, col['Email'], sheet.getLastRow() - 1, 1).getValues()
      : [];
    var row = -1;
    for (var i = 0; i < emails.length; i++) {
      if (String(emails[i][0]).trim().toLowerCase() === email) { row = i + 2; break; }
    }
    var isNew = row === -1;
    if (isNew) row = sheet.getLastRow() + 1;

    var current = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];
    var oldStage = String(current[col['Stage'] - 1] || '');
    var newStage = String(data.stage || '');
    var lastTs = current[col['Timestamp'] - 1];

    Object.keys(FIELDS).forEach(function (key) {
      var c = col[FIELDS[key]];
      if (key === 'ts') { current[c - 1] = now; return; }
      if (key === 'email') { current[c - 1] = email; return; }
      if (key === 'stage') {
        if (isDeck) current[c - 1] = 'deck';
        else if (STAGES.indexOf(newStage) > STAGES.indexOf(oldStage)) current[c - 1] = newStage;
        return;
      }
      var v = data[key];
      // Never blank out a value a previous stage already wrote.
      if (v !== undefined && String(v).trim() !== '') current[c - 1] = String(v).trim();
    });
    if (isNew || !current[col[FIRST_SEEN] - 1]) current[col[FIRST_SEEN] - 1] = now;

    if (isDeck) {
      var d = col[DOWNLOADS] - 1;
      var recent = lastTs instanceof Date && now - lastTs < REPEAT_WINDOW_MS;
      if (isNew || !current[d]) current[d] = 1;
      else if (!recent) current[d] = Number(current[d]) + 1;
    }

    sheet.getRange(row, 1, 1, current.length).setValues([current]);
    sheet.getRange(row, col['Timestamp']).setNumberFormat(DATE_FORMAT);
    sheet.getRange(row, col[FIRST_SEEN]).setNumberFormat(DATE_FORMAT);
    // Keep "+91 98…" as text so Sheets doesn't treat it as a formula/number.
    sheet.getRange(row, col['Phone']).setNumberFormat('@');

    return json_({ data: { ok: true } });
  } finally {
    lock.releaseLock();
  }
}

/** Returns { header: 1-based column }, appending any missing headers. */
function ensureHeaders_(sheet, isDeck) {
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  var wanted = Object.keys(FIELDS).map(function (k) { return FIELDS[k]; }).concat([FIRST_SEEN]);
  if (isDeck) wanted.push(DOWNLOADS);
  wanted.forEach(function (h) {
    if (headers.indexOf(h) === -1) {
      if (headers.length === 1 && headers[0] === '') headers[0] = h;
      else headers.push(h);
      sheet.getRange(1, headers.length, 1, 1).setValue(h);
    }
  });
  var map = {};
  headers.forEach(function (h, i) { map[h] = i + 1; });
  return map;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```
