-- DRAWER$ database. Paste this whole file into Supabase > SQL Editor > New query > Run.
-- Safe to re-run: it drops and recreates the DRAWER$ tables (this deletes their data).

drop table if exists ratings, chats, notifs, wishes, offers, listings, profiles, user_data cascade;

-- Public profile: name shown on the Market, opt-in leaderboard totals.
create table profiles (
  id uuid primary key,                       -- auth user id (or a fixed id for example sellers)
  doc jsonb not null,                        -- {id, name, block, leaderboard, stats:{kg,count}}
  updated_at timestamptz default now()
);

-- Private per-user data: inventory, impact log, settings. Only the owner can see it.
create table user_data (
  id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table listings (
  id text primary key,
  seller_id uuid not null,
  doc jsonb not null,
  created_at timestamptz default now()
);

create table offers (
  id text primary key,
  listing_id text not null references listings on delete cascade,
  buyer_id uuid not null,
  seller_id uuid not null,
  doc jsonb not null,
  created_at timestamptz default now()
);

create table chats (
  id text primary key,
  listing_id text not null references listings on delete cascade,
  buyer_id uuid not null,
  seller_id uuid not null,
  from_id uuid not null,
  doc jsonb not null,
  created_at timestamptz default now()
);

create table ratings (
  id text primary key,
  listing_id text not null references listings on delete cascade,
  from_id uuid not null,
  to_id uuid not null,
  doc jsonb not null,
  created_at timestamptz default now(),
  unique (listing_id, from_id)
);

create table wishes (
  id text primary key,
  user_id uuid not null,
  doc jsonb not null
);

create table notifs (
  id text primary key,
  user_id uuid not null,                     -- who receives it
  doc jsonb not null,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table user_data enable row level security;
alter table listings enable row level security;
alter table offers enable row level security;
alter table chats enable row level security;
alter table ratings enable row level security;
alter table wishes enable row level security;
alter table notifs enable row level security;

-- Profiles: everyone can read names; you can only write your own.
create policy "profiles read" on profiles for select using (true);
create policy "profiles insert own" on profiles for insert to authenticated with check (id = auth.uid());
create policy "profiles update own" on profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Private data: owner only.
create policy "user_data own" on user_data for all to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Listings: visible to all; only the seller can create, edit or delete theirs.
create policy "listings read" on listings for select using (true);
create policy "listings insert own" on listings for insert to authenticated with check (seller_id = auth.uid());
create policy "listings update own" on listings for update to authenticated using (seller_id = auth.uid()) with check (seller_id = auth.uid());
create policy "listings delete own" on listings for delete to authenticated using (seller_id = auth.uid());

-- Offers: buyer and seller can read. Buyer creates and edits their own offer.
-- Seller can update offers on their listing (accept / went to another buyer).
create policy "offers read parties" on offers for select to authenticated using (buyer_id = auth.uid() or seller_id = auth.uid());
create policy "offers insert buyer" on offers for insert to authenticated with check (
  buyer_id = auth.uid() and buyer_id <> seller_id
  and exists (select 1 from listings l where l.id = listing_id and l.seller_id = offers.seller_id));
create policy "offers update buyer" on offers for update to authenticated using (buyer_id = auth.uid()) with check (buyer_id = auth.uid());
create policy "offers update seller" on offers for update to authenticated using (seller_id = auth.uid()) with check (seller_id = auth.uid());

-- Seller can't quietly change a buyer's price; buyer can't accept their own offer.
create or replace function offers_guard() returns trigger language plpgsql as $$
begin
  if auth.uid() = old.seller_id and (new.doc->>'price') is distinct from (old.doc->>'price') then
    raise exception 'Only the buyer can change the offer price';
  end if;
  if auth.uid() = old.buyer_id and (new.doc->>'status') is distinct from (old.doc->>'status') then
    raise exception 'Only the seller can accept an offer';
  end if;
  new.buyer_id := old.buyer_id; new.seller_id := old.seller_id; new.listing_id := old.listing_id;
  return new;
end $$;
create trigger offers_guard before update on offers for each row execute function offers_guard();

-- Chats: only the two people in the conversation.
create policy "chats read parties" on chats for select to authenticated using (buyer_id = auth.uid() or seller_id = auth.uid());
create policy "chats insert parties" on chats for insert to authenticated with check (
  from_id = auth.uid() and (buyer_id = auth.uid() or seller_id = auth.uid())
  and exists (select 1 from listings l where l.id = listing_id and l.seller_id = chats.seller_id));

-- Ratings: public, but only from a real completed deal, about the other person in it.
create policy "ratings read" on ratings for select using (true);
create policy "ratings insert from deal" on ratings for insert to authenticated with check (
  from_id = auth.uid() and exists (
    select 1 from offers o join listings l on l.id = o.listing_id
    where o.listing_id = ratings.listing_id and o.doc->>'status' = 'accepted' and l.doc->>'status' = 'sold'
      and ((l.seller_id = auth.uid() and o.buyer_id = ratings.to_id) or (o.buyer_id = auth.uid() and l.seller_id = ratings.to_id))));

-- Wishlist: readable so new listings can notify matches; you manage your own.
create policy "wishes read" on wishes for select to authenticated using (true);
create policy "wishes write own" on wishes for insert to authenticated with check (user_id = auth.uid());
create policy "wishes delete own" on wishes for delete to authenticated using (user_id = auth.uid());

-- Notifications: anyone signed in can send one; only the receiver can read or mark it read.
create policy "notifs read own" on notifs for select to authenticated using (user_id = auth.uid());
create policy "notifs send" on notifs for insert to authenticated with check (true);
create policy "notifs update own" on notifs for update to authenticated using (user_id = auth.uid());

-- Live updates.
alter publication supabase_realtime add table listings, offers, chats, ratings, wishes, notifs, profiles, user_data;

-- Private photo storage: each user can only read and write their own folder.
insert into storage.buckets (id, name, public) values ('photos', 'photos', false) on conflict (id) do nothing;
drop policy if exists "photos own read" on storage.objects;
drop policy if exists "photos own write" on storage.objects;
create policy "photos own read" on storage.objects for select to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "photos own write" on storage.objects for insert to authenticated with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);

-- Example listings (clearly labelled) so the Market isn't empty on day one.
insert into profiles (id, doc) values
  ('00000000-0000-0000-0000-00000000e001', '{"id":"00000000-0000-0000-0000-00000000e001","name":"Mei Ling (example)","example":true}'),
  ('00000000-0000-0000-0000-00000000e002', '{"id":"00000000-0000-0000-0000-00000000e002","name":"Raj (example)","example":true}'),
  ('00000000-0000-0000-0000-00000000e003', '{"id":"00000000-0000-0000-0000-00000000e003","name":"Siti (example)","example":true}');
insert into listings (id, seller_id, doc) values
  ('ex1', '00000000-0000-0000-0000-00000000e001', '{"id":"ex1","sellerId":"00000000-0000-0000-0000-00000000e001","title":"Nintendo Switch (V2) with case","price":260,"low":230,"high":290,"cat":"console","cond":"good","co2":60,"kg":0.4,"desc":"Example listing. Light use, comes with case and charger.","photo":null,"status":"open","created":1765000000000,"example":true}'),
  ('ex2', '00000000-0000-0000-0000-00000000e002', '{"id":"ex2","sellerId":"00000000-0000-0000-0000-00000000e002","title":"Foldable bike","price":380,"low":320,"high":420,"cat":"bike","cond":"fair","co2":120,"kg":12,"desc":"Example listing. Some rust on the chain, rides fine.","photo":null,"status":"open","created":1765000000000,"example":true}'),
  ('ex3', '00000000-0000-0000-0000-00000000e003', '{"id":"ex3","sellerId":"00000000-0000-0000-0000-00000000e003","title":"Philips air fryer 4L","price":45,"low":35,"high":60,"cat":"kitchen","cond":"good","co2":45,"kg":5,"desc":"Example listing. Works perfectly, moving house.","photo":null,"status":"open","created":1765000000000,"example":true}');
