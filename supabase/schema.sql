create extension if not exists btree_gist;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  service_id text not null,
  service_name text not null,
  booking_date date not null,
  start_time time not null,
  duration_minutes integer not null check (duration_minutes > 0),
  notes text default '',
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists bookings_date_idx on public.bookings (booking_date);

-- Bloqueia sobreposição de horários mesmo se duas clientes tentarem reservar ao mesmo tempo.
alter table public.bookings
  add constraint bookings_no_time_overlap
  exclude using gist (
    booking_date with =,
    tsrange(booking_date + start_time, booking_date + start_time + make_interval(mins => duration_minutes), '[)') with &&
  ) where (status <> 'cancelled');

alter table public.bookings
add constraint bookings_business_rules
check (
  extract(dow from booking_date) between 1 and 6
  and
  (
    (
      start_time >= time '07:00'
      and (start_time + make_interval(mins => duration_minutes)) <= time '12:00'
    )
    or
    (
      start_time >= time '13:00'
      and (start_time + make_interval(mins => duration_minutes)) <= time '18:00'
    )
  )
);

-- RLS habilitada sem políticas públicas: somente a rota do servidor, usando
-- SUPABASE_SERVICE_ROLE_KEY guardada em variável privada, acessa os dados.
alter table public.bookings enable row level security;
