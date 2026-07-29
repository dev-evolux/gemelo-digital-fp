-- Esquema de referencia PostgreSQL 15+ para importación CSV CAD V2.
-- Los UUID de proyecto, componente y versión deben enlazarse a las tablas canónicas al integrar el módulo.
create type cad_import_status as enum ('VALIDATING', 'REVIEW_READY', 'MATERIALIZED', 'FAILED');
create type cad_candidate_status as enum ('PENDING', 'REVIEW', 'ACCEPTED', 'REJECTED');
create type cad_candidate_type as enum ('COMPONENT', 'CONNECTION');

create table cad_import (
  id uuid primary key,
  project_id uuid not null,
  source_model_version_id uuid,
  file_name text not null check (lower(file_name) like '%.csv'),
  object_uri text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0),
  sha256 char(64) not null,
  units text not null check (units in ('MM', 'CM', 'M')),
  ruleset_version text not null,
  status cad_import_status not null default 'VALIDATING',
  metrics jsonb not null default '{}'::jsonb,
  error_detail text,
  imported_by uuid not null,
  imported_at timestamptz not null default now(),
  unique (project_id, sha256, ruleset_version)
);

create table cad_entity (
  id uuid primary key,
  import_id uuid not null references cad_import(id) on delete cascade,
  source_handle text not null,
  record_type text not null check (record_type in ('COMPONENTE', 'CONEXION')),
  entity_type text not null,
  layer text not null,
  block_name text,
  position jsonb,
  route jsonb,
  attributes jsonb not null default '{}'::jsonb,
  unique (import_id, source_handle)
);

create table cad_candidate (
  id uuid primary key,
  import_id uuid not null references cad_import(id) on delete cascade,
  entity_id uuid not null references cad_entity(id) on delete cascade,
  candidate_type cad_candidate_type not null,
  proposed_kind text check (proposed_kind in ('CAGE', 'TP', 'TDA', 'TDX', 'DB', 'HARNESS', 'ESTIMATOR')),
  proposed_component_id uuid,
  source_candidate_id uuid references cad_candidate(id),
  target_candidate_id uuid references cad_candidate(id),
  proposed_relation text,
  allowed_presses text[],
  confidence numeric(4,3) not null check (confidence between 0 and 1),
  match_confidence numeric(4,3) check (match_confidence between 0 and 1),
  evidence jsonb not null default '[]'::jsonb,
  status cad_candidate_status not null default 'PENDING',
  reviewed_by uuid,
  reviewed_at timestamptz,
  decision_note text,
  check ((candidate_type = 'COMPONENT' and proposed_kind is not null) or
         (candidate_type = 'CONNECTION' and source_candidate_id is not null and target_candidate_id is not null))
);

-- Tablas de destino sugeridas para la materialización del gemelo.
create table model_press_instance (
  id uuid primary key,
  model_version_id uuid not null,
  component_id uuid not null,
  press_key text not null,
  press_type text not null check (press_type in ('NW36', 'NW23', 'NW17', 'NW12', 'M12', 'TRISHOT_M20', 'DRAINPLUG')),
  role text,
  unique (model_version_id, component_id, press_key)
);

create table model_connection (
  id uuid primary key,
  model_version_id uuid not null,
  source_component_id uuid not null,
  target_component_id uuid not null,
  relation text not null,
  source_press_id uuid references model_press_instance(id),
  target_press_id uuid references model_press_instance(id),
  source_kind text not null default 'MANUAL_WEB',
  confidence numeric(4,3),
  created_at timestamptz not null default now(),
  check (source_component_id <> target_component_id),
  check ((source_press_id is null and target_press_id is null) or
         (source_press_id is not null and target_press_id is not null))
);

-- Una instancia de prensa física no puede alimentar dos aristas.
create unique index model_connection_source_press_uq on model_connection(source_press_id) where source_press_id is not null;
create unique index model_connection_target_press_uq on model_connection(target_press_id) where target_press_id is not null;
create index cad_import_status_idx on cad_import(status, imported_at);
create index cad_entity_import_layer_idx on cad_entity(import_id, layer);
create index cad_candidate_review_idx on cad_candidate(status, confidence desc);

-- La restricción de una sola entrada por DriverBox se implementa con un índice parcial
-- sobre el componente que tenga rol de destino una vez incorporada la tabla COMPONENT.
