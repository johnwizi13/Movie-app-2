/*
  # Create movies table

  1. New Tables
    - `movies`
      - `id` (uuid, primary key) - Unique identifier for each movie
      - `title` (text, not null) - Movie title
      - `description` (text, not null) - Movie description
      - `poster_url` (text, not null) - URL to movie poster image
      - `rating` (numeric, not null) - Movie rating (0-10 scale)
      - `created_at` (timestamptz) - Timestamp when movie was added
  
  2. Security
    - Enable RLS on `movies` table
    - Add policy for anyone to read all movies
    - Add policy for anyone to insert movies
    - Add policy for anyone to update movies
    - Add policy for anyone to delete movies
  
  3. Notes
    - This is a public movie collection where anyone can add, view, edit, and remove movies
    - Rating is stored as numeric type to allow decimal values
*/

CREATE TABLE IF NOT EXISTS movies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  poster_url text NOT NULL,
  rating numeric NOT NULL CHECK (rating >= 0 AND rating <= 10),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE movies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view movies"
  ON movies FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert movies"
  ON movies FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update movies"
  ON movies FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete movies"
  ON movies FOR DELETE
  USING (true);