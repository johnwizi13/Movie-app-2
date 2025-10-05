/*
  # Add trailer URL to movies table

  1. Changes
    - Add `trailer_url` column to `movies` table
      - Type: text (to store YouTube embed URLs)
      - Not null with a default empty string for existing records
  
  2. Notes
    - This will store the embed URL for YouTube trailers
    - Format: https://www.youtube.com/embed/VIDEO_ID
    - Existing movies will have an empty string until updated
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'movies' AND column_name = 'trailer_url'
  ) THEN
    ALTER TABLE movies ADD COLUMN trailer_url text NOT NULL DEFAULT '';
  END IF;
END $$;