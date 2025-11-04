import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Donor = {
  donor_id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  pan: string | null;
  created_at: string;
};

export type Campaign = {
  campaign_id: string;
  title: string;
  type: string;
  budget: number;
  status: string;
  start_date: string;
  end_date: string;
  created_at: string;
};

export type Volunteer = {
  volunteer_id: string;
  name: string;
  skills: string;
  availability: string;
  phone: string;
  created_at: string;
};

export type Donation = {
  donation_id: string;
  donor_id: string;
  campaign_id: string;
  amount: number;
  mode: string;
  date: string;
  notes: string;
  created_at: string;
};

export type Receipt = {
  receipt_id: string;
  donation_id: string;
  donor_id: string;
  amount: number;
  date: string;
  receipt_no: string;
  created_at: string;
};

export type VolunteerCampaign = {
  volunteer_id: string;
  campaign_id: string;
  hours_worked: number;
};
