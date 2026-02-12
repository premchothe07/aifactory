-- Create a table for public profiles (extends auth.users)
create table profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create table for AIs
create table ais (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  purpose text,
  model text default 'GPT-4',
  behavior_lock text,
  status text default 'Active',
  api_key text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for ais
alter table ais enable row level security;

create policy "Users can view their own ais." on ais
  for select using (auth.uid() = user_id);

create policy "Users can insert their own ais." on ais
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own ais." on ais
  for update using (auth.uid() = user_id);

create policy "Users can delete their own ais." on ais
  for delete using (auth.uid() = user_id);

-- Create table for documents
create table documents (
  id uuid default gen_random_uuid() primary key,
  ai_id uuid references ais on delete cascade not null,
  name text not null,
  size text,
  file_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for documents
alter table documents enable row level security;

create policy "Users can view documents of their ais." on documents
  for select using (
    exists (
      select 1 from ais
      where ais.id = documents.ai_id
      and ais.user_id = auth.uid()
    )
  );

create policy "Users can insert documents to their ais." on documents
  for insert with check (
    exists (
      select 1 from ais
      where ais.id = documents.ai_id
      and ais.user_id = auth.uid()
    )
  );

-- Create table for messages
create table messages (
  id uuid default gen_random_uuid() primary key,
  ai_id uuid references ais on delete cascade not null,
  role text not null check (role in ('user', 'ai', 'system')),
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for messages
alter table messages enable row level security;

create policy "Users can view messages of their ais." on messages
  for select using (
    exists (
      select 1 from ais
      where ais.id = messages.ai_id
      and ais.user_id = auth.uid()
    )
  );

create policy "Users can insert messages to their ais." on messages
  for insert with check (
    exists (
      select 1 from ais
      where ais.id = messages.ai_id
      and ais.user_id = auth.uid()
    )
  );

-- Trigger to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
