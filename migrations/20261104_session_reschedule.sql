-- Run once in nitishfx-bookings / BOOKINGS_DB. Existing bookings are retained.
CREATE TABLE IF NOT EXISTS nfx_session_reschedules (
 session_id TEXT PRIMARY KEY REFERENCES nfx_session_checkouts(id),
 revision TEXT NOT NULL,
 previous_date TEXT NOT NULL,
 previous_time TEXT NOT NULL,
 new_date TEXT NOT NULL,
 new_time TEXT NOT NULL,
 requested_at INTEGER NOT NULL,
 calendar_updated INTEGER NOT NULL DEFAULT 0,
 completed_at INTEGER
);
