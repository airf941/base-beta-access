# Base Beta Access App

Starter scaffold for a Base (Coinbase L2) Beta Access app.

Features:
- Wallet connect (RainbowKit + wagmi)
- Base network detection + network switch prompt
- Simple whitelist
- Invite code flow
- Client-side admin (replace with backend in production)

Install:
1. npm install
2. npm run dev

If you want me to connect this to Supabase or customize branding, tell me your app name and provide the logo.


## Supabase & Vercel Setup

1. Create two tables in Supabase (SQL editor) - run these example SQLs:

-- whitelist table
create table if not exists whitelist (
  address text primary key
);

-- invite codes table
create table if not exists invite_codes (
  code text primary key,
  used_by text,
  created_at timestamptz default now()
);

2. In Vercel project settings, add Environment Variables:
   - SUPABASE_URL (value: your supabase url)
   - SUPABASE_SERVICE_ROLE (value: service role key)

3. Deploy to Vercel (import from GitHub) or run locally with `.env` populated.
