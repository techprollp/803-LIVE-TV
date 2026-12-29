create table if not exists listings (
  id         serial primary key,
  kind       text not null check (kind in ('movie', 'youtube')),
  name       text not null,
  url        text not null,
  poster     text not null default '',
  created_at timestamptz not null default now()
);
