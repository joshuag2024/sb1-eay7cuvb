/*
  # Public Records Data Ingestion Schema

  1. New Tables
    - public_records: Core public record documents
    - property_profiles: Property information and history
    - user_alerts: User notification preferences
    - record_alerts: Generated alerts for users
    - data_sources: Track data source configurations
    - sync_logs: Monitor data ingestion processes

  2. Features
    - Full-text search capabilities
    - Geospatial indexing for location-based queries
    - Automated alert generation
    - Data source tracking and validation
    - Performance optimized indexes

  3. Security
    - RLS enabled on all tables
    - User-specific alert access
    - Public read access for records
*/

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- Create enum types for better data integrity
CREATE TYPE document_type AS ENUM (
  'deed',
  'mortgage',
  'foreclosure',
  'pre_foreclosure',
  'nod',
  'reo',
  'tax_lien',
  'trust_transfer',
  'assignment',
  'release',
  'heloc',
  'refinance',
  'lis_pendens'
);

CREATE TYPE property_type AS ENUM (
  'single_family',
  'multi_family',
  'commercial',
  'industrial',
  'land',
  'condo',
  'townhouse'
);

CREATE TYPE alert_status AS ENUM (
  'pending',
  'sent',
  'read',
  'dismissed'
);

-- Data sources configuration table
CREATE TABLE IF NOT EXISTS data_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  api_endpoint text,
  api_key_encrypted text,
  counties_covered text[],
  sync_frequency interval DEFAULT '1 day',
  last_sync_at timestamptz,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Property profiles table
CREATE TABLE IF NOT EXISTS property_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  zip_code text,
  county text NOT NULL,
  parcel_number text,
  property_type property_type,
  bedrooms integer,
  bathrooms numeric(3,1),
  square_feet integer,
  lot_size numeric(10,2),
  year_built integer,
  assessed_value numeric(12,2),
  market_value numeric(12,2),
  coordinates point,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(parcel_number, county)
);

-- Public records table
CREATE TABLE IF NOT EXISTS public_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES property_profiles(id) ON DELETE CASCADE,
  document_type document_type NOT NULL,
  document_number text,
  recording_date date NOT NULL,
  effective_date date,
  grantor_name text,
  grantee_name text,
  lender_name text,
  loan_amount numeric(12,2),
  sale_amount numeric(12,2),
  interest_rate numeric(5,3),
  loan_term_months integer,
  document_url text,
  raw_data jsonb,
  data_source_id uuid REFERENCES data_sources(id),
  is_distressed boolean DEFAULT false,
  risk_score integer CHECK (risk_score >= 0 AND risk_score <= 100),
  opportunity_score integer CHECK (opportunity_score >= 0 AND opportunity_score <= 100),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User alert preferences
CREATE TABLE IF NOT EXISTS user_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  counties text[] NOT NULL,
  zip_codes text[],
  document_types document_type[],
  property_types property_type[],
  min_loan_amount numeric(12,2),
  max_loan_amount numeric(12,2),
  min_sale_amount numeric(12,2),
  max_sale_amount numeric(12,2),
  min_risk_score integer,
  keywords text[],
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Generated alerts for users
CREATE TABLE IF NOT EXISTS record_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  user_alert_id uuid REFERENCES user_alerts(id) ON DELETE CASCADE,
  public_record_id uuid REFERENCES public_records(id) ON DELETE CASCADE,
  status alert_status DEFAULT 'pending',
  sent_at timestamptz,
  read_at timestamptz,
  dismissed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Sync logs for monitoring data ingestion
CREATE TABLE IF NOT EXISTS sync_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  data_source_id uuid REFERENCES data_sources(id) ON DELETE CASCADE,
  sync_started_at timestamptz DEFAULT now(),
  sync_completed_at timestamptz,
  records_processed integer DEFAULT 0,
  records_created integer DEFAULT 0,
  records_updated integer DEFAULT 0,
  errors_count integer DEFAULT 0,
  error_details jsonb,
  status text DEFAULT 'running' CHECK (status IN ('running', 'completed', 'failed')),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE record_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sync_logs ENABLE ROW LEVEL SECURITY;

-- Create RLS policies

-- Data sources - admin only
CREATE POLICY "Admin can manage data sources"
  ON data_sources FOR ALL
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_user_meta_data->>'role' = 'admin'
  ));

-- Property profiles - public read
CREATE POLICY "Property profiles are publicly readable"
  ON property_profiles FOR SELECT
  USING (true);

-- Public records - public read
CREATE POLICY "Public records are publicly readable"
  ON public_records FOR SELECT
  USING (true);

-- User alerts - users can manage their own
CREATE POLICY "Users can manage own alerts"
  ON user_alerts FOR ALL
  USING (auth.uid() = user_id);

-- Record alerts - users can view their own
CREATE POLICY "Users can view own record alerts"
  ON record_alerts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own record alerts"
  ON record_alerts FOR UPDATE
  USING (auth.uid() = user_id);

-- Sync logs - admin only
CREATE POLICY "Admin can view sync logs"
  ON sync_logs FOR SELECT
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_user_meta_data->>'role' = 'admin'
  ));

-- Create indexes for performance

-- Property profiles indexes
CREATE INDEX idx_property_profiles_address ON property_profiles USING gin(to_tsvector('english', address || ' ' || city));
CREATE INDEX idx_property_profiles_location ON property_profiles(state, county, city);
CREATE INDEX idx_property_profiles_parcel ON property_profiles(parcel_number, county);
CREATE INDEX idx_property_profiles_coordinates ON property_profiles USING gist(coordinates);
CREATE INDEX idx_property_profiles_value ON property_profiles(assessed_value, market_value);

-- Public records indexes
CREATE INDEX idx_public_records_property ON public_records(property_id);
CREATE INDEX idx_public_records_type_date ON public_records(document_type, recording_date DESC);
CREATE INDEX idx_public_records_amounts ON public_records(loan_amount, sale_amount);
CREATE INDEX idx_public_records_distressed ON public_records(is_distressed, recording_date DESC) WHERE is_distressed = true;
CREATE INDEX idx_public_records_opportunity ON public_records(opportunity_score DESC, recording_date DESC) WHERE opportunity_score > 70;
CREATE INDEX idx_public_records_names ON public_records USING gin(to_tsvector('english', grantor_name || ' ' || grantee_name || ' ' || lender_name));
CREATE INDEX idx_public_records_search ON public_records USING gin(raw_data);

-- User alerts indexes
CREATE INDEX idx_user_alerts_user ON user_alerts(user_id) WHERE is_active = true;
CREATE INDEX idx_user_alerts_counties ON user_alerts USING gin(counties);
CREATE INDEX idx_user_alerts_types ON user_alerts USING gin(document_types);

-- Record alerts indexes
CREATE INDEX idx_record_alerts_user_status ON record_alerts(user_id, status, created_at DESC);
CREATE INDEX idx_record_alerts_pending ON record_alerts(created_at DESC) WHERE status = 'pending';

-- Sync logs indexes
CREATE INDEX idx_sync_logs_source_date ON sync_logs(data_source_id, sync_started_at DESC);
CREATE INDEX idx_sync_logs_status ON sync_logs(status, sync_started_at DESC);

-- Create functions for automated processing

-- Function to calculate risk and opportunity scores
CREATE OR REPLACE FUNCTION calculate_record_scores(record_id uuid)
RETURNS void AS $$
DECLARE
  rec public_records%ROWTYPE;
  risk_score integer := 0;
  opportunity_score integer := 0;
BEGIN
  SELECT * INTO rec FROM public_records WHERE id = record_id;
  
  -- Calculate risk score based on document type and other factors
  CASE rec.document_type
    WHEN 'foreclosure', 'pre_foreclosure', 'nod' THEN risk_score := 90;
    WHEN 'tax_lien' THEN risk_score := 75;
    WHEN 'lis_pendens' THEN risk_score := 80;
    WHEN 'reo' THEN risk_score := 60;
    ELSE risk_score := 10;
  END CASE;
  
  -- Calculate opportunity score
  IF rec.document_type IN ('foreclosure', 'pre_foreclosure', 'reo', 'nod') THEN
    opportunity_score := 85;
  ELSIF rec.document_type = 'deed' AND rec.sale_amount IS NOT NULL THEN
    opportunity_score := 40;
  ELSE
    opportunity_score := 20;
  END IF;
  
  -- Update the record
  UPDATE public_records 
  SET 
    risk_score = calculate_record_scores.risk_score,
    opportunity_score = calculate_record_scores.opportunity_score,
    is_distressed = (calculate_record_scores.risk_score > 50)
  WHERE id = record_id;
END;
$$ LANGUAGE plpgsql;

-- Function to generate alerts for new records
CREATE OR REPLACE FUNCTION generate_user_alerts()
RETURNS trigger AS $$
DECLARE
  alert_rec user_alerts%ROWTYPE;
  property_rec property_profiles%ROWTYPE;
BEGIN
  -- Get property information
  SELECT * INTO property_rec FROM property_profiles WHERE id = NEW.property_id;
  
  -- Check each active user alert
  FOR alert_rec IN 
    SELECT * FROM user_alerts 
    WHERE is_active = true
  LOOP
    -- Check if record matches alert criteria
    IF (
      -- County match
      (property_rec.county = ANY(alert_rec.counties)) AND
      -- Document type match
      (alert_rec.document_types IS NULL OR NEW.document_type = ANY(alert_rec.document_types)) AND
      -- Amount ranges
      (alert_rec.min_loan_amount IS NULL OR NEW.loan_amount >= alert_rec.min_loan_amount) AND
      (alert_rec.max_loan_amount IS NULL OR NEW.loan_amount <= alert_rec.max_loan_amount) AND
      (alert_rec.min_sale_amount IS NULL OR NEW.sale_amount >= alert_rec.min_sale_amount) AND
      (alert_rec.max_sale_amount IS NULL OR NEW.sale_amount <= alert_rec.max_sale_amount) AND
      -- Risk score
      (alert_rec.min_risk_score IS NULL OR NEW.risk_score >= alert_rec.min_risk_score)
    ) THEN
      -- Create alert
      INSERT INTO record_alerts (
        user_id,
        user_alert_id,
        public_record_id,
        status
      ) VALUES (
        alert_rec.user_id,
        alert_rec.id,
        NEW.id,
        'pending'
      );
    END IF;
  END LOOP;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for alert generation
CREATE TRIGGER generate_alerts_on_new_record
  AFTER INSERT ON public_records
  FOR EACH ROW
  EXECUTE FUNCTION generate_user_alerts();

-- Create trigger for score calculation
CREATE OR REPLACE FUNCTION trigger_calculate_scores()
RETURNS trigger AS $$
BEGIN
  PERFORM calculate_record_scores(NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_scores_on_insert
  AFTER INSERT ON public_records
  FOR EACH ROW
  EXECUTE FUNCTION trigger_calculate_scores();

-- Create function for updated_at triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create updated_at triggers
CREATE TRIGGER update_data_sources_updated_at
  BEFORE UPDATE ON data_sources
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_property_profiles_updated_at
  BEFORE UPDATE ON property_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_public_records_updated_at
  BEFORE UPDATE ON public_records
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_alerts_updated_at
  BEFORE UPDATE ON user_alerts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();