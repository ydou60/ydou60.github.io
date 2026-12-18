-- L'École Facile : base de données (Cloudflare D1)
-- Une famille = un compte parent. Les enfants et leur progression sont rangés dans « donnees ».

CREATE TABLE IF NOT EXISTS familles (
  id            TEXT PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  mdp_hash      TEXT NOT NULL,          -- PBKDF2-SHA256, 210 000 tours, avec sel
  cree_le       INTEGER NOT NULL,       -- millisecondes
  essai_fin     INTEGER NOT NULL,       -- fin de l'essai gratuit (7 jours)
  statut        TEXT NOT NULL DEFAULT 'essai',   -- essai | actif | impaye | resilie
  formule       TEXT,                   -- mensuel | annuel
  periode_fin   INTEGER,                -- fin de la période payée
  stripe_client TEXT,
  stripe_abo    TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  jeton_hash TEXT PRIMARY KEY,          -- on ne garde que l'empreinte du jeton
  famille_id TEXT NOT NULL,
  cree_le    INTEGER NOT NULL,
  expire_le  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_famille ON sessions (famille_id);

-- Sauvegarde : profils, progression de chaque enfant, leçons de chaque enfant (JSON)
CREATE TABLE IF NOT EXISTS donnees (
  famille_id TEXT NOT NULL,
  cle        TEXT NOT NULL,             -- ex. « profils », « progression:p1 », « cours:p1 »
  valeur     TEXT NOT NULL,
  maj_le     INTEGER NOT NULL,
  PRIMARY KEY (famille_id, cle)
);

-- Compteurs d'usage par famille et par mois (plafond de leçons, IA, voix)
CREATE TABLE IF NOT EXISTS usage (
  famille_id TEXT NOT NULL,
  mois       TEXT NOT NULL,             -- AAAA-MM
  lecons     INTEGER NOT NULL DEFAULT 0,
  appels_ia  INTEGER NOT NULL DEFAULT 0,
  car_studio INTEGER NOT NULL DEFAULT 0,
  car_voix   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (famille_id, mois)
);

-- Protection contre les essais de mot de passe en rafale
CREATE TABLE IF NOT EXISTS tentatives (
  cle    TEXT PRIMARY KEY,              -- e-mail ou adresse IP
  nombre INTEGER NOT NULL,
  depuis INTEGER NOT NULL
);
