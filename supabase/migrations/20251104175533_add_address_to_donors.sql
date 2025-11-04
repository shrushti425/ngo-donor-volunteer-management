/*
  # Add Address Field to Donors Table

  ## Changes
  - Adds `address` column to the `donors` table to store donor's physical address
  
  ## Details
  - New column: `address` (text, not null, default empty string)
  - This migration is safe and will not affect existing data
  - Existing donor records will have empty string as default address
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'donors' AND column_name = 'address'
  ) THEN
    ALTER TABLE donors ADD COLUMN address text NOT NULL DEFAULT '';
  END IF;
END $$;