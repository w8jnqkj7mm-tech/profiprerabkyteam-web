-- Objednávky z chatového asistenta: ukladajú sa do tabuľky leads cez edge funkciu (service role).
ALTER TABLE leads ALTER COLUMN email DROP NOT NULL;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS channel TEXT DEFAULT 'form';        -- 'form' / 'chat'
ALTER TABLE leads ADD COLUMN IF NOT EXISTS summary TEXT;                        -- zhrnutie objednávky pre tím
ALTER TABLE leads ADD COLUMN IF NOT EXISTS preferred_times TEXT;                -- voľný text: dni a časy
ALTER TABLE leads ADD COLUMN IF NOT EXISTS conversation JSONB;                  -- celý rozhovor
ALTER TABLE leads ADD COLUMN IF NOT EXISTS team_emailed BOOLEAN DEFAULT FALSE;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS customer_emailed BOOLEAN DEFAULT FALSE;
CREATE INDEX IF NOT EXISTS idx_leads_channel ON leads(channel);
