/*
  # NGO Donor and Volunteer Management System - Database Schema

  ## Overview
  This migration creates a complete database schema for managing NGO operations including
  donors, volunteers, campaigns, donations, and receipts.

  ## New Tables

  ### 1. donors
  Stores all donor information
  - `donor_id` (uuid, primary key) - Unique identifier for each donor
  - `name` (text) - Full name of the donor
  - `email` (text, unique) - Email address
  - `phone` (text) - Contact number
  - `pan` (text) - PAN card number for tax purposes
  - `created_at` (timestamptz) - Record creation timestamp

  ### 2. campaigns
  Manages fundraising campaigns
  - `campaign_id` (uuid, primary key) - Unique identifier for each campaign
  - `title` (text) - Campaign name
  - `type` (text) - Campaign category/type
  - `budget` (numeric) - Target budget amount
  - `status` (text) - Current status (Active, Completed, Planned)
  - `start_date` (date) - Campaign start date
  - `end_date` (date) - Campaign end date
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. volunteers
  Stores volunteer information
  - `volunteer_id` (uuid, primary key) - Unique identifier for each volunteer
  - `name` (text) - Full name of the volunteer
  - `skills` (text) - Skills and expertise
  - `availability` (text) - Availability schedule
  - `phone` (text) - Contact number
  - `created_at` (timestamptz) - Record creation timestamp

  ### 4. donations
  Tracks all donations made
  - `donation_id` (uuid, primary key) - Unique identifier for each donation
  - `donor_id` (uuid, foreign key) - References donors table
  - `campaign_id` (uuid, foreign key) - References campaigns table
  - `amount` (numeric) - Donation amount
  - `mode` (text) - Payment mode (Cash, Online, Cheque, etc.)
  - `date` (date) - Date of donation
  - `notes` (text) - Additional notes
  - `created_at` (timestamptz) - Record creation timestamp

  ### 5. receipts
  Stores donation receipts
  - `receipt_id` (uuid, primary key) - Unique identifier for each receipt
  - `donation_id` (uuid, foreign key) - References donations table
  - `donor_id` (uuid, foreign key) - References donors table
  - `amount` (numeric) - Receipt amount
  - `date` (date) - Receipt date
  - `receipt_no` (text, unique) - Unique receipt number
  - `created_at` (timestamptz) - Record creation timestamp

  ### 6. volunteer_campaign
  Links volunteers to campaigns they worked on
  - `volunteer_id` (uuid, foreign key) - References volunteers table
  - `campaign_id` (uuid, foreign key) - References campaigns table
  - `hours_worked` (numeric) - Hours contributed by volunteer
  - Primary key is combination of volunteer_id and campaign_id

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Public access policies for demonstration purposes
  - In production, these should be restricted based on authenticated users

  ## Notes
  - All monetary values use numeric type for precision
  - UUIDs used for primary keys for scalability
  - Timestamps include timezone information
  - Foreign key constraints ensure referential integrity
*/

-- Create donors table
CREATE TABLE IF NOT EXISTS donors (
  donor_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  pan text,
  created_at timestamptz DEFAULT now()
);

-- Create campaigns table
CREATE TABLE IF NOT EXISTS campaigns (
  campaign_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL,
  budget numeric(12, 2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'Planned',
  start_date date NOT NULL,
  end_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT valid_dates CHECK (end_date >= start_date)
);

-- Create volunteers table
CREATE TABLE IF NOT EXISTS volunteers (
  volunteer_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  skills text NOT NULL,
  availability text NOT NULL,
  phone text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  donation_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id uuid NOT NULL REFERENCES donors(donor_id) ON DELETE CASCADE,
  campaign_id uuid NOT NULL REFERENCES campaigns(campaign_id) ON DELETE CASCADE,
  amount numeric(12, 2) NOT NULL,
  mode text NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create receipts table
CREATE TABLE IF NOT EXISTS receipts (
  receipt_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donation_id uuid NOT NULL REFERENCES donations(donation_id) ON DELETE CASCADE,
  donor_id uuid NOT NULL REFERENCES donors(donor_id) ON DELETE CASCADE,
  amount numeric(12, 2) NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  receipt_no text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create volunteer_campaign junction table
CREATE TABLE IF NOT EXISTS volunteer_campaign (
  volunteer_id uuid NOT NULL REFERENCES volunteers(volunteer_id) ON DELETE CASCADE,
  campaign_id uuid NOT NULL REFERENCES campaigns(campaign_id) ON DELETE CASCADE,
  hours_worked numeric(8, 2) NOT NULL DEFAULT 0,
  PRIMARY KEY (volunteer_id, campaign_id)
);

-- Enable Row Level Security
ALTER TABLE donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteer_campaign ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for public access (for demo purposes)
-- In production, these should be restricted to authenticated users

-- Donors policies
CREATE POLICY "Allow public read access to donors"
  ON donors FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to donors"
  ON donors FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update to donors"
  ON donors FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to donors"
  ON donors FOR DELETE
  TO public
  USING (true);

-- Campaigns policies
CREATE POLICY "Allow public read access to campaigns"
  ON campaigns FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to campaigns"
  ON campaigns FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update to campaigns"
  ON campaigns FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to campaigns"
  ON campaigns FOR DELETE
  TO public
  USING (true);

-- Volunteers policies
CREATE POLICY "Allow public read access to volunteers"
  ON volunteers FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to volunteers"
  ON volunteers FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update to volunteers"
  ON volunteers FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to volunteers"
  ON volunteers FOR DELETE
  TO public
  USING (true);

-- Donations policies
CREATE POLICY "Allow public read access to donations"
  ON donations FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to donations"
  ON donations FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update to donations"
  ON donations FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to donations"
  ON donations FOR DELETE
  TO public
  USING (true);

-- Receipts policies
CREATE POLICY "Allow public read access to receipts"
  ON receipts FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to receipts"
  ON receipts FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update to receipts"
  ON receipts FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to receipts"
  ON receipts FOR DELETE
  TO public
  USING (true);

-- Volunteer_campaign policies
CREATE POLICY "Allow public read access to volunteer_campaign"
  ON volunteer_campaign FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to volunteer_campaign"
  ON volunteer_campaign FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update to volunteer_campaign"
  ON volunteer_campaign FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to volunteer_campaign"
  ON volunteer_campaign FOR DELETE
  TO public
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_donations_donor_id ON donations(donor_id);
CREATE INDEX IF NOT EXISTS idx_donations_campaign_id ON donations(campaign_id);
CREATE INDEX IF NOT EXISTS idx_receipts_donation_id ON receipts(donation_id);
CREATE INDEX IF NOT EXISTS idx_receipts_donor_id ON receipts(donor_id);
CREATE INDEX IF NOT EXISTS idx_volunteer_campaign_volunteer_id ON volunteer_campaign(volunteer_id);
CREATE INDEX IF NOT EXISTS idx_volunteer_campaign_campaign_id ON volunteer_campaign(campaign_id);