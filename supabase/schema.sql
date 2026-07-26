-- شغّلي الملف ده مرة واحدة من Supabase Dashboard → SQL Editor → New query → Run
-- بيعمل الجداول اللي محتاجها موقع Pixel (البورتفوليو العام + مشاريع العملاء)

create extension if not exists "pgcrypto";

create table if not exists portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null check (kind in ('video', 'poster', 'media')),
  description text not null default '',
  cover_path text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  project_name text not null,
  access_code text not null unique,
  preview_kind text not null default 'video' check (preview_kind in ('video', 'poster')),
  preview_path text,
  payment_status text not null default 'none' check (payment_status in ('none', 'pending', 'paid')),
  download_path text,
  created_at timestamptz not null default now()
);

-- تفعيل الحماية (RLS) على الجدولين. الموقع بيوصلهم بس من السيرفر
-- باستخدام الـ Service Role Key (اللي بيتخطى RLS تلقائيًا)، فمفيش سياسات
-- عامة مطلوبة هنا — وده يمنع أي حد يقرا/يعدّل البيانات مباشرة من المتصفح.
alter table portfolio_items enable row level security;
alter table clients enable row level security;
