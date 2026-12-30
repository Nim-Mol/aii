-- Schema. Runs once, on first start of an empty database volume.

-- Training and education packages offered as services.
CREATE TABLE IF NOT EXISTS packages (
  id          SERIAL PRIMARY KEY,
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  audience    TEXT NOT NULL CHECK (audience IN ('staff', 'leadership', 'people-supported')),
  summary     TEXT NOT NULL,
  description TEXT NOT NULL,
  price_cents INTEGER NOT NULL DEFAULT 0 CHECK (price_cents >= 0),
  price_note  TEXT NOT NULL DEFAULT '',
  sessions    INTEGER NOT NULL DEFAULT 1,
  duration    TEXT NOT NULL,
  formats     TEXT[] NOT NULL DEFAULT '{}',
  includes    TEXT[] NOT NULL DEFAULT '{}',
  outcomes    TEXT[] NOT NULL DEFAULT '{}',
  featured    BOOLEAN NOT NULL DEFAULT FALSE
);

-- Articles (learning hub). body = one paragraph per array item, plain language.
CREATE TABLE IF NOT EXISTS articles (
  id           SERIAL PRIMARY KEY,
  slug         TEXT UNIQUE NOT NULL,
  title        TEXT NOT NULL,
  summary      TEXT NOT NULL,
  topic        TEXT NOT NULL,
  read_minutes INTEGER NOT NULL DEFAULT 3,
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  body         TEXT[] NOT NULL
);
CREATE INDEX IF NOT EXISTS articles_topic_idx ON articles (topic);

-- Booking / enquiry requests from the site.
CREATE TABLE IF NOT EXISTS enquiries (
  id           SERIAL PRIMARY KEY,
  name         TEXT NOT NULL,
  organisation TEXT NOT NULL DEFAULT '',
  contact      TEXT NOT NULL,
  contact_pref TEXT NOT NULL,
  package_slug TEXT,
  access_needs TEXT NOT NULL DEFAULT '',
  message      TEXT NOT NULL DEFAULT '',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
