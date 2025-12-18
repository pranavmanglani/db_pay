# Supabase + Netlify Starter

## 1. Create Supabase Table
Table name: messages
Columns:
- id (int, primary key)
- name (text)
- message (text)
- created_at (timestamp, default now)

Enable RLS and add policy:
ALLOW SELECT, INSERT FOR anon

## 2. Netlify Environment Variables
In Netlify Dashboard → Site Settings → Environment Variables

SUPABASE_URL = your-project-url
SUPABASE_ANON_KEY = your-anon-key

## 3. Deploy
Drag and drop this folder (zip) into Netlify
