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

| *(pending deploy)* `Creator Waitlist` | `/pulse/creators` (`CreatorWaitlistForm`) and `/prescreen` (`PreScreenSignup`), `source: "pulse-creators"` | Routed by the 2026-12-21 script below, once deployed |

> [!warning] Pending (2026-12-20): creator leads
> The deployed script sends every non-deck source to the first tab, so creator
> sign-ups land among /trial leads (upserted by email), and their extra fields
> (`placement`, `videoUrl`, `channel`, `subscribers`, `niche`, `pain`, `price`, `freeTest`,
> `utm_*`) are dropped unless they're in the script's header map. Before
> sharing the page: route `source === "pulse-creators"` to its own
> `Creator Waitlist` tab, add those headers, then republish to the same URL.
> Rows with a `videoUrl` were promised a free 3-moment teaser by email within
> 48 hours: someone must run those and reply.
>
> **2026-12-21, Pre-Screen page (`/prescreen`):** the offer is now a
> **free full report on a posted video within 12 hours** (first 100 videos). Step 1 sends
> `stage: "video"` with `videoUrl` (clean watch URL), `owner: "yes"` and, since the full form (2026-12-21), the required `channel` (clean channel URL) plus the optional answers in the same row (no `price` or `freeTest` from this page) (the creator ticked
> "it's my channel"); add an `owner` header too. Before running a video, check the channel
> it belongs to matches the sign-up (ask for `channel` if blank), then email the report.
> Downloading YouTube videos with tools such as yt-dlp breaks YouTube's terms even with the
> creator's consent; for scale, ask for a file or Drive link instead.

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

## Script (updated 2026-12-21, NOT YET DEPLOYED: paste it in and republish to the same URL)

Kept here for version control; the live copy is in the sheet under
Extensions → Apps Script. The previous version (deployed 2026-12-02) is in git
history. What changed:

- Creator sign-ups (`source: "pulse-creators"`) go to their own **Creator Waitlist**
  tab with their own columns (video link, my-channel tick, channel, ideal viewer,
  size, niche, headache, price, UTM; the Pre-Screen form no longer sends size,
  niche or price). Stages there are `email → video → details`.
- `GET ?action=slots` returns `{"data":{"taken":N,"cap":50}}` for the Pre-Screen
  counter: rows on the creator tab with a Video URL and My Channel = yes. One
  free report per email (a repeat sign-up updates the same row). Cached for 60 s,
  cleared on every creator sign-up. `CREATOR_CAP` must match `FREE_REPORTS.cap`
  in `src/data/pulse-creators.ts`.
- Until this is deployed the page shows only "Free report · 50 videos only" (the
  old script answers `{error}` to `?action=slots`, which the page reads as unknown,
  and writes no row), and creator rows land on the first tab without the `video` stage.

**Test** after deploying: open `<SHEETS_URL>?action=slots` (expect `{"data":{"taken":0,"cap":50}}`).

```js
/**
 * Xura Waitlist Script — bound to the "Xura Waitlist" sheet.
 * Receives leads from the site as GET params (doGet) and the JSON POST
 * (doPost). Both arrive for each submit; the upsert makes that one row.
 *
 * - /trial form (source "demo-page") → first tab. One row per email;
 *   Stage only moves forward (email → details → booked).
 * - Capabilities deck (source "capabilities-deck") → "Deck Downloads" tab.
 *   One row per email; a repeat download refreshes the Timestamp and Page
 *   and adds 1 to Downloads.
 * - Pre-Screen (source "pulse-creators") → "Creator Waitlist" tab. One row per
 *   email; Stage only moves forward (email → video → details).
 * - GET ?action=slots → { data: { taken, cap } } for the Pre-Screen counter.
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
var CREATOR_FIELDS = {
  ts: 'Timestamp',
  email: 'Email',
  source: 'Source',
  stage: 'Stage',
  placement: 'Placement',
  videoUrl: 'Video URL',
  owner: 'My Channel',
  channel: 'Channel',
  audience: 'Ideal Viewer',
  subscribers: 'Channel Size',
  niche: 'Niche',
  pain: 'Biggest Headache',
  price: 'Would Pay',
  freeTest: 'Pre-screen Next',
  utm_source: 'UTM Source',
  utm_medium: 'UTM Medium',
  utm_campaign: 'UTM Campaign',
};
var FIRST_SEEN = 'First Seen';
var DOWNLOADS = 'Downloads';
var STAGES = ['email', 'details', 'booked'];
var CREATOR_STAGES = ['email', 'video', 'details'];
var DECK_SOURCE = 'capabilities-deck';
var DECK_TAB = 'Deck Downloads';
var CREATOR_SOURCE = 'pulse-creators';
var CREATOR_TAB = 'Creator Waitlist';
// Free Pre-Screen reports on offer. Keep equal to FREE_REPORTS.cap on the site.
var CREATOR_CAP = 50;
var SLOTS_CACHE_KEY = 'creator-slots';
var DATE_FORMAT = 'dd mmm yyyy, h:mm am/pm "IST"';
// The GET beacon and the POST arrive together; count them as one download.
var REPEAT_WINDOW_MS = 60 * 1000;

function doGet(e) {
  var params = e && e.parameter ? e.parameter : {};
  if (params.action === 'slots') return slots_();
  return handle_(params);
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
    var isCreator = data.source === CREATOR_SOURCE;
    var fields = isCreator ? CREATOR_FIELDS : FIELDS;
    var stages = isCreator ? CREATOR_STAGES : STAGES;
    var sheet = isDeck
      ? ss.getSheetByName(DECK_TAB) || ss.insertSheet(DECK_TAB, ss.getNumSheets())
      : isCreator
        ? ss.getSheetByName(CREATOR_TAB) || ss.insertSheet(CREATOR_TAB, ss.getNumSheets())
        : ss.getSheets()[0];
    var col = ensureHeaders_(sheet, fields, isDeck);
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

    Object.keys(fields).forEach(function (key) {
      var c = col[fields[key]];
      if (key === 'ts') { current[c - 1] = now; return; }
      if (key === 'email') { current[c - 1] = email; return; }
      if (key === 'stage') {
        if (isDeck) current[c - 1] = 'deck';
        else if (stages.indexOf(newStage) > stages.indexOf(oldStage)) current[c - 1] = newStage;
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
    if (col['Phone']) sheet.getRange(row, col['Phone']).setNumberFormat('@');
    if (isCreator) CacheService.getScriptCache().remove(SLOTS_CACHE_KEY);

    return json_({ data: { ok: true } });
  } finally {
    lock.releaseLock();
  }
}

/** Free Pre-Screen reports taken: creator rows with a video link and the my-channel tick. */
function slots_() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get(SLOTS_CACHE_KEY);
  if (hit) return json_({ data: { taken: Number(hit), cap: CREATOR_CAP } });

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CREATOR_TAB);
  var taken = 0;
  if (sheet && sheet.getLastRow() > 1) {
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    var v = headers.indexOf('Video URL');
    var o = headers.indexOf('My Channel');
    if (v !== -1 && o !== -1) {
      var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, headers.length).getValues();
      rows.forEach(function (r) {
        if (String(r[v]).trim() !== '' && String(r[o]).trim().toLowerCase() === 'yes') taken++;
      });
    }
  }
  cache.put(SLOTS_CACHE_KEY, String(taken), 60);
  return json_({ data: { taken: taken, cap: CREATOR_CAP } });
}

/** Returns { header: 1-based column }, appending any missing headers. */
function ensureHeaders_(sheet, fields, isDeck) {
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  var wanted = Object.keys(fields).map(function (k) { return fields[k]; }).concat([FIRST_SEEN]);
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
