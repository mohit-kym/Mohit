# Study Squad — real-time group study starter

A mobile-friendly study-group web app starter using Next.js + Supabase.

## Included
- Email/password sign-up and sign-in
- Create groups and join with invite codes
- Group member list and live study status
- Start/stop study sessions
- Personal and group tasks
- Group challenges and a study-time leaderboard
- Supabase SQL schema with Row Level Security

## Run locally
1. Install Node.js 20+.
2. Create a Supabase project at https://supabase.com.
3. In Supabase SQL Editor, run `supabase/schema.sql`.
4. Copy `.env.example` to `.env.local` and fill in your Supabase URL and anon key.
5. Run:
   ```bash
   npm install
   npm run dev
   ```
6. Open http://localhost:3000.

## Make it public online
Deploy the project to Vercel and add the same environment variables in Vercel project settings.
You must create/configure the Supabase project and deployment account yourself. This package is not already hosted.

## Important setup
In Supabase Authentication settings, configure the site URL and allowed redirect URLs for localhost and your deployed domain. Enable Realtime for `study_sessions`, `group_members`, and `tasks` tables.

This starter intentionally does not include public user profiles beyond display names, private messages, or location tracking.
