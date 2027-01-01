-- Up Migration
ALTER TABLE Users DROP CONSTRAINT minimum_identifier;
ALTER TABLE Users ALTER COLUMN email SET NOT NULL;
-- Down Migration
ALTER TABLE Users ALTER COLUMN email DROP NOT NULL;
ALTER TABLE Users ADD CONSTRAINT minimum_identifier
CHECK (email IS NOT NULL OR phone_number IS NOT NULL);