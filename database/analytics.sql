CREATE TABLE IF NOT EXISTS analytics_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (event_type IN (
    'session_start',
    'source_touch',
    'page_view',
    'page_dwell',
    'scroll_depth',
    'section_dwell',
    'outbound_click',
    'resume_download',
    'contact_start',
    'contact_submit'
  )),
  path TEXT NOT NULL,
  target TEXT,
  duration_ms INTEGER CHECK (duration_ms IS NULL OR duration_ms BETWEEN 0 AND 600000),
  scroll_depth SMALLINT CHECK (scroll_depth IS NULL OR scroll_depth IN (25, 50, 75, 90)),
  visitor_hash CHAR(64),
  first_source TEXT NOT NULL,
  last_source TEXT NOT NULL,
  referrer_host TEXT,
  country CHAR(2),
  region TEXT,
  city TEXT,
  timezone TEXT,
  device_type TEXT,
  browser TEXT,
  operating_system TEXT,
  viewport TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS analytics_events_created_type_idx
  ON analytics_events (created_at DESC, event_type);
CREATE INDEX IF NOT EXISTS analytics_events_path_created_idx
  ON analytics_events (path, created_at DESC)
  WHERE event_type = 'page_view';
CREATE INDEX IF NOT EXISTS analytics_events_source_created_idx
  ON analytics_events (first_source, created_at DESC)
  WHERE event_type = 'session_start';
CREATE INDEX IF NOT EXISTS analytics_events_latest_source_created_idx
  ON analytics_events (last_source, created_at DESC)
  WHERE event_type = 'source_touch';
CREATE INDEX IF NOT EXISTS analytics_events_geo_created_idx
  ON analytics_events (country, city, created_at DESC)
  WHERE event_type = 'session_start';