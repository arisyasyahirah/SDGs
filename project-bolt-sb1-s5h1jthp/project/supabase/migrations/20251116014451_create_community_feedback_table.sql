/*
  # Community Feedback System for Clean & Green Initiative

  ## Overview
  This migration creates a database table to store community feedback from residents
  regarding the Taman Tasik Kuala Nerus clean-up initiative and SDG awareness.

  ## New Tables
  
  ### `community_feedback`
  Stores all feedback submissions from residents, including:
  - Contact information (email)
  - Residency and visit frequency data
  - SDG awareness levels
  - Park cleanliness observations
  - Community suggestions and ideas
  - Submission timestamp
  
  ## Columns
  - `id` (uuid, primary key) - Unique identifier for each submission
  - `email` (text) - Resident's email address
  - `lives_nearby` (boolean) - Whether resident lives near the park
  - `visit_frequency` (text) - How often they visit (never, rarely, monthly, weekly, daily)
  - `heard_of_sdgs` (boolean) - Prior awareness of SDGs
  - `related_sdgs` (text[]) - Array of SDG numbers they think relate to park cleanliness
  - `sdg_understanding` (integer) - Self-rated understanding level (1-5)
  - `cleanliness_rating` (integer) - Current park cleanliness rating (1-5)
  - `issues_noticed` (text[]) - Array of issues observed (litter, pests, damaged_facilities, etc.)
  - `improvement_suggestions` (text) - What improvements they'd like to see
  - `community_ideas` (text) - Ideas for community support
  - `additional_comments` (text) - Any other feedback
  - `created_at` (timestamptz) - Automatic timestamp of submission
  
  ## Security
  - RLS enabled on the table
  - Public can insert feedback (no authentication required for community input)
  - Only authenticated administrators can view all feedback
  
  ## Notes
  - This is a public feedback form, so insertion is allowed without authentication
  - Email validation should be handled on the frontend
  - Data can be exported to Excel for analysis and reporting
*/

CREATE TABLE IF NOT EXISTS community_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  lives_nearby boolean NOT NULL DEFAULT false,
  visit_frequency text NOT NULL,
  heard_of_sdgs boolean NOT NULL DEFAULT false,
  related_sdgs text[] DEFAULT '{}',
  sdg_understanding integer CHECK (sdg_understanding >= 1 AND sdg_understanding <= 5),
  cleanliness_rating integer CHECK (cleanliness_rating >= 1 AND cleanliness_rating <= 5),
  issues_noticed text[] DEFAULT '{}',
  improvement_suggestions text DEFAULT '',
  community_ideas text DEFAULT '',
  additional_comments text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE community_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit feedback"
  ON community_feedback
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all feedback"
  ON community_feedback
  FOR SELECT
  TO authenticated
  USING (true);