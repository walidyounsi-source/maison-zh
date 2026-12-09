import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, chmodSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

let db: DatabaseSync | undefined;
export function database() {
  if (db) return db;
  const path = resolve(/* turbopackIgnore: true */ process.env.MAISON_DB_PATH || '.data/maison.sqlite');
  mkdirSync(dirname(path), {recursive:true, mode:0o700});
  db = new DatabaseSync(path);
  chmodSync(path, 0o600);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS requests (
      reference TEXT PRIMARY KEY, created TEXT NOT NULL, kind TEXT NOT NULL,
      status TEXT NOT NULL, payload TEXT NOT NULL, estimate TEXT, notes TEXT NOT NULL DEFAULT ''
    ) STRICT;
    CREATE TABLE IF NOT EXISTS changes (
      id INTEGER PRIMARY KEY, reference TEXT NOT NULL REFERENCES requests(reference),
      created TEXT NOT NULL, status TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS blocked_dates (date TEXT PRIMARY KEY) STRICT;
    CREATE TABLE IF NOT EXISTS submission_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL) STRICT;
  `);
  return db;
}
export const statuses = ['Demande reçue','En cours de validation','Devis préparé','Contrat transmis','Acompte attendu','Acompte enregistré','Réservation confirmée','Annulée','Archivée'] as const;
