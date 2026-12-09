-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  avatar_url text,
  created_at timestamptz default now() not null
);

-- 2. DREAMS TABLE
create table public.dreams (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null check (char_length(title) between 3 and 120),
  description text not null check (char_length(description) between 10 and 2000),
  category text not null check (
    category in (
      'Personal growth',
      'Education',
      'Career',
      'Travel',
      'Family',
      'Creativity',
      'Technology',
      'Other'
    )
  ),
  is_anonymous boolean default false not null,
  likes_count integer default 0 not null check (likes_count >= 0),
  star_x double precision default random() not null,
  star_y double precision default random() not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 3. LIKES TABLE
create table public.likes (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  dream_id uuid references public.dreams(id) on delete cascade not null,
  created_at timestamptz default now() not null,
  unique (user_id, dream_id)
);

-- 4. FAVORITES TABLE
create table public.favorites (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  dream_id uuid references public.dreams(id) on delete cascade not null,
  created_at timestamptz default now() not null,
  unique (user_id, dream_id)
);

-- INDEXES FOR PERFORMANCE
create index idx_dreams_user_id on public.dreams(user_id);
create index idx_dreams_category on public.dreams(category);
create index idx_dreams_created_at on public.dreams(created_at desc);
create index idx_dreams_likes_count on public.dreams(likes_count desc);
create index idx_likes_user_dream on public.likes(user_id, dream_id);
create index idx_favorites_user_dream on public.favorites(user_id, dream_id);

-- AUTOMATIC PROFILE CREATION ON AUTH SIGNUP
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ATOMIC LIKES COUNT TRIGGER
create or replace function public.update_dream_likes_count()
returns trigger as $$
begin
  if (tg_op = 'INSERT') then
    update public.dreams set likes_count = likes_count + 1 where id = new.dream_id;
    return new;
  elsif (tg_op = 'DELETE') then
    update public.dreams set likes_count = greatest(0, likes_count - 1) where id = old.dream_id;
    return old;
  end if;
  return null;
end;
$$ language plpgsql security definer;

create trigger on_like_changed
  after insert or delete on public.likes
  for each row execute procedure public.update_dream_likes_count();

-- UPDATED_AT TRIGGER
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_dreams_updated_at
  before update on public.dreams
  for each row execute procedure public.set_updated_at();

-- ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.dreams enable row level security;
alter table public.likes enable row level security;
alter table public.favorites enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Dreams policies
create policy "Dreams are viewable by everyone"
  on public.dreams for select using (true);

create policy "Authenticated users can insert dreams"
  on public.dreams for insert with check (auth.uid() = user_id);

create policy "Users can update own dreams"
  on public.dreams for update using (auth.uid() = user_id);

create policy "Users can delete own dreams"
  on public.dreams for delete using (auth.uid() = user_id);

-- Likes policies
create policy "Likes are viewable by everyone"
  on public.likes for select using (true);

create policy "Authenticated users can insert own likes"
  on public.likes for insert with check (auth.uid() = user_id);

create policy "Users can delete own likes"
  on public.likes for delete using (auth.uid() = user_id);

-- Favorites policies
create policy "Users can view own favorites"
  on public.favorites for select using (auth.uid() = user_id);

create policy "Authenticated users can insert own favorites"
  on public.favorites for insert with check (auth.uid() = user_id);

create policy "Users can delete own favorites"
  on public.favorites for delete using (auth.uid() = user_id);
