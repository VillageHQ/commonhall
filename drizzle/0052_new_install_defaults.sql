-- Go-live defaults: a new install starts with the network, intros, asks, the directory, the weekly email and booking
-- on, and Rooms, Feed, Jobs, Perks and the Library off. Jobs and the Library were on where no admin chose, so an install
-- that is already set up (it has members) gets that choice written down first, and keeps both on. A new install has no
-- members when this runs, so it writes nothing and reads the new defaults.
INSERT INTO "instance_settings" ("key", "value")
SELECT "module_key", 'on' FROM (VALUES ('module_state:job-board'), ('module_state:library')) AS "defaults" ("module_key")
WHERE EXISTS (SELECT 1 FROM "user")
ON CONFLICT ("key") DO NOTHING;
