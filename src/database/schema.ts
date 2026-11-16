export const schema = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE,
 password_hash TEXT NOT NULL, name TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('ADMIN','PETUGAS')),
 active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS crop_types (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE,
 description TEXT NOT NULL DEFAULT '', color TEXT NOT NULL DEFAULT '#16845D',
 created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS plantations (
 id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE,
 name TEXT NOT NULL, owner_name TEXT NOT NULL, manager_name TEXT NOT NULL,
 crop_type_id INTEGER NOT NULL, address TEXT NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('AKTIF','TIDAK_AKTIF')),
 latitude REAL NOT NULL, longitude REAL NOT NULL,
 area_m2 REAL NOT NULL DEFAULT 0, area_ha REAL NOT NULL DEFAULT 0,
 perimeter_m REAL NOT NULL DEFAULT 0, polygon_geojson TEXT,
 created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
 FOREIGN KEY(crop_type_id) REFERENCES crop_types(id)
);
CREATE INDEX IF NOT EXISTS idx_plantations_name ON plantations(name);
CREATE INDEX IF NOT EXISTS idx_plantations_code ON plantations(code);
CREATE INDEX IF NOT EXISTS idx_plantations_crop ON plantations(crop_type_id);
CREATE INDEX IF NOT EXISTS idx_plantations_status ON plantations(status);
CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL);
`;
