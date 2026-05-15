-- Ihsan feature request seed data.
-- Paste into the Supabase SQL editor AFTER running schema.sql.
-- Re-running is safe (uses ON CONFLICT DO NOTHING via fixed UUIDs).

-- In Progress ---------------------------------------------------------------

insert into feature_requests (id, title, body, label, status, username, anonymous, votes, created_at) values
  ('11111111-1111-4000-8000-000000000001', 'Tasbih counter with gentle haptics',
   'A simple dhikr counter with custom presets (33/99) and a soft tap on each count. Lock-screen widget would be incredible.',
   'feature', 'in-progress', 'Yusuf', false, 142, now() - interval '20 days'),
  ('11111111-1111-4000-8000-000000000002', 'Qibla compass works offline',
   'When traveling without data, the compass falls back to last-known location instead of using current sensors. It should keep working purely from the device compass + last GPS fix.',
   'bug', 'in-progress', 'Amina', false, 89, now() - interval '14 days'),
  ('11111111-1111-4000-8000-000000000003', 'Per-prayer custom notifications',
   'Let me set a different sound or vibration pattern for Fajr vs Maghrib — the morning one should be gentler.',
   'improvement', 'in-progress', 'Rania', false, 76, now() - interval '12 days'),
  ('11111111-1111-4000-8000-000000000004', 'Ramadan mode with suhoor + iftar countdowns',
   'Switch on for the month — front-and-center timers, fast-tracking dhikr, and a focused theme.',
   'feature', 'in-progress', 'Khalid', false, 61, now() - interval '10 days'),
  ('11111111-1111-4000-8000-000000000005', 'Hijri calendar with Islamic dates',
   'Native calendar view showing both Gregorian and Hijri, with important dates highlighted (Laylat al-Qadr, etc.).',
   'feature', 'in-progress', 'Anonymous', true, 52, now() - interval '7 days'),
  ('11111111-1111-4000-8000-000000000006', 'iCloud sync across devices',
   'Switching between iPhone and iPad and my streaks reset. Need iCloud sync so progress follows me.',
   'feature', 'in-progress', 'Idris', false, 48, now() - interval '9 days'),
  ('11111111-1111-4000-8000-000000000007', 'Choice of Arabic font in Qur''an view',
   'Naskh vs Uthmani vs Madinah — different scripts feel different to read. Let users pick.',
   'ui', 'in-progress', 'Hafsa', false, 39, now() - interval '5 days')
on conflict (id) do nothing;

-- Considering ---------------------------------------------------------------

insert into feature_requests (id, title, body, label, status, username, anonymous, votes, created_at) values
  ('22222222-2222-4000-8000-000000000001', 'Larger Arabic typography option',
   'In the Qur''an view, the script could benefit from a +1 size step for readability at arm''s length.',
   'ui', 'considering', 'Anonymous', true, 84, now() - interval '3 days'),
  ('22222222-2222-4000-8000-000000000002', 'Faster cold start on older devices',
   'Launch from springboard feels heavy on iPhone X / first-gen SE. Could splash skip work in background?',
   'performance', 'considering', 'Anonymous', true, 72, now() - interval '9 days'),
  ('22222222-2222-4000-8000-000000000003', 'Daily reflection prompt with hadith',
   'A short, rotating reflection question grounded in a hadith — something to journal against each morning.',
   'content', 'considering', 'Layla', false, 64, now() - interval '5 days'),
  ('22222222-2222-4000-8000-000000000004', 'Calmer dark theme option',
   'Current dark mode is gorgeous; an even lower-contrast option for night-time reading would help.',
   'improvement', 'considering', 'Anonymous', true, 58, now() - interval '4 days'),
  ('22222222-2222-4000-8000-000000000005', 'Multiple Qur''an translations side by side',
   'Sahih International + Yusuf Ali + Muhammad Asad in tabs or split view.',
   'content', 'considering', 'Tariq', false, 51, now() - interval '11 days'),
  ('22222222-2222-4000-8000-000000000006', 'Audio recitations from multiple qaris',
   'Mishary, Sudais, Al-Ghamdi… download a set offline for travel.',
   'feature', 'considering', 'Zainab', false, 47, now() - interval '8 days'),
  ('22222222-2222-4000-8000-000000000007', 'Nearby mosque finder',
   'Surface masajid with prayer times and Jumu''ah schedule using location.',
   'feature', 'considering', 'Anonymous', true, 42, now() - interval '13 days'),
  ('22222222-2222-4000-8000-000000000008', 'Voluntary fasting tracker (Mondays/Thursdays)',
   'Tracking Sunnah fasts alongside Ramadan, with gentle reminders the night before.',
   'feature', 'considering', 'Bilal', false, 38, now() - interval '15 days'),
  ('22222222-2222-4000-8000-000000000009', 'Du''a categories for life moments',
   'Travel, illness, exams, gratitude — curated du''as you can pull up in seconds.',
   'content', 'considering', 'Sumayya', false, 34, now() - interval '6 days'),
  ('22222222-2222-4000-8000-00000000000a', 'Apple Watch companion',
   'Glance at next prayer time, tap to start a tasbih, dhikr counts on the wrist.',
   'feature', 'considering', 'Adam', false, 31, now() - interval '2 days'),
  ('22222222-2222-4000-8000-00000000000b', 'Spiritual mood journal after prayer',
   'One tap after each salah — present, distracted, rushed — to spot patterns over time.',
   'feature', 'considering', 'Anonymous', true, 27, now() - interval '7 days'),
  ('22222222-2222-4000-8000-00000000000c', 'Cleaner onboarding for new users',
   'The current setup throws a lot at you at once. Could be progressively disclosed.',
   'improvement', 'considering', 'Layla', false, 24, now() - interval '4 days'),
  ('22222222-2222-4000-8000-00000000000d', 'Share verse as a beautiful card',
   'Long-press a verse → save an image styled like the app, with attribution.',
   'feature', 'considering', 'Aaliyah', false, 22, now() - interval '3 days'),
  ('22222222-2222-4000-8000-00000000000e', 'Localization: Urdu, Arabic, Turkish, Bahasa',
   'Native-language UI for non-English-first users.',
   'improvement', 'considering', 'Anonymous', true, 19, now() - interval '16 days'),
  ('22222222-2222-4000-8000-00000000000f', 'Smart Qur''an bookmarks with notes',
   'Mark a verse, add a private note, browse all notes in one place later.',
   'feature', 'considering', 'Yousef', false, 16, now() - interval '5 days')
on conflict (id) do nothing;

-- Shipped -------------------------------------------------------------------

insert into feature_requests (id, title, body, label, status, username, anonymous, votes, created_at) values
  ('33333333-3333-4000-8000-000000000001', 'Home-screen prayer-times widget',
   'Compact widget showing next prayer and countdown — saves opening the app dozens of times a day.',
   'feature', 'completed', 'Omar', false, 188, now() - interval '30 days'),
  ('33333333-3333-4000-8000-000000000002', 'Prayer streak with kind reset',
   'Tracks consistency without shaming missed prayers — restarts streaks softly, the way real growth happens.',
   'feature', 'completed', 'Bilal', false, 167, now() - interval '20 days'),
  ('33333333-3333-4000-8000-000000000003', 'OLED-optimized dark theme',
   'True-black background and warmer accents for night use.',
   'ui', 'completed', 'Anonymous', true, 122, now() - interval '40 days'),
  ('33333333-3333-4000-8000-000000000004', 'Calculation method picker',
   'ISNA, MWL, Egyptian, Karachi, Umm al-Qura, etc. — fully selectable per location.',
   'feature', 'completed', 'Tariq', false, 98, now() - interval '45 days'),
  ('33333333-3333-4000-8000-000000000005', 'Snooze prayer notification',
   '5-minute snooze that doesn''t reset the streak.',
   'improvement', 'completed', 'Adam', false, 73, now() - interval '35 days'),
  ('33333333-3333-4000-8000-000000000006', 'Default Sahih International translation',
   'Ships baked in, no extra download.',
   'content', 'completed', 'Anonymous', true, 54, now() - interval '50 days'),
  ('33333333-3333-4000-8000-000000000007', 'Subtle haptics on tab change',
   'Tiny touch that makes the app feel premium.',
   'ui', 'completed', 'Sami', false, 41, now() - interval '28 days'),
  ('33333333-3333-4000-8000-000000000008', 'Cold-start under 1 second on iPhone 13+',
   'Major launch-time optimization in the last release.',
   'performance', 'completed', 'Anonymous', true, 36, now() - interval '18 days')
on conflict (id) do nothing;

-- Seed comments -------------------------------------------------------------

insert into feature_comments (request_id, body, username, anonymous, created_at) values
  ('11111111-1111-4000-8000-000000000001', 'Lock-screen widget is the killer feature here. Beats opening a separate app every time.', 'Hassan', false, now() - interval '4 days'),
  ('11111111-1111-4000-8000-000000000001', 'Please make the haptic configurable — some of us pray in tight spaces.', 'Anonymous', true, now() - interval '2 days'),
  ('11111111-1111-4000-8000-000000000002', 'Hit this on a flight last month — pretty rough UX.', 'Sami', false, now() - interval '6 days'),
  ('22222222-2222-4000-8000-000000000001', 'Yes — I read on a propped-up phone and the current size is too tight.', 'Mariam', false, now() - interval '3 days'),
  ('33333333-3333-4000-8000-000000000001', 'Use this every day, alhamdulillah. Thank you for shipping it.', 'Hafsa', false, now() - interval '8 days')
on conflict do nothing;
