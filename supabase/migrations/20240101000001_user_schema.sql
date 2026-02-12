-- Create table for AI Configurations
create table ai_configs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  ai_name text not null,
  purpose text,
  allowed_topics text,
  denied_topics text,
  api_key text unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for ai_configs
alter table ai_configs enable row level security;

create policy "Users can view their own ai_configs." on ai_configs
  for select using (auth.uid() = user_id);

create policy "Users can insert their own ai_configs." on ai_configs
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own ai_configs." on ai_configs
  for update using (auth.uid() = user_id);

create policy "Users can delete their own ai_configs." on ai_configs
  for delete using (auth.uid() = user_id);

-- Create table for AI Files
create table ai_files (
  id uuid default gen_random_uuid() primary key,
  ai_id uuid references ai_configs on delete cascade not null,
  file_url text not null,
  file_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for ai_files
alter table ai_files enable row level security;

create policy "Users can view files of their ais." on ai_files
  for select using (
    exists (
      select 1 from ai_configs
      where ai_configs.id = ai_files.ai_id
      and ai_configs.user_id = auth.uid()
    )
  );

create policy "Users can insert files to their ais." on ai_files
  for insert with check (
    exists (
      select 1 from ai_configs
      where ai_configs.id = ai_files.ai_id
      and ai_configs.user_id = auth.uid()
    )
  );

create policy "Users can delete files of their ais." on ai_files
  for delete using (
    exists (
      select 1 from ai_configs
      where ai_configs.id = ai_files.ai_id
      and ai_configs.user_id = auth.uid()
    )
  );

-- Create storage bucket for AI files if not exists
insert into storage.buckets (id, name, public)
values ('ai-files', 'ai-files', false)
on conflict (id) do nothing;

-- Enable RLS for storage.objects
create policy "Users can upload their own AI files." on storage.objects
  for insert with check (
     bucket_id = 'ai-files' and auth.uid() = owner
  );

create policy "Users can view their own AI files." on storage.objects
  for select using (
    bucket_id = 'ai-files' and auth.uid() = owner
  );

create policy "Users can delete their own AI files." on storage.objects
  for delete using (
    bucket_id = 'ai-files' and auth.uid() = owner
  );
