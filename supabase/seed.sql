-- Ihsan feature request seed data.
-- Paste into the Supabase SQL editor AFTER running schema.sql.
-- Re-running is safe (uses ON CONFLICT DO NOTHING via fixed UUIDs).
--
-- Real requests migrated from earlier feedback, posted anonymously.

insert into feature_requests (id, title, body, label, status, username, anonymous, votes, created_at) values
  ('a0000000-0000-4000-8000-000000000001', 'Add the Quran',
   'Read the Quran inside Ihsan, with a translation and a way to pick up where you left off.',
   'feature', 'considering', 'Anonymous', true, 11, '2025-02-03 18:24:00+00'),
  ('a0000000-0000-4000-8000-000000000002', 'Tracker for Sunnah prayers',
   'Track the Sunnah prayers, like the rawatib, Duha, and Witr, alongside the five daily prayers in the Tracker.',
   'feature', 'considering', 'Anonymous', true, 4, '2025-03-16 02:11:00+00'),
  ('a0000000-0000-4000-8000-000000000003', 'More duas and adhkar',
   'Expand the library with more duas and adhkar for everyday moments, such as travel, illness, and gratitude.',
   'content', 'considering', 'Anonymous', true, 5, '2025-05-21 21:47:00+00'),
  ('a0000000-0000-4000-8000-000000000004', 'More adhan options',
   'More adhan recitations to choose from for prayer notifications.',
   'content', 'considering', 'Anonymous', true, 3, '2025-07-19 14:05:00+00'),
  ('a0000000-0000-4000-8000-000000000005', 'Track fasting',
   'Log fasts in the Tracker, both Ramadan and voluntary fasts like Mondays and Thursdays.',
   'feature', 'considering', 'Anonymous', true, 4, '2025-10-08 23:32:00+00'),
  ('a0000000-0000-4000-8000-000000000006', 'Lock Screen widget with all prayer times',
   'A full Lock Screen widget that shows all of the day''s prayer times at once, not just the next prayer.',
   'feature', 'considering', 'Anonymous', true, 5, '2026-04-02 16:40:00+00'),
  ('a0000000-0000-4000-8000-000000000007', 'More widget designs for Dua & Adhkar',
   'More widget styles for showing a dua or dhikr on the Home Screen.',
   'ui', 'considering', 'Anonymous', true, 6, '2026-06-11 09:18:00+00'),
  ('a0000000-0000-4000-8000-000000000008', 'Favorite duas',
   'An option to favorite duas and adhkar so they are quick to find later.',
   'feature', 'considering', 'Anonymous', true, 3, '2026-07-24 19:56:00+00')
on conflict (id) do nothing;
