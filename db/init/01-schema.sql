-- Product catalog schema. Runs once, on first start of an empty database volume.
CREATE TABLE IF NOT EXISTS products (
  id            SERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  name          TEXT NOT NULL,
  discreet_name TEXT NOT NULL,
  tagline       TEXT NOT NULL,
  description   TEXT NOT NULL,
  category      TEXT NOT NULL,
  moods         TEXT[] NOT NULL DEFAULT '{}',
  price_cents   INTEGER NOT NULL CHECK (price_cents >= 0),
  palette       TEXT[] NOT NULL,
  shape         TEXT NOT NULL,
  materials     TEXT NOT NULL,
  features      TEXT[] NOT NULL DEFAULT '{}',
  stock         INTEGER NOT NULL DEFAULT 0,
  featured      BOOLEAN NOT NULL DEFAULT FALSE,
  rating        NUMERIC(2,1) NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS products_category_idx ON products (category);
CREATE INDEX IF NOT EXISTS products_moods_idx ON products USING GIN (moods);
